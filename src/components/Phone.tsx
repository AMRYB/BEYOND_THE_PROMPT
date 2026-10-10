import { useEffect, useRef, useState } from "react";
export default function Phone() {
  const host = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const [fallback, setFallback] = useState(false);
  const [values, setValues] = useState({ x: 0, y: 0 });
  useEffect(() => {
    let disposed = false;
    let dispose = () => {};
    import("three")
      .then((T) => {
        if (disposed) return;
        try {
          const el = host.current!;
          const renderer = new T.WebGLRenderer({
            antialias: true,
            alpha: true,
          });
          renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
          renderer.setSize(690, 480);
          el.appendChild(renderer.domElement);
          const scene = new T.Scene();
          const camera = new T.PerspectiveCamera(34, 690 / 480, 0.1, 100);
          camera.position.set(0, 0, 8);
          const phone = new T.Group();
          scene.add(phone);
          const shape = new T.Shape();
          const x = -2.175,
            y = -1.11,
            w = 4.35,
            h = 2.22,
            r = 0.15;
          shape.moveTo(x + r, y);
          shape.lineTo(x + w - r, y);
          shape.quadraticCurveTo(x + w, y, x + w, y + r);
          shape.lineTo(x + w, y + h - r);
          shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
          shape.lineTo(x + r, y + h);
          shape.quadraticCurveTo(x, y + h, x, y + h - r);
          shape.lineTo(x, y + r);
          shape.quadraticCurveTo(x, y, x + r, y);
          const body = new T.Mesh(
            new T.ExtrudeGeometry(shape, {
              depth: 0.16,
              bevelEnabled: true,
              bevelSize: 0.018,
              bevelThickness: 0.018,
              bevelSegments: 3,
              steps: 1,
            }),
            new T.MeshStandardMaterial({
              color: 0x263a43,
              metalness: 0.9,
              roughness: 0.25,
            }),
          );
          body.position.z = -0.08;
          phone.add(body);
          const cameraDot = new T.Mesh(
            new T.CircleGeometry(0.035, 16),
            new T.MeshBasicMaterial({ color: 0x020709 }),
          );
          cameraDot.position.set(-2.11, 0, 0.102);
          phone.add(cameraDot);
          const canvas = document.createElement("canvas");
          canvas.width = 1200;
          canvas.height = 600;
          const ctx = canvas.getContext("2d")!;
          ctx.fillStyle = "#06151c";
          ctx.fillRect(0, 0, 1200, 600);
          ctx.strokeStyle = "#143441";
          ctx.lineWidth = 2;
          for (let x = 0; x < 1200; x += 60) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, 600);
            ctx.stroke();
          }
          for (let y = 0; y < 600; y += 60) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(1200, y);
            ctx.stroke();
          }
          ctx.strokeStyle = "#32606e";
          ctx.beginPath();
          ctx.moveTo(0, 480);
          ctx.lineTo(430, 270);
          ctx.lineTo(760, 280);
          ctx.lineTo(1200, 500);
          ctx.stroke();
          ctx.font = "20px monospace";
          ctx.fillStyle = "#69d9f0";
          ctx.fillText("ROTATION INPUT / AIM SIMULATION", 55, 65);
          const tex = new T.CanvasTexture(canvas);
          const screen = new T.Mesh(
            new T.PlaneGeometry(4.12, 2.02),
            new T.MeshBasicMaterial({ map: tex }),
          );
          screen.position.z = 0.101;
          phone.add(screen);
          const reticle = new T.Group();
          const mat = new T.LineBasicMaterial({ color: 0x4ad7ff });
          for (const points of [
            [
              [-0.2, 0, 0],
              [-0.07, 0, 0],
            ],
            [
              [0.07, 0, 0],
              [0.2, 0, 0],
            ],
            [
              [0, -0.2, 0],
              [0, -0.07, 0],
            ],
            [
              [0, 0.07, 0],
              [0, 0.2, 0],
            ],
          ]) {
            const line = new T.Line(
              new T.BufferGeometry().setFromPoints(
                points.map(
                  (p) => new T.Vector3(...(p as [number, number, number])),
                ),
              ),
              mat,
            );
            reticle.add(line);
          }
          reticle.position.z = 0.115;
          phone.add(reticle);
          scene.add(new T.AmbientLight(0xb6dce7, 2));
          const light = new T.DirectionalLight(0xffffff, 5);
          light.position.set(2, 3, 5);
          scene.add(light);
          const blue = new T.DirectionalLight(0x4ad7ff, 4);
          blue.position.set(-4, -2, 2);
          scene.add(blue);
          let frame = 0;
          const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
          const draw = () => {
            phone.rotation.x +=
              (target.current.y * 0.35 - phone.rotation.x) *
              (reduce ? 1 : 0.12);
            phone.rotation.y +=
              (target.current.x * 0.45 - phone.rotation.y) *
              (reduce ? 1 : 0.12);
            phone.rotation.z +=
              (target.current.x * -0.1 - phone.rotation.z) * 0.12;
            reticle.position.x = target.current.x * 0.8;
            reticle.position.y = -target.current.y * 0.4;
            renderer.render(scene, camera);
            frame = requestAnimationFrame(draw);
          };
          draw();
          const contextLost = (e: Event) => {
            e.preventDefault();
            setFallback(true);
          };
          renderer.domElement.addEventListener("webglcontextlost", contextLost);
          dispose = () => {
            cancelAnimationFrame(frame);
            renderer.domElement.removeEventListener(
              "webglcontextlost",
              contextLost,
            );
            scene.traverse((o) => {
              if (o instanceof T.Mesh || o instanceof T.Line) {
                o.geometry.dispose();
                const materials = Array.isArray(o.material)
                  ? o.material
                  : [o.material];
                materials.forEach((m) => m.dispose());
              }
            });
            tex.dispose();
            renderer.dispose();
            renderer.domElement.remove();
          };
        } catch {
          setFallback(true);
        }
      })
      .catch(() => setFallback(true));
    return () => {
      disposed = true;
      dispose();
    };
  }, []);
  const update = (x: number, y: number) => {
    target.current = { x, y };
    setValues({ x, y });
  };
  return (
    <div
      className="gyro-demo"
      role="group"
      aria-label="Gyroscope aiming simulation"
    >
      <div className="gyro-head">
        <span>
          <i /> INTERACTIVE SIMULATION
        </span>
        <span>01 / ROTATION → AIM</span>
      </div>
      <div
        className="phone-canvas"
        ref={host}
        tabIndex={0}
        aria-label="Move pointer to tilt phone. Arrow keys also tilt the simulation."
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          update(
            ((e.clientX - r.left) / r.width - 0.5) * 2,
            ((e.clientY - r.top) / r.height - 0.5) * 2,
          );
        }}
        onPointerLeave={() => update(0, 0)}
        onKeyDown={(e) => {
          if (e.key.startsWith("Arrow")) {
            e.stopPropagation();
            e.preventDefault();
            update(
              Math.max(
                -1,
                Math.min(
                  1,
                  values.x +
                    (e.key === "ArrowRight"
                      ? 0.2
                      : e.key === "ArrowLeft"
                        ? -0.2
                        : 0),
                ),
              ),
              Math.max(
                -1,
                Math.min(
                  1,
                  values.y +
                    (e.key === "ArrowDown"
                      ? 0.2
                      : e.key === "ArrowUp"
                        ? -0.2
                        : 0),
                ),
              ),
            );
          }
        }}
      >
        {fallback ? (
          <div
            className="phone-fallback"
            style={{
              transform: `perspective(800px) rotateY(${values.x * 20}deg) rotateX(${values.y * 15}deg)`,
            }}
          >
            <span
              style={{
                transform: `translate(${values.x * 80}px,${values.y * 40}px)`,
              }}
            >
              ＋
            </span>
          </div>
        ) : null}
      </div>
      <div className="gyro-readout">
        <span>
          YAW <b>{(values.x * 25).toFixed(1)}°</b>
        </span>
        <span>
          PITCH <b>{(values.y * 20).toFixed(1)}°</b>
        </span>
        <span>MOVE POINTER TO AIM ↗</span>
      </div>
    </div>
  );
}
