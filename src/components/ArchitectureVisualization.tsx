import React, { useState } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area
} from "recharts";
import { 
  TrendingUp, 
  BarChart3, 
  PieChart as PieIcon, 
  Cpu, 
  Clock, 
  Layers, 
  Info,
  ChevronDown,
  Activity
} from "lucide-react";
import { AppBlueprint } from "../types";

interface ArchitectureVisualizationProps {
  blueprint: AppBlueprint;
  isFa: boolean;
}

export default function ArchitectureVisualization({ blueprint, isFa }: ArchitectureVisualizationProps) {
  const [activeTab, setActiveTab] = useState<"summary" | "complexity" | "density" | "effort">("summary");

  // 1. Process Feature Complexity Distribution
  const complexityCounts = blueprint.coreFeatures.reduce(
    (acc, feat) => {
      const comp = feat.complexity || "Medium";
      acc[comp] = (acc[comp] || 0) + 1;
      return acc;
    },
    { Low: 0, Medium: 0, High: 0 } as Record<string, number>
  );

  const complexityData = [
    { 
      name: isFa ? "سبک (Low)" : "Low Complexity", 
      value: complexityCounts.Low,
      color: "#3b82f6" // blue-500
    },
    { 
      name: isFa ? "متوسط (Medium)" : "Medium Complexity", 
      value: complexityCounts.Medium,
      color: "#f59e0b" // amber-500
    },
    { 
      name: isFa ? "سنگین (High)" : "High Complexity", 
      value: complexityCounts.High,
      color: "#ef4444" // red-500
    }
  ].filter(item => item.value > 0);

  // 2. Process Component Density per Screen
  const screenDensityData = blueprint.screens.map(screen => ({
    name: isFa ? screen.nameFa : screen.nameEn,
    "اجزا و کامپوننت‌ها": screen.components.length,
    componentsCount: screen.components.length
  }));

  // 3. Process Estimated Effort mapping (Low: 8h, Medium: 24h, High: 48h)
  const getEffortHours = (complexity: string): number => {
    switch (complexity) {
      case "Low": return 8;
      case "Medium": return 24;
      case "High": return 48;
      default: return 16;
    }
  };

  const effortData = blueprint.coreFeatures.map(feat => {
    const hours = getEffortHours(feat.complexity);
    return {
      feature: isFa ? feat.titleFa : feat.titleEn,
      "ساعت کاری (Hours)": hours,
      hours: hours,
      complexity: feat.complexity
    };
  });

  // Calculations for KPI Cards
  const totalFeatures = blueprint.coreFeatures.length;
  const totalScreens = blueprint.screens.length;
  const totalComponents = blueprint.screens.reduce((sum, s) => sum + s.components.length, 0);
  const avgComponentsPerScreen = totalScreens > 0 ? (totalComponents / totalScreens).toFixed(1) : "0";
  const totalEstimatedHours = effortData.reduce((sum, item) => sum + item.hours, 0);

  // Determine overall complexity
  let primaryComplexity = "Medium";
  if (complexityCounts.High > complexityCounts.Medium && complexityCounts.High > complexityCounts.Low) {
    primaryComplexity = "High";
  } else if (complexityCounts.Low > complexityCounts.Medium && complexityCounts.Low > complexityCounts.High) {
    primaryComplexity = "Low";
  }

  const complexityLabel = {
    Low: { fa: "ساده و چابک", en: "Agile & Lightweight", color: "text-blue-500 bg-blue-50 border-blue-100" },
    Medium: { fa: "متوسط و مقیاس‌پذیر", en: "Balanced & Scalable", color: "text-amber-500 bg-amber-50 border-amber-100" },
    High: { fa: "پیچیده و سازمانی", en: "Complex & Enterprise", color: "text-red-500 bg-red-50 border-red-100" }
  }[primaryComplexity as "Low" | "Medium" | "High"] || { fa: "متوسط", en: "Balanced", color: "text-amber-500 bg-amber-50 border-amber-100" };

  return (
    <div id="architecture-analytics" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
      
      {/* Tab/Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-50 pb-4">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-500 animate-pulse" />
            {isFa ? "تحلیل و تصویرسازی معماری پروژه" : "Project Architecture & Metrics Visualization"}
          </h3>
          <p className="text-xxs text-slate-400">
            {isFa 
              ? "بررسی و تصویرسازی هوشمند حجم کار، ساختار صفحات و سختی فنی ماژول‌ها با نمودارهای تعاملی."
              : "Visualize project scope, interface density, and technical complexity using dynamic analytical graphs."}
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-50 rounded-xl border border-slate-100">
          <button
            onClick={() => setActiveTab("summary")}
            className={`px-3 py-1.5 rounded-lg text-xxs font-extrabold transition-all ${
              activeTab === "summary"
                ? "bg-white text-indigo-600 shadow-sm border border-slate-200/50"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {isFa ? "خلاصه متریک‌ها" : "KPI Summary"}
          </button>
          <button
            onClick={() => setActiveTab("complexity")}
            className={`px-3 py-1.5 rounded-lg text-xxs font-extrabold transition-all ${
              activeTab === "complexity"
                ? "bg-white text-indigo-600 shadow-sm border border-slate-200/50"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {isFa ? "توزیع سختی فنی" : "Complexity"}
          </button>
          <button
            onClick={() => setActiveTab("density")}
            className={`px-3 py-1.5 rounded-lg text-xxs font-extrabold transition-all ${
              activeTab === "density"
                ? "bg-white text-indigo-600 shadow-sm border border-slate-200/50"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {isFa ? "تراکم اجزای هر صفحه" : "View Density"}
          </button>
          <button
            onClick={() => setActiveTab("effort")}
            className={`px-3 py-1.5 rounded-lg text-xxs font-extrabold transition-all ${
              activeTab === "effort"
                ? "bg-white text-indigo-600 shadow-sm border border-slate-200/50"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {isFa ? "برآورد زمانی ماژول‌ها" : "Effort Mapping"}
          </button>
        </div>
      </div>

      {/* KPI Highlights Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Estimated Development Time Card */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-1.5">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xxs font-bold uppercase tracking-wider">{isFa ? "برآورد زمان کل" : "Total Dev Effort"}</span>
            <Clock className="w-3.5 h-3.5 text-indigo-500" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-slate-800 tracking-tight">{totalEstimatedHours}</span>
            <span className="text-xxs text-slate-500">{isFa ? "ساعت" : "hrs"}</span>
          </div>
          <p className="text-[10px] text-slate-400">
            {isFa ? `تقریباً ${Math.ceil(totalEstimatedHours / 8)} روز کاری دونفره` : `~${Math.ceil(totalEstimatedHours / 8)} full working days`}
          </p>
        </div>

        {/* Feature Complexity Card */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-1.5">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xxs font-bold uppercase tracking-wider">{isFa ? "پیچیدگی فنی غالب" : "Predominant Complexity"}</span>
            <Cpu className="w-3.5 h-3.5 text-indigo-500" />
          </div>
          <div>
            <span className={`text-xs font-extrabold px-2 py-0.5 rounded border inline-block ${complexityLabel.color}`}>
              {isFa ? complexityLabel.fa : complexityLabel.en}
            </span>
          </div>
          <p className="text-[10px] text-slate-400">
            {isFa ? `${complexityCounts.High} قابلیت سنگین، ${complexityCounts.Medium} متوسط` : `${complexityCounts.High} High-intensity, ${complexityCounts.Medium} Medium`}
          </p>
        </div>

        {/* UI Component Count Card */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-1.5">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xxs font-bold uppercase tracking-wider">{isFa ? "کل اجزای بومی" : "UI Component Stock"}</span>
            <Layers className="w-3.5 h-3.5 text-indigo-500" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-slate-800 tracking-tight">{totalComponents}</span>
            <span className="text-xxs text-slate-500">{isFa ? "کامپوننت" : "widgets"}</span>
          </div>
          <p className="text-[10px] text-slate-400">
            {isFa ? `در سطح ${totalScreens} نمای پیشنهادی` : `Spread across ${totalScreens} views`}
          </p>
        </div>

        {/* Screen Density Card */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-1.5">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xxs font-bold uppercase tracking-wider">{isFa ? "تراکم اجزا در هر صفحه" : "Average Density"}</span>
            <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-slate-800 tracking-tight">{avgComponentsPerScreen}</span>
            <span className="text-xxs text-slate-500">{isFa ? "جزء / صفحه" : "components/view"}</span>
          </div>
          <p className="text-[10px] text-slate-400">
            {isFa ? "پیچیدگی تمیز و بهینه فرانت‌اند" : "Optimized responsive UI layout"}
          </p>
        </div>

      </div>

      {/* Main Graph Render Area */}
      <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 min-h-[340px] flex flex-col justify-between">
        
        {/* KPI Tab Content */}
        {activeTab === "summary" && (
          <div className="space-y-4 py-2">
            <div className="flex items-start gap-2.5 bg-indigo-50/50 border border-indigo-100/60 rounded-xl p-4 text-xs text-indigo-950 leading-relaxed">
              <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-extrabold">{isFa ? "بینش‌های معماری نرم‌افزار شما" : "Architectural Highlights & Insights"}</p>
                <p className="text-xxs text-slate-600 leading-normal">
                  {isFa 
                    ? "نمودارهای تعاملی بالا تصویر کاملی از توزیع وظایف و اجزای فنی پروژه به شما می‌دهند. با انتخاب هر تب می‌توانید جنبه‌های خاص ساختار اپلیکیشن خود را با ریزجزئیات تحلیل کنید." 
                    : "The analytics breakdown helps identify development bottleneck risks, optimize frontend-to-backend task sequencing, and review accurate estimates before starting deployment."}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-100 space-y-2">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  {isFa ? "پیشنهاد اولویت‌بندی پیاده‌سازی" : "Recommended Dev Strategy"}
                </h4>
                <p className="text-xxs text-slate-500 leading-relaxed">
                  {isFa 
                    ? `ابتدا روی ${complexityCounts.Low} قابلیت ساده (Low) برای ساخت پایه محوری (MVP) تمرکز کنید. سپس ماژول‌های متوسط را افزوده و در نهایت قابلیت‌های سنگین را بازنویسی کنید.` 
                    : `We recommend prototyping the ${complexityCounts.Low} low-complexity modules first to ship a quick MVP, before integrating the remaining ${complexityCounts.Medium + complexityCounts.High} advanced tasks.`}
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-100 space-y-2">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-indigo-500" />
                  {isFa ? "تحلیل تراکم فرانت‌اند" : "Frontend View Complexity"}
                </h4>
                <p className="text-xxs text-slate-500 leading-relaxed">
                  {isFa
                    ? `صفحات شما میانگین ${avgComponentsPerScreen} کامپوننت بومی دارند. ساختار کلی سبک است و بارگذاری اولیه (LCP) بر روی تمام دستگاه‌های موبایل بسیار سریع انجام خواهد شد.`
                    : `With an average of ${avgComponentsPerScreen} components per screen, this architecture guarantees exceptional load times (LCP/FID) and remains highly modular for React developers.`}
                </p>
              </div>
            </div>
            
            <div className="flex justify-center pt-2">
              <button 
                onClick={() => setActiveTab("complexity")}
                className="text-xxs text-indigo-600 font-extrabold hover:underline flex items-center gap-1"
              >
                <span>{isFa ? "مشاهده نمودارهای تعاملی پیشرفته" : "Browse detailed interactive charts"}</span>
                <ChevronDown className="w-3 h-3 rotate-270" />
              </button>
            </div>
          </div>
        )}

        {/* Complexity Tab Content */}
        {activeTab === "complexity" && (
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="text-xs font-extrabold text-slate-700">
                {isFa ? "سهم قابلیت‌های فنی بر اساس میزان پیچیدگی" : "Feature Complexity Stock Breakdown"}
              </h4>
              <p className="text-[10px] text-slate-400">
                {isFa ? "سختی پیاده‌سازی ماژول‌های ثبت شده" : "Task volume by development difficulty level"}
              </p>
            </div>

            <div className="h-[230px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={complexityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {complexityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "#0f172a", 
                      borderRadius: "8px", 
                      border: "none", 
                      fontSize: "11px",
                      color: "#fff"
                    }} 
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36} 
                    iconType="circle"
                    formatter={(value) => <span className="text-xxs font-bold text-slate-600 font-sans">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Screen Density Tab Content */}
        {activeTab === "density" && (
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="text-xs font-extrabold text-slate-700">
                {isFa ? "مقایسه تعداد اجزا و کامپوننت‌ها در صفحات مختلف" : "UI Component Density per View"}
              </h4>
              <p className="text-[10px] text-slate-400">
                {isFa ? "تعداد قطعات نیازمند کدنویسی در فرانت‌اند" : "Counts of custom sub-widgets per screen"}
              </p>
            </div>

            <div className="h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={screenDensityData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: "#64748b", fontSize: 9 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fill: "#64748b", fontSize: 9 }}
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "#0f172a", 
                      borderRadius: "8px", 
                      border: "none", 
                      fontSize: "11px",
                      color: "#fff"
                    }}
                  />
                  <Bar 
                    dataKey="componentsCount" 
                    name={isFa ? "تعداد کامپوننت‌ها" : "Components Count"} 
                    fill="#6366f1" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Estimated Hours Tab Content */}
        {activeTab === "effort" && (
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="text-xs font-extrabold text-slate-700">
                {isFa ? "برآورد زمان توسعه خالص بر حسب ساعت" : "Estimated Development Effort Mapping"}
              </h4>
              <p className="text-[10px] text-slate-400">
                {isFa ? "مدت زمان مورد نیاز برای توسعه هر ماژول محوری" : "Projected hours calculated by feature intensity scale"}
              </p>
            </div>

            <div className="h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={effortData}
                  margin={{ top: 10, right: 10, left: -25, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="feature" 
                    tick={{ fill: "#64748b", fontSize: 9 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fill: "#64748b", fontSize: 9 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "#0f172a", 
                      borderRadius: "8px", 
                      border: "none", 
                      fontSize: "11px",
                      color: "#fff"
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="hours" 
                    name={isFa ? "برآورد خالص (ساعت)" : "Est. Pure Hours"} 
                    stroke="#4f46e5" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorHours)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
