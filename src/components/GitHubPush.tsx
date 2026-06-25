import React, { useState, useEffect } from "react";
import { 
  Github, 
  GitBranch, 
  Check, 
  ExternalLink, 
  Shield, 
  Info, 
  Lock, 
  Unlock, 
  AlertCircle, 
  Loader2,
  Trash2,
  Code
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GitHubPushProps {
  isFa: boolean;
  appName: string;
  description: string;
}

interface GitHubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  name?: string;
}

export default function GitHubPush({ isFa, appName, description }: GitHubPushProps) {
  const [token, setToken] = useState<string>("");
  const [patInput, setPatInput] = useState<string>("");
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [isPushing, setIsPushing] = useState<boolean>(false);
  const [pushLogs, setPushLogs] = useState<string[]>([]);
  const [pushedUrl, setPushedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Form Fields
  const [repoName, setRepoName] = useState<string>("");
  const [repoDescription, setRepoDescription] = useState<string>("");
  const [isPrivate, setIsPrivate] = useState<boolean>(false);

  // Load token from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem("github_token");
    if (savedToken) {
      setToken(savedToken);
      validateToken(savedToken);
    }

    // Generate a clean repository name slug
    const cleanSlug = appName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "") // remove non-alphanumeric except spaces/hyphens
      .replace(/\s+/g, "-") // spaces to hyphens
      .replace(/-+/g, "-"); // merge repeated hyphens
    
    setRepoName(cleanSlug || "my-ambient-lockscreen");
    setRepoDescription(description || "Ambient Persian Lockscreen Hub & Codebase");
  }, [appName, description]);

  // Listen for message from popup (OAuth callback)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin is run.app or localhost
      const origin = event.origin;
      if (!origin.endsWith(".run.app") && !origin.includes("localhost")) {
        return;
      }

      if (event.data?.type === "GITHUB_AUTH_SUCCESS" && event.data?.token) {
        const oauthToken = event.data.token;
        setToken(oauthToken);
        localStorage.setItem("github_token", oauthToken);
        validateToken(oauthToken);
        setError(null);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const validateToken = async (activeToken: string) => {
    setIsValidating(true);
    setError(null);
    try {
      const response = await fetch("/api/github/user", {
        headers: {
          Authorization: `Bearer ${activeToken}`,
        }
      });
      if (!response.ok) {
        throw new Error(isFa ? "توکن نامعتبر است یا منقضی شده است." : "Invalid token or expired session.");
      }
      const data = await response.json();
      setUser(data);
    } catch (err: any) {
      console.error("Token validation error:", err);
      setError(err.message || "Failed to authenticate with GitHub");
      handleLogout();
    } finally {
      setIsValidating(false);
    }
  };

  const handleOAuthConnect = async () => {
    setIsValidating(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/github/url");
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "GitHub Client ID is not configured on this container. Please use a Personal Access Token (PAT) below.");
      }
      const { url } = await response.json();

      // Open OAuth provider directly in popup window
      const authWindow = window.open(
        url,
        "github_oauth_popup",
        "width=600,height=750,status=yes,scrollbars=yes"
      );

      if (!authWindow) {
        throw new Error(isFa ? "پاپ‌آپ مسدود شده است. لطفاً پاپ‌آپ‌ها را برای این سایت فعال کنید." : "Popup blocked. Please allow popups to connect with GitHub.");
      }
    } catch (err: any) {
      setError(err.message || "OAuth initiation failed");
      setIsValidating(false);
    }
  };

  const handlePatConnect = () => {
    if (!patInput.trim()) return;
    const cleanToken = patInput.trim();
    setToken(cleanToken);
    localStorage.setItem("github_token", cleanToken);
    setPatInput("");
    validateToken(cleanToken);
  };

  const handleLogout = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("github_token");
    setPushedUrl(null);
    setPushLogs([]);
  };

  const handlePushCodebase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || isPushing) return;

    setIsPushing(true);
    setPushedUrl(null);
    setError(null);
    setPushLogs([
      isFa ? "🚀 فرآیند اتصال به سرور آغاز شد..." : "🚀 Initiating contact with push proxy server..."
    ]);

    try {
      const response = await fetch("/api/github/push", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          repoName: repoName.trim(),
          description: repoDescription.trim(),
          isPrivate
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to push codebase.");
      }

      // Read log details returned from the server
      if (data.success) {
        setPushLogs(prev => [
          ...prev,
          isFa ? "📁 در حال بررسی فایل‌های منبع..." : "📁 Reviewing workspace files...",
          isFa ? `📦 ایجاد مخزن جدید: ${data.repoFullName}` : `📦 Created repository: ${data.repoFullName}`,
          isFa ? `⚡ متعهد و بارگذاری ${data.filesCommitted} فایل انجام شد.` : `⚡ Committed and uploaded ${data.filesCommitted} files.`,
          isFa ? "🎉 تمامی فایل‌ها با موفقیت به برنچ اصلی (main) ارسال شدند!" : "🎉 Successfully finalized commit & push to branch 'main'!"
        ]);
        setPushedUrl(data.repoUrl);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during repository pushing.");
      setPushLogs(prev => [...prev, `❌ Error: ${err.message}`]);
    } finally {
      setIsPushing(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 text-slate-100 shadow-xl space-y-6">
      
      {/* Title Header */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
        <div className="p-2.5 bg-indigo-950/80 border border-indigo-500/30 text-indigo-400 rounded-xl">
          <Github className="w-5 h-5" />
        </div>
        <div className="space-y-0.5">
          <h3 className="font-extrabold text-sm md:text-base text-white tracking-wide">
            {isFa ? "انتقال خودکار کدهای الگو به گیت‌هاب" : "Push Blueprint Code to GitHub"}
          </h3>
          <p className="text-xxs text-slate-400">
            {isFa 
              ? "مخزن جدید بسازید و تمام فایل‌های این وب‌اپلیکیشن فول‌استک را مستقیماً صادر کنید." 
              : "Instantly create a repository and deploy all full-stack project files."}
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-rose-950/40 border border-rose-500/30 rounded-xl p-3 flex gap-2.5 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {/* Connection Flow Selector */}
      <AnimatePresence mode="wait">
        {!user ? (
          <motion.div 
            key="connect-form"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-5"
          >
            {/* OAuth Connection */}
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-indigo-400" />
                {isFa ? "روش اول: احراز هویت سریع از طریق گیت‌هاب" : "Option A: Fast GitHub OAuth Connection"}
              </h4>
              <p className="text-xxs text-slate-400 leading-normal">
                {isFa 
                  ? "با یک کلیک، برنامه را به اکانت گیت‌هاب خود متصل کنید تا مخزن مستقیماً ساخته شود." 
                  : "Allow secure access with a simple one-click OAuth login pop-up."}
              </p>
              <button
                onClick={handleOAuthConnect}
                disabled={isValidating}
                className="w-full py-2 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-extrabold text-xs transition-all shadow-[0_0_12px_rgba(99,102,241,0.25)] flex items-center justify-center gap-2 cursor-pointer"
              >
                {isValidating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>{isFa ? "در حال تایید اتصال..." : "Connecting..."}</span>
                  </>
                ) : (
                  <>
                    <Github className="w-3.5 h-3.5" />
                    <span>{isFa ? "اتصال از طریق GitHub OAuth" : "Connect with GitHub OAuth"}</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-800"></div>
              <span className="flex-shrink mx-4 text-slate-500 font-mono text-[9px] uppercase tracking-widest">{isFa ? "یا" : "OR"}</span>
              <div className="flex-grow border-t border-slate-800"></div>
            </div>

            {/* PAT Connection */}
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-indigo-400" />
                {isFa ? "روش دوم: اتصال با توکن دسترسی شخصی (PAT)" : "Option B: Use Personal Access Token (PAT)"}
              </h4>
              <p className="text-xxs text-slate-400 leading-normal">
                {isFa 
                  ? "یک توکن گیت‌هاب با دسترسی 'repo' ایجاد کرده و در کادر زیر قرار دهید. (روش ۱۰۰٪ تضمینی بدون نیاز به تنظیمات)" 
                  : "Generate a Classic PAT with 'repo' scope from GitHub Settings, then paste it here."}
              </p>

              <div className="flex gap-2">
                <input
                  type="password"
                  value={patInput}
                  onChange={(e) => setPatInput(e.target.value)}
                  placeholder={isFa ? "توکن شخصی ghp_..." : "GitHub Personal Token ghp_..."}
                  className="flex-1 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs focus:outline-none focus:border-indigo-500"
                />
                <button
                  onClick={handlePatConnect}
                  disabled={!patInput.trim() || isValidating}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white px-4 py-1.5 rounded-xl font-extrabold text-xs transition-colors shrink-0"
                >
                  {isFa ? "تایید" : "Verify"}
                </button>
              </div>

              <div className="flex gap-1.5 text-[10px] text-slate-500">
                <Info className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  {isFa 
                    ? "برای ساخت توکن، به مسیر Settings > Developer settings > Personal access tokens در گیت‌هاب رفته و تیک repo را بزنید." 
                    : "To create, go to settings > Developer settings > Personal access tokens (classic) & select 'repo' scope."}
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="pushed-form"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-5"
          >
            {/* Authenticated Header */}
            <div className="flex items-center justify-between bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
              <div className="flex items-center gap-2.5">
                <img 
                  src={user.avatar_url} 
                  alt={user.login} 
                  className="w-8 h-8 rounded-full border border-indigo-500/20"
                />
                <div className="space-y-0.5">
                  <p className="text-xxs text-emerald-400 font-extrabold flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                    {isFa ? "متصل شد" : "Connected"}
                  </p>
                  <p className="text-xs font-bold text-white font-mono">@{user.login}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-500/30 rounded-lg text-slate-400 hover:text-rose-400 transition-colors"
                title={isFa ? "خروج" : "Logout"}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Pushing Form */}
            {!pushedUrl ? (
              <form onSubmit={handlePushCodebase} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Repo Name */}
                  <div className="space-y-1">
                    <label className="text-xxs font-extrabold text-indigo-400 uppercase tracking-widest block">
                      {isFa ? "نام مخزن گیت‌هاب" : "Repository Name"}
                    </label>
                    <input
                      type="text"
                      required
                      value={repoName}
                      onChange={(e) => setRepoName(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, "-"))}
                      placeholder="my-cool-app"
                      className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded-xl text-xs font-mono focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  {/* Private / Public Toggle */}
                  <div className="space-y-1">
                    <label className="text-xxs font-extrabold text-indigo-400 uppercase tracking-widest block">
                      {isFa ? "نوع دسترسی مخزن" : "Repository Visibility"}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setIsPrivate(false)}
                        className={`py-1.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          !isPrivate 
                            ? "border-indigo-600 bg-indigo-500/10 text-indigo-300" 
                            : "border-slate-800 bg-slate-950 text-slate-500"
                        }`}
                      >
                        <Unlock className="w-3.5 h-3.5" />
                        {isFa ? "عمومی (Public)" : "Public"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPrivate(true)}
                        className={`py-1.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          isPrivate 
                            ? "border-indigo-600 bg-indigo-500/10 text-indigo-300" 
                            : "border-slate-800 bg-slate-950 text-slate-500"
                        }`}
                      >
                        <Lock className="w-3.5 h-3.5" />
                        {isFa ? "خصوصی (Private)" : "Private"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Repo Description */}
                <div className="space-y-1">
                  <label className="text-xxs font-extrabold text-indigo-400 uppercase tracking-widest block">
                    {isFa ? "توضیحات مخزن (اختیاری)" : "Repository Description (Optional)"}
                  </label>
                  <input
                    type="text"
                    value={repoDescription}
                    onChange={(e) => setRepoDescription(e.target.value)}
                    placeholder="Ambient Persian Lockscreen Hub & Codebase"
                    className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Action Trigger Button */}
                <button
                  type="submit"
                  disabled={isPushing}
                  className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-extrabold text-xs rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  {isPushing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>{isFa ? "در حال ساخت مخزن و ارسال پرونده‌ها..." : "Pushing Codebase..."}</span>
                    </>
                  ) : (
                    <>
                      <GitBranch className="w-4 h-4" />
                      <span>{isFa ? "ساخت مخزن و ارسال کدها به گیت‌هاب" : "Create Repo & Export Codebase"}</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Success Final Screen */
              <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-5 text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-950 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-xl font-bold animate-bounce">
                  ✓
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-sm">
                    {isFa ? "🎉 انتقال به گیت‌هاب با موفقیت انجام شد!" : "🎉 Successfully Pushed to GitHub!"}
                  </h4>
                  <p className="text-xxs text-slate-400 mt-1.5 leading-relaxed">
                    {isFa 
                      ? `وب‌اپلیکیشن فول‌استک شما در مخزن ${repoName} آماده است. هم‌اکنون می‌توانید آن را کلون و شخصی‌سازی کنید.` 
                      : `Your full-stack application has been populated inside repo: ${repoName}.`}
                  </p>
                </div>

                <div className="flex gap-2">
                  <a
                    href={pushedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{isFa ? "مشاهده در گیت‌هاب" : "Open Repository"}</span>
                  </a>
                  <button
                    onClick={() => setPushedUrl(null)}
                    className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-colors"
                  >
                    {isFa ? "ایجاد مجدد" : "Push Again"}
                  </button>
                </div>
              </div>
            )}

            {/* Push Live logs */}
            {pushLogs.length > 0 && (
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-[10px] space-y-1.5 max-h-[140px] overflow-y-auto">
                <p className="text-xxs text-indigo-400 font-extrabold uppercase border-b border-slate-900 pb-1 flex items-center gap-1.5 select-none">
                  <Code className="w-3 h-3" />
                  {isFa ? "گزارشات انتقال و استقرار" : "Export Process Console"}
                </p>
                {pushLogs.map((log, idx) => (
                  <div key={idx} className="text-slate-300 flex gap-2 justify-start items-center">
                    <span className="text-emerald-400 select-none">›</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
