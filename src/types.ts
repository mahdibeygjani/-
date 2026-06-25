export interface CoreFeature {
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  complexity: "Low" | "Medium" | "High";
  timeEstimateFa: string;
  timeEstimateEn: string;
}

export interface AppScreen {
  nameFa: string;
  nameEn: string;
  descriptionFa: string;
  descriptionEn: string;
  components: string[];
}

export interface DatabaseSchema {
  recommendedDb: "Firestore" | "PostgreSQL" | "Local Storage";
  explanationFa: string;
  explanationEn: string;
  schemaStructure: string;
}

export interface StepByStepGuide {
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
}

export interface AppBlueprint {
  appName: string;
  appNameFa: string;
  descriptionFa: string;
  descriptionEn: string;
  targetAudienceFa: string;
  targetAudienceEn: string;
  coreFeatures: CoreFeature[];
  screens: AppScreen[];
  databaseSchema: DatabaseSchema;
  suggestedStack: string[];
  codeExample: string;
  stepByStepGuide: StepByStepGuide[];
}

export interface PrebuiltTemplate {
  id: string;
  titleFa: string;
  titleEn: string;
  iconName: string; // lucide icon name
  descFa: string;
  descEn: string;
  defaultIdea: string;
}

export const PREBUILT_TEMPLATES: PrebuiltTemplate[] = [
  {
    id: "lockscreen",
    titleFa: "قفل‌نمای هوشمند پارسی (Lockscreen Info)",
    titleEn: "Persian Ambient Lockscreen Hub",
    iconName: "Layout",
    descFa: "طراحی ابزارک‌های کاربردی برای نمایش تاریخ شمسی، اوقات شرعی، آب و هوا و اطلاعات ضروری در صفحه قفل.",
    descEn: "Ambient custom lockscreen layouts displaying Persian calendar, custom prayer widgets, daily climate, and reminders.",
    defaultIdea: "یک اپلیکیشن تخصصی موبایل برای طراحی و شخصی‌سازی ابزارک‌های صفحه قفل (Lockscreen widgets) مخصوص کاربران فارسی‌زبان سراسر دنیا. این اپلیکیشن اطلاعات مهم مثل تاریخ شمسی دقیق روز، اوقات شرعی، آب و هوای محلی، نرخ‌های زنده و یادداشت‌های حیاتی کاربر را بدون نیاز به باز کردن قفل گوشی روی صفحه همیشه روشن یا قفل نمایش می‌دهد.",
  },
  {
    id: "todo",
    titleFa: "مدیریت کارهای روزانه",
    titleEn: "Smart Todo Dashboard",
    iconName: "CheckSquare",
    descFa: "یک دستیار قدرتمند برای اولویت‌بندی، دسته‌بندی و رهگیری کارهای روزمره با سیستم امتیازدهی هوشمند.",
    descEn: "A smart task-tracking system to categorize, prioritize, and monitor daily tasks with gamified achievements.",
    defaultIdea: "یک سامانه پیشرفته مدیریت کارها (Todo List) با دسته‌بندی هوشمند، اولویت‌بندی دینامیک، یادآوری و سیستم امتیازدهی جهت افزایش بهره‌وری روزانه.",
  },
  {
    id: "finance",
    titleFa: "رهگیری هزینه‌ها و بودجه",
    titleEn: "Smart Expense & Finance Tracker",
    iconName: "TrendingUp",
    descFa: "یک ابزار بصری برای وارد کردن درآمدها، تحلیل هزینه‌ها با نمودار، و هشدار در صورت عبور از سقف بودجه.",
    descEn: "A visual portal to log income, analyze spending with real-time graphs, and alert on budget limits.",
    defaultIdea: "نرم‌افزار مدیریت هوشمند امور مالی با قابلیت دسته‌بندی خودکار هزینه‌ها، تحلیل با نمودارهای پیشرفته، بودجه‌بندی ماهانه و ارسال هشدارهای هوشمند.",
  },
  {
    id: "notebook",
    titleFa: "یادداشت‌برداری هوشمند با هوش مصنوعی",
    titleEn: "AI-Powered Notes Hub",
    iconName: "Notebook",
    descFa: "یک دفترچه یادداشت مدرن که یادداشت‌های شما را به‌طور خودکار خلاصه، تحلیل و تگ‌گذاری می‌کند.",
    descEn: "A modern rich-text workspace that auto-summarizes, auto-tags, and structures your concepts.",
    defaultIdea: "برنامه یادداشت‌برداری هوشمند با پشتیبانی از مارک‌داون، خلاصه کردن خودکار متون با هوش مصنوعی، تگ‌گذاری معنایی خودکار و جستجوی پیشرفته.",
  },
  {
    id: "fitness",
    titleFa: "سامانه رهگیری تمرین و سلامت",
    titleEn: "Fitness & Habit Tracker",
    iconName: "Heart",
    descFa: "برنامه جامع برای رصد فعالیت‌های ورزشی، رژیم غذایی و اهداف سلامتی با چارت‌های سلامتی روزانه.",
    descEn: "A wholesome diary to track exercises, diet, water intake, and daily health habits with streaks.",
    defaultIdea: "اپلیکیشن رهگیری سلامت و ورزش برای ثبت تمرینات روزانه، کالری‌شماری، یادآور هوشمند آب و نمودارهای تحلیل تندرستی.",
  }
];
