// MANTRA V2
// Add your WhatsApp Business number here. International format, WITHOUT +, spaces or dashes.
const WHATSAPP_NUMBER = "YOUR_WHATSAPP_NUMBER";

const state = { step: 1, goal: "", name: "", business: "", about: "", audience: "", needs: "", references: "", timeline: "", budget: "Not sure yet" };

const translations = {
  en: {
    nav: ["Services", "Process", "Start a Project"],
    start: "Start a Project", heroEyebrow: "AI CREATIVE & DIGITAL SOLUTIONS", heroLead: "We turn products, ideas and opportunities into creative assets, digital experiences and growth systems.", explore: "Explore services ↓",
    intentEyebrow: "START WITH THE OUTCOME", intentTitle: "What are you looking to build?",
    intents: ["✦ Create content", "↗ Build a website", "⌁ Grow visibility", "◎ Automate my business"],
    intentDesc: ["Visuals, video, campaigns & social assets", "Landing pages, websites, e-commerce & apps", "SEO, content strategy & conversion growth", "AI, automation, integrations & data systems"],
    systemEyebrow: "THE MANTRA SYSTEM", systemTitle: "Four ways we help you move forward.",
    serviceTitles: ["Creative Production", "Digital Experiences", "SEO & Digital Growth", "AI, Automation & Data"],
    serviceLeads: ["Creative direction and production powered by AI — without making “AI” the product.", "From a focused landing page to a complete digital product.", "Build discoverability, useful content and a measurable growth loop.", "Turn repetitive work and scattered information into useful systems."],
    processEyebrow: "HOW WE WORK", processTitle: "From a rough idea to something useful.",
    steps: [["Discover","Understand the business, audience and objective."],["Define","Turn the brief into a clear scope and direction."],["Concept","Establish the creative or product direction."],["Create","Produce the agreed assets and experiences."],["Build","Develop the digital layer when needed."],["Review","Consolidate feedback and refine."],["Launch","Prepare, publish and hand over."],["Grow","Improve visibility, conversion and operations."]],
    briefEyebrow: "PROJECT INTAKE", briefTitle: "Let's start with the project, not the package.", briefLead: "Answer a few focused questions. MANTRA will turn them into a structured brief and open WhatsApp with the context already written.",
    formTitles: ["What are you trying to achieve?", "Tell us about the business.", "What do you need?", "When and at what scale?", "Ready to start the conversation?"],
    formLeads: ["Choose the outcome that best describes your project.", "Enough context for a useful first conversation.", "Don't worry about terminology. Describe the outcome in your own words.", "This helps us understand urgency and project scope.", "We'll prepare your project brief and open WhatsApp Business."],
    choices: ["✦ <b>Create content</b><span>Visuals, video, campaigns & social assets</span>", "↗ <b>Build a website</b><span>Landing, website, e-commerce or app</span>", "⌁ <b>Grow visibility</b><span>SEO, content & conversion</span>", "◎ <b>Automate / add AI</b><span>AI, integrations & workflows</span>", "＋ <b>Combination / not sure</b><span>We'll help define the scope</span>"],
    labels: ["Name","Business / Brand","What do you sell or provide?","Who is your target customer?","Project requirements","Reference links","Ideal launch","Approx. budget"],
    placeholders: ["Your name","Business or product name","Briefly describe the business, product or service.","Who are you trying to reach?","For example: a 5-page website, product visuals, Instagram content, SEO, an automated lead workflow...","Website, Instagram, examples...","e.g. 4 weeks"],
    summaryTitle: "Ready to start the conversation?", back: "Back", next: "Continue →", open: "Open WhatsApp →", summaryNote: "This version does not store answers on a server.", footer: "AI Creative & Digital Solutions"
  },
  fa: {
    nav: ["خدمات", "فرآیند", "شروع پروژه"], start: "شروع پروژه", heroEyebrow: "راهکارهای خلاقانه و دیجیتال با هوش مصنوعی", heroLead: "ما محصولات، ایده‌ها و فرصت‌ها را به محتوای خلاقانه، تجربه‌های دیجیتال و سیستم‌های رشد تبدیل می‌کنیم.", explore: "مشاهده خدمات ↓",
    intentEyebrow: "از نتیجه شروع کنیم", intentTitle: "دنبال ساختن چه چیزی هستید؟",
    intents: ["✦ تولید محتوا", "↗ ساخت وب‌سایت", "⌁ افزایش دیده‌شدن", "◎ اتوماسیون کسب‌وکار"],
    intentDesc: ["تصویر، ویدئو، کمپین و محتوای شبکه‌های اجتماعی", "لندینگ، سایت، فروشگاه و اپلیکیشن", "سئو، استراتژی محتوا و بهبود تبدیل", "هوش مصنوعی، اتوماسیون، اتصال سرویس‌ها و داده"],
    systemEyebrow: "سیستم MANTRA", systemTitle: "چهار مسیر برای حرکت رو به جلو.",
    serviceTitles: ["تولید خلاقانه", "تجربه‌های دیجیتال", "سئو و رشد دیجیتال", "هوش مصنوعی، اتوماسیون و داده"],
    serviceLeads: ["هدایت و تولید خلاقانه با استفاده از هوش مصنوعی؛ بدون اینکه «AI» را به‌عنوان محصول بفروشیم.", "از یک لندینگ متمرکز تا یک محصول دیجیتال کامل.", "دیده‌شدن، محتوای کاربردی و یک چرخه رشد قابل‌اندازه‌گیری.", "کارهای تکراری و اطلاعات پراکنده را به سیستم‌های کاربردی تبدیل می‌کنیم."],
    processEyebrow: "نحوه همکاری", processTitle: "از یک ایده خام تا چیزی که واقعاً قابل استفاده است.",
    steps: [["کشف","درک کسب‌وکار، مخاطب و هدف پروژه."],["تعریف","تبدیل بریف به Scope و مسیر مشخص."],["کانسپت","تعیین مسیر خلاقانه یا محصول."],["تولید","ساخت خروجی‌ها و تجربه‌های توافق‌شده."],["ساخت","توسعه لایه دیجیتال در صورت نیاز."],["بازبینی","جمع‌بندی بازخورد و اصلاح."],["راه‌اندازی","آماده‌سازی، انتشار و تحویل."],["رشد","بهبود دیده‌شدن، تبدیل و عملیات." ]],
    briefEyebrow: "شروع پروژه", briefTitle: "از پروژه شروع کنیم، نه از پکیج.", briefLead: "به چند سؤال کوتاه پاسخ دهید. MANTRA پاسخ‌ها را به یک بریف ساختاریافته تبدیل می‌کند و سپس WhatsApp را با اطلاعات پروژه باز می‌کند.",
    formTitles: ["دنبال رسیدن به چه نتیجه‌ای هستید؟", "درباره کسب‌وکار بگویید.", "به چه چیزی نیاز دارید؟", "چه زمانی و با چه مقیاسی؟", "آماده شروع گفتگو هستید؟"],
    formLeads: ["نتیجه‌ای را که بیشتر به پروژه شما مربوط است انتخاب کنید.", "اطلاعاتی که برای شروع یک گفت‌وگوی مفید لازم است.", "نگران اصطلاحات نباشید؛ نتیجه موردنظر خود را با زبان خودتان توضیح دهید.", "این اطلاعات به ما در درک فوریت و Scope پروژه کمک می‌کند.", "بریف پروژه را آماده می‌کنیم و WhatsApp Business را باز می‌کنیم."],
    choices: ["✦ <b>تولید محتوا</b><span>تصویر، ویدئو، کمپین و محتوای اجتماعی</span>", "↗ <b>ساخت وب‌سایت</b><span>لندینگ، سایت، فروشگاه یا اپلیکیشن</span>", "⌁ <b>افزایش دیده‌شدن</b><span>سئو، محتوا و بهبود تبدیل</span>", "◎ <b>اتوماسیون / هوش مصنوعی</b><span>AI، اتصال سرویس‌ها و گردش‌کار</span>", "＋ <b>ترکیبی / مطمئن نیستم</b><span>در تعریف Scope به شما کمک می‌کنیم</span>"],
    labels: ["نام","نام کسب‌وکار / برند","چه محصول یا خدمتی ارائه می‌کنید؟","مخاطب هدف شما چه کسانی هستند؟","نیازمندی‌های پروژه","لینک‌های مرجع","زمان ایده‌آل راه‌اندازی","بودجه تقریبی"],
    placeholders: ["نام شما","نام کسب‌وکار یا محصول","کسب‌وکار، محصول یا خدمت خود را کوتاه توضیح دهید.","مخاطب موردنظر شما چه کسانی هستند؟","مثلاً وب‌سایت ۵ صفحه‌ای، تصاویر محصول، محتوای اینستاگرام، سئو یا اتوماسیون لید...","وب‌سایت، اینستاگرام، نمونه‌ها...","مثلاً ۴ هفته"],
    summaryTitle: "آماده شروع گفتگو هستید؟", back: "بازگشت", next: "ادامه →", open: "باز کردن WhatsApp →", summaryNote: "در این نسخه پاسخ‌ها روی سرور ذخیره نمی‌شوند.", footer: "راهکارهای خلاقانه و دیجیتال"
  }
};

