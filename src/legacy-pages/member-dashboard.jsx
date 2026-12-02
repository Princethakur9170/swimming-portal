import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Clock, DollarSign, Trophy, User, Activity } from "lucide-react";
import { setAuthHeader } from "@/lib/auth";
import Link from "next/link";
export default function MemberDashboard() {
    const { user, profile } = useAuth();
    const { data: bookings, isLoading: bookingsLoading } = useQuery({
        queryKey: ["/api/bookings/me"],
        queryFn: async () => {
            const response = await fetch("/api/bookings/me", {
                headers: setAuthHeader(),
            });
            return response.json();
        },
    });
    const { data: payments, isLoading: paymentsLoading } = useQuery({
        queryKey: ["/api/payments/me"],
        queryFn: async () => {
            const response = await fetch("/api/payments/me", {
                headers: setAuthHeader(),
            });
            return response.json();
        },
    });
    const { data: progress, isLoading: progressLoading } = useQuery({
        queryKey: ["/api/progress/me"],
        queryFn: async () => {
            const response = await fetch("/api/progress/me", {
                headers: setAuthHeader(),
            });
            return response.json();
        },
    });
    if (!user || !profile) {
        return (_jsx("div", { className: "min-h-screen bg-slate-50 flex items-center justify-center", children: _jsxs("div", { className: "text-center", children: [_jsx("h1", { className: "text-2xl font-bold text-slate-800 mb-4", children: "Access Denied" }), _jsx("p", { className: "text-slate-600 mb-4", children: "Please log in to access your dashboard." }), _jsx(Link, { href: "/login", children: _jsx(Button, { className: "btn-ocean", children: "Login" }) })] }) }));
    }
    const upcomingClasses = bookings?.filter((b) => b.status === "confirmed") || [];
    const completedPayments = payments?.filter((p) => p.paymentStatus === "completed") || [];
    const totalSpent = completedPayments.reduce((sum, p) => sum + parseFloat(p.amount), 0);
    const progressData = [
        { stroke: "Freestyle", progress: 85, color: "bg-ocean" },
        { stroke: "Backstroke", progress: 70, color: "bg-sky" },
        { stroke: "Breaststroke", progress: 60, color: "bg-emerald" },
        { stroke: "Butterfly", progress: 30, color: "bg-golden" },
    ];
    return (_jsx("div", { className: "min-h-screen bg-slate-50 py-8", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("div", { className: "mb-8", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsxs("h1", { className: "text-3xl font-bold font-poppins text-slate-800", children: ["Welcome back, ", profile.fullName, "!"] }), _jsxs("p", { className: "text-slate-600 mt-1", children: [profile.program, " Program \u2022 ", profile.swimmingLevel, " Level"] })] }), _jsxs("div", { className: "flex items-center space-x-4", children: [_jsx(Badge, { className: "bg-emerald/10 text-emerald", children: profile.status }), _jsx(Link, { href: "/schedule", children: _jsx(Button, { className: "btn-ocean", children: "Book Classes" }) })] })] }) }), _jsxs("div", { className: "grid md:grid-cols-4 gap-6 mb-8", children: [_jsx(Card, { className: "bg-gradient-to-r from-ocean to-sky text-white", children: _jsx(CardContent, { className: "p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-blue-100 text-sm", children: "Upcoming Classes" }), _jsx("p", { className: "text-3xl font-bold", children: upcomingClasses.length })] }), _jsx(Calendar, { className: "w-8 h-8 opacity-80" })] }) }) }), _jsx(Card, { className: "bg-gradient-to-r from-emerald to-green-400 text-white", children: _jsx(CardContent, { className: "p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-green-100 text-sm", children: "Total Paid" }), _jsxs("p", { className: "text-3xl font-bold", children: ["\u20AA", totalSpent.toLocaleString()] })] }), _jsx(DollarSign, { className: "w-8 h-8 opacity-80" })] }) }) }), _jsx(Card, { className: "bg-gradient-to-r from-golden to-orange-400 text-white", children: _jsx(CardContent, { className: "p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-orange-100 text-sm", children: "Member Since" }), _jsx("p", { className: "text-3xl font-bold", children: new Date(profile.registrationDate).getFullYear() })] }), _jsx(User, { className: "w-8 h-8 opacity-80" })] }) }) }), _jsx(Card, { className: "bg-gradient-to-r from-purple-500 to-pink-400 text-white", children: _jsx(CardContent, { className: "p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-purple-100 text-sm", children: "Progress" }), _jsxs("p", { className: "text-3xl font-bold", children: [Math.round(progressData.reduce((sum, p) => sum + p.progress, 0) / progressData.length), "%"] })] }), _jsx(Trophy, { className: "w-8 h-8 opacity-80" })] }) }) })] }), _jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [_jsxs(Card, { className: "bg-white shadow-lg", children: [_jsx(CardHeader, { children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsx(CardTitle, { className: "text-lg font-semibold text-slate-800", children: "My Classes" }), _jsxs(Badge, { className: "bg-ocean/10 text-ocean", children: [upcomingClasses.length, " upcoming"] })] }) }), _jsx(CardContent, { children: bookingsLoading ? (_jsx("div", { className: "space-y-3", children: Array.from({ length: 3 }).map((_, i) => (_jsx(Skeleton, { className: "h-16 w-full" }, i))) })) : upcomingClasses.length > 0 ? (_jsx("div", { className: "space-y-3", children: upcomingClasses.slice(0, 3).map((booking, index) => (_jsxs("div", { className: "flex items-center justify-between p-3 bg-slate-50 rounded-lg", children: [_jsxs("div", { children: [_jsxs("p", { className: "font-medium text-slate-800", children: [profile.program, " Program"] }), _jsxs("p", { className: "text-sm text-slate-600", children: [_jsx(Clock, { className: "w-4 h-4 inline mr-1" }), "Next session scheduled"] })] }), _jsx(Badge, { variant: "outline", className: "text-emerald border-emerald", children: booking.status })] }, index))) })) : (_jsxs("div", { className: "text-center py-8", children: [_jsx(Calendar, { className: "w-12 h-12 text-slate-400 mx-auto mb-4" }), _jsx("p", { className: "text-slate-600", children: "No upcoming classes" }), _jsx(Link, { href: "/schedule", children: _jsx(Button, { className: "btn-ocean mt-4", children: "Book a Class" }) })] })) })] }), _jsxs(Card, { className: "bg-white shadow-lg", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-lg font-semibold text-slate-800", children: "Swimming Progress" }) }), _jsx(CardContent, { children: progressLoading ? (_jsx("div", { className: "space-y-4", children: Array.from({ length: 4 }).map((_, i) => (_jsxs("div", { children: [_jsx(Skeleton, { className: "h-4 w-full mb-2" }), _jsx(Skeleton, { className: "h-2 w-full" })] }, i))) })) : (_jsx("div", { className: "space-y-4", children: progressData.map((item, index) => (_jsxs("div", { children: [_jsxs("div", { className: "flex justify-between mb-2", children: [_jsx("span", { className: "text-sm text-slate-600", children: item.stroke }), _jsxs("span", { className: "text-sm font-medium text-ocean", children: [item.progress, "%"] })] }), _jsx(Progress, { value: item.progress, className: "h-2" })] }, index))) })) })] }), _jsxs(Card, { className: "bg-white shadow-lg", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-lg font-semibold text-slate-800", children: "Payment History" }) }), _jsxs(CardContent, { children: [paymentsLoading ? (_jsx("div", { className: "space-y-3", children: Array.from({ length: 3 }).map((_, i) => (_jsx(Skeleton, { className: "h-16 w-full" }, i))) })) : payments?.length > 0 ? (_jsx("div", { className: "space-y-3", children: payments.slice(0, 3).map((payment, index) => (_jsxs("div", { className: "flex items-center justify-between p-3 bg-slate-50 rounded-lg", children: [_jsxs("div", { children: [_jsxs("p", { className: "font-medium text-slate-800", children: ["\u20AA", payment.amount] }), _jsx("p", { className: "text-sm text-slate-600", children: new Date(payment.paymentDate).toLocaleDateString() })] }), _jsx(Badge, { variant: "outline", className: payment.paymentStatus === "completed" ? "text-emerald border-emerald" : "text-golden border-golden", children: payment.paymentStatus })] }, index))) })) : (_jsxs("div", { className: "text-center py-8", children: [_jsx(DollarSign, { className: "w-12 h-12 text-slate-400 mx-auto mb-4" }), _jsx("p", { className: "text-slate-600", children: "No payment history" })] })), _jsx(Button, { className: "w-full btn-ocean mt-4", children: "View All Payments" })] })] })] }), _jsx("div", { className: "mt-8", children: _jsxs(Card, { className: "bg-white shadow-lg", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-lg font-semibold text-slate-800", children: "Quick Actions" }) }), _jsx(CardContent, { children: _jsxs("div", { className: "grid md:grid-cols-4 gap-4", children: [_jsx(Link, { href: "/schedule", children: _jsxs(Button, { className: "w-full btn-ocean", children: [_jsx(Calendar, { className: "w-4 h-4 mr-2" }), "Book Class"] }) }), _jsxs(Button, { variant: "outline", className: "w-full", children: [_jsx(Activity, { className: "w-4 h-4 mr-2" }), "View Progress"] }), _jsxs(Button, { variant: "outline", className: "w-full", children: [_jsx(DollarSign, { className: "w-4 h-4 mr-2" }), "Make Payment"] }), _jsx(Link, { href: "/contact", children: _jsxs(Button, { variant: "outline", className: "w-full", children: [_jsx(User, { className: "w-4 h-4 mr-2" }), "Contact Coach"] }) })] }) })] }) })] }) }));
}
