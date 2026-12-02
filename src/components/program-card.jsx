import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import Link from "next/link";
export default function ProgramCard({ title, description, price, imageUrl, ageGroup }) {
    return (_jsxs(Card, { className: "bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow", children: [_jsx(CardHeader, { className: "p-0", children: _jsx("img", { src: imageUrl, alt: title, className: "w-full h-48 object-cover" }) }), _jsxs(CardContent, { className: "p-6", children: [_jsx("h3", { className: "text-xl font-semibold text-slate-800 mb-2", children: title }), _jsx("p", { className: "text-slate-600 mb-4", children: description }), _jsxs("div", { className: "text-sm text-slate-500 mb-4", children: ["Age Group: ", ageGroup] })] }), _jsx(CardFooter, { className: "p-6 pt-0", children: _jsxs("div", { className: "flex justify-between items-center w-full", children: [_jsxs("span", { className: "text-2xl font-bold text-ocean", children: ["\u20AA", price, "/month"] }), _jsx(Link, { href: "/register", children: _jsx(Button, { className: "btn-ocean", children: "Learn More" }) })] }) })] }));
}
