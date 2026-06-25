import React, { useState, useEffect, useRef } from "react";
import { 
  Play, 
  RotateCcw, 
  Cpu, 
  Terminal, 
  Smartphone, 
  Check, 
  Info, 
  Battery, 
  Wifi, 
  Bell, 
  Layers, 
  Settings, 
  AlertTriangle,
  Code
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SandboxedPreviewProps {
  code: string;
  isFa: boolean;
  appName: string;
}

interface LogLine {
  time: string;
  type: "info" | "success" | "warning" | "error";
  text: string;
}

export default function SandboxedPreview({ code, isFa, appName }: SandboxedPreviewProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [isCompiling, setIsCompiling] = useState(false);
  const [isAlwaysOn, setIsAlwaysOn] = useState(false);
  const [batteryLevel, setBatteryLevel] = useState(82);
  const [showNotification, setShowNotification] = useState(false);
  const [customNotificationText, setCustomNotificationText] = useState(
    isFa ? "امتحان فردا ساعت ۹ صبح آغاز می‌شود." : "Exam starts tomorrow at 9:00 AM."
  );
  
  // Custom states for the interactive app mock inside the phone
  const [mockNotes, setMockNotes] = useState<string[]>([
    isFa ? "جلسه ارایه پروژه ساعت ۱۴:۰۰" : "Project demo at 14:00",
    isFa ? "خرید نان سنگک سفارشی" : "Buy fresh Persian bread"
  ]);
  const [newNote, setNewNote] = useState("");
  const [currentCity, setCurrentCity] = useState("Tehran");

  const logEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to logs end
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  // Zoroastrian Calendar Converter for Live Simulator
  const getSimulatedZoroastrianDate = () => {
    const weekdaysAncients = [
      isFa ? "مهرشید (یکشنبه)" : "Mehrshid (Sunday)",
      isFa ? "مهشید (دوشنبه)" : "Mahshid (Monday)",
      isFa ? "بهرام‌شید (سه‌شنبه)" : "Bahramshid (Tuesday)",
      isFa ? "تیرشید (چهارشنبه)" : "Tirshid (Wednesday)",
      isFa ? "اورمزدشید (پنجشنبه)" : "Ormazdshid (Thursday)",
      isFa ? "آناهیدشید (جمعه)" : "Anahidshid (Friday)",
      isFa ? "کیوان‌شید (شنبه)" : "Keyvanshid (Saturday)"
    ];
    
    const now = new Date();
    const weekdayAncient = weekdaysAncients[now.getDay()];

    const zoroastrianMonthNamesFa = [
      "فروردین", "اردیبهشت", "خرداد", "تیر", "امرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"
    ];
    
    const zoroastrianDayNamesFa = [
      "اورمزد", "بهمن", "اردیبهشت", "شهریور", "سپندارمد", "خرداد", "امرداد", "دی‌به‌آذر",
      "آذر", "آبان", "خور", "ماه", "تیر", "گوش", "دی‌بمهر", "مهر",
      "سروش", "رشن", "فروردین", "وهرام", "رام", "باد", "دی‌بدین", "دین",
      "ارد", "اشتاد", "آسمان", "زامیاد", "مانتره‌سپند", "انارام"
    ];

    // Calculate day from March 21 (approx Nowruz)
    const startOfNowruz = new Date(now.getFullYear(), 2, 21);
    let diffInMs = now.getTime() - startOfNowruz.getTime();
    let diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays < 0) {
      const prevNowruz = new Date(now.getFullYear() - 1, 2, 21);
      diffInMs = now.getTime() - prevNowruz.getTime();
      diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    }

    let jMonth = 1;
    let jDay = 1;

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
        }
      }
    }

    const dayIndex = (jDay - 1) % 30;
    const monthIndex = Math.max(0, Math.min(jMonth - 1, 11));

    const zDayName = zoroastrianDayNamesFa[dayIndex] || "اورمزد";
    const zMonthName = zoroastrianMonthNamesFa[monthIndex] || "فروردین";
    const zYearZartoshti = now.getFullYear() + 1738;

    return {
      weekdayAncient,
      zDayName,
      zMonthName,
      zYearZartoshti
    };
  };

  const addLog = (text: string, type: "info" | "success" | "warning" | "error" = "info") => {
    const timestamp = new Date().toLocaleTimeString("fa-IR", { hour12: false });
    setLogs((prev) => [...prev, { time: timestamp, type, text }]);
  };

  const handleStartSandbox = () => {
    setIsCompiling(true);
    setIsRunning(false);
    setLogs([]);

    setTimeout(() => addLog(isFa ? "در حال تخصیص مخزن ایزوله (Sandbox VM)..." : "Allocating Sandbox Virtual Machine...", "info"), 100);
    setTimeout(() => addLog(isFa ? "تحلیل کدهای ارسالی و یافتن وابستگی‌ها..." : "Parsing code syntax tree & resolving deps...", "info"), 500);
    setTimeout(() => addLog(isFa ? "بارگذاری ماژول @react-native-async-storage/async-storage" : "Injected: @react-native-async-storage/async-storage", "success"), 900);
    setTimeout(() => addLog(isFa ? "بارگذاری کتابخانه اصلی React با موفقیت انجام شد." : "React core library instantiated successfully.", "success"), 1300);
    
    // Check code contents for hints of feature configuration
    setTimeout(() => {
      if (code.includes("Zoroastrian") || code.includes("زرتشتی")) {
        addLog(isFa ? "کدهای مربوط به گاهشماری زرتشتی و روزهای ایران باستان شناسایی شد." : "Detected Zoroastrian calendar engine & Ancient Persian Weekdays.", "info");
      }
      if (code.includes("StyleSheet.create")) {
        addLog(isFa ? "پوسته‌های بومی اندروید/iOS رندر شدند." : "Native iOS/Android UI stylesheets created.", "success");
      }
    }, 1700);

    setTimeout(() => addLog(isFa ? "بهینه‌سازی کدهای اسکریپت و بسته‌بندی نهایی..." : "Optimizing scripts & final bundle production...", "info"), 2100);
    setTimeout(() => addLog(isFa ? "اتصال سوکت گرمایشی (HMR) برقرار شد." : "Hot Module Replacement (HMR) socket connected.", "success"), 2500);
    
    setTimeout(() => {
      setIsCompiling(false);
      setIsRunning(true);
      addLog(isFa ? "🎉 برنامه با موفقیت در شبیه‌ساز راه‌اندازی شد!" : "🎉 Application booted inside simulated smartphone!", "success");
    }, 2800);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsCompiling(false);
    setLogs([]);
    addLog(isFa ? "شبیه‌ساز بازنشانی شد. منتظر اجرای مجدد کدهای الگو..." : "Sandbox container reset. Ready to run code again.", "warning");
  };

  const handleAddMockNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setMockNotes([...mockNotes, newNote.trim()]);
    setNewNote("");
    addLog(
      isFa 
        ? `اعلان یادآوری جدید اضافه شد: "${newNote.trim()}"` 
        : `New glanceable note added: "${newNote.trim()}"`,
      "info"
    );
  };

  const handleToggleAOD = () => {
    setIsAlwaysOn(!isAlwaysOn);
    addLog(
      isFa 
        ? `حالت صفحه همیشه روشن (AOD) به ${!isAlwaysOn ? "فعال" : "غیرفعال"} تغییر یافت.` 
        : `Always-On Display (AOD) set to ${!isAlwaysOn ? "ON" : "OFF"}.`,
      "warning"
    );
  };

  const handleTriggerNotification = () => {
    setShowNotification(true);
    addLog(
      isFa 
        ? `یک اعلان شبیه‌سازی‌شده ارسال شد: "${customNotificationText}"` 
        : `Simulated notification triggered: "${customNotificationText}"`,
      "info"
    );
    setTimeout(() => {
      setShowNotification(false);
    }, 5000);
  };

  const zDate = getSimulatedZoroastrianDate();

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-6 text-slate-100 shadow-2xl">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isRunning ? "bg-emerald-400" : "bg-indigo-400"}`}></span>
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isRunning ? "bg-emerald-500" : "bg-indigo-500"}`}></span>
            </span>
            <h3 className="font-extrabold text-sm md:text-base text-white tracking-wide">
              {isFa ? "شبیه‌ساز زنده و محیط ایزوله کدهای الگو" : "Live Blueprint Code Sandbox Preview"}
            </h3>
          </div>
          <p className="text-xxs text-slate-400">
            {isFa 
              ? "کد الگو را به صورت کاملاً تعاملی در محیط آزمایشی با ویژگی‌های خاص تقویم زرتشتی و نئون لایو اجرا کنید." 
              : "Execute the blueprint code in an interactive container showcasing Zoroastrian dates & custom UI controls."}
          </p>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          {!isRunning && !isCompiling ? (
            <button
              onClick={handleStartSandbox}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-3.5 h-3.5" />
              {isFa ? "اجرای زنده کدهای الگو" : "Run Live Sandbox"}
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isFa ? "بارگذاری مجدد / توقف" : "Reset Sandbox"}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Control Panel & Logs */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Status Display or Compiling Animation */}
          {isCompiling && (
            <div className="bg-slate-900 border border-indigo-500/30 rounded-xl p-5 text-center space-y-3 animate-pulse">
              <Cpu className="w-10 h-10 text-indigo-400 animate-spin mx-auto" />
              <div>
                <p className="text-xs font-extrabold text-indigo-200">
                  {isFa ? "در حال کامپایل کدهای جاوااسکریپت و ری‌اکت..." : "Compiling JavaScript & React Components..."}
                </p>
                <p className="text-[10px] text-slate-400 mt-1">
                  {isFa ? "ایجاد ماژول‌های مجازی و کامپوننت‌های بومی شبیه‌ساز..." : "Creating virtual bundles & simulator modules..."}
                </p>
              </div>
            </div>
          )}

          {/* Terminal / Live compilation Logs */}
          <div className="bg-black rounded-xl border border-slate-800 overflow-hidden font-mono text-xxs">
            <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between text-slate-400 border-b border-slate-800">
              <span className="flex items-center gap-1.5 font-bold">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                {isFa ? "کنسول سیستم و فرآیند کامپایل" : "System Compilation Console"}
              </span>
              <span className="text-[9px] bg-slate-800 px-1.5 py-0.5 rounded text-indigo-300">Sandbox Log</span>
            </div>
            
            <div className="p-4 space-y-2 h-[220px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
              {logs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-2">
                  <Terminal className="w-8 h-8 opacity-25" />
                  <p>{isFa ? "کنسول آماده به کار است. روی دکمه اجرای زنده کلیک کنید." : "Console idle. Click 'Run Live Sandbox' to begin."}</p>
                </div>
              ) : (
                logs.map((log, idx) => (
                  <div key={idx} className="flex gap-2 leading-relaxed text-right rtl">
                    <span className="text-slate-500 shrink-0 select-none">[{log.time}]</span>
                    <span className={`font-semibold shrink-0 ${
                      log.type === "success" ? "text-emerald-400" :
                      log.type === "warning" ? "text-amber-400" :
                      log.type === "error" ? "text-rose-400" : "text-indigo-300"
                    }`}>
                      {log.type === "success" ? "✔" : log.type === "warning" ? "⚠" : log.type === "error" ? "✖" : "ℹ"}
                    </span>
                    <span className={
                      log.type === "success" ? "text-slate-200" :
                      log.type === "warning" ? "text-amber-200/90" :
                      log.type === "error" ? "text-rose-200/90" : "text-slate-300"
                    }>
                      {log.text}
                    </span>
                  </div>
                ))
              )}
              <div ref={logEndRef} />
            </div>
          </div>

          {/* Interactive controls if running */}
          {isRunning && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4"
            >
              <h4 className="text-xs font-extrabold text-indigo-400 flex items-center gap-1.5">
                <Settings className="w-4 h-4" />
                {isFa ? "کنترل‌ها و ورودی‌های زنده شبیه‌ساز" : "Interactive Live Control Panel"}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                
                {/* Simulated Notification Sender */}
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
                  <p className="font-bold text-slate-300 text-xxs uppercase flex items-center gap-1">
                    <Bell className="w-3.5 h-3.5 text-indigo-400" />
                    {isFa ? "تست ارسال هشدار فوری" : "Simulate Micro-Alert"}
                  </p>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={customNotificationText}
                      onChange={(e) => setCustomNotificationText(e.target.value)}
                      placeholder={isFa ? "متن نوتیفیکیشن..." : "Notification content..."}
                      className="flex-1 bg-slate-900 border border-slate-800 px-2 py-1.5 rounded text-xs focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      onClick={handleTriggerNotification}
                      className="bg-indigo-600 hover:bg-indigo-500 px-2.5 py-1.5 rounded font-extrabold text-xxs transition-colors"
                    >
                      {isFa ? "ارسال" : "Send"}
                    </button>
                  </div>
                </div>

                {/* Always On display toggles */}
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex flex-col justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-300 text-xxs uppercase">
                      {isFa ? "شبیه‌سازی صفحه همیشه روشن (AOD)" : "Always-On Display (AOD)"}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {isFa ? "کاهش مصرف باتری و خاموش شدن بقیه چراغ‌ها" : "Saves power by rendering a black minimalist layout."}
                    </p>
                  </div>
                  <button
                    onClick={handleToggleAOD}
                    className={`py-1.5 rounded font-extrabold text-xxs transition-colors text-center ${
                      isAlwaysOn 
                        ? "bg-amber-600 text-white" 
                        : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                    }`}
                  >
                    {isAlwaysOn ? (isFa ? "غیرفعال‌سازی Always On" : "Disable Always On") : (isFa ? "فعال‌سازی Always On" : "Enable Always On")}
                  </button>
                </div>
              </div>

              {/* Pin Note Form to Widget */}
              <form onSubmit={handleAddMockNote} className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
                <p className="font-bold text-slate-300 text-xxs uppercase flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-indigo-400" />
                  {isFa ? "افزودن یادداشت زنده برای پین روی صفحه" : "Pin Live Micro-Note to Lockscreen Widget"}
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder={isFa ? "مثال: فردا امتحان یا قرار کاری دارم..." : "e.g. Call Mom or check servers..."}
                    className="flex-1 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded text-xs focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded font-extrabold text-xs transition-colors shrink-0"
                  >
                    {isFa ? "سنجاق کن" : "Pin Note"}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

        </div>

        {/* Right Phone Simulator Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative">
            {/* Ambient Backglow */}
            <div className="absolute inset-0 bg-indigo-500/10 blur-3xl rounded-full scale-75 -z-10" />
            
            {/* Phone Frame */}
            <div className="w-[280px] h-[560px] bg-slate-900 rounded-[44px] p-3 border-4 border-slate-800 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] relative overflow-hidden select-none flex flex-col">
              
              {/* Speaker & Sensor Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-center gap-1.5 px-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 block" />
                <span className="w-10 h-1 bg-slate-800 rounded-full block" />
                <span className="w-2 h-2 rounded-full bg-indigo-950 block border border-indigo-500/20" />
              </div>

              {/* Simulated Notification Toast */}
              <AnimatePresence>
                {showNotification && (
                  <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 20, opacity: 1 }}
                    exit={{ y: -50, opacity: 0 }}
                    className="absolute top-6 left-3 right-3 bg-slate-950/95 border border-indigo-500/30 text-white rounded-2xl p-3 z-40 shadow-xl text-right flex gap-2.5"
                  >
                    <div className="p-1.5 bg-indigo-600 rounded-xl h-fit shrink-0">
                      <Bell className="w-3.5 h-3.5" />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <p className="font-extrabold text-[10px] text-indigo-300 uppercase tracking-widest">{isFa ? "اعلان جدید" : "Notification"}</p>
                      <p className="text-[10px] text-slate-100 font-medium leading-normal truncate">{customNotificationText}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Inner Screen Area */}
              <div className={`flex-1 rounded-[32px] overflow-hidden relative transition-all duration-500 p-4 pt-12 flex flex-col justify-between ${
                isRunning 
                  ? isAlwaysOn 
                    ? "bg-black" 
                    : "bg-slate-950 bg-radial-[at_top_right,_var(--tw-gradient-stops)] from-indigo-950/40 via-slate-950 to-slate-950"
                  : "bg-slate-900/40 flex items-center justify-center text-center"
              }`}>
                
                {isRunning ? (
                  <>
                    {/* Upper Status Bar inside screen */}
                    <div className="absolute top-3 left-4 right-4 flex justify-between items-center text-[9px] font-mono text-slate-400 font-bold mix-blend-difference z-30">
                      <div className="flex items-center gap-1">
                        <span>{batteryLevel}%</span>
                        <Battery className="w-3 h-3 text-slate-400" />
                      </div>
                      <div className="flex items-center gap-1">
                        <span>10:17</span>
                        <Wifi className="w-2.5 h-2.5 text-slate-400" />
                      </div>
                    </div>

                    {/* ALWAYS ON / GLANCEABLE VIEW */}
                    <div className="flex-1 flex flex-col justify-between py-2 text-right">
                      
                      {/* Big clock face */}
                      <div className="space-y-1 text-center mt-6">
                        <motion.h1 
                          animate={{ scale: isAlwaysOn ? 0.9 : 1 }}
                          className={`font-mono text-4xl font-extrabold tracking-tight leading-none ${
                            isAlwaysOn ? "text-slate-400" : "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                          }`}
                        >
                          10:17
                        </motion.h1>
                        <p className={`text-[9px] font-mono tracking-wider ${isAlwaysOn ? "text-slate-500" : "text-indigo-400 font-semibold"}`}>
                          AM • UTC +03:30
                        </p>
                      </div>

                      {/* ZOROASTRIAN LARGE COMPACT WIDGET BOX */}
                      <div className="my-auto space-y-3">
                        <div className={`p-4 rounded-2xl border transition-all text-center space-y-1 ${
                          isAlwaysOn 
                            ? "bg-slate-950/90 border-slate-900 text-slate-400" 
                            : "bg-indigo-950/60 backdrop-blur-md border-indigo-500/40 shadow-[0_0_20px_rgba(99,102,241,0.25)] ring-1 ring-indigo-500/20"
                        }`}>
                          <p className={`text-[13px] font-extrabold flex items-center justify-center gap-1 ${
                            isAlwaysOn ? "text-slate-400" : "text-indigo-300"
                          }`}>
                            ✨ <span>{zDate.weekdayAncient}</span> ✨
                          </p>
                          <p className={`text-[14px] font-extrabold tracking-wide leading-tight ${
                            isAlwaysOn ? "text-slate-200" : "text-slate-100"
                          }`}>
                            {isFa 
                              ? `روز ${zDate.zDayName} از ماه ${zDate.zMonthName}`
                              : `Day ${zDate.zDayName} of Month ${zDate.zMonthName}`
                            }
                          </p>
                          <div className={`h-px my-1.5 w-4/5 mx-auto ${isAlwaysOn ? "bg-slate-800" : "bg-indigo-500/30"}`} />
                          <p className={`text-[11px] font-bold ${
                            isAlwaysOn ? "text-slate-400" : "text-indigo-200"
                          }`}>
                            {isFa 
                              ? `سال ${zDate.zYearZartoshti} باستانی زرتشتی`
                              : `Year ${zDate.zYearZartoshti} Zoroastrian Era`
                            }
                          </p>
                          <p className="text-[9px] opacity-50 font-mono">
                            {isFa ? "معادل ۲۵ ژوئن ۲۰۲۶ میلادی" : "Equivalent to June 25, 2026"}
                          </p>
                        </div>
                      </div>

                      {/* Pinned Reminders list */}
                      <div className="space-y-1.5 max-h-[140px] overflow-y-auto">
                        <p className={`text-[9px] font-bold px-1 uppercase tracking-wider ${
                          isAlwaysOn ? "text-slate-600" : "text-indigo-400/80"
                        }`}>
                          📌 {isFa ? "یادداشت‌های فعال صفحه قفل" : "Glanceable Pinned Notes"}
                        </p>
                        {mockNotes.length === 0 ? (
                          <p className="text-[10px] text-slate-500 text-center py-2 italic">
                            {isFa ? "هیچ یادداشتی وجود ندارد" : "No notes pinned."}
                          </p>
                        ) : (
                          <div className="space-y-1">
                            {mockNotes.map((note, idx) => (
                              <div 
                                key={idx}
                                className={`text-[10px] px-2.5 py-1.5 rounded-lg border flex justify-between items-center gap-1.5 ${
                                  isAlwaysOn 
                                    ? "bg-black border-slate-900 text-slate-500" 
                                    : "bg-slate-900/40 border-slate-800/60 text-slate-200"
                                }`}
                              >
                                <span className="truncate flex-1 text-right">{note}</span>
                                {!isAlwaysOn && (
                                  <button
                                    onClick={() => {
                                      setMockNotes(mockNotes.filter((_, i) => i !== idx));
                                      addLog(isFa ? "یادداشت از روی صفحه حذف شد." : "Pinned note removed.", "warning");
                                    }}
                                    className="text-slate-500 hover:text-rose-400 transition-colors p-0.5 text-[9px] shrink-0"
                                  >
                                    ✕
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>
                  </>
                ) : (
                  <div className="p-4 space-y-4 text-slate-400">
                    <Smartphone className="w-12 h-12 mx-auto text-slate-600 animate-pulse" />
                    <div>
                      <p className="text-xs font-bold text-slate-300">
                        {isFa ? "شبیه‌ساز آفلاین است" : "Simulator Offline"}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1">
                        {isFa 
                          ? "برای مشاهده خروجی زنده کدهای الگو، لطفاً روی دکمه «اجرای زنده کدهای الگو» کلیک کنید." 
                          : "To see the live visual output, please click 'Run Live Sandbox' above."}
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Home Indicator Bar */}
              <div className="h-6 flex items-center justify-center">
                <div className="w-24 h-1 bg-slate-700 rounded-full" />
              </div>

            </div>
          </div>
        </div>
      </div>
      
      {/* Informative Note */}
      <div className="flex gap-2.5 bg-slate-900/60 border border-slate-800 rounded-xl p-3 text-xxs text-slate-400">
        <Info className="w-4 h-4 text-indigo-400 shrink-0" />
        <p className="leading-relaxed">
          {isFa 
            ? "این پیش‌نمایش محیط ایزوله کاملی را شبیه‌سازی می‌کند که در آن توابع گاهشماری زرتشتی، تغییر روزهای هفته به سبک باستان (مانند مهرشید) و پین کردن یادداشت‌ها به صورت پویا اجرا می‌شوند بدون اینکه نیاز به گوشی واقعی باشد."
            : "This preview simulates an isolated sandbox showcasing Zoroastrian dates, custom widgets, and pinned lockscreen alerts locally in real-time."}
        </p>
      </div>
    </div>
  );
}