let lang = localStorage.getItem("mantraLang") || "en";
function setText(el, text){ if(el) el.innerHTML = text; }
function applyLanguage(){
  const t=translations[lang];
  document.documentElement.lang=lang; document.documentElement.dir=lang==="fa"?"rtl":"ltr";
  document.getElementById("lang").textContent=lang==="fa"?"EN":"FA";
  const nav=document.querySelectorAll("nav a"); nav.forEach((e,i)=>e.textContent=t.nav[i]);
  document.querySelectorAll(".actions .btn, .hero-actions .btn").forEach(e=>e.textContent=t.start);
  document.querySelector(".hero .eyebrow").textContent=t.heroEyebrow; document.querySelector(".hero .lead").textContent=t.heroLead; document.querySelector(".hero .link").textContent=t.explore;
  const intentSection=document.querySelectorAll(".section")[0]; intentSection.querySelector(".eyebrow").textContent=t.intentEyebrow; intentSection.querySelector("h2").textContent=t.intentTitle;
  document.querySelectorAll(".intent-card").forEach((e,i)=>{e.querySelector("b").textContent=t.intents[i];e.querySelector("span").textContent=t.intentDesc[i]});
  const services=document.getElementById("services"); services.querySelector(".eyebrow").textContent=t.systemEyebrow; services.querySelector(".heading h2").textContent=t.systemTitle;
  document.querySelectorAll(".service").forEach((e,i)=>{e.querySelector("h3").textContent=t.serviceTitles[i];e.querySelector("header p").textContent=t.serviceLeads[i]});
  const process=document.getElementById("process"); process.querySelector(".eyebrow").textContent=t.processEyebrow; process.querySelector(".heading h2").textContent=t.processTitle;
  document.querySelectorAll(".steps div").forEach((e,i)=>{e.querySelector("b").textContent=t.steps[i][0];e.querySelector("p").textContent=t.steps[i][1]});
  const brief=document.getElementById("brief"); brief.querySelector(".eyebrow").textContent=t.briefEyebrow; brief.querySelector(".brief-intro h2").textContent=t.briefTitle; brief.querySelector(".brief-intro>p:nth-of-type(2)").textContent=t.briefLead;
  document.querySelectorAll(".form-step").forEach((e,i)=>{e.querySelector("h3").textContent=t.formTitles[i];e.querySelector("p").textContent=t.formLeads[i]});
  document.querySelectorAll(".choices button").forEach((e,i)=>e.innerHTML=t.choices[i]);
  const labels=document.querySelectorAll("#projectForm label"); labels.forEach((e,i)=>{if(!t.labels[i])return; const field=e.querySelector("input,textarea,select"); e.childNodes[0].textContent=t.labels[i]; if(field && field.placeholder!==undefined && t.placeholders[i]) field.placeholder=t.placeholders[i]});
  document.querySelector("#back").textContent=t.back; document.querySelector("#next").textContent=state.step===5?t.open:t.next;
  document.querySelector(".tiny").textContent=t.summaryNote; document.querySelector("footer span").textContent=t.footer;
  document.title=lang==="fa"?"MANTRA — خلق، راه‌اندازی، رشد":"MANTRA — Create. Launch. Grow.";
  localStorage.setItem("mantraLang",lang);
}

