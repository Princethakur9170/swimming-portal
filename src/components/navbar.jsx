import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X, Heart } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = usePathname();
    const { user, logout } = useAuth();
    const navItems = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Coaches", href: "/coaches" },
        { name: "Schedule", href: "/schedule" },
        { name: "Blog", href: "/blog" },
        { name: "Contact", href: "/contact" },
    ];
    const isActive = (href) => {
        return location === href;
    };
    return (_jsxs("nav", { className: "bg-white shadow-lg sticky top-0 z-50", children: [_jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "flex justify-between items-center h-16", children: [_jsx("div", { className: "flex items-center", children: _jsxs(Link, { href: "/", className: "flex items-center", children: [_jsx("div", { className: "w-10 h-10 gradient-ocean rounded-full flex items-center justify-center", children: _jsx(Heart, { className: "w-6 h-6 text-white" }) }), _jsx("span", { className: "ml-3 text-xl font-bold font-poppins text-ocean", children: "Aquaguard Swimming Academy" })] }) }), _jsx("div", { className: "hidden md:block", children: _jsx("div", { className: "ml-10 flex items-baseline space-x-8", children: navItems.map((item) => (_jsx(Link, { href: item.href, className: `font-medium transition-colors ${isActive(item.href)
                                        ? "text-ocean"
                                        : "text-slate-600 hover:text-ocean"}`, children: item.name }, item.name))) }) }), _jsxs("div", { className: "hidden md:flex items-center space-x-4", children: [user ? (_jsxs("div", { className: "flex items-center space-x-4", children: [_jsx(Link, { href: user.role === "admin" ? "/admin-dashboard" : "/member-dashboard", className: "text-slate-600 hover:text-ocean font-medium transition-colors", children: "Dashboard" }), _jsx(Button, { variant: "outline", onClick: logout, className: "text-slate-600 hover:text-ocean", children: "Logout" })] })) : (_jsxs(_Fragment, { children: [_jsx(Link, { href: "/login", className: "text-slate-600 hover:text-ocean font-medium transition-colors", children: "Login" }), _jsx(Link, { href: "/register", children: _jsx(Button, { className: "btn-ocean", children: "Register" }) })] })), _jsx("button", { className: "text-slate-600 hover:text-ocean", children: _jsx("span", { className: "text-sm", children: "\u0639\u0631\u0628\u064A" }) })] }), _jsx("div", { className: "md:hidden", children: _jsx(Button, { variant: "ghost", size: "icon", onClick: () => setIsMenuOpen(!isMenuOpen), children: isMenuOpen ? _jsx(X, { className: "h-6 w-6" }) : _jsx(Menu, { className: "h-6 w-6" }) }) })] }) }), isMenuOpen && (_jsx("div", { className: "md:hidden", children: _jsxs("div", { className: "px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t", children: [navItems.map((item) => (_jsx(Link, { href: item.href, className: `block px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive(item.href)
                                ? "text-ocean bg-blue-50"
                                : "text-slate-600 hover:text-ocean hover:bg-blue-50"}`, onClick: () => setIsMenuOpen(false), children: item.name }, item.name))), _jsx("div", { className: "pt-4 pb-2 border-t border-slate-200", children: user ? (_jsxs("div", { className: "space-y-2", children: [_jsx(Link, { href: user.role === "admin" ? "/admin-dashboard" : "/member-dashboard", className: "block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:text-ocean hover:bg-blue-50", onClick: () => setIsMenuOpen(false), children: "Dashboard" }), _jsx(Button, { variant: "outline", onClick: () => {
                                            logout();
                                            setIsMenuOpen(false);
                                        }, className: "mx-3 text-slate-600 hover:text-ocean", children: "Logout" })] })) : (_jsxs("div", { className: "space-y-2", children: [_jsx(Link, { href: "/login", className: "block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:text-ocean hover:bg-blue-50", onClick: () => setIsMenuOpen(false), children: "Login" }), _jsx(Link, { href: "/register", onClick: () => setIsMenuOpen(false), children: _jsx(Button, { className: "btn-ocean mx-3", children: "Register" }) })] })) })] }) }))] }));
}
