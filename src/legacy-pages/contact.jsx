import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ContactForm from "@/components/contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
export default function Contact() {
    const contactInfo = [
        {
            icon: MapPin,
            title: "Location",
            content: "123 Swimming Lane, New Cairo, Egypt",
            color: "text-ocean",
            bgColor: "bg-ocean/10",
        },
        {
            icon: Phone,
            title: "Phone",
            content: "+20 123 456 7890",
            color: "text-sky",
            bgColor: "bg-sky/10",
        },
        {
            icon: Mail,
            title: "Email",
            content: "info@aquaguardswimming.com",
            color: "text-emerald",
            bgColor: "bg-emerald/10",
        },
        {
            icon: Clock,
            title: "Hours",
            content: "Mon-Sat: 6:00 AM - 10:00 PM\nSunday: 8:00 AM - 6:00 PM",
            color: "text-golden",
            bgColor: "bg-golden/10",
        },
    ];
    const departments = [
        {
            name: "General Information",
            email: "info@aquaguardswimming.com",
            phone: "+20 123 456 7890",
            description: "General inquiries and information about our programs",
        },
        {
            name: "Registration",
            email: "register@aquaguardswimming.com",
            phone: "+20 123 456 7891",
            description: "New member registration and enrollment questions",
        },
        {
            name: "Billing & Payments",
            email: "billing@aquaguardswimming.com",
            phone: "+20 123 456 7892",
            description: "Payment inquiries and billing support",
        },
        {
            name: "Facilities",
            email: "facilities@aquaguardswimming.com",
            phone: "+20 123 456 7893",
            description: "Pool bookings, maintenance, and facility-related inquiries",
        },
    ];
    const faq = [
        {
            question: "What should I bring to my first class?",
            answer: "Bring a swimsuit, towel, goggles, and any personal items you need. We provide kickboards and other training equipment.",
        },
        {
            question: "Are there makeup classes for missed sessions?",
            answer: "Yes, we offer makeup classes for missed sessions with 24-hour advance notice. Please contact us to schedule.",
        },
        {
            question: "What age groups do you serve?",
            answer: "We serve all ages from 4 years old to adults. Our programs are specifically designed for different age groups and skill levels.",
        },
        {
            question: "Do you offer private lessons?",
            answer: "Yes, we offer private and semi-private lessons. Contact us to discuss availability and pricing.",
        },
        {
            question: "What safety measures do you have in place?",
            answer: "We have certified lifeguards on duty, comprehensive safety protocols, and all coaches are trained in water safety and CPR.",
        },
    ];
    return (_jsxs("div", { className: "min-h-screen", children: [_jsx("section", { className: "relative py-24 bg-gradient-to-r from-ocean to-sky", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "text-center text-white", children: [_jsx("h1", { className: "text-5xl font-bold font-poppins mb-6", children: "Get In Touch" }), _jsx("p", { className: "text-xl text-blue-100 max-w-3xl mx-auto", children: "Have questions about our programs? Ready to start your swimming journey? We're here to help you every step of the way." })] }) }) }), _jsx("section", { className: "py-20 bg-white", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Contact Information" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "Multiple ways to reach us for your convenience." })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8", children: contactInfo.map((info, index) => (_jsx(Card, { className: "text-center p-6 hover:shadow-lg transition-shadow", children: _jsxs(CardContent, { className: "p-0", children: [_jsx("div", { className: `w-16 h-16 ${info.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`, children: _jsx(info.icon, { className: `w-8 h-8 ${info.color}` }) }), _jsx("h3", { className: "text-lg font-semibold text-slate-800 mb-2", children: info.title }), _jsx("p", { className: "text-slate-600 whitespace-pre-line", children: info.content })] }) }, index))) })] }) }), _jsx("section", { className: "py-20 bg-slate-50", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-12", children: [_jsx("div", { children: _jsx(ContactForm, {}) }), _jsx("div", { children: _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-2xl font-semibold text-slate-800", children: "Find Us" }) }), _jsxs(CardContent, { children: [_jsx("div", { className: "bg-slate-200 rounded-lg h-64 flex items-center justify-center mb-6", children: _jsxs("div", { className: "text-center", children: [_jsx(MapPin, { className: "w-12 h-12 text-slate-400 mx-auto mb-2" }), _jsx("p", { className: "text-slate-600", children: "Map integration would be here" }), _jsx("p", { className: "text-sm text-slate-500", children: "Google Maps or similar service" })] }) }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-slate-800 mb-2", children: "Address" }), _jsx("p", { className: "text-slate-600", children: "123 Swimming Lane, New Cairo, Egypt" })] }), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-slate-800 mb-2", children: "Landmarks" }), _jsx("p", { className: "text-slate-600", children: "Located near Cairo Festival City Mall, accessible via Ring Road" })] }), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-slate-800 mb-2", children: "Parking" }), _jsx("p", { className: "text-slate-600", children: "Free parking available for all students and visitors" })] })] })] })] }) })] }) }) }), _jsx("section", { className: "py-20 bg-white", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Department Contacts" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "Get in touch with the right department for faster assistance." })] }), _jsx("div", { className: "grid md:grid-cols-2 gap-8", children: departments.map((dept, index) => (_jsx(Card, { className: "p-6 hover:shadow-lg transition-shadow", children: _jsxs(CardContent, { className: "p-0", children: [_jsxs("div", { className: "flex items-start justify-between mb-4", children: [_jsx("h3", { className: "text-xl font-semibold text-slate-800", children: dept.name }), _jsx(Badge, { className: "bg-ocean/10 text-ocean", children: "Contact" })] }), _jsx("p", { className: "text-slate-600 mb-4", children: dept.description }), _jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex items-center", children: [_jsx(Mail, { className: "w-4 h-4 text-slate-400 mr-2" }), _jsx("span", { className: "text-slate-600", children: dept.email })] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Phone, { className: "w-4 h-4 text-slate-400 mr-2" }), _jsx("span", { className: "text-slate-600", children: dept.phone })] })] })] }) }, index))) })] }) }), _jsx("section", { className: "py-20 bg-slate-50", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Frequently Asked Questions" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "Quick answers to common questions about our programs and facilities." })] }), _jsx("div", { className: "space-y-6", children: faq.map((item, index) => (_jsx(Card, { className: "p-6", children: _jsxs(CardContent, { className: "p-0", children: [_jsx("h3", { className: "text-lg font-semibold text-slate-800 mb-3", children: item.question }), _jsx("p", { className: "text-slate-600", children: item.answer })] }) }, index))) })] }) })] }));
}
