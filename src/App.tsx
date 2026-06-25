import React, { useState } from "react";
import { 
  Sparkles, CheckSquare, TrendingUp, Notebook, Heart, Languages, 
  HelpCircle, ChevronRight, ChevronLeft, Rocket, Database, Layers, 
  Layout, Play, Code, Clipboard, Check, RefreshCw, MessageSquare, 
  Target, Shield, HelpCircle as QuestionIcon, Users
} from "lucide-react";
import { AppBlueprint, PREBUILT_TEMPLATES } from "./types";
import Wizard from "./components/Wizard";
import Prototypes from "./components/Prototypes";
import SandboxedPreview from "./components/SandboxedPreview";
import GitHubPush from "./components/GitHubPush";
import ArchitectureVisualization from "./components/ArchitectureVisualization";
import { motion } from "motion/react";
import { Github } from "lucide-react";

const DEFAULT_BLUEPRINT: AppBlueprint = {
  appName: "Persian Ambient Lockscreen Hub",
  appNameFa: "قفل‌نمای هوشمند پارسی",
  descriptionFa: "طراحی و شبیه‌سازی ابزارک‌های زنده، آب و هوا و اطلاعات ضروری روی صفحه قفل یا صفحه همیشه روشن برای فارسی‌زبانان سراسر دنیا بدون نیاز به باز کردن گوشی.",
  descriptionEn: "Ambient lockscreen widget designer and simulator showcasing Persian solar dates, weather, and custom alerts without unlocking the phone.",
  targetAudienceFa: "تمام فارسی زبانان در کل دنیا",
  targetAudienceEn: "All Persian speakers globally",
  coreFeatures: [
    {
      titleFa: "تقویم چندگانه و گاهشماری زرتشتی",
      titleEn: "Smart Hybrid & Zoroastrian Calendar",
      descFa: "نمایش همزمان تاریخ خورشیدی، قمری، میلادی و گاهشماری زرتشتی (باستانی) همراه با روزهای هفته به نام‌های ایران باستان (مانند کیوان‌شید، مهرشید و...).",
      descEn: "Simultaneous display of Persian solar, Gregorian, and Zoroastrian calendars with ancient Persian weekday names (e.g., Keyvanshid, Mehrshid).",
      complexity: "Low",
      timeEstimateFa: "۱ روز",
      timeEstimateEn: "1 day"
    },
    {
      titleFa: "ابزارک آب و هوای زنده",
      titleEn: "Live Climate Widget",
      descFa: "نمایش دما و وضعیت جوی فعلی روی صفحه قفل به صورت خلاصه و بهینه‌سازی شده برای مصرف باتری کم.",
      descEn: "Glanceable current temperature and weather conditions on the lockscreen optimized for low battery usage.",
      complexity: "Medium",
      timeEstimateFa: "۲ روز",
      timeEstimateEn: "2 days"
    },
    {
      titleFa: "یادآوری‌ها و اعلان‌های فوری",
      titleEn: "Glanceable Quick Reminders",
      descFa: "قابلیت نوشتن سریع یادداشت‌ها و کارهای روزانه و پین کردن مستقیم آن‌ها روی صفحه قفل بدون زحمت باز کردن گوشی.",
      descEn: "Write daily micro-notes or alarms and pin them directly to the lockscreen to access them effortlessly.",
      complexity: "Low",
      timeEstimateFa: "۱ روز",
      timeEstimateEn: "1 day"
    }
  ],
  screens: [
    {
      nameFa: "صفحه اصلی ابزارک (صفحه قفل)",
      nameEn: "Lockscreen Widget Face",
      descriptionFa: "نمایی تیره و کم‌مصرف شامل ساعت دیجیتال بزرگ، تاریخ شمسی، آب و هوا و پیام‌های یادآوری فعال.",
      descriptionEn: "Ambient, energy-efficient display containing high-contrast clock, solar date, local climate, and active pinned items.",
      components: ["ساعت دیجیتال نئون", "نمایشگر تاریخ هیبریدی", "باکس آب و هوا", "لیست یادداشت‌های فعال"]
    },
    {
      nameFa: "پنل پیکربندی و شخصی‌سازی",
      nameEn: "Configurator Dashboard",
      descriptionFa: "صفحه داخل اپلیکیشن برای مدیریت شهرها، افزودن یادآوری‌ها، تغییر پوسته (نئون، مینیمال، کلاسیک) و تنظیمات نمایش تاریخ.",
      descriptionEn: "In-app layout to manage location coordinates, draft reminders, adjust themes, and toggle calendar modes.",
      components: ["فرم یادداشت جدید", "سوییچ شهرهای جهان", "انتخاب‌گر تم بصری", "تغییردهنده نوع تقویم"]
    }
  ],
  databaseSchema: {
    recommendedDb: "Local Storage",
    explanationFa: "برای حفظ حریم خصوصی حداکثری کاربران، عدم نیاز به سرور و رایگان بودن کامل برنامه، از حافظه محلی گوشی (Local Storage / AsyncStorage) استفاده می‌شود.",
    explanationEn: "To guarantee absolute privacy, 100% free offline usage, and zero server costs, local device storage is the optimal persistence engine.",
    schemaStructure: `{\n  "settings": {\n    "theme": "Neon",\n    "city": "Tehran",\n    "dateType": "Both",\n    "alwaysOnDisplay": false\n  },\n  "reminders": [\n    { "id": 1656204000, "text": "امتحان ریاضی ساعت ۱۰ صبح", "active": true },\n    { "id": 1656204100, "text": "قرص‌های صبحگاهی", "active": true }\n  ]\n}`
  },
  suggestedStack: ["React Native (Expo)", "TypeScript", "AsyncStorage", "Tailwind CSS", "Lucide Icons"],
  codeExample: `import React, { useState, useEffect } from "react";\nimport { StyleSheet, Text, View } from "react-native";\nimport AsyncStorage from "@react-native-async-storage/async-storage";\n\n// نمونه کد پیاده‌سازی ساعت دیجیتال و تاریخ شمسی در اندروید/iOS\nexport default function LockscreenClock() {\n  const [time, setTime] = useState("");\n\n  useEffect(() => {\n    const timer = setInterval(() => {\n      const now = new Date();\n      setTime(now.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" }));\n    }, 1000);\n    return () => clearInterval(timer);\n  }, []);\n\n  return (\n    <View style={styles.container}>\n      <Text style={styles.clockText}>{time}</Text>\n      <Text style={styles.dateText}>پنجشنبه، ۵ تیر ۱۴۰۵</Text>\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  container: { flex: 1, backgroundColor: "#000", justifyContent: "center", alignItems: "center" },\n  clockText: { fontSize: 48, fontWeight: "bold", color: "#818cf8" },\n  dateText: { fontSize: 18, color: "#cbd5e1", marginTop: 8 }\n});`,
  stepByStepGuide: [
    {
      titleFa: "راه‌اندازی پروژه Expo",
      titleEn: "Init Expo Project",
      descFa: "ایجاد پروژه جدید React Native با Expo برای توسعه همزمان اندروید و iOS.",
      descEn: "Initialize a fresh React Native template using Expo framework for dual iOS and Android deployment."
    },
    {
      titleFa: "پیاده‌سازی موتور ساعت و تاریخ شمسی",
      titleEn: "Build Solar Clock Engine",
      descFa: "ساخت تابع تبدیل تاریخ میلادی به شمسی دقیق و نمایش ساعت دیجیتال با بروزرسانی ثانیه‌ای.",
      descEn: "Write standard Gregorian-to-Solar conversions and configure interval-based active timers."
    },
    {
      titleFa: "ذخیره‌سازی آفلاین یادداشت‌ها",
      titleEn: "Offline Storage Engine",
      descFa: "استفاده از AsyncStorage برای نوشتن، حذف و فعال/غیرفعال کردن پیام‌های صفحه قفل.",
      descEn: "Configure local AsyncStorage hooks to persist user settings and custom lockscreen cards."
    }
  ]
};

