import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/use-auth";
import { registerSchema } from "@/shared/validation";
import Link from "next/link";
import { Eye, EyeOff, User, Activity, Heart } from "lucide-react";
export default function Register() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const { register: registerUser, loading } = useAuth();
    const { register, handleSubmit, formState: { errors }, setValue, watch, } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            email: "",
            password: "",
            fullName: "",
            phone: "",
            age: 18,
            swimmingLevel: "beginner",
            program: "adult",
            medicalInfo: "",
            emergencyContact: "",
        },
    });
    const onSubmit = async (data) => {
        if (!acceptedTerms) {
            return;
        }
        try {
            await registerUser(data);
            router.push("/member-dashboard");
        }
        catch (error) {
            console.error("Registration failed:", error);
        }
    };
    const formSteps = [
        {
            title: "Personal Information",
            icon: User,
            fields: ["fullName", "email", "password", "phone"],
        },
        {
            title: "Swimming Details",
            icon: Activity,
            fields: ["age", "swimmingLevel", "program"],
        },
        {
            title: "Health & Emergency",
            icon: Heart,
            fields: ["medicalInfo", "emergencyContact"],
        },
    ];
    return (_jsx("div", { className: "min-h-screen bg-slate-50 py-12", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-12", children: [_jsx("h1", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Join Aquaguard Swimming Academy" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "Start your swimming journey with Egypt's premier swimming academy. Fill out the form below to create your account and enroll in our programs." })] }), _jsxs(Card, { className: "bg-white shadow-lg", children: [_jsx(CardHeader, { className: "text-center", children: _jsx(CardTitle, { className: "text-2xl font-semibold text-slate-800", children: "Create Your Account" }) }), _jsx(CardContent, { className: "p-8", children: _jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-8", children: [_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center mb-4", children: [_jsx("div", { className: "w-10 h-10 bg-ocean/10 rounded-full flex items-center justify-center mr-3", children: _jsx(User, { className: "w-5 h-5 text-ocean" }) }), _jsx("h3", { className: "text-lg font-semibold text-slate-800", children: "Personal Information" })] }), _jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "fullName", className: "text-slate-700", children: "Full Name *" }), _jsx(Input, { id: "fullName", ...register("fullName"), className: "mt-1 focus:ring-ocean focus:border-ocean", placeholder: "Enter your full name" }), errors.fullName && (_jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.fullName.message }))] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "email", className: "text-slate-700", children: "Email Address *" }), _jsx(Input, { id: "email", type: "email", ...register("email"), className: "mt-1 focus:ring-ocean focus:border-ocean", placeholder: "Enter your email" }), errors.email && (_jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.email.message }))] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "password", className: "text-slate-700", children: "Password *" }), _jsxs("div", { className: "relative mt-1", children: [_jsx(Input, { id: "password", type: showPassword ? "text" : "password", ...register("password"), className: "pr-10 focus:ring-ocean focus:border-ocean", placeholder: "Create a secure password" }), _jsx("button", { type: "button", className: "absolute inset-y-0 right-0 pr-3 flex items-center", onClick: () => setShowPassword(!showPassword), children: showPassword ? (_jsx(EyeOff, { className: "h-5 w-5 text-slate-400" })) : (_jsx(Eye, { className: "h-5 w-5 text-slate-400" })) })] }), errors.password && (_jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.password.message }))] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "phone", className: "text-slate-700", children: "Phone Number *" }), _jsx(Input, { id: "phone", ...register("phone"), className: "mt-1 focus:ring-ocean focus:border-ocean", placeholder: "+20 1XX XXX XXXX" }), errors.phone && (_jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.phone.message }))] })] })] }), _jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center mb-4", children: [_jsx("div", { className: "w-10 h-10 bg-sky/10 rounded-full flex items-center justify-center mr-3", children: _jsx(Activity, { className: "w-5 h-5 text-sky" }) }), _jsx("h3", { className: "text-lg font-semibold text-slate-800", children: "Swimming Details" })] }), _jsxs("div", { className: "grid md:grid-cols-3 gap-6", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "age", className: "text-slate-700", children: "Age *" }), _jsx(Input, { id: "age", type: "number", ...register("age", { valueAsNumber: true }), className: "mt-1 focus:ring-ocean focus:border-ocean", placeholder: "Enter your age", min: "4", max: "100" }), errors.age && (_jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.age.message }))] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "swimmingLevel", className: "text-slate-700", children: "Swimming Level *" }), _jsxs(Select, { onValueChange: (value) => setValue("swimmingLevel", value), defaultValue: "beginner", children: [_jsx(SelectTrigger, { className: "mt-1 focus:ring-ocean focus:border-ocean", children: _jsx(SelectValue, { placeholder: "Select your level" }) }), _jsxs(SelectContent, { children: [_jsx(SelectItem, { value: "beginner", children: "Beginner (No experience)" }), _jsx(SelectItem, { value: "intermediate", children: "Intermediate (Basic strokes)" }), _jsx(SelectItem, { value: "advanced", children: "Advanced (All strokes)" }), _jsx(SelectItem, { value: "competitive", children: "Competitive (Racing experience)" })] })] }), errors.swimmingLevel && (_jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.swimmingLevel.message }))] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "program", className: "text-slate-700", children: "Program Interest *" }), _jsxs(Select, { onValueChange: (value) => setValue("program", value), defaultValue: "adult", children: [_jsx(SelectTrigger, { className: "mt-1 focus:ring-ocean focus:border-ocean", children: _jsx(SelectValue, { placeholder: "Select program" }) }), _jsxs(SelectContent, { children: [_jsx(SelectItem, { value: "kids", children: "Kids Program (4-12 years)" }), _jsx(SelectItem, { value: "adult", children: "Adult Program (18+)" }), _jsx(SelectItem, { value: "competitive", children: "Competitive Training" })] })] }), errors.program && (_jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.program.message }))] })] })] }), _jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-center mb-4", children: [_jsx("div", { className: "w-10 h-10 bg-emerald/10 rounded-full flex items-center justify-center mr-3", children: _jsx(Heart, { className: "w-5 h-5 text-emerald" }) }), _jsx("h3", { className: "text-lg font-semibold text-slate-800", children: "Health & Emergency Information" })] }), _jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "medicalInfo", className: "text-slate-700", children: "Medical Information" }), _jsx(Textarea, { id: "medicalInfo", ...register("medicalInfo"), className: "mt-1 focus:ring-ocean focus:border-ocean", rows: 4, placeholder: "Any medical conditions, allergies, or medications we should know about?" }), _jsx("p", { className: "mt-1 text-sm text-slate-500", children: "Optional but recommended for your safety" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "emergencyContact", className: "text-slate-700", children: "Emergency Contact" }), _jsx(Textarea, { id: "emergencyContact", ...register("emergencyContact"), className: "mt-1 focus:ring-ocean focus:border-ocean", rows: 4, placeholder: "Name, relationship, and phone number of emergency contact" }), _jsx("p", { className: "mt-1 text-sm text-slate-500", children: "Someone we can contact in case of emergency" })] })] })] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-start space-x-3", children: [_jsx(Checkbox, { id: "terms", checked: acceptedTerms, onCheckedChange: (checked) => setAcceptedTerms(checked) }), _jsx("div", { className: "text-sm", children: _jsxs(Label, { htmlFor: "terms", className: "text-slate-700 cursor-pointer", children: ["I agree to the", " ", _jsx(Link, { href: "/terms", className: "text-ocean hover:underline", children: "Terms and Conditions" }), " ", "and", " ", _jsx(Link, { href: "/privacy", className: "text-ocean hover:underline", children: "Privacy Policy" })] }) })] }), _jsxs("div", { className: "bg-slate-50 p-4 rounded-lg", children: [_jsx("h4", { className: "font-semibold text-slate-800 mb-2", children: "What happens next?" }), _jsxs("ul", { className: "text-sm text-slate-600 space-y-1", children: [_jsx("li", { children: "\u2022 You'll receive a confirmation email" }), _jsx("li", { children: "\u2022 Our team will contact you within 24 hours" }), _jsx("li", { children: "\u2022 Schedule your first class or trial session" }), _jsx("li", { children: "\u2022 Complete payment and start swimming!" })] })] })] }), _jsxs("div", { className: "flex flex-col space-y-4", children: [_jsx(Button, { type: "submit", className: "w-full btn-ocean text-lg py-4", disabled: loading || !acceptedTerms, children: loading ? "Creating Account..." : "Create Account & Join Aquaguard" }), _jsx("div", { className: "text-center", children: _jsxs("p", { className: "text-slate-600", children: ["Already have an account?", " ", _jsx(Link, { href: "/login", className: "text-ocean hover:underline font-medium", children: "Sign in here" })] }) })] })] }) })] })] }) }));
}
