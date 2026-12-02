import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
export default function ScheduleTable({ classes, programs, coaches }) {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const times = ["9:00 AM", "11:00 AM", "4:00 PM", "6:00 PM"];
    const getClassForTimeAndDay = (time, day) => {
        return classes.find(cls => cls.startTime === time.split(' ')[0] && cls.dayOfWeek === day);
    };
    const getProgramName = (programId) => {
        const program = programs.find(p => p.id === programId);
        return program?.name || "Unknown Program";
    };
    const getCoachName = (coachId) => {
        const coach = coaches.find(c => c.id === coachId);
        return coach?.fullName || "Unknown Coach";
    };
    const getBadgeColor = (programName) => {
        if (programName.includes("Kids"))
            return "bg-sky/10 text-sky";
        if (programName.includes("Adult"))
            return "bg-ocean/10 text-ocean";
        if (programName.includes("Competitive"))
            return "bg-emerald/10 text-emerald";
        return "bg-slate/10 text-slate";
    };
    return (_jsxs(Card, { className: "bg-white rounded-xl shadow-lg overflow-hidden", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-center", children: "Class Schedule" }) }), _jsxs(CardContent, { children: [_jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full", children: [_jsx("thead", { className: "bg-ocean text-white", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-4 text-left", children: "Time" }), days.map(day => (_jsx("th", { className: "px-6 py-4 text-left", children: day }, day)))] }) }), _jsx("tbody", { className: "divide-y divide-slate-200", children: times.map(time => (_jsxs("tr", { children: [_jsx("td", { className: "px-6 py-4 font-medium text-slate-800", children: time }), days.map(day => {
                                                const classData = getClassForTimeAndDay(time, day);
                                                return (_jsx("td", { className: "px-6 py-4", children: classData ? (_jsxs("div", { className: "space-y-1", children: [_jsx(Badge, { className: `${getBadgeColor(getProgramName(classData.programId))} text-sm`, children: getProgramName(classData.programId) }), _jsx("p", { className: "text-xs text-slate-500", children: getCoachName(classData.coachId) }), _jsxs("p", { className: "text-xs text-slate-500", children: [classData.currentEnrollment, "/", classData.capacity] })] })) : (_jsx("span", { className: "text-slate-400 text-sm", children: "-" })) }, day));
                                            })] }, time))) })] }) }), _jsx("div", { className: "px-6 py-4 bg-slate-50 text-center mt-6", children: _jsx(Link, { href: "/register", children: _jsx(Button, { className: "btn-ocean", children: "Book Your Class" }) }) })] })] }));
}
