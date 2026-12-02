import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function HeroSection() {
    return (_jsxs("section", { className: "relative h-screen flex items-center justify-center", children: [_jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-ocean/80 to-sky/60", style: {
                    backgroundImage: 'url("https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080")',
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                } }), _jsxs("div", { className: "relative z-10 text-center max-w-4xl mx-auto px-4", children: [_jsx("h1", { className: "text-5xl md:text-6xl font-bold font-poppins text-white mb-6 leading-tight", children: "Dive Into Excellence" }), _jsx("p", { className: "text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed", children: "Professional swimming training for all ages and skill levels. Join Egypt's premier swimming academy." }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [_jsx(Link, { href: "/register", children: _jsx(Button, { className: "btn-golden px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all", children: "Start Your Journey" }) }), _jsx(Link, { href: "/contact", children: _jsx(Button, { variant: "outline", className: "bg-white/20 hover:bg-white/30 text-white px-8 py-4 text-lg font-semibold backdrop-blur-sm border-white/30", children: "Book Trial Session" }) })] })] })] }));
}
