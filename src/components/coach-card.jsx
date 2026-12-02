import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
export default function CoachCard({ name, title, experience, specialties, imageUrl, bio }) {
    return (_jsx(Card, { className: "bg-slate-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow", children: _jsxs(CardContent, { className: "p-0", children: [_jsx("img", { src: imageUrl, alt: name, className: "w-32 h-32 rounded-full mx-auto mb-4 object-cover" }), _jsx("h3", { className: "text-xl font-semibold text-slate-800 mb-2", children: name }), _jsx("p", { className: "text-ocean font-medium mb-2", children: title }), _jsx("p", { className: "text-slate-600 mb-4", children: bio }), _jsx("div", { className: "flex justify-center space-x-2 flex-wrap gap-2", children: specialties.map((specialty, index) => (_jsx(Badge, { variant: "secondary", className: "bg-ocean/10 text-ocean", children: specialty }, index))) })] }) }));
}
