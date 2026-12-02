import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Settings, Building, CheckCircle } from "lucide-react";
export default function FeaturesSection() {
    const features = [
        {
            icon: Settings,
            title: "Expert Coaches",
            description: "Certified international coaches with Olympic training experience",
            color: "text-ocean",
            bgColor: "bg-ocean/10",
        },
        {
            icon: Building,
            title: "Modern Facilities",
            description: "Olympic-standard pools with the latest safety and training equipment",
            color: "text-sky",
            bgColor: "bg-sky/10",
        },
        {
            icon: CheckCircle,
            title: "Proven Results",
            description: "Track record of producing national champions and Olympic qualifiers",
            color: "text-emerald",
            bgColor: "bg-emerald/10",
        },
    ];
    return (_jsx("section", { className: "py-20 bg-white", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Why Choose Aquaguard Swimming Academy?" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "Experience world-class swimming instruction with our certified coaches and state-of-the-art facilities." })] }), _jsx("div", { className: "grid md:grid-cols-3 gap-8", children: features.map((feature, index) => (_jsxs("div", { className: "text-center p-6 rounded-xl hover:shadow-lg transition-shadow", children: [_jsx("div", { className: `w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`, children: _jsx(feature.icon, { className: `w-8 h-8 ${feature.color}` }) }), _jsx("h3", { className: "text-xl font-semibold text-slate-800 mb-2", children: feature.title }), _jsx("p", { className: "text-slate-600", children: feature.description })] }, index))) })] }) }));
}
