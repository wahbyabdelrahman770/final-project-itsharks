import { Link } from "react-router-dom";
import { useAuth } from "../contexts/Auth/AuthContext";
import { useTheme } from "../contexts/ThemeProvider";
import { ShieldAlert, LogIn, ArrowLeft, Lock } from "lucide-react";

const MustLogin = ({ children }) => {
    const { user } = useAuth();
    const { theme } = useTheme();
    const isDark = theme === "dark";

    if (user) {
        return children;
    }

    const statusCode = "401",
        title = "Access Denied",
        message =
            "You don't have permission to view this page. Please sign in with an authorized account to continue.";

    return (
        <div
            className={`relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4 transition-colors sm:p-6 ${isDark
                ? "bg-[#09090b] text-zinc-100 selection:bg-red-600/30 selection:text-red-200"
                : "bg-[#f4f5f7] text-[#111216] selection:bg-red-600/20 selection:text-red-900"
                }`}
        >
            {/* Ambient Crimson Radial Glow in Background */}
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-1/2 top-1/2 h-85 w-85 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] sm:h-135 sm:w-135 ${isDark ? "bg-red-600/15" : "bg-red-600/10"
                    }`}
            />

            {/* Subtle Grid Pattern Overlay */}
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-size-[32px_32px] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] ${isDark
                    ? "bg-[linear-gradient(to_right,#27272a2e_1px,transparent_1px),linear-gradient(to_bottom,#27272a2e_1px,transparent_1px)]"
                    : "bg-[linear-gradient(to_right,#18181b14_1px,transparent_1px),linear-gradient(to_bottom,#18181b14_1px,transparent_1px)]"
                    }`}
            />

            {/* Main Card Container */}
            <main
                className={`relative z-10 w-full max-w-md rounded-2xl border p-8 text-center backdrop-blur-xl transition-colors sm:p-10 ${isDark
                    ? "border-red-950/80 bg-zinc-950/90 shadow-[0_0_50px_-12px_rgba(220,38,38,0.28)]"
                    : "border-black/10 bg-white/95 shadow-[0_18px_45px_-12px_rgba(17,18,22,0.14)]"
                    }`}
            >
                {/* Top Crimson Accent Line */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-12 top-0 h-0.5 bg-linear-to-r from-transparent via-red-500 to-transparent"
                />

                {/* Glowing Icon Emblem */}
                <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
                    <div
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-2xl blur-md ${isDark ? "bg-red-600/20" : "bg-red-600/15"
                            }`}
                    />
                    <div
                        className={`relative flex h-full w-full items-center justify-center rounded-2xl border ${isDark
                            ? "border-red-500/40 bg-linear-to-b from-red-950/90 to-zinc-950 shadow-inner"
                            : "border-red-500/30 bg-linear-to-b from-red-50 to-white shadow-xs"
                            }`}
                    >
                        <ShieldAlert
                            className={`h-10 w-10 ${isDark
                                ? "text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.65)]"
                                : "text-red-600"
                                }`}
                            strokeWidth={1.75}
                        />
                    </div>
                </div>

                {/* Status Pill Badge */}
                <div
                    className={`mb-4 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-widest ${isDark
                        ? "border-red-500/30 bg-red-950/50 text-red-400"
                        : "border-red-500/25 bg-red-50 text-red-700"
                        }`}
                >
                    <Lock
                        className={`h-3 w-3 ${isDark ? "text-red-500" : "text-red-600"}`}
                    />
                    <span>Error {statusCode} &bull; Unauthorized</span>
                </div>

                {/* Heading */}
                <h1
                    className={`mb-3 text-3xl font-bold tracking-tight sm:text-4xl ${isDark ? "text-white" : "text-[#111216]"
                        }`}
                >
                    {title}
                </h1>

                {/* Explanatory Copy */}
                <p
                    className={`mb-8 text-sm leading-relaxed sm:text-base ${isDark ? "text-zinc-400" : "text-zinc-600"
                        }`}
                >
                    {message}
                </p>

                {/* Primary Action: Sign In Button */}
                <div className="flex flex-col gap-3">
                    <Link
                        to="/login"
                        className={`group relative inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-red-500 active:scale-[0.99] active:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-base ${isDark
                            ? "shadow-[0_0_25px_-4px_rgba(220,38,38,0.6)] hover:shadow-[0_0_32px_-2px_rgba(239,68,68,0.8)] active:shadow-[0_0_32px_-2px_rgba(239,68,68,0.8)] focus:ring-offset-zinc-950"
                            : "shadow-[0_10px_22px_-6px_rgba(220,38,38,0.45)] hover:shadow-[0_12px_26px_-4px_rgba(220,38,38,0.6)] active:shadow-[0_12px_26px_-4px_rgba(220,38,38,0.6)] focus:ring-offset-white"
                            }`}
                    >
                        <LogIn className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-active:translate-x-0.5" />
                        <span>Sign In to Continue</span>
                    </Link>

                    {/* Secondary Action: Return Home */}
                    <Link
                        to="/"
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${isDark
                            ? "border-zinc-800/90 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-200 active:border-zinc-700 active:bg-zinc-900 active:text-zinc-200 focus:ring-zinc-700 focus:ring-offset-zinc-950"
                            : "border-zinc-300 bg-zinc-100/80 text-zinc-700 hover:border-zinc-400 hover:bg-zinc-200/80 hover:text-zinc-900 active:border-zinc-400 active:bg-zinc-200/80 active:text-zinc-900 focus:ring-zinc-400 focus:ring-offset-white"
                            }`}
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Return to Home</span>
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default MustLogin;