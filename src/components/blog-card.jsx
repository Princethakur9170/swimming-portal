import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
export default function BlogCard({ title, excerpt, author, category, publishedDate, imageUrl }) {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };
    const getCategoryColor = (category) => {
        switch (category.toLowerCase()) {
            case 'technique':
                return 'bg-ocean/10 text-ocean';
            case 'safety':
                return 'bg-emerald/10 text-emerald';
            case 'training':
                return 'bg-golden/10 text-golden';
            default:
                return 'bg-slate/10 text-slate';
        }
    };
    return (_jsxs(Card, { className: "bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow", children: [_jsx(CardHeader, { className: "p-0", children: _jsx("img", { src: imageUrl, alt: title, className: "w-full h-48 object-cover" }) }), _jsxs(CardContent, { className: "p-6", children: [_jsxs("div", { className: "flex items-center mb-3", children: [_jsx(Badge, { className: `${getCategoryColor(category)} text-sm`, children: category }), _jsx("span", { className: "text-sm text-slate-500 ml-3", children: formatDate(publishedDate) })] }), _jsx("h3", { className: "text-xl font-semibold text-slate-800 mb-2", children: title }), _jsx("p", { className: "text-slate-600 mb-4", children: excerpt }), _jsxs("div", { className: "flex justify-between items-center", children: [_jsxs("span", { className: "text-sm text-slate-500", children: ["By ", author] }), _jsx(Button, { variant: "link", className: "text-ocean hover:text-deep-blue font-medium p-0", children: "Read More \u2192" })] })] })] }));
}
