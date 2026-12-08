import { Link } from "react-router-dom";
import { useAuth } from "../contexts/Auth/AuthContext";
import { ShieldAlert, LogIn, ArrowLeft, Lock } from 'lucide-react';

const MustLogin = ({ children }) => {
    const { user } = useAuth();

    if (user) {
        return children;
    }

    const statusCode = "401",
        title = "Access Denied",
        message = "You don't have permission to view this page. Please sign in with an authorized account to continue.";

    return (
        <div className="relative min-h-screen w-full bg-[#09090b] text-zinc-100 flex items-center justify-center p-4 sm:p-6 overflow-hidden selection:bg-red-600/30 selection:text-red-200">
            {/* Ambient Crimson Radial Glow in Background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-85 h-85 sm:w-135 sm:h-135 rounded-full bg-red-600/15 blur-[110px]"
            />

            {/* Subtle Grid Pattern Overlay */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#27272a2e_1px,transparent_1px),linear-gradient(to_bottom,#27272a2e_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
            />

            {/* Main Card Container */}
            <main className="relative z-10 w-full max-w-md rounded-2xl bg-zinc-950/90 border border-red-950/80 shadow-[0_0_50px_-12px_rgba(220,38,38,0.28)] backdrop-blur-xl p-8 sm:p-10 text-center">
                {/* Top Crimson Accent Line */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-12 top-0 h-0.5 bg-linear-to-r from-transparent via-red-500 to-transparent"
                />

                {/* Glowing Icon Emblem */}
                <div className="mx-auto mb-6 relative flex h-20 w-20 items-center justify-center">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-red-600/20 blur-md"
                    />
                    <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-linear-to-b from-red-950/90 to-zinc-950 border border-red-500/40 shadow-inner">
                        <ShieldAlert className="h-10 w-10 text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.65)]" strokeWidth={1.75} />
                    </div>
                </div>

                {/* Status Pill Badge */}
                <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-950/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-red-400">
                    <Lock className="h-3 w-3 text-red-500" />
                    <span>Error {statusCode} &bull; Unauthorized</span>
                </div>

                {/* Heading */}
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
                    {title}
                </h1>

                {/* Explanatory Copy */}
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
                    {message}
                </p>

                {/* Primary Action: Sign In Button */}
                <div className="flex flex-col gap-3">
                    <Link
                        to="/login"
                        className="group relative inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-red-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_25px_-4px_rgba(220,38,38,0.6)] transition-all duration-200 hover:bg-red-500 hover:shadow-[0_0_32px_-2px_rgba(239,68,68,0.8)] active:bg-red-500 active:shadow-[0_0_32px_-2px_rgba(239,68,68,0.8)] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-zinc-950 active:scale-[0.99]"
                    >
                        <LogIn className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-active:translate-x-0.5" />
                        <span>Sign In to Continue</span>
                    </Link>

                    {/* Secondary Action: Return Home */}
                    <Link
                        to="/"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-800/90 bg-zinc-900/40 px-6 py-3 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-200 active:border-zinc-700 active:bg-zinc-900 active:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-700 focus:ring-offset-2 focus:ring-offset-zinc-950"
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