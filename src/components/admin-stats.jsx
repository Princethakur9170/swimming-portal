import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent } from "@/components/ui/card";
import { Users, DollarSign, Calendar, BarChart3 } from "lucide-react";
export default function AdminStats({ totalMembers, activeMembers, totalRevenue, activeClasses, monthlyRevenue, poolUtilization, }) {
    const stats = [
        {
            title: "Total Members",
            value: totalMembers,
            icon: Users,
            gradient: "gradient-ocean",
        },
        {
            title: "Monthly Revenue",
            value: `₪${monthlyRevenue.toLocaleString()}`,
            icon: DollarSign,
            gradient: "gradient-emerald",
        },
        {
            title: "Active Classes",
            value: activeClasses,
            icon: Calendar,
            gradient: "gradient-golden",
        },
        {
            title: "Pool Utilization",
            value: `${poolUtilization}%`,
            icon: BarChart3,
            gradient: "bg-gradient-to-r from-purple-500 to-pink-400",
        },
    ];
    return (_jsx("div", { className: "grid md:grid-cols-4 gap-6 mb-8", children: stats.map((stat, index) => (_jsx(Card, { className: `${stat.gradient} text-white`, children: _jsx(CardContent, { className: "p-6", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-white/80 text-sm", children: stat.title }), _jsx("p", { className: "text-3xl font-bold", children: stat.value })] }), _jsx("div", { className: "text-4xl opacity-80", children: _jsx(stat.icon, { className: "w-12 h-12" }) })] }) }) }, index))) }));
}
