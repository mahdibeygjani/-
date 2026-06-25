import React, { useState, useEffect } from "react";
import { 
  CheckSquare, Plus, Trash2, Calendar, Award, DollarSign, 
  TrendingUp, ArrowDownRight, ArrowUpRight, FileText, Sparkles, 
  Tag, Brain, Dumbbell, Flame, Heart, RefreshCw, Layers,
  Clock, Sun, Moon, MapPin, CloudSun, Smartphone, Eye, EyeOff, Compass, Settings
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PrototypesProps {
  type: "todo" | "finance" | "notebook" | "fitness" | "lockscreen";
  isFa: boolean;
}

export default function Prototypes({ type, isFa }: PrototypesProps) {
  // --- TODO PROTOTYPE STATE & COMPONENT ---
  const [todos, setTodos] = useState([
    { id: 1, text: isFa ? "طراحی اولیه دیتابیس" : "Database initial schema design", completed: true, category: isFa ? "توسعه" : "Dev", priority: "High" },
    { id: 2, text: isFa ? "پیاده‌سازی بخش احراز هویت کاربران" : "Implement User Authentication", completed: false, category: isFa ? "امنیت" : "Security", priority: "High" },
    { id: 3, text: isFa ? "افزودن انیمیشن‌های زیبای لودینگ" : "Add responsive loading transitions", completed: false, category: isFa ? "طراحی" : "UI/UX", priority: "Medium" },
  ]);
  const [newTodoText, setNewTodoText] = useState("");
  const [todoCat, setTodoCat] = useState(isFa ? "توسعه" : "Dev");
  const [todoPriority, setTodoPriority] = useState("Medium");

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: newTodoText,
        completed: false,
        category: todoCat,
        priority: todoPriority,
      },
    ]);
    setNewTodoText("");
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const completedCount = todos.filter(t => t.completed).length;
  const progressPercent = todos.length ? Math.round((completedCount / todos.length) * 100) : 0;

  // --- FINANCE PROTOTYPE STATE & COMPONENT ---
  const [transactions, setTransactions] = useState([
    { id: 1, desc: isFa ? "فروش پکیج نرم‌افزار" : "SaaS Subscription Sale", amount: 1500, type: "income", date: "1405/04/01" },
    { id: 2, desc: isFa ? "خرید اشتراک سرور ابری" : "Cloud hosting subscription", amount: -120, type: "expense", date: "1405/04/02" },
    { id: 3, desc: isFa ? "حق‌الزحمه طراحی گرافیک" : "Figma Design Contractor", amount: -450, type: "expense", date: "1405/04/04" },
  ]);
  const [newTxDesc, setNewTxDesc] = useState("");
  const [newTxAmount, setNewTxAmount] = useState("");
  const [newTxType, setNewTxType] = useState("expense");

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTxDesc.trim() || !newTxAmount) return;
    const amt = Math.abs(parseFloat(newTxAmount)) * (newTxType === "expense" ? -1 : 1);
    setTransactions([
      {
        id: Date.now(),
        desc: newTxDesc,
        amount: amt,
        type: newTxType,
        date: isFa ? "1405/04/05" : "2026-06-25",
      },
      ...transactions,
    ]);
    setNewTxDesc("");
    setNewTxAmount("");
  };

  const totalIncome = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = Math.abs(transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0));
  const netBalance = totalIncome - totalExpense;

  // --- NOTEBOOK PROTOTYPE STATE & COMPONENT ---
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: isFa ? "جلسه بازخورد طراحی" : "Design Critique Session",
      content: isFa 
        ? "تیم طراحی تاکید کرد که فاصله بین کارت‌ها باید افزایش یابد. رنگ پس‌زمینه تیره طرفداران بیشتری دارد و انیمیشن انتقال صفحات باید نرم‌تر شود."
        : "The design team emphasized increasing card padding. Dark mode theme was highly preferred, and route transition animations should be smoother.",
      summary: isFa 
        ? "تمرکز روی بهبود تجربه کاربری، بهینه‌سازی تم تاریک و نرم‌تر کردن انتقال المان‌ها."
        : "Focus on improving UX, optimizing dark theme, and smoothing overall transitions.",
      tags: ["UI", "Design", "Feedback"],
      isAnalyzing: false
    }
  ]);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [activeNoteId, setActiveNoteId] = useState<number | null>(1);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    
    setIsAiProcessing(true);
    // Simulate AI processing
    setTimeout(() => {
      const generatedTags = noteContent.split(" ")
        .filter(w => w.length > 4)
        .slice(0, 3)
        .map(w => w.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ""));

      const summaryFa = `خلاصه خودکار: تمرکز روی ایده "${noteTitle}" با رویکرد توسعه سریع و خلاقانه.`;
      const summaryEn = `AI Summary: Focused analysis of "${noteTitle}" with structural planning and modular development.`;

      const newNote = {
        id: Date.now(),
        title: noteTitle,
        content: noteContent,
        summary: isFa ? summaryFa : summaryEn,
        tags: generatedTags.length ? generatedTags : ["General", "AI-Generated"],
        isAnalyzing: false
      };

      setNotes([newNote, ...notes]);
      setActiveNoteId(newNote.id);
      setNoteTitle("");
      setNoteContent("");
      setIsAiProcessing(false);
    }, 1500);
  };

  const activeNote = notes.find(n => n.id === activeNoteId);

  // --- FITNESS PROTOTYPE STATE & COMPONENT ---
  const [activities, setActivities] = useState([
    { id: 1, name: isFa ? "دویدن صبحگاهی" : "Morning Run", duration: 30, calories: 350, type: "Cardio" },
    { id: 2, name: isFa ? "تمرینات قدرتی (سینه و سرشانه)" : "Strength (Chest & Shoulders)", duration: 45, calories: 280, type: "Strength" },
    { id: 3, name: isFa ? "حرکات کششی و یوگا" : "Yoga and Stretching", duration: 15, calories: 80, type: "Flexibility" }
  ]);
  const [actName, setActName] = useState("");
  const [actDuration, setActDuration] = useState("");
  const [actType, setActType] = useState("Cardio");

  const addActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actName.trim() || !actDuration) return;
    const dur = parseInt(actDuration);
    let calMultiplier = 5;
    if (actType === "Cardio") calMultiplier = 11;
    else if (actType === "Strength") calMultiplier = 7;
    const cal = dur * calMultiplier;

    setActivities([
      ...activities,
      {
        id: Date.now(),
        name: actName,
        duration: dur,
        calories: cal,
        type: actType
      }
    ]);
    setActName("");
    setActDuration("");
  };

  const totalCalories = activities.reduce((sum, a) => sum + a.calories, 0);
  const totalDuration = activities.reduce((sum, a) => sum + a.duration, 0);

  // --- LOCKSCREEN WIDGET PROTOTYPE (THE MAIN ADDITION FOR USER INTENT) ---
  const [currentCity, setCurrentCity] = useState("Tehran");
  const [lockscreenDateType, setLockscreenDateType] = useState<"Shamsi" | "Both" | "Zoroastrian">("Zoroastrian");
  const [lockscreenStyle, setLockscreenStyle] = useState<"Neon" | "Minimal" | "Classic">("Neon");
  const [lockscreenReminders, setLockscreenReminders] = useState([
    { id: 1, text: isFa ? "امتحان ریاضی ساعت ۱۰ صبح" : "Math Exam at 10:00 AM", active: true },
    { id: 2, text: isFa ? "قرص‌های صبگاهی فراموش نشود" : "Take morning vitamins", active: true },
    { id: 3, text: isFa ? "بررسی کارهای هفتگی فریلنس" : "Review freelance weekly scope", active: false }
  ]);
  const [newReminderText, setNewReminderText] = useState("");
  const [showAlwaysOn, setShowAlwaysOn] = useState(false);

  // Zoroastrian Calendar Converter
  const getZoroastrianDate = (gregorianDate: Date) => {
    const weekdaysAncients = [
      isFa ? "مهرشید" : "Mehrshid", // Sunday
      isFa ? "مهشید" : "Mahshid", // Monday
      isFa ? "بهرام‌شید" : "Bahramshid", // Tuesday
      isFa ? "تیرشید" : "Tirshid", // Wednesday
      isFa ? "اورمزدشید" : "Ormazdshid", // Thursday
      isFa ? "آناهیدشید" : "Anahidshid", // Friday
      isFa ? "کیوان‌شید" : "Keyvanshid" // Saturday
    ];
    
    const weekdayAncient = weekdaysAncients[gregorianDate.getDay()];

    const zoroastrianMonthNamesFa = [
      "فروردین", "اردیبهشت", "خرداد", "تیر", "امرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"
    ];
    const zoroastrianMonthNamesEn = [
      "Fravardin", "Ardwahisht", "Haurvatat", "Tishtar", "Ameretat", "Shahrevar", "Mithra", "Anahita", "Atar", "Dae", "Vohu Manah", "Spenta Armaiti"
    ];
    
    const zoroastrianDayNamesFa = [
      "اورمزد", "بهمن", "اردیبهشت", "شهریور", "سپندارمد", "خرداد", "امرداد", "دی‌به‌آذر",
      "آذر", "آبان", "خور", "ماه", "تیر", "گوش", "دی‌بمهر", "مهر",
      "سروش", "رشن", "فروردین", "وهرام", "رام", "باد", "دی‌بدین", "دین",
      "ارد", "اشتاد", "آسمان", "زامیاد", "مانتره‌سپند", "انارام"
    ];

    const zoroastrianDayNamesEn = [
      "Hormuzd", "Bahman", "Ardibehesht", "Shahrivar", "Spandarmad", "Khordad", "Amordad", "Dey-be-Azar",
      "Azar", "Aban", "Khorshid", "Mah", "Tir", "Gush", "Dey-be-Mehr", "Mehr",
      "Soroush", "Rashn", "Farvardin", "Bahram", "Ram", "Bad", "Dey-be-Din", "Din",
      "Ard", "Ashtad", "Asman", "Zamyad", "Manthraspand", "Anaram"
    ];

    const gathaNamesFa = [
      "اهنود", "اشتود", "سپنتمد", "وهوخشتر", "وهشتویش"
    ];
    const gathaNamesEn = [
      "Ahunavad", "Ushtavad", "Spentasvand", "Vohukhshathra", "Vahishtoisht"
    ];

    // Calculate day from March 21 (approximate start of Nowruz)
    const startOfNowruz = new Date(gregorianDate.getFullYear(), 2, 21);
    let diffInMs = gregorianDate.getTime() - startOfNowruz.getTime();
    let diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays < 0) {
      const prevNowruz = new Date(gregorianDate.getFullYear() - 1, 2, 21);
      diffInMs = gregorianDate.getTime() - prevNowruz.getTime();
      diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    }

    let jMonth = 1;
    let jDay = 1;
    let isGatha = false;
    let gathaIndex = 0;

    if (diffInDays < 186) {
      jMonth = Math.floor(diffInDays / 31) + 1;
      jDay = (diffInDays % 31) + 1;
    } else if (diffInDays < 365) {
      const postSixDays = diffInDays - 186;
      if (postSixDays < 150) {
        jMonth = Math.floor(postSixDays / 30) + 7;
        jDay = (postSixDays % 30) + 1;
      } else {
        const esfandDays = postSixDays - 150;
        if (esfandDays < 30) {
          jMonth = 12;
          jDay = esfandDays + 1;
        } else {
          isGatha = true;
          gathaIndex = Math.min(esfandDays - 30, 4);
        }
      }
    } else {
      isGatha = true;
      gathaIndex = 4;
    }

    const dayIndex = (jDay - 1) % 30;
    const monthIndex = jMonth - 1;

    const zDayName = isGatha 
      ? (isFa ? gathaNamesFa[gathaIndex] : gathaNamesEn[gathaIndex])
      : (isFa ? zoroastrianDayNamesFa[dayIndex] : zoroastrianDayNamesEn[dayIndex]);

    const zMonthName = isFa ? zoroastrianMonthNamesFa[monthIndex] : zoroastrianMonthNamesEn[monthIndex];
    const zYearZartoshti = gregorianDate.getFullYear() + 1738;
    const zYearYazdegirdi = gregorianDate.getFullYear() - 631;

    return {
      weekdayAncient,
      zDayName,
      zMonthName,
      zYearZartoshti,
      zYearYazdegirdi,
      isGatha,
      fullZoroastrianDate: isFa 
        ? `${weekdayAncient} • روز ${zDayName} از ماه ${zMonthName} سال ${zYearZartoshti} باستانی زرتشتی`
        : `${weekdayAncient} • Day ${zDayName} of Month ${zMonthName}, ${zYearZartoshti} Ancient Era`
    };
  };

  // Time dynamic updating
  const [timeStr, setTimeStr] = useState("08:52");
  const [secStr, setSecStr] = useState("25");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, "0");
      const mins = String(now.getMinutes()).padStart(2, "0");
      const secs = String(now.getSeconds()).padStart(2, "0");
      setTimeStr(`${hrs}:${mins}`);
      setSecStr(secs);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleReminder = (id: number) => {
    setLockscreenReminders(lockscreenReminders.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  const deleteReminder = (id: number) => {
    setLockscreenReminders(lockscreenReminders.filter(r => r.id !== id));
  };

  const addReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReminderText.trim()) return;
    setLockscreenReminders([
      ...lockscreenReminders,
      {
        id: Date.now(),
        text: newReminderText,
        active: true
      }
    ]);
    setNewReminderText("");
  };

  // Weather lookup Mock
  const weatherMockData: any = {
    Tehran: { temp: "۲۸°C", desc: isFa ? "آفتابی" : "Sunny", prayerTimes: { fajr: "۰۳:۱۲", dhuhr: "۱۳:۰۸", maghrib: "۲۰:۲۴" } },
    Toronto: { temp: "۲۲°C", desc: isFa ? "نیمه ابری" : "Partly Cloudy", prayerTimes: { fajr: "۰۴:۰۱", dhuhr: "۱۳:۳۲", maghrib: "۲۱:۰۳" } },
    Hamburg: { temp: "۱۹°C", desc: isFa ? "بارانی ملایم" : "Light Rain", prayerTimes: { fajr: "۰۳:۴۵", dhuhr: "۱۳:۲۲", maghrib: "۲۱:۴۸" } }
  };

  const selectedWeather = weatherMockData[currentCity] || weatherMockData.Tehran;

  return (
    <div className="w-full">
      {/* 0. LOCKSCREEN PROTOTYPE INTERFACE */}
      {type === "lockscreen" && (
        <div id="lockscreen-prototype-container" className="glass-panel p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-50 pb-4">
            <div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-full inline-block mb-1.5 uppercase tracking-wider">
                {isFa ? "شبیه‌ساز زنده صفحه قفل" : "Interactive Live Lock Screen"}
              </span>
              <h3 className="text-xl font-bold text-slate-800">
                {isFa ? "کارگاه شخصی‌سازی قفل‌نمای هوشمند" : "Ambient Lockscreen Configurator"}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {isFa 
                  ? "بدست آوردن اطلاعات حیاتی بدون زحمت و نیاز به باز کردن گوشی!" 
                  : "Effortlessly glance at critical Persian context without unlocking your phone!"}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowAlwaysOn(!showAlwaysOn)}
                className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                  showAlwaysOn 
                    ? "bg-slate-850 text-yellow-400 border border-slate-700" 
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {showAlwaysOn ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                <span>{isFa ? (showAlwaysOn ? "نمای معمولی" : "حالت همیشه روشن (AOD)") : (showAlwaysOn ? "Normal Lockscreen" : "Always-On Display (AOD)")}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Beautiful interactive iPhone-style mock lockscreen */}
            <div className="lg:col-span-6 flex justify-center">
              <div 
                className={`w-[290px] h-[550px] rounded-[40px] border-[8px] border-slate-800 shadow-2xl relative overflow-hidden flex flex-col justify-between p-6 transition-all duration-500 ${
                  showAlwaysOn 
                    ? "bg-black text-slate-400" 
                    : "bg-gradient-to-b from-indigo-950 via-slate-900 to-indigo-950 text-white"
                }`}
              >
                {/* Speaker pill notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full flex items-center justify-center z-20">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2" />
                  <span className="w-8 h-1 bg-slate-900 rounded-full" />
                </div>

                {/* Always On ambient lock screen screen visual */}
                <div className="w-full text-center mt-6 space-y-4">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center text-[10px] opacity-75 font-mono px-2">
                    <span className="font-semibold">{currentCity}</span>
                    <div className="flex items-center gap-1">
                      <span>LTE</span>
                      <span className="w-4 h-2 border border-current rounded-xs inline-block relative">
                        <span className="absolute top-0.5 left-0.5 bottom-0.5 right-0.5 bg-current rounded-2xs" />
                      </span>
                    </div>
                  </div>

                  {/* Main Lock screen visual contents */}
                  <div className="space-y-1">
                    {/* Time */}
                    <div className="relative inline-block">
                      <h4 className={`text-4.5xl font-extrabold tracking-tight font-mono transition-all ${
                        lockscreenStyle === "Neon" 
                          ? "text-indigo-400 drop-shadow-[0_0_10px_rgba(129,140,248,0.7)]" 
                          : lockscreenStyle === "Minimal" 
                          ? "text-white font-light" 
                          : "text-amber-100 font-serif"
                      }`}>
                        {timeStr}
                        <span className="text-xs opacity-60 ml-1 font-normal font-sans">{secStr}</span>
                      </h4>
                    </div>

                    {/* Date Block (Persian Hijri-Shamsi or Zoroastrian) */}
                    <div className="space-y-1.5 px-2">
                      {lockscreenDateType === "Zoroastrian" ? (
                        <div className={`p-3 rounded-2xl border transition-all text-center space-y-1 ${
                          showAlwaysOn 
                            ? "bg-slate-950/60 border-slate-800" 
                            : "bg-indigo-950/50 backdrop-blur-md border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.15)] animate-pulse-subtle"
                        }`}>
                          <p className="text-[13px] font-extrabold text-indigo-300 flex items-center justify-center gap-1.5">
                            ✨ <span>{getZoroastrianDate(new Date()).weekdayAncient}</span> ✨
                          </p>
                          <p className="text-[14px] text-slate-100 font-extrabold tracking-wide leading-tight">
                            {isFa 
                              ? `روز ${getZoroastrianDate(new Date()).zDayName} از ماه ${getZoroastrianDate(new Date()).zMonthName}`
                              : `Day ${getZoroastrianDate(new Date()).zDayName} of Month ${getZoroastrianDate(new Date()).zMonthName}`
                            }
                          </p>
                          <div className="h-px bg-indigo-500/20 my-1 w-4/5 mx-auto" />
                          <p className="text-[11px] text-indigo-200/95 font-semibold leading-relaxed">
                            {isFa 
                              ? `سال ${getZoroastrianDate(new Date()).zYearZartoshti} باستانی زرتشتی`
                              : `Year ${getZoroastrianDate(new Date()).zYearZartoshti} Zoroastrian Era`
                            }
                          </p>
                          <p className="text-[10px] opacity-60 font-mono">
                            {isFa ? "برابر با ۵ تیر ۱۴۰۵ خورشیدی" : "Equivalent to June 25, 2026 Solar"}
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-0.5">
                          <p className="text-xs font-bold text-slate-200">
                            {isFa ? "پنجشنبه، ۵ تیر ۱۴۰۵" : "Thursday, June 25, 2026"}
                          </p>
                          {lockscreenDateType === "Both" && (
                            <p className="text-[10px] opacity-60 font-mono">
                              {isFa ? "۵ محرم ۱۴۴۸ • ۲۵ ژوئن ۲۰۲۶" : "5 Muharram 1448 • 5 Tir 1405"}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Ambient Info Widgets Box (Effortless glance) */}
                  <div className="space-y-2 pt-2">
                    {/* Live Weather Widget */}
                    <div className={`p-2.5 rounded-xl border flex items-center justify-between text-left ${
                      showAlwaysOn 
                        ? "bg-slate-950/40 border-slate-800" 
                        : "bg-white/10 backdrop-blur-md border-white/10"
                    }`}>
                      <div className="flex items-center gap-2">
                        <CloudSun className="w-5 h-5 text-yellow-400" />
                        <div>
                          <p className="text-[10px] opacity-60">{isFa ? "آب و هوا" : "Weather"}</p>
                          <p className="text-xs font-bold">{isFa ? selectedWeather.desc : currentCity}</p>
                        </div>
                      </div>
                      <span className="text-sm font-extrabold font-mono text-indigo-300">{selectedWeather.temp}</span>
                    </div>

                    {/* Lock Screen Reminders / Dynamic Widget */}
                    <div className={`p-2.5 rounded-xl border text-right space-y-1.5 ${
                      showAlwaysOn 
                        ? "bg-slate-950/40 border-slate-800" 
                        : "bg-white/10 backdrop-blur-md border-white/10"
                    }`}>
                      <p className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">
                        📌 {isFa ? "اعلان‌ها و یادآوری‌های زنده" : "Live Glance Reminders"}
                      </p>
                      <div className="space-y-1 max-h-[85px] overflow-y-auto">
                        {lockscreenReminders.filter(r => r.active).map(r => (
                          <div key={r.id} className="bg-black/20 px-2 py-1 rounded text-[10px] truncate flex items-center justify-between text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span className="truncate flex-1 text-right pr-1.5">{r.text}</span>
                          </div>
                        ))}
                        {lockscreenReminders.filter(r => r.active).length === 0 && (
                          <p className="text-[9px] text-slate-500 text-center py-1">{isFa ? "هیچ یادداشتی وجود ندارد" : "No reminders on lockscreen"}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Quick Launch Actions */}
                <div className="flex justify-between items-center text-slate-400 opacity-80 pt-2 border-t border-slate-800/50 mt-4 z-10">
                  <div className="p-2.5 bg-black/40 hover:bg-black/60 rounded-full transition-colors cursor-pointer text-white">
                    <Sun className="w-4 h-4" />
                  </div>
                  <div className="h-1.5 w-24 bg-white/40 rounded-full" />
                  <div className="p-2.5 bg-black/40 hover:bg-black/60 rounded-full transition-colors cursor-pointer text-white">
                    <Clock className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Powerful configurations control board */}
            <div className="lg:col-span-6 space-y-5">
              
              {/* Theme & Style selection */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase">{isFa ? "تنظیمات تم و قلم" : "Styling Preferences"}</h4>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "Neon", fa: "نئون پرنور", en: "Glowing Neon" },
                    { id: "Minimal", fa: "مینیمال ساده", en: "Clean Light" },
                    { id: "Classic", fa: "کلاسیک ایرانی", en: "Classic Iran" }
                  ].map(style => (
                    <button
                      key={style.id}
                      onClick={() => setLockscreenStyle(style.id as any)}
                      className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                        lockscreenStyle === style.id 
                          ? "border-indigo-600 bg-indigo-50/40 text-indigo-700 font-extrabold" 
                          : "border-slate-200 bg-white hover:border-slate-300 text-slate-500"
                      }`}
                    >
                      {isFa ? style.fa : style.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Select (Affects Weather live!) */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase">{isFa ? "موقعیت جغرافیایی و اطلاعات آب و هوا" : "Global Weather Focus"}</h4>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "Tehran", fa: "تهران", en: "Tehran" },
                    { id: "Toronto", fa: "تورنتو (فارسیان کانادا)", en: "Toronto" },
                    { id: "Hamburg", fa: "هامبورگ (فارسیان اروپا)", en: "Hamburg" }
                  ].map(city => (
                    <button
                      key={city.id}
                      onClick={() => setCurrentCity(city.id)}
                      className={`py-1.5 text-xs font-medium rounded-lg border transition-all flex items-center justify-center gap-1 ${
                        currentCity === city.id 
                          ? "border-indigo-600 bg-indigo-50/40 text-indigo-700 font-bold" 
                          : "border-slate-200 bg-white hover:border-slate-300 text-slate-500"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 opacity-60" />
                      <span>{isFa ? city.fa : city.en}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Display Options */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase">{isFa ? "نوع تقویم و تاریخ" : "Calendar Display Options"}</h4>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    onClick={() => setLockscreenDateType("Shamsi")}
                    className={`py-1.5 text-[10px] font-medium rounded-lg border transition-all leading-tight text-center ${
                      lockscreenDateType === "Shamsi" 
                        ? "border-indigo-600 bg-indigo-50/40 text-indigo-700 font-extrabold" 
                        : "border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    {isFa ? "فقط خورشیدی" : "Persian Solar"}
                  </button>
                  <button
                    onClick={() => setLockscreenDateType("Both")}
                    className={`py-1.5 text-[10px] font-medium rounded-lg border transition-all leading-tight text-center ${
                      lockscreenDateType === "Both" 
                        ? "border-indigo-600 bg-indigo-50/40 text-indigo-700 font-extrabold" 
                        : "border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    {isFa ? "سه‌گانه ترکیبی" : "Multi-Hybrid"}
                  </button>
                  <button
                    onClick={() => setLockscreenDateType("Zoroastrian")}
                    className={`py-1.5 text-[10px] font-medium rounded-lg border transition-all leading-tight text-center ${
                      lockscreenDateType === "Zoroastrian" 
                        ? "border-indigo-600 bg-indigo-50/40 text-indigo-700 font-extrabold" 
                        : "border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    {isFa ? "زرتشتی (باستانی)" : "Zoroastrian Era"}
                  </button>
                </div>
              </div>

              {/* Dynamic Lockscreen Reminders Manager */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase">{isFa ? "مدیریت پیام‌های فوری روی صفحه قفل" : "Manage Lockscreen Notes"}</h4>
                
                <form onSubmit={addReminder} className="flex gap-2">
                  <input
                    type="text"
                    value={newReminderText}
                    onChange={(e) => setNewReminderText(e.target.value)}
                    placeholder={isFa ? "مثال: تماس با مهندس بیگی..." : "e.g., Call mom at 5..."}
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 rounded-lg flex items-center justify-center font-bold"
                  >
                    {isFa ? "افزودن" : "Add Widget"}
                  </button>
                </form>

                <div className="space-y-1.5 max-h-[140px] overflow-y-auto">
                  {lockscreenReminders.map(rem => (
                    <div key={rem.id} className="flex items-center justify-between p-2 bg-white border border-slate-100 rounded-lg text-xs">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleReminder(rem.id)}
                          className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${
                            rem.active 
                              ? "bg-indigo-600 border-indigo-600 text-white" 
                              : "border-slate-300"
                          }`}
                        >
                          {rem.active && <CheckSquare className="w-3 h-3" />}
                        </button>
                        <span className={`transition-all ${rem.active ? "text-slate-700 font-semibold" : "text-slate-400 line-through"}`}>
                          {rem.text}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteReminder(rem.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 1. TODO PROTOTYPE INTERFACE */}
      {type === "todo" && (
        <div id="todo-prototype-container" className="glass-panel p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-full inline-block mb-1.5 uppercase tracking-wider">
                {isFa ? "دموی زنده وایرفریم" : "Interactive Live Prototype"}
              </span>
              <h3 className="text-xl font-bold text-slate-800">
                {isFa ? "کارگاه هوشمند مدیریت کارها" : "Task Control Workspace"}
              </h3>
            </div>
            
            {/* Progress indicator */}
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs text-slate-400">{isFa ? "میزان پیشرفت" : "Overall Progress"}</p>
                <p className="text-sm font-semibold text-slate-700">{progressPercent}%</p>
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-slate-100 relative flex items-center justify-center">
                <div 
                  className="absolute inset-0 rounded-full border-4 border-indigo-600 transition-all duration-500" 
                  style={{ clipPath: `polygon(50% 50%, -50% -50%, ${progressPercent >= 25 ? "150%" : "50%"} ${progressPercent >= 25 ? "-50%" : "50%"}, ${progressPercent >= 50 ? "150%" : "50%"} ${progressPercent >= 50 ? "150%" : "50%"}, ${progressPercent >= 75 ? "-50%" : "50%"} ${progressPercent >= 75 ? "150%" : "50%"}, -50% 50%)` }}
                />
                <CheckSquare className="w-5 h-5 text-indigo-600" />
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={addTodo} className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
            <div className="md:col-span-6">
              <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "عنوان کار جدید" : "Task Name"}</label>
              <input
                id="new-todo-input"
                type="text"
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                placeholder={isFa ? "مثال: پیاده‌سازی سرویس بک‌اند" : "e.g., Build Auth APIs"}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "دسته‌بندی" : "Category"}</label>
              <select
                id="todo-category-select"
                value={todoCat}
                onChange={(e) => setTodoCat(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none"
              >
                {isFa ? (
                  <>
                    <option value="توسعه">توسعه</option>
                    <option value="امنیت">امنیت</option>
                    <option value="طراحی">طراحی</option>
                    <option value="عمومی">عمومی</option>
                  </>
                ) : (
                  <>
                    <option value="Dev">Dev</option>
                    <option value="Security">Security</option>
                    <option value="UI/UX">UI/UX</option>
                    <option value="General">General</option>
                  </>
                )}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "اولویت" : "Priority"}</label>
              <select
                id="todo-priority-select"
                value={todoPriority}
                onChange={(e) => setTodoPriority(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none"
              >
                <option value="High">{isFa ? "بالا" : "High"}</option>
                <option value="Medium">{isFa ? "متوسط" : "Medium"}</option>
                <option value="Low">{isFa ? "پایین" : "Low"}</option>
              </select>
            </div>
            <div className="md:col-span-1 flex items-end">
              <button
                id="add-todo-btn"
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg flex items-center justify-center transition-colors shadow-sm"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* List */}
          <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {todos.map((todo) => (
                <motion.div
                  key={todo.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                    todo.completed 
                      ? "bg-slate-50/70 border-slate-100 text-slate-400 line-through" 
                      : "bg-white border-slate-100 shadow-sm text-slate-700 hover:border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <button
                      id={`toggle-todo-${todo.id}`}
                      type="button"
                      onClick={() => toggleTodo(todo.id)}
                      className={`w-5 h-5 rounded flex items-center justify-center border transition-all ${
                        todo.completed 
                          ? "bg-emerald-500 border-emerald-500 text-white" 
                          : "border-slate-300 hover:border-indigo-500 bg-white"
                      }`}
                    >
                      {todo.completed && <CheckSquare className="w-3.5 h-3.5" />}
                    </button>
                    <span className="text-sm font-medium truncate">{todo.text}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full font-medium">
                      {todo.category}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      todo.priority === "High" 
                        ? "bg-red-50 text-red-600" 
                        : todo.priority === "Medium" 
                        ? "bg-amber-50 text-amber-600" 
                        : "bg-blue-50 text-blue-600"
                    }`}>
                      {todo.priority}
                    </span>
                    <button
                      id={`delete-todo-${todo.id}`}
                      onClick={() => deleteTodo(todo.id)}
                      className="text-slate-400 hover:text-red-500 p-1 rounded-md transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {todos.length === 0 && (
              <div className="text-center py-8 text-slate-400 text-sm">
                {isFa ? "لیست کارهای شما خالی است." : "All caught up! No tasks found."}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. FINANCE PROTOTYPE INTERFACE */}
      {type === "finance" && (
        <div id="finance-prototype-container" className="glass-panel p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="mb-6">
            <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-full inline-block mb-1.5 uppercase tracking-wider">
              {isFa ? "دموی زنده وایرفریم" : "Interactive Live Prototype"}
            </span>
            <h3 className="text-xl font-bold text-slate-800">
              {isFa ? "داشبورد مدیریت هزینه‌ها و بودجه" : "Expense & Budget Controller"}
            </h3>
          </div>

          {/* Cards metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs text-slate-500 font-medium">{isFa ? "درآمد کل" : "Total Income"}</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-lg font-bold text-emerald-700 font-mono">${totalIncome.toLocaleString()}</p>
            </div>
            <div className="bg-red-50/50 p-4 rounded-xl border border-red-100">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs text-slate-500 font-medium">{isFa ? "هزینه کل" : "Total Expenses"}</span>
                <ArrowDownRight className="w-4 h-4 text-red-600" />
              </div>
              <p className="text-lg font-bold text-red-700 font-mono">${totalExpense.toLocaleString()}</p>
            </div>
            <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs text-slate-500 font-medium">{isFa ? "موجودی خالص" : "Net Balance"}</span>
                <DollarSign className="w-4 h-4 text-indigo-600" />
              </div>
              <p className="text-lg font-bold text-indigo-700 font-mono">${netBalance.toLocaleString()}</p>
            </div>
          </div>

          {/* Add Tx Form */}
          <form onSubmit={addTransaction} className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
            <div className="md:col-span-5">
              <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "شرح تراکنش" : "Description"}</label>
              <input
                id="new-tx-desc"
                type="text"
                value={newTxDesc}
                onChange={(e) => setNewTxDesc(e.target.value)}
                placeholder={isFa ? "مثال: خرید تجهیزات دفتری" : "e.g., Office Supplies"}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "مبلغ ($)" : "Amount ($)"}</label>
              <input
                id="new-tx-amount"
                type="number"
                value={newTxAmount}
                onChange={(e) => setNewTxAmount(e.target.value)}
                placeholder="100"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none font-mono"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "نوع" : "Type"}</label>
              <select
                id="new-tx-type"
                value={newTxType}
                onChange={(e) => setNewTxType(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none"
              >
                <option value="expense">{isFa ? "برداشت (هزینه)" : "Expense"}</option>
                <option value="income">{isFa ? "واریز (درآمد)" : "Income"}</option>
              </select>
            </div>
            <div className="md:col-span-1 flex items-end">
              <button
                id="add-tx-btn"
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg flex items-center justify-center transition-colors shadow-sm"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* List */}
          <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex justify-between items-center p-3 bg-white border border-slate-100 rounded-xl shadow-xs">
                <div>
                  <p className="text-sm font-semibold text-slate-700">{tx.desc}</p>
                  <p className="text-xxs text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3 h-3" />
                    {tx.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold font-mono ${tx.amount > 0 ? "text-emerald-600" : "text-red-500"}`}>
                    {tx.amount > 0 ? "+" : ""}${tx.amount.toLocaleString()}
                  </p>
                  <span className={`text-xxs px-1.5 py-0.5 rounded-full font-medium inline-block mt-1 ${
                    tx.amount > 0 ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
                  }`}>
                    {tx.amount > 0 ? (isFa ? "درآمد" : "Income") : (isFa ? "هزینه" : "Expense")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. NOTEBOOK PROTOTYPE INTERFACE */}
      {type === "notebook" && (
        <div id="notebook-prototype-container" className="glass-panel p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="mb-5 flex justify-between items-center">
            <div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-600 rounded-full inline-block mb-1.5 uppercase tracking-wider">
                {isFa ? "دموی زنده هوشمند" : "Interactive Smart Demo"}
              </span>
              <h3 className="text-xl font-bold text-slate-800">
                {isFa ? "پیش‌نویس کارگاه یادداشت‌برداری هوشمند" : "AI Notes Lab"}
              </h3>
            </div>
            <Brain className="w-6 h-6 text-amber-500 animate-pulse" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Left Column: Editor */}
            <div className="md:col-span-7 space-y-4">
              <form onSubmit={handleCreateNote} className="space-y-3 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "موضوع یادداشت" : "Note Title"}</label>
                  <input
                    id="new-note-title"
                    type="text"
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    placeholder={isFa ? "مثال: یادداشت جلسه ایده‌پردازی" : "e.g., Project kickoff notes"}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    disabled={isAiProcessing}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "متن اصلی یادداشت" : "Content"}</label>
                  <textarea
                    id="new-note-content"
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder={isFa ? "متن مورد نظر خود را بنویسید تا هوش مصنوعی آن را تگ‌گذاری و خلاصه کند..." : "Write your raw concepts here and watch the simulated AI digest it..."}
                    className="w-full h-24 px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20 resize-none"
                    disabled={isAiProcessing}
                  />
                </div>
                <button
                  id="process-note-btn"
                  type="submit"
                  disabled={isAiProcessing}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 font-semibold transition-colors shadow-sm disabled:opacity-50"
                >
                  {isAiProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      {isFa ? "در حال پردازش هوشمند..." : "Processing AI Insights..."}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      {isFa ? "ذخیره و پردازش هوشمند" : "Save & Extract AI Insights"}
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Column: AI Insights & List */}
            <div className="md:col-span-5 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{isFa ? "یادداشت‌های اخیر" : "Recent Notes"}</p>
                <div className="flex gap-2 overflow-x-auto pb-1.5">
                  {notes.map(n => (
                    <button
                      key={n.id}
                      onClick={() => setActiveNoteId(n.id)}
                      className={`text-xs px-3 py-1.5 rounded-full shrink-0 font-medium transition-all ${
                        activeNoteId === n.id 
                          ? "bg-amber-500 text-white font-bold" 
                          : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                      }`}
                    >
                      {n.title}
                    </button>
                  ))}
                </div>
              </div>

              {activeNote && (
                <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs space-y-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{activeNote.title}</h4>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-3">{activeNote.content}</p>
                  </div>
                  
                  {/* AI Summary Section */}
                  <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-100 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-amber-700">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span className="text-xs font-bold">{isFa ? "خلاصه شده هوشمند" : "AI Core Insight"}</span>
                    </div>
                    <p className="text-xs text-slate-600 italic leading-relaxed">{activeNote.summary}</p>
                  </div>

                  {/* AI Generated Tags */}
                  <div className="flex flex-wrap gap-1">
                    {activeNote.tags.map((tag, idx) => (
                      <span key={idx} className="text-xxs px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md font-mono flex items-center gap-1">
                        <Tag className="w-2.5 h-2.5 text-slate-400" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. FITNESS PROTOTYPE INTERFACE */}
      {type === "fitness" && (
        <div id="fitness-prototype-container" className="glass-panel p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="mb-5 flex justify-between items-center">
            <div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-red-50 text-red-600 rounded-full inline-block mb-1.5 uppercase tracking-wider">
                {isFa ? "دموی زنده وایرفریم" : "Interactive Live Prototype"}
              </span>
              <h3 className="text-xl font-bold text-slate-800">
                {isFa ? "رهگیر تندرستی و مربی ورزشی" : "Pulse Fitness Tracker"}
              </h3>
            </div>
            <div className="flex items-center gap-1 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-bold">
              <Flame className="w-4 h-4 animate-bounce" />
              <span>{isFa ? "۳ روز فعال" : "3 Day Streak"}</span>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="bg-rose-50/40 p-4 rounded-xl border border-rose-100/60 flex items-center gap-3">
              <div className="p-2.5 bg-rose-500 text-white rounded-lg">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-medium">{isFa ? "کالری سوزانده شده" : "Total Burned"}</span>
                <span className="text-lg font-bold text-rose-600 font-mono">{totalCalories} <span className="text-xs">Kcal</span></span>
              </div>
            </div>
            <div className="bg-indigo-50/40 p-4 rounded-xl border border-indigo-100/60 flex items-center gap-3">
              <div className="p-2.5 bg-indigo-500 text-white rounded-lg">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-medium">{isFa ? "کل مدت تمرین" : "Total Active Time"}</span>
                <span className="text-lg font-bold text-indigo-600 font-mono">{totalDuration} <span className="text-xs">Min</span></span>
              </div>
            </div>
          </div>

          {/* Log Form */}
          <form onSubmit={addActivity} className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-5 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
            <div className="md:col-span-5">
              <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "نوع حرکت ورزشی" : "Exercise / Workout"}</label>
              <input
                id="workout-name-input"
                type="text"
                value={actName}
                onChange={(e) => setActName(e.target.value)}
                placeholder={isFa ? "مثال: پیاده‌روی سریع" : "e.g., Quick jog"}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/20"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "مدت زمان (دقیقه)" : "Duration (Min)"}</label>
              <input
                id="workout-duration-input"
                type="number"
                value={actDuration}
                onChange={(e) => setActDuration(e.target.value)}
                placeholder="20"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none font-mono"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-500 mb-1">{isFa ? "دسته‌بندی" : "Type"}</label>
              <select
                id="workout-type-select"
                value={actType}
                onChange={(e) => setActType(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none"
              >
                <option value="Cardio">{isFa ? "هوازی" : "Cardio"}</option>
                <option value="Strength">{isFa ? "قدرتی" : "Strength"}</option>
                <option value="Flexibility">{isFa ? "کششی" : "Flexibility"}</option>
              </select>
            </div>
            <div className="md:col-span-1 flex items-end">
              <button
                id="add-workout-btn"
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg flex items-center justify-center transition-colors shadow-sm"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* List */}
          <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
            {activities.map((act) => (
              <div key={act.id} className="flex justify-between items-center p-3 bg-white border border-slate-100 rounded-xl shadow-xs">
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${
                    act.type === "Cardio" ? "bg-rose-50 text-rose-500" : act.type === "Strength" ? "bg-indigo-50 text-indigo-500" : "bg-emerald-50 text-emerald-500"
                  }`}>
                    <Dumbbell className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{act.name}</p>
                    <p className="text-xxs text-slate-400 font-medium">{act.type}</p>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <p className="text-sm font-bold text-slate-700">{act.duration} Min</p>
                  <p className="text-xxs text-rose-500 font-semibold">~{act.calories} Kcal</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
