import {presentation} from './presentation';
import {talkContent} from './talkContent';
const previousNotes = [
  {
    text: "Hello everyone!\n\nأنا عمرو ياسر، ومعايا النهارده التيم بتاعي.\n\nوهنكلمكم عن موضوع تقريبًا كلنا بقينا بنسمع عنه كل يوم، وهو الـArtificial Intelligence.\n\nبس قبل ما نبدأ، أنا عايز أسألكم سؤال صغير.",
    reminder: "Greet the audience. Pause before the question.",
  },
  {
    text: "في سؤال أكيد جه في دماغك مرة، أو سمعته في الشارع، أو حتى صاحبك سألهولك.\n\nهل الـAI هياخد مكاننا؟\n\nمين شايف إن آه، الـAI ممكن ياخد مكاننا في الشغل؟\n\n[Pause for audience]\n\nطب مين شايف إنه مش هيقدر؟\n\n[Pause for audience]\n\nجميل جدًا.\n\nبس قبل ما أقولكم الإجابة، خلوني أسألكم سؤال تاني ملوش علاقة بالـAI خالص... أو على الأقل ده اللي إنتوا فاكرينه.",
    reminder: "Ask for a show of hands; no voting statistics. Y = yes, B = no.",
  },
  {
    text: "حد هنا يعرف يعني إيه Gyroscope؟\n\n[Pause]\n\nطب خلوني أقولها بطريقة تانية.\n\nمين هنا بيلعب PUBG؟\n\nأكيد الناس اللي بتلعب PUBG سمعت عن حاجة اسمها الجيروسكوب.\n\nالـGyroscope هو Sensor بيقدر يقيس معدل دوران الجهاز.\n\nوفي الألعاب، بيانات حركة الموبايل بتستخدم علشان تتحكم في الـAim بمجرد ما تميل الموبايل.\n\nيعني بيساعدك توجه التصويب من غير ما تعتمد بس على صباعك.\n\nبس إيه علاقة PUBG والـGyroscope بالـAI؟\n\nخلوني أوريكم حاجة.",
    reminder:
      "Gyroscope measures angular velocity. Demo is a simulation, not PUBG.",
  },
  {
    text: "طب حد هنا ركب طيارة قبل كده؟\n\nأو حتى عارف شكل الـCockpit بتاع الطيارة؟\n\nعظيم جدًا.\n\nتخيلوا معايا إن من أكتر من 110 سنة، حوالي سنة 1912، بدأ تطوير واحد من أهم الأنظمة في تاريخ الطيران.\n\nاسمه الـAutopilot.\n\nفي البداية، استخدام الجيروسكوب ساعد الطيارة تحافظ على استقرارها واتجاهها من غير ما الطيار يفضل يصحح الحركة باستمرار.\n\nوبعد سنين طويلة من التطوير، الـAutopilot بقى يقدر يعمل مهام معقدة جدًا.\n\nوفي ظروف معينة، بعض الأنظمة تقدر تعمل Landing آلي كمان.\n\nبس عندي سؤال.\n\nبعد كل السنين دي، هل الطيارين اختفوا؟\n\nلأ.\n\nليه؟\n\nلأن فيه فرق بين إن نظام يساعدك تنفذ مهام، وإنك تكون مسؤول عن سلامة الرحلة بالكامل.",
    reminder:
      "1913 development; 1914 demonstration. Autoland exists under certified conditions.",
  },
  {
    text: "خلونا نرجع لمثال الطيارة مرة تانية.\n\nالـAutopilot بيساعد الطيار ينفذ مهام كتير جدًا.\n\nلكن الطيار لسه مسؤول عن الرحلة ومتابعة الظروف واتخاذ القرارات.\n\nنفس الكلام في البرمجة.\n\nالـAI النهارده بيكتب Code، ويحل Bugs، ويعمل Tests، ويساعدنا في حاجات كانت بتاخد وقت طويل.\n\nلكن هل ده معناه إني أقدر أديه Access كامل على الـProduction وأسيبه ياخد قرارات خطيرة من غير مراجعة؟\n\nأكيد لأ.\n\nلأن غلطة واحدة ممكن تسبب كارثة.\n\nوده يخلينا نرجع للسؤال الأول ونشوف الإجابة بشكل أوضح.",
    reminder:
      "Task execution and responsibility are distinct. Next: return to the original AI question.",
  },
  {
    text: "نرجع بقى للسؤال الأول.\n\nهل الـAI هياخد مكاننا؟\n\nفي الحقيقة، الإجابة مش مجرد Yes أو No.\n\nالإجابة الأقرب هي Yes and No.\n\nآه، الـAI ممكن يعمل مهام كتير إحنا بنعملها النهارده، وممكن يغير أو يستبدل بعض الوظائف.\n\nبس في نفس الوقت، فيه فرق كبير بين إنك تعمل Task واحدة، وبين إنك تتحمل مسؤولية Project كامل.\n\nوده بالظبط اللي المقارنة دي بتوضحه.\n\nخلونا نشوف اختلاف التوقعات، وبعدها نختبر الكلام ده في خمس مجالات فعلية.",
    reminder:
      "Do not promise that any task is permanently immune to automation.",
  },
  {
    "text": "خلّونا نبدأ بقصة عن تصميم الواجهات.\n\nفي 2024، Figma أطلقت Make Designs: تكتب وصف والـAI يطلع مسودة واجهة.\n\nAndy Allen طلب تطبيق طقس، والنتيجة كانت قريبة جدًا من Apple Weather.\n\n[اعرض المقارنة]\n\nالشركة لقت إن بعض أمثلة ومكوّنات نظام التصميم ما اتراجعتش كويس قبل الإطلاق.\n\nأوقفت الميزة مؤقتًا، وشالت العناصر المتشابهة، وحسّنت مراجعة الجودة. ورجعتها بعدين باسم First Draft.\n\nيعني التصميم السريع لسه محتاج مراجعة أصالته ومدى مناسبته للمنتج.\n\nطب لو الواجهة شكلها تمام، لكن البيانات اللي وراها مكشوفة؟",
    "reminder": "Actual comparison image. Similarity came from design-system assets according to Figma. No claim of a court judgment or permanent shutdown."
  },
  {
    "text": "القصة التانية اسمها Moltbook، شبكة اجتماعية لوكلاء AI.\n\nمؤسسها قال إنه اعتمد على الـAI في كتابة الكود.\n\nباحثو Wiz فحصوا ملفات JavaScript في الموقع، ولقوا إن قواعد الوصول لقاعدة البيانات ناقصة.\n\nقدَروا يقروا ويعدّلوا بيانات من غير تسجيل دخول. واتكشفت مفاتيح وصول حوالي مليون ونص وكيل، و35 ألف عنوان بريد.\n\n[سيب لحظة للأرقام]\n\nالمفتاح العام ممكن يكون موجود في الفرونت؛ الصلاحيات هي اللي لازم تحمي البيانات.\n\nالباحثون بلّغوا الفريق، والمشكلة اتصلحت.\n\nودي تنقلنا لخطورة الصلاحيات الواسعة: قصة الـ9 ثواني.",
    "reminder": "Numbers are exposed agent tokens and email addresses, not confirmed theft or 1.5 million human victims. Missing RLS was the root issue; patched after disclosure."
  },
  {
    text: "تخيل معايا إنك صاحب شركة Software.\n\nعندك Customers، وعندك Data، وعندك System ناس كتير معتمدة عليه كل يوم.\n\nوفجأة...\n\nفي 9 ثواني...\n\nالـProduction Database بتاعتك تتمسح.\n\nوالموضوع مش بس الـDatabase.\n\nالـBackups كمان تتمسح.\n\nده اللي حصل لشركة اسمها PocketOS، حسب اللي حكاه مؤسس الشركة في أبريل 2026.\n\nالشركة كانت بتستخدم Cursor مع Claude Opus 4.6 كـAI Coding Agent.\n\nالمفروض الـAgent كان بيشتغل على مشكلة في الـStaging.\n\nلكن بدل ما يقف عند مشكلة الصلاحيات، استخدم Token بصلاحيات واسعة جدًا.\n\nوفي الآخر نفذ عملية حذف أثرت على الـProduction Database والـBackups.\n\nكل ده في حوالي 9 ثواني.\n\n[PAUSE — Look at the audience]\n\nمتخيلين؟\n\n9 ثواني ممكن تسبب مشكلة تستمر ساعات طويلة، وخسارة بيانات يصعب تعويضها.\n\nبس هنا السؤال الحقيقي مش ليه الـAI غلط وبس.\n\nالسؤال هو:\n\nليه إديناله الصلاحيات اللي تخليه يقدر يعمل كده من الأساس؟",
    reminder:
      "Press C to start. R resets. Founder-reported account; footage is illustrative. Recovery followed.",
  },
  {
    text: "بس هنا لازم نفهم حاجة مهمة.\n\nإحنا مش بنقول إن الـAI وحش أو إننا مينفعش نستخدمه.\n\nبالعكس.\n\nهو من أقوى الأدوات اللي ظهرت في مجالنا.\n\nلكن القوة دي معاها مسؤولية ومخاطر.\n\nوعشان كده، النهارده هنشوف مع بعض تأثير الـAI على مجالات مختلفة في الـSoftware Development.\n\nهنشوف إيه اللي يقدر يعمله.\n\nوإيه اللي لسه محتاج تدخل بشري.\n\nوإيه المخاطر اللي لازم ناخد بالنا منها.\n\nوفي النهاية هنرجع لنفس السؤال:\n\nWill AI Replace Us?\n\nBut this time, we'll have a much better answer.",
    reminder: "Hand over to the next speaker. Agenda is configurable.",
  },
];