document.getElementById("lang").addEventListener("click",()=>{lang=lang==="en"?"fa":"en";applyLanguage()});

const steps=document.querySelectorAll(".form-step"),next=document.getElementById("next"),back=document.getElementById("back"),bar=document.getElementById("progressBar"),stepNumber=document.getElementById("stepNumber"),summary=document.getElementById("summary");
function collect(){["name","business","about","audience","needs","references","timeline","budget"].forEach(k=>{const e=document.getElementById(k);if(e)state[k]=e.value.trim?e.value.trim():e.value})}
function show(n){state.step=n;steps.forEach(s=>s.classList.toggle("active",+s.dataset.step===n));bar.style.width=n*20+"%";stepNumber.textContent=n;back.style.visibility=n===1?"hidden":"visible";next.textContent=n===5?translations[lang].open:translations[lang].next;if(n===5)buildSummary()}
function valid(n){collect();if(n===1&&!state.goal){alert(lang==="fa"?"لطفاً نتیجه موردنظر پروژه را انتخاب کنید.":"Choose the outcome that best describes your project.");return false}if(n===2&&(!state.name||!state.business||!state.about)){alert(lang==="fa"?"لطفاً نام، کسب‌وکار و توضیح کوتاه را تکمیل کنید.":"Please fill in your name, business and a short description.");return false}if(n===3&&!state.needs){alert(lang==="fa"?"لطفاً نیاز پروژه را توضیح دهید.":"Please describe what you need.");return false}return true}
document.querySelectorAll(".choices button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".choices button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");state.goal=b.dataset.value;setTimeout(()=>show(2),150)}));
next.addEventListener("click",()=>{if(state.step<5){if(valid(state.step))show(state.step+1);return}collect();if(WHATSAPP_NUMBER==="YOUR_WHATSAPP_NUMBER"){alert(lang==="fa"?"ابتدا شماره WhatsApp Business را در script.js وارد کنید.":"Add your WhatsApp Business number in script.js first.");return}const msg=`Hi MANTRA team 👋\n\nI'd like to discuss a project.\n\nPROJECT BRIEF\nName: ${state.name}\nBusiness / Brand: ${state.business}\nPrimary goal: ${state.goal}\n\nBusiness / product:\n${state.about}\n\nTarget audience:\n${state.audience||"Not specified"}\n\nWhat I need:\n${state.needs}\n\nIdeal launch:\n${state.timeline||"Not specified"}\n\nApprox. budget:\n${state.budget}\n\nReference links:\n${state.references||"None"}\n\nI'm ready to discuss the project and next steps.`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener")});
back.addEventListener("click",()=>{if(state.step>1)show(state.step-1)});
function buildSummary(){collect();summary.textContent=`Business: ${state.business}\nGoal: ${state.goal}\nNeeds: ${state.needs}\nAudience: ${state.audience||"Not specified"}\nLaunch: ${state.timeline||"Not specified"}\nBudget: ${state.budget}`}
document.querySelectorAll(".intent-card").forEach(c=>c.addEventListener("click",()=>document.getElementById(c.dataset.target).scrollIntoView({behavior:"smooth",block:"start"})));
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.08});document.querySelectorAll(".reveal").forEach(e=>observer.observe(e));
applyLanguage(); show(1);
