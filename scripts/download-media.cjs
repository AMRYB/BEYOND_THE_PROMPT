// Restore exact, previously published clips without installing extra packages.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { Readable, Transform } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const manifest = require('./media-downloads.json');
const root = path.resolve(__dirname, '..');
let githubToken;

function savedGithubToken() {
  const result = spawnSync('git', ['credential', 'fill'], {
    input: 'protocol=https\nhost=github.com\npath=AMRYB/BEYOND_THE_PROMPT.git\n\n',
    encoding: 'utf8', windowsHide: true,
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'Never' },
  });
  const token = result.stdout?.split(/\r?\n/).find(line => line.startsWith('password='))?.slice(9);
  if (!token) throw new Error('GitHub access is required. Sign in to GitHub through Git, then rerun npm run download-media.');
  return token;
}

async function requestAsset(url) {
  if (!url.startsWith('https://api.github.com/repos/AMRYB/BEYOND_THE_PROMPT/contents/')) {
    throw new Error('Unexpected media source');
  }
  const headers = { Accept: 'application/vnd.github.raw+json' };
  if (githubToken) headers.Authorization = 'Bearer ' + githubToken;
  let response = await fetch(url, { headers, signal: AbortSignal.timeout(180000) });
  if ([401, 404].includes(response.status) && !githubToken) {
    await response.body?.cancel();
    githubToken = savedGithubToken();
    response = await fetch(url, {
      headers: { ...headers, Authorization: 'Bearer ' + githubToken },
      signal: AbortSignal.timeout(180000),
    });
  }
  return response;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.some(arg => !['--all', '--check'].includes(arg))) {
    throw new Error('Usage: node scripts/download-media.cjs [--all] [--check]');
  }
  const assets = manifest.assets.filter(asset => asset.active || args.includes('--all'));
  const missing = [];
  for (const asset of assets) {
    const destination = path.resolve(root, asset.path);
    if (!destination.startsWith(path.join(root, 'public', 'videos') + path.sep)) {
      throw new Error('Invalid media destination');
    }
    if (fs.existsSync(destination)) {
      const hash = crypto.createHash('sha256');
      for await (const chunk of fs.createReadStream(destination)) hash.update(chunk);
      if (hash.digest('hex') !== asset.sha256) {
        throw new Error(`${asset.path} differs from the recorded clip. Move it aside before downloading a replacement.`);
      }
      console.log(`Already verified: ${asset.path} (no download)`);
      continue;
    }
    if (args.includes('--check')) { missing.push(asset.path); continue; }
    console.log(`Downloading ${asset.path} (${(asset.bytes / 1048576).toFixed(1)} MB)`);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    const temporary = destination + '.download';
    const hash = crypto.createHash('sha256');
    let bytes = 0;
    try {
      const response = await requestAsset(asset.url);
      if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);
      const verify = new Transform({ transform(chunk, encoding, callback) {
        bytes += chunk.length;
        if (bytes > asset.bytes) return callback(new Error('Download exceeds expected size'));
        hash.update(chunk); callback(null, chunk);
      }});
      await pipeline(Readable.fromWeb(response.body), verify, fs.createWriteStream(temporary));
      if (bytes !== asset.bytes || hash.digest('hex') !== asset.sha256) {
        throw new Error('Downloaded file failed size or SHA-256 verification');
      }
      fs.renameSync(temporary, destination);
    } finally {
      if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
    }
  }
  if (missing.length) throw new Error(`Missing videos:\n${missing.join('\n')}\nRun npm run download-media once while online.`);
  console.log('Presentation media is ready for offline use.');
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