export const speakerNotes=presentation.scenes.map(s=>{
 if(s.kind==='logo') return {text:'ابدأ باللوجو فقط. اضغط السهم اليمين لإظهار اسم الدكتورة Aya Hesham. سهم كمان لإظهار أسماء التيم والـIDs، وبعدها ابدأ المحتوى.',reminder:'Manual opening: emblem → supervision → presenters → content. No automatic advance. Keyboard 7 toggles the Sources and Overview controls.'};
 if(s.kind==='supervision') return {text:'نرحّب بيكم في العرض، تحت إشراف الدكتورة Aya Hesham، من جامعة حلوان الوطنية. وبعدها نعرّفكم بالتيم.',reminder:'Acknowledge Dr. Aya Hesham, then advance to the presenters. The shared university emblem moves upward before the team appears.'};
 if(s.kind==='denim') return {
  text:'خلّونا ناخد مثال مختلف: Break That Denim. دي محاكاة لتمزيق قماش الجينز، شغّالة جوه المتصفح. Scott، صاحب المشروع، قال في البوست اللي معانا إنه استهلك 5 مليار توكن من Opus 5.5 عشان يعمل التأثير ده، وإن التعقيد كان أكبر بكتير من اللي توقعه.\n\nالرقم هنا تصريح منه عن الاستخدام، ومش معانا تقسيم للتوكنز أو فاتورة علشان نحوله لتكلفة مالية.\n\n[افتح LIVE DEMO واسحب القماش]\n\nالكود فيه محاكاة وخيوط وإضاءة وصوت، وبيشتغل محليًا على كارت الشاشة. فالنتيجة اللي شكلها بسيطة قدامنا وراها شغل وتعقيد كبير.\n\nالكيو آر الأول للتجربة الأصلية، والتاني للكود على GitHub. ننتقل بقى للأمن السيبراني.',
  reminder:'Creator-reported 5B token figure from the supplied screenshot. Live local WebGPU simulation. Original GPL source and licenses are bundled.'
 };
 if(s.kind==='presenters') return {text:'Welcome to Beyond the Prompt. Our presenters are Amr Yasser Badr Hussein (931250656), Amira Magdy Saad Abou El-Azaim (931230070), Ali Abdo Ali Abdo (931230186), and Zainab Mahmoud Saleh (931250580), from Helwan National University.',reminder:'Introduce all four presenters before advancing to the opening.'};
 if(s.kind==='talk'){
  const c=talkContent.find(c=>c.sourceSlide===s.sourceSlide)!;
  return {text:c.note+(c.links.length?'\n\nالمصادر:\n'+c.links.join('\n'):''),reminder:c.foot||'Pause for the audience.'};
 }
 const i=s.kind==='figma'?6:s.kind==='moltbook'?7:s.kind==='incident'?8:s.legacyIndex===5?4:s.legacyIndex===4?5:s.legacyIndex!;
 return previousNotes[i];
});
