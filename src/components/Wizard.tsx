import React, { useState } from "react";
import { 
  CheckSquare, TrendingUp, Notebook, Heart, Sparkles, Code, 
  Users, Database, Layers, ArrowRight, ArrowLeft, RefreshCw, MessageSquare, Layout
} from "lucide-react";
import { PREBUILT_TEMPLATES, PrebuiltTemplate } from "../types";
import { motion } from "motion/react";

interface WizardProps {
  onArchitect: (idea: string, customInputs: any) => void;
  isFa: boolean;
  isLoading: boolean;
}

export default function Wizard({ onArchitect, isFa, isLoading }: WizardProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<PrebuiltTemplate | null>(PREBUILT_TEMPLATES[0]);
  const [customIdea, setCustomIdea] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [appName, setAppName] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [dbPreference, setDbPreference] = useState("Firestore");
  const [scalePreference, setScalePreference] = useState("Single-User");

  // Get icon component based on name
  const getIcon = (name: string) => {
    switch (name) {
      case "Layout": return <Layout className="w-5 h-5" />;
      case "CheckSquare": return <CheckSquare className="w-5 h-5" />;
      case "TrendingUp": return <TrendingUp className="w-5 h-5" />;
      case "Notebook": return <Notebook className="w-5 h-5" />;
      case "Heart": return <Heart className="w-5 h-5" />;
      default: return <Layers className="w-5 h-5" />;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let finalIdea = "";
    if (useCustom) {
      finalIdea = customIdea.trim() || (isFa ? "یک نرم‌افزار خلاقانه جدید" : "A new creative application");
    } else {
      finalIdea = selectedTemplate?.defaultIdea || "";
    }

    const customInputs = {
      appName: appName.trim() || undefined,
      targetAudience: targetAudience.trim() || undefined,
      dbPreference,
      scalePreference,
    };

    onArchitect(finalIdea, customInputs);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Hero Welcome banner */}
      <div className="text-center mb-8">
        <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-2xl mb-4 shadow-sm">
          <Sparkles className="w-8 h-8 animate-pulse" />
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 leading-tight">
          {isFa ? "کارگاه هوشمند طراحی و مهندسی نرم‌افزار" : "AI Software Creator Studio"}
        </h2>
        <p className="text-sm md:text-base text-slate-500 mt-2 max-w-2xl mx-auto">
          {isFa 
            ? "ایده خام خود را وارد کنید، نمونه‌های زنده را تست کنید و بگذارید هوش مصنوعیِ طراح، نقشه راه کامل، دیتابیس و کدهای پایه‌ای شما را خلق کند."
            : "Enter your raw idea, interact with high-fidelity live prototypes, and let our AI Architect map out your roadmap, schemas, and starter code."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Select Concept Type */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-50 pb-3">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold">۱</span>
              {isFa ? "انتخاب ایده یا حوزه نرم‌افزار" : "Select Your Software Genre"}
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setUseCustom(false)}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all ${
                  !useCustom 
                    ? "bg-indigo-600 text-white font-semibold" 
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                }`}
              >
                {isFa ? "پروژه‌های نمونه تعاملی" : "Featured Prototypes"}
              </button>
              <button
                type="button"
                onClick={() => setUseCustom(true)}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all ${
                  useCustom 
                    ? "bg-indigo-600 text-white font-semibold" 
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                }`}
              >
                {isFa ? "ایده اختصاصی من 💡" : "My Custom Concept 💡"}
              </button>
            </div>
          </div>

          {!useCustom ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PREBUILT_TEMPLATES.map((tmpl) => (
                <div
                  key={tmpl.id}
                  onClick={() => setSelectedTemplate(tmpl)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3.5 ${
                    selectedTemplate?.id === tmpl.id
                      ? "border-indigo-600 bg-indigo-50/20 shadow-xs"
                      : "border-slate-100 hover:border-slate-200 bg-white"
                  }`}
                >
                  <div className={`p-2 rounded-lg shrink-0 ${
                    selectedTemplate?.id === tmpl.id ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"
                  }`}>
                    {getIcon(tmpl.iconName)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800">
                      {isFa ? tmpl.titleFa : tmpl.titleEn}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {isFa ? tmpl.descFa : tmpl.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-500 uppercase">
                {isFa ? "توضیح ایده و نحوه کارکرد نرم‌افزار خود" : "Detail your custom software concept"}
              </label>
              <textarea
                id="custom-idea-textarea"
                value={customIdea}
                onChange={(e) => setCustomIdea(e.target.value)}
                placeholder={isFa 
                  ? "مثال: یک برنامه وب برای زمان‌بندی جلسات کاری با تقویم شمسی و هماهنگی خودکار ایمیل‌ها..." 
                  : "e.g., A web platform for visual team planning, displaying real-time calorie tracking with responsive charts..."}
                className="w-full h-32 px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none text-sm leading-relaxed"
                required={useCustom}
              />
            </div>
          )}
        </div>

        {/* Step 2: Custom Parameters */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2 border-b border-slate-50 pb-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold">۲</span>
            {isFa ? "تنظیمات فنی و سلیقه ساخت" : "Technical Configurations"}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* App Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                {isFa ? "نام نرم‌افزار (اختیاری)" : "Preferred App Name (Optional)"}
              </label>
              <input
                id="wizard-app-name"
                type="text"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder={isFa ? "مثال: یادآوری پالس" : "e.g., Pulse Planner"}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                {isFa ? "مخاطب هدف (اختیاری)" : "Target Audience (Optional)"}
              </label>
              <input
                id="wizard-target-audience"
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder={isFa ? "مثال: دانشجویان، طراحان آزاد" : "e.g., Freelance Designers, Busy Parents"}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* DB Preference */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                {isFa ? "پایگاه داده پیشنهادی" : "Database Engine Preference"}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["Firestore", "PostgreSQL", "Local Storage"].map((db) => (
                  <button
                    key={db}
                    type="button"
                    onClick={() => setDbPreference(db)}
                    className={`py-2 text-xs font-medium rounded-xl border transition-all ${
                      dbPreference === db 
                        ? "border-indigo-600 bg-indigo-50/30 text-indigo-700 font-bold" 
                        : "border-slate-200 bg-white hover:border-slate-300 text-slate-500"
                    }`}
                  >
                    {db === "Firestore" && (isFa ? "فایراستور" : "Firestore")}
                    {db === "PostgreSQL" && (isFa ? "پستگرس" : "PostgreSQL")}
                    {db === "Local Storage" && (isFa ? "حافظه مرورگر" : "Local")}
                  </button>
                ))}
              </div>
            </div>

            {/* Scale Preference */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                {isFa ? "نوع عملکرد و تعداد کاربران" : "Scale and Collaboration Mode"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "Single-User", fa: "تک‌کاربره آفلاین", en: "Single User" },
                  { id: "Multi-User", fa: "کاربران متعدد (همگام‌سازی)", en: "Multiplayer" }
                ].map((scale) => (
                  <button
                    key={scale.id}
                    type="button"
                    onClick={() => setScalePreference(scale.id)}
                    className={`py-2 text-xs font-medium rounded-xl border transition-all ${
                      scalePreference === scale.id 
                        ? "border-indigo-600 bg-indigo-50/30 text-indigo-700 font-bold" 
                        : "border-slate-200 bg-white hover:border-slate-300 text-slate-500"
                    }`}
                  >
                    {isFa ? scale.fa : scale.en}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Submit Action Button */}
        <button
          id="architect-submit-btn"
          type="submit"
          disabled={isLoading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-6 rounded-2xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-base disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              {isFa ? "در حال تحلیل و طراحی معماری توسط هوش مصنوعی..." : "Architecting Your Application..."}
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              {isFa ? "خلق نقشه راه و طراحی معماری نرم‌افزار" : "Design My Software Architecture"}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