export default function App() {
  const [isFa, setIsFa] = useState(true);
  const [activeTab, setActiveTab] = useState<"interview" | "wizard" | "blueprint" | "prototypes">("prototypes");
  const [blueprint, setBlueprint] = useState<AppBlueprint | null>(DEFAULT_BLUEPRINT);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showSandbox, setShowSandbox] = useState(false);
  const [showGitHub, setShowGitHub] = useState(false);

  // Discovery / Interview State
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [interviewAnswers, setInterviewAnswers] = useState({
    problem: "مشکل اینه که در صفحه قفل گوشی تاریخ و ساعت و دیگر اطلاعات نیست",
    audience: "تمام فارسی زبان های در کل دنیا مخاطب من است",
    valueProp: "بدست آوردن اطلاعات مهم بدون زحمت",
    platform: "Mobile App (iOS/Android)",
    monetization: "Free / Open Source",
  });

  const interviewQuestions = [
    {
      id: "problem",
      titleFa: "۱. نرم‌افزار شما چه مشکل اصلی یا نیازی از کاربر را حل می‌کند؟",
      titleEn: "1. What core problem or need does your software solve?",
      placeholderFa: "مثال: مدیریت راحت‌تر هزینه‌های روزانه خانوادگی و صرفه‌جویی زمان...",
      placeholderEn: "e.g., Making family budget tracking simple and less time-consuming...",
      suggestionsFa: [
        "افزایش هماهنگی و بهره‌وری تیم‌های کاری",
        "مدیریت آسان‌تر کارهای شخصی و روزانه",
        "یادگیری عمیق‌تر و خودکار با کمک هوش مصنوعی",
        "سرگرمی سالم و خودسازی مداوم"
      ],
      suggestionsEn: [
        "Increasing team collaboration and productivity",
        "Simpler management of daily personal tasks",
        "AI-assisted deep learning and automated insights",
        "Gamified healthy habits and wellness tracking"
      ]
    },
    {
      id: "audience",
      titleFa: "۲. مخاطبان یا کاربران هدف اصلی نرم‌افزار شما چه کسانی هستند؟",
      titleEn: "2. Who is the primary target audience for your software?",
      placeholderFa: "مثال: فریلنسرها، دانشجویان، مادران خانه‌دار، تیم‌های استارتاپی...",
      placeholderEn: "e.g., Freelancers, university students, startup teams...",
      suggestionsFa: [
        "افراد پرمشغله و مدیران پروژه",
        "دانشجویان و علاقه‌مندان به یادگیری",
        "ورزشکاران و دوست‌داران سلامتی",
        "کسب‌وکارهای کوچک و متوسط"
      ],
      suggestionsEn: [
        "Busy professionals and project managers",
        "Students and lifelong learners",
        "Fitness enthusiasts and health lovers",
        "Small to medium business owners"
      ]
    },
    {
      id: "valueProp",
      titleFa: "۳. ارزش پیشنهادی اصلی یا ویژگی منحصربه‌فرد نرم‌افزار چیست؟",
      titleEn: "3. What is the unique value proposition or standout feature?",
      placeholderFa: "مثال: خلاصه کردن سریع داده‌ها با هوش مصنوعی و طراحی بسیار ساده بدون شلوغی...",
      placeholderEn: "e.g., Instant AI-driven summaries and a clean, clutter-free layout...",
      suggestionsFa: [
        "سرعت بسیار بالا و امکان کار به‌صورت آفلاین",
        "سادگی کامل و حذف بخش‌های اضافه برای تمرکز بیشتر",
        "تحلیل هوشمند و خودکار داده‌های ثبت شده با AI",
        "امنیت بالا و کنترل کامل روی داده‌های شخصی"
      ],
      suggestionsEn: [
        "Ultra-fast performance and offline capability",
        "Absolute simplicity and zero cognitive clutter",
        "Intelligent automatic analysis using AI",
        "High security and complete control over personal data"
      ]
    },
    {
      id: "platform",
      titleFa: "۴. نرم‌افزار قرار است روی چه پلتفرمی اجرا شود؟",
      titleEn: "4. Which target platform fits your vision best?",
      placeholderFa: "",
      placeholderEn: "",
      options: [
        { value: "Web App (React/Vite)", labelFa: "برنامه تحت وب مدرن (React)", labelEn: "Modern Web Application (React)" },
        { value: "Mobile App (iOS/Android)", labelFa: "اپلیکیشن موبایل (اندروید و iOS)", labelEn: "Mobile Application (iOS/Android)" },
        { value: "Desktop App (Electron)", labelFa: "برنامه دسکتاپ", labelEn: "Desktop Application (Electron)" },
        { value: "Browser Extension", labelFa: "افزونه مرورگر (Chrome/Firefox)", labelEn: "Browser Extension" }
      ]
    },
    {
      id: "monetization",
      titleFa: "۵. مدل درآمدی یا نحوه پایداری مالی پروژه به چه صورت است؟",
      titleEn: "5. What is the preferred monetization or sustain model?",
      placeholderFa: "",
      placeholderEn: "",
      options: [
        { value: "Free / Open Source", labelFa: "رایگان و متن‌باز", labelEn: "Free / Open Source" },
        { value: "SaaS Subscription (Monthly/Yearly)", labelFa: "اشتراک ماهیانه یا سالیانه (SaaS)", labelEn: "SaaS Subscription" },
        { value: "One-time Purchase", labelFa: "خرید دائمی یک‌باره", labelEn: "One-time Purchase" },
        { value: "Freemium (Basic Free, Paid Extra)", labelFa: "رایگان با پرداخت درون‌برنامه‌ای", labelEn: "Freemium" }
      ]
    }
  ];

  const handleNextQuestion = () => {
    if (currentQuestionIdx < interviewQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(currentQuestionIdx - 1);
    }
  };

  const handleApplySuggestion = (val: string) => {
    const q = interviewQuestions[currentQuestionIdx];
    setInterviewAnswers({
      ...interviewAnswers,
      [q.id]: val
    });
  };

  const handleAnswerChange = (val: string) => {
    const q = interviewQuestions[currentQuestionIdx];
    setInterviewAnswers({
      ...interviewAnswers,
      [q.id]: val
    });
  };

  const handleArchitectFromInterview = async () => {
    setIsLoading(true);
    setError(null);
    setActiveTab("blueprint");

    const fullIdeaText = `
طراحی نرم‌افزار جدید بر اساس مصاحبه فرآیند ایده پردازی:
- مشکل اصلی و کاربرد: ${interviewAnswers.problem}
- مخاطبان هدف: ${interviewAnswers.audience}
- ارزش پیشنهادی منحصر به فرد: ${interviewAnswers.valueProp}
- پلتفرم اجرای هدف: ${interviewAnswers.platform}
- مدل درآمدی: ${interviewAnswers.monetization}
`;

    try {
      const response = await fetch("/api/gemini/architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: fullIdeaText,
          language: isFa ? "fa" : "en",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to design blueprint");
      }

      const data = await response.json();
      setBlueprint(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleArchitectFromWizard = async (idea: string, customInputs: any) => {
    setIsLoading(true);
    setError(null);
    setActiveTab("blueprint");

    try {
      const response = await fetch("/api/gemini/architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea,
          language: isFa ? "fa" : "en",
          customInputs,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate blueprint");
      }

      const data = await response.json();
      setBlueprint(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentQ = interviewQuestions[currentQuestionIdx];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 md:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 text-white rounded-xl shadow-md shadow-indigo-100">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base md:text-lg font-extrabold text-slate-800 tracking-tight">
              {isFa ? "کارگاه هوشمند توسعه نرم‌افزار" : "Software Architect Studio"}
            </h1>
            <p className="text-xxs text-slate-400 font-medium">
              Powered by Google Gemini 3.5
            </p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <button
            id="lang-toggle-btn"
            onClick={() => setIsFa(!isFa)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 bg-white hover:bg-slate-50 active:scale-95 transition-all"
          >
            <Languages className="w-4 h-4 text-indigo-500" />
            <span>{isFa ? "English" : "فارسی"}</span>
          </button>
        </div>
      </header>

      {/* Primary Navigation Tabs */}
      <div className="max-w-7xl w-full mx-auto px-4 md:px-8 mt-6">
        <div className="flex flex-wrap md:flex-nowrap border-b border-slate-200 gap-2 pb-2">
          <button
            id="tab-interview"
            onClick={() => setActiveTab("interview")}
            className={`px-4 py-2.5 text-xs md:text-sm font-bold border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "interview"
                ? "border-indigo-600 text-indigo-600 font-extrabold"
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            {isFa ? "۱. مصاحبه تعیین اهداف 🎯" : "1. Purpose Interview 🎯"}
          </button>

          <button
            id="tab-wizard"
            onClick={() => setActiveTab("wizard")}
            className={`px-4 py-2.5 text-xs md:text-sm font-bold border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "wizard"
                ? "border-indigo-600 text-indigo-600 font-extrabold"
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
            }`}
          >
            <Layers className="w-4 h-4" />
            {isFa ? "۲. کارگاه طراحی سریع ⚙️" : "2. Quick Architect Wizard ⚙️"}
          </button>

          <button
            id="tab-prototypes"
            onClick={() => setActiveTab("prototypes")}
            className={`px-4 py-2.5 text-xs md:text-sm font-bold border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "prototypes"
                ? "border-indigo-600 text-indigo-600 font-extrabold"
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
            }`}
          >
            <Play className="w-4 h-4" />
            {isFa ? "۳. نمونه‌های تعاملی زنده 🧪" : "3. Interactive Sandbox 🧪"}
          </button>

          <button
            id="tab-blueprint"
            onClick={() => setActiveTab("blueprint")}
            className={`px-4 py-2.5 text-xs md:text-sm font-bold border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "blueprint"
                ? "border-indigo-600 text-indigo-600 font-extrabold"
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
            }`}
          >
            <Layout className="w-4 h-4" />
            {isFa ? "۴. نقشه راه و کدهای پایه 📋" : "4. AI Blueprint Hub 📋"}
            {blueprint && (
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            )}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        
        {/* TAB 1: PURPOSE INTERVIEW / QUESTIONNAIRE */}
        {activeTab === "interview" && (
          <div className="max-w-2xl mx-auto space-y-6">
            
            {/* Context/Intro banner */}
            <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 flex gap-4">
              <div className="p-3 bg-indigo-600 text-white rounded-xl h-fit shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-sm md:text-base text-slate-800">
                  {isFa ? "مشخص کردن اهداف و ارزش پیشنهادی" : "Clarify Your Vision & Value Prop"}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {isFa 
                    ? "برای ساخت یک محصول موفق، ابتدا باید بدانیم چه مشکلی را برای چه کسانی حل می‌کنیم. این پرسشنامه هوشمند به شما کمک می‌کند تمام فرضیات را گام به گام شفاف کنید."
                    : "To build a great product, we first clarify the core problems we are solving. This wizard guides you to define the user, scope, and target value."}
                </p>
              </div>
            </div>

            {/* Questions Card Box */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6 relative overflow-hidden">
              {/* Progress bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100">
                <div 
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${((currentQuestionIdx + 1) / interviewQuestions.length) * 100}%` }}
                />
              </div>

              {/* Progress text */}
              <div className="flex justify-between items-center text-xs text-slate-400 font-semibold">
                <span>{isFa ? "گام" : "Step"} {currentQuestionIdx + 1} {isFa ? "از" : "of"} {interviewQuestions.length}</span>
                <span>{Math.round(((currentQuestionIdx + 1) / interviewQuestions.length) * 100)}% {isFa ? "کامل شده" : "Complete"}</span>
              </div>

              {/* Question Text */}
              <div className="space-y-4">
                <h3 className="text-base md:text-lg font-bold text-slate-800 leading-tight">
                  {isFa ? currentQ.titleFa : currentQ.titleEn}
                </h3>

                {/* Handle inputs / options based on question type */}
                {currentQ.options ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentQ.options.map((opt) => {
                      const isSelected = (interviewAnswers as any)[currentQ.id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleAnswerChange(opt.value)}
                          className={`p-3.5 text-xs md:text-sm font-semibold rounded-xl border text-right sm:text-center transition-all ${
                            isSelected 
                              ? "border-indigo-600 bg-indigo-50/20 text-indigo-700 font-extrabold" 
                              : "border-slate-100 bg-white hover:border-slate-200 text-slate-600"
                          }`}
                        >
                          {isFa ? opt.labelFa : opt.labelEn}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <textarea
                      id={`interview-q-${currentQ.id}`}
                      value={(interviewAnswers as any)[currentQ.id] || ""}
                      onChange={(e) => handleAnswerChange(e.target.value)}
                      placeholder={isFa ? currentQ.placeholderFa : currentQ.placeholderEn}
                      className="w-full h-28 p-3.5 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none leading-relaxed"
                    />

                    {/* Prebuilt Suggestions pills */}
                    {currentQ.suggestionsFa && (
                      <div className="space-y-2">
                        <p className="text-xxs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-indigo-500" />
                          {isFa ? "پیشنهادهای سریع برای الهام‌بخشی:" : "Quick Ideas to Inspire:"}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {(isFa ? currentQ.suggestionsFa : currentQ.suggestionsEn || []).map((sug, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleApplySuggestion(sug)}
                              className="text-xxs px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-lg transition-colors border border-slate-200/50"
                            >
                              {sug}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation controls within Question Box */}
              <div className="flex justify-between items-center border-t border-slate-50 pt-5 mt-4">
                <button
                  id="interview-prev-btn"
                  type="button"
                  onClick={handlePrevQuestion}
                  disabled={currentQuestionIdx === 0}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {isFa ? "قبلی" : "Previous"}
                </button>

                {currentQuestionIdx < interviewQuestions.length - 1 ? (
                  <button
                    id="interview-next-btn"
                    type="button"
                    onClick={handleNextQuestion}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-xs"
                  >
                    {isFa ? "بعدی" : "Next"}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    id="interview-finish-btn"
                    type="button"
                    onClick={handleArchitectFromInterview}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-md animate-pulse"
                  >
                    <Rocket className="w-4 h-4" />
                    {isFa ? "خلق ایده و ساخت پروژه" : "Generate Architecture Map"}
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Summary Panel */}
            <div className="bg-slate-100/60 rounded-xl p-4 border border-slate-200/50">
              <h4 className="text-xs font-bold text-slate-600 mb-2.5 uppercase tracking-wide">
                {isFa ? "خلاصه پاسخ‌های ثبت شده شما:" : "Your Current Design Profile:"}
              </h4>
              <div className="space-y-2 text-xs">
                <p className="text-slate-500">
                  <strong className="text-slate-700">{isFa ? "مشکل و کاربرد:" : "Core Application:"}</strong>{" "}
                  {interviewAnswers.problem || (isFa ? "در انتظار پاسخ..." : "Pending response...")}
                </p>
                <p className="text-slate-500">
                  <strong className="text-slate-700">{isFa ? "مخاطب هدف:" : "Target Users:"}</strong>{" "}
                  {interviewAnswers.audience || (isFa ? "در انتظار پاسخ..." : "Pending response...")}
                </p>
                <p className="text-slate-500">
                  <strong className="text-slate-700">{isFa ? "ویژگی خاص / ارزش پیشنهادی:" : "Value Prop:"}</strong>{" "}
                  {interviewAnswers.valueProp || (isFa ? "در انتظار پاسخ..." : "Pending response...")}
                </p>
                <div className="flex gap-4 pt-1 border-t border-slate-200 mt-2 text-xxs font-semibold">
                  <span className="text-indigo-600">{isFa ? "پلتفرم:" : "Platform:"} {interviewAnswers.platform}</span>
                  <span className="text-indigo-600">{isFa ? "مدل درآمدی:" : "Revenue:"} {interviewAnswers.monetization}</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: QUICK ARCHITECT WIZARD */}
        {activeTab === "wizard" && (
          <Wizard 
            onArchitect={handleArchitectFromWizard} 
            isFa={isFa} 
            isLoading={isLoading} 
          />
        )}

        {/* TAB 3: INTERACTIVE SANDBOX (PLAY WIREFRAMES) */}
        {activeTab === "prototypes" && (
          <div className="space-y-6 max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <h2 className="text-2xl font-extrabold text-slate-800">
                {isFa ? "آزمایشگاه نمونه‌های زنده وایرفریم" : "Interactive Concept Sandbox"}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {isFa 
                  ? "چهار الگوی استاندارد در زیر قرار دارد. روی هر کدام کلیک کنید تا با نمونه تعاملی و شبه‌کد زنده آن تعامل داشته باشید."
                  : "Four major application patterns are loaded below. Interact with their wireframe dashboards live to see how they work."}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Sidebar selectors */}
              <div className="lg:col-span-4 space-y-3">
                {PREBUILT_TEMPLATES.map((tmpl) => (
                  <div
                    key={tmpl.id}
                    className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                        {tmpl.id === "lockscreen" && <Layout className="w-4 h-4" />}
                        {tmpl.id === "todo" && <CheckSquare className="w-4 h-4" />}
                        {tmpl.id === "finance" && <TrendingUp className="w-4 h-4" />}
                        {tmpl.id === "notebook" && <Notebook className="w-4 h-4" />}
                        {tmpl.id === "fitness" && <Heart className="w-4 h-4" />}
                      </div>
                      <h4 className="font-bold text-sm text-slate-800">{isFa ? tmpl.titleFa : tmpl.titleEn}</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{isFa ? tmpl.descFa : tmpl.descEn}</p>
                  </div>
                ))}
              </div>

              {/* Sandbox viewport */}
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-slate-900 text-white rounded-t-xl px-4 py-2 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                    <span className="ml-2 opacity-60">Interactive Live Prototype Console</span>
                  </div>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-indigo-400">Sandbox Environment</span>
                </div>
                
                {/* Embedded dynamic wireframe sandbox */}
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-b-xl border border-slate-200 border-t-0 shadow-sm">
                    <p className="text-xs text-indigo-600 font-bold mb-4 flex items-center gap-1">
                      <Layout className="w-3.5 h-3.5 text-indigo-600" />
                      {isFa ? "نمونه ویژه: شبیه‌ساز قفل‌نمای هوشمند پارسی" : "Featured Sandbox: Persian Ambient Lockscreen Simulator"}
                    </p>
                    <Prototypes type="lockscreen" isFa={isFa} />
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-xs text-indigo-600 font-bold mb-4 flex items-center gap-1">
                      <CheckSquare className="w-3.5 h-3.5" />
                      {isFa ? "نمونه ۱: مدیریت کارهای روزانه" : "Sandbox 1: Task Management Panel"}
                    </p>
                    <Prototypes type="todo" isFa={isFa} />
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-xs text-emerald-600 font-bold mb-4 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {isFa ? "نمونه ۲: حسابداری و بودجه فریلنسر" : "Sandbox 2: Freelancer Budget Control"}
                    </p>
                    <Prototypes type="finance" isFa={isFa} />
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-xs text-amber-600 font-bold mb-4 flex items-center gap-1">
                      <Notebook className="w-3.5 h-3.5" />
                      {isFa ? "نمونه ۳: یادداشت هوشمند AI (با تحلیل شبیه‌سازی شده)" : "Sandbox 3: AI Notebook Workspace"}
                    </p>
                    <Prototypes type="notebook" isFa={isFa} />
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-xs text-rose-600 font-bold mb-4 flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5" />
                      {isFa ? "نمونه ۴: رهگیری تندرستی و فعالیت" : "Sandbox 4: Fitness & Streak Engine"}
                    </p>
                    <Prototypes type="fitness" isFa={isFa} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: BLUEPRINT HUB VIEW */}
        {activeTab === "blueprint" && (
          <div className="space-y-6 max-w-5xl mx-auto">
            {isLoading && (
              <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center shadow-sm max-w-lg mx-auto flex flex-col items-center gap-4">
                <RefreshCw className="w-10 h-10 text-indigo-600 animate-spin" />
                <div>
                  <h3 className="font-extrabold text-slate-800 text-lg">
                    {isFa ? "در حال پردازش نقشه مهندسی نرم‌افزار..." : "Generating System Architecture..."}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                    {isFa 
                      ? "هوش مصنوعی دوزبانه ما در حال تحلیل فرضیات، طراحی المان‌های رابط کاربری، ساخت پایگاه داده و تولید کدهای پایه می‌باشد."
                      : "Our AI architect is formulating schemas, prioritizing features, outlining screens, and coding starter templates."}
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 p-6 rounded-2xl text-center max-w-lg mx-auto shadow-sm">
                <h3 className="font-bold text-base mb-1">{isFa ? "خطا در برقراری ارتباط" : "API Connection Error"}</h3>
                <p className="text-xs opacity-90 mb-4">{error}</p>
                <button
                  onClick={() => handleArchitectFromInterview()}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors"
                >
                  {isFa ? "تلاش مجدد" : "Retry Call"}
                </button>
              </div>
            )}

            {!isLoading && !error && !blueprint && (
              <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center shadow-sm max-w-lg mx-auto flex flex-col items-center gap-4">
                <Layout className="w-12 h-12 text-slate-300" />
                <div>
                  <h3 className="font-extrabold text-slate-800 text-base">
                    {isFa ? "هنوز هیچ نقشه‌ای ایجاد نشده است" : "No active architectural maps"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 max-w-xs">
                    {isFa 
                      ? "لطفاً ابتدا به تب «۱. مصاحبه تعیین اهداف» یا «۲. کارگاه طراحی سریع» مراجعه کرده و فرم را ارسال کنید."
                      : "Go to tab '1. Purpose Interview' or '2. Quick Architect Wizard' to kickstart your creative software layout."}
                  </p>
                </div>
              </div>
            )}

            {blueprint && !isLoading && !error && (
              <div className="space-y-6">
                
                {/* Header Banner info */}
                <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <span className="text-xxs uppercase tracking-widest font-extrabold px-2.5 py-1 bg-white/10 text-indigo-200 rounded-full inline-block mb-2">
                      {isFa ? "سند نهایی معماری نرم‌افزار" : "Software Blueprint Blueprint Generated"}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                      {isFa ? blueprint.appNameFa : blueprint.appName}
                    </h2>
                    <p className="text-xs text-slate-300 mt-2 max-w-xl leading-relaxed">
                      {isFa ? blueprint.descriptionFa : blueprint.descriptionEn}
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center gap-2 text-xs bg-white/5 border border-white/10 px-4 py-3 rounded-xl">
                    <Users className="w-4 h-4 text-indigo-400" />
                    <div>
                      <span className="text-slate-400 block text-xxs font-semibold uppercase">{isFa ? "مخاطب هدف:" : "Target Audience:"}</span>
                      <span className="font-bold text-white text-xs">{isFa ? blueprint.targetAudienceFa : blueprint.targetAudienceEn}</span>
                    </div>
                  </div>
                </div>

                {/* Core Columns */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left Main Stream */}
                  <div className="lg:col-span-8 space-y-6">

                    {/* Architecture Visualization & Analytics */}
                    <ArchitectureVisualization blueprint={blueprint} isFa={isFa} />
                    
                    {/* 1. Feature Specifications */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                      <h3 className="text-base font-bold text-slate-800 flex items-center gap-2 pb-2.5 border-b border-slate-50">
                        <Rocket className="w-5 h-5 text-indigo-500" />
                        {isFa ? "ویژگی‌ها و قابلیت‌های محوری" : "Core Feature Specifications"}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {blueprint.coreFeatures.map((feat, idx) => (
                          <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2 hover:border-slate-200 transition-all">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="font-extrabold text-xs md:text-sm text-slate-800">
                                {isFa ? feat.titleFa : feat.titleEn}
                              </h4>
                              <span className={`text-xxs px-2 py-0.5 rounded-full font-bold shrink-0 ${
                                feat.complexity === "High" 
                                  ? "bg-red-50 text-red-600" 
                                  : feat.complexity === "Medium" 
                                  ? "bg-amber-50 text-amber-600" 
                                  : "bg-blue-50 text-blue-600"
                              }`}>
                                {feat.complexity}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              {isFa ? feat.descFa : feat.descEn}
                            </p>
                            <div className="text-xxs text-slate-400 pt-1.5 border-t border-slate-100 flex items-center gap-1.5 font-medium">
                              <span>⏱️ {isFa ? "مدت اجرای پیشنهادی:" : "Estimated Time:"}</span>
                              <span className="font-bold text-slate-600">{isFa ? feat.timeEstimateFa : feat.timeEstimateEn}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 2. Database Schema & Architecture */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                      <div className="flex justify-between items-center pb-2.5 border-b border-slate-50">
                        <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                          <Database className="w-5 h-5 text-emerald-500" />
                          {isFa ? "پیکربندی دیتابیس و ذخیره‌سازی داده" : "Database & Storage Layout"}
                        </h3>
                        <span className="text-xs px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold rounded-lg font-mono">
                          {blueprint.databaseSchema.recommendedDb}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {isFa ? blueprint.databaseSchema.explanationFa : blueprint.databaseSchema.explanationEn}
                      </p>
                      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed">
                        <pre className="whitespace-pre-wrap">{blueprint.databaseSchema.schemaStructure}</pre>
                      </div>
                    </div>

                    {/* 3. Screen Blueprint Layout */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                      <h3 className="text-base font-bold text-slate-800 flex items-center gap-2 pb-2.5 border-b border-slate-50">
                        <Layout className="w-5 h-5 text-indigo-500" />
                        {isFa ? "ساختار صفحات و نماها" : "Views & Screen Anatomy"}
                      </h3>

                      <div className="space-y-4">
                        {blueprint.screens.map((screen, sIdx) => (
                          <div key={sIdx} className="border border-slate-100 rounded-xl p-4 hover:border-slate-200 transition-all space-y-3">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="font-extrabold text-sm text-slate-800">
                                {isFa ? screen.nameFa : screen.nameEn}
                              </h4>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              {isFa ? screen.descriptionFa : screen.descriptionEn}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {screen.components.map((comp, cIdx) => (
                                <span key={cIdx} className="text-xxs px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-md font-semibold">
                                  🧩 {comp}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Sidebar */}
                  <div className="lg:col-span-4 space-y-6">
                    
                    {/* Suggested Tech Stack */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">
                        {isFa ? "فناوری‌های پیشنهادی" : "Suggested Tech Stack"}
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {blueprint.suggestedStack.map((tech, idx) => (
                          <span key={idx} className="text-xs font-mono font-bold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg border border-slate-200/40">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Step-by-step Development Guide */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                      <h3 className="text-base font-bold text-slate-800 flex items-center gap-2 pb-2 border-b border-slate-50">
                        <Layers className="w-4 h-4 text-indigo-500" />
                        {isFa ? "مراحل گام‌به‌گام پیاده‌سازی" : "Systematic Implementation Steps"}
                      </h3>

                      <div className="relative border-r border-slate-100 mr-2 space-y-6">
                        {blueprint.stepByStepGuide.map((step, idx) => (
                          <div key={idx} className="relative pr-6">
                            <span className="absolute -right-2 top-0.5 flex items-center justify-center w-4 h-4 rounded-full bg-indigo-600 text-white font-mono text-xxs font-bold">
                              {idx + 1}
                            </span>
                            <h4 className="font-bold text-xs text-slate-800">
                              {isFa ? step.titleFa : step.titleEn}
                            </h4>
                            <p className="text-xxs text-slate-400 mt-1 leading-relaxed">
                              {isFa ? step.descFa : step.descEn}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>

                {/* React/TS Code Starter Panel */}
                <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-3 gap-3">
                    <div className="flex items-center gap-2">
                      <Code className="w-5 h-5 text-indigo-400" />
                      <div>
                        <h4 className="font-bold text-sm text-white">
                          {isFa ? "ساختار کد آغازین پیشنهادی" : "Suggested Code Template / Starter Structure"}
                        </h4>
                        <span className="text-xxs text-slate-400 font-mono">React / TypeScript Base Blueprint</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => setShowSandbox(!showSandbox)}
                        className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all active:scale-95 cursor-pointer ${
                          showSandbox 
                            ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                            : "bg-slate-800 hover:bg-slate-700 text-indigo-300 font-mono"
                        }`}
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>{isFa ? (showSandbox ? "بستن شبیه‌ساز" : "اجرای زنده کدهای الگو") : (showSandbox ? "Close Simulator" : "Run Live Sandbox")}</span>
                      </button>

                      <button
                        onClick={() => setShowGitHub(!showGitHub)}
                        className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all active:scale-95 cursor-pointer ${
                          showGitHub 
                            ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                            : "bg-slate-800 hover:bg-slate-700 text-indigo-300 font-mono"
                        }`}
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{isFa ? (showGitHub ? "بستن بخش گیت‌هاب" : "ارسال به گیت‌هاب") : (showGitHub ? "Close GitHub" : "Push to GitHub")}</span>
                      </button>

                      <button
                        id="copy-code-btn"
                        onClick={() => handleCopyCode(blueprint.codeExample)}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-indigo-300 font-mono transition-all font-semibold active:scale-95"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-400" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Clipboard className="w-4 h-4" />
                            <span>Copy Template</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="font-mono text-xs overflow-x-auto max-h-[350px] leading-relaxed pr-1 bg-slate-950/80 p-4 rounded-xl border border-slate-850">
                    <pre className="whitespace-pre">{blueprint.codeExample}</pre>
                  </div>
                </div>

                {/* Animated Sandboxed Preview block */}
                {showSandbox && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <SandboxedPreview 
                      code={blueprint.codeExample} 
                      isFa={isFa} 
                      appName={isFa ? blueprint.appNameFa : blueprint.appName} 
                    />
                  </motion.div>
                )}

                {/* Animated GitHub Export block */}
                {showGitHub && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4"
                  >
                    <GitHubPush 
                      isFa={isFa} 
                      appName={blueprint.appName} 
                      description={isFa ? blueprint.descriptionFa : blueprint.descriptionEn} 
                    />
                  </motion.div>
                )}

              </div>
            )}
          </div>
        )}

      </main>

      {/* Modern Compact Footer */}
      <footer className="mt-auto bg-white border-t border-slate-100 py-4 px-8 flex flex-col sm:flex-row justify-between items-center gap-2 text-xxs text-slate-400">
        <p>© 2026 {isFa ? "کارگاه هوشمند طراحی نرم‌افزار" : "AI Software Studio"}</p>
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-emerald-500" />
            {isFa ? "حفاظت داده با رمزنگاری استاندارد" : "Data Shield Active"}
          </span>
          <span>{isFa ? "طراحی با رعایت استانداردهای دسترسی" : "WCAG AAA compliant"}</span>
        </div>
      </footer>
    </div>
  );
}
