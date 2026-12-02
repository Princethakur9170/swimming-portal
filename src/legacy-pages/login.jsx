import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { loginSchema } from "@/shared/validation";
import Link from "next/link";
import { Eye, EyeOff, Heart, Mail, Lock } from "lucide-react";
export default function Login() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const { login, loading } = useAuth();
    const { register, handleSubmit, formState: { errors }, } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });
    const onSubmit = async (data) => {
        try {
            await login(data.email, data.password);
            router.push("/member-dashboard");
        }
        catch (error) {
            console.error("Login failed:", error);
        }
    };
    const benefits = [
        "Access to your personalized dashboard",
        "Book and manage your swimming classes",
        "Track your progress and achievements",
        "View payment history and invoices",
        "Connect with coaches and get feedback",
        "Access exclusive member content",
    ];
    return (_jsx("div", { className: "min-h-screen bg-slate-50 py-12", children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-12", children: [_jsx("div", { className: "flex items-center justify-center mb-6", children: _jsx("div", { className: "w-16 h-16 gradient-ocean rounded-full flex items-center justify-center", children: _jsx(Heart, { className: "w-8 h-8 text-white" }) }) }), _jsx("h1", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Welcome Back to Aquaguard Swimming Academy" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "Sign in to your account to access your dashboard, manage your classes, and track your swimming progress." })] }), _jsxs("div", { className: "grid lg:grid-cols-2 gap-12", children: [_jsxs(Card, { className: "bg-white shadow-lg", children: [_jsx(CardHeader, { className: "text-center", children: _jsx(CardTitle, { className: "text-2xl font-semibold text-slate-800", children: "Sign In to Your Account" }) }), _jsxs(CardContent, { className: "p-8", children: [_jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-6", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "email", className: "text-slate-700 text-sm font-medium", children: "Email Address" }), _jsxs("div", { className: "relative mt-1", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(Mail, { className: "h-5 w-5 text-slate-400" }) }), _jsx(Input, { id: "email", type: "email", ...register("email"), className: "pl-10 focus:ring-ocean focus:border-ocean", placeholder: "Enter your email address" })] }), errors.email && (_jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.email.message }))] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "password", className: "text-slate-700 text-sm font-medium", children: "Password" }), _jsxs("div", { className: "relative mt-1", children: [_jsx("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none", children: _jsx(Lock, { className: "h-5 w-5 text-slate-400" }) }), _jsx(Input, { id: "password", type: showPassword ? "text" : "password", ...register("password"), className: "pl-10 pr-10 focus:ring-ocean focus:border-ocean", placeholder: "Enter your password" }), _jsx("button", { type: "button", className: "absolute inset-y-0 right-0 pr-3 flex items-center", onClick: () => setShowPassword(!showPassword), children: showPassword ? (_jsx(EyeOff, { className: "h-5 w-5 text-slate-400" })) : (_jsx(Eye, { className: "h-5 w-5 text-slate-400" })) })] }), errors.password && (_jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.password.message }))] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center", children: [_jsx("input", { id: "remember-me", name: "remember-me", type: "checkbox", className: "h-4 w-4 text-ocean focus:ring-ocean border-slate-300 rounded" }), _jsx(Label, { htmlFor: "remember-me", className: "ml-2 text-sm text-slate-700", children: "Remember me" })] }), _jsx(Link, { href: "/forgot-password", className: "text-sm text-ocean hover:underline", children: "Forgot password?" })] }), _jsx(Button, { type: "submit", className: "w-full btn-ocean text-lg py-3", disabled: loading, children: loading ? "Signing In..." : "Sign In" }), _jsx("div", { className: "text-center", children: _jsxs("p", { className: "text-slate-600", children: ["Don't have an account?", " ", _jsx(Link, { href: "/register", className: "text-ocean hover:underline font-medium", children: "Register here" })] }) })] }), _jsxs("div", { className: "mt-8 p-4 bg-blue-50 rounded-lg", children: [_jsx("h4", { className: "font-semibold text-slate-800 mb-2", children: "Demo Credentials" }), _jsxs("div", { className: "text-sm text-slate-600 space-y-1", children: [_jsxs("p", { children: [_jsx("strong", { children: "Admin:" }), " admin@aquaguardswimming.com"] }), _jsxs("p", { children: [_jsx("strong", { children: "Coach:" }), " ahmed.hassan@aquaguardswimming.com"] }), _jsxs("p", { children: [_jsx("strong", { children: "Password:" }), " password123"] })] })] })] })] }), _jsxs("div", { className: "space-y-8", children: [_jsx(Card, { className: "bg-gradient-to-r from-ocean to-sky text-white", children: _jsxs(CardContent, { className: "p-8", children: [_jsx("h3", { className: "text-2xl font-bold mb-4", children: "Why Sign In?" }), _jsx("p", { className: "text-blue-100 mb-6", children: "Access your personalized swimming experience with exclusive member benefits." }), _jsx("div", { className: "space-y-3", children: benefits.map((benefit, index) => (_jsxs("div", { className: "flex items-start", children: [_jsx("div", { className: "w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" }), _jsx("span", { className: "text-blue-100", children: benefit })] }, index))) })] }) }), _jsx(Card, { className: "bg-white", children: _jsxs(CardContent, { className: "p-8", children: [_jsx("h3", { className: "text-xl font-bold text-slate-800 mb-4", children: "Need Help?" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-slate-700", children: "Forgot Your Password?" }), _jsx("p", { className: "text-slate-600 text-sm", children: "Use the \"Forgot password?\" link above to reset your password." })] }), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-slate-700", children: "New to Aquaguard?" }), _jsxs("p", { className: "text-slate-600 text-sm", children: [_jsx(Link, { href: "/register", className: "text-ocean hover:underline", children: "Create an account" }), " ", "to start your swimming journey with us."] })] }), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-slate-700", children: "Technical Issues?" }), _jsxs("p", { className: "text-slate-600 text-sm", children: ["Contact our support team at", " ", _jsx("a", { href: "mailto:support@aquaguardswimming.com", className: "text-ocean hover:underline", children: "support@aquaguardswimming.com" })] })] })] })] }) })] })] })] }) }));
}
