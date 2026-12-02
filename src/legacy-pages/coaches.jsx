import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
import CoachCard from "@/components/coach-card";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Award, Users, Clock, Star } from "lucide-react";
export default function Coaches() {
    const { data: coaches, isLoading } = useQuery({
        queryKey: ["/api/coaches"],
    });
    const teamStats = [
        {
            icon: Award,
            title: "Combined Experience",
            value: "50+ Years",
            description: "Decades of professional coaching experience",
        },
        {
            icon: Users,
            title: "Students Trained",
            value: "1,000+",
            description: "Successful swimmers across all levels",
        },
        {
            icon: Clock,
            title: "Training Hours",
            value: "10,000+",
            description: "Hours of dedicated instruction",
        },
        {
            icon: Star,
            title: "Certifications",
            value: "25+",
            description: "International coaching certifications",
        },
    ];
    const coachingPhilosophy = [
        {
            title: "Safety First",
            description: "Every lesson begins with water safety awareness and proper technique to prevent injury.",
            icon: "🛡️",
        },
        {
            title: "Individual Attention",
            description: "We recognize that every swimmer is unique and tailor our approach to individual needs.",
            icon: "👥",
        },
        {
            title: "Positive Environment",
            description: "Creating a supportive atmosphere where students feel confident to learn and grow.",
            icon: "🌟",
        },
        {
            title: "Continuous Learning",
            description: "Our coaches stay updated with the latest techniques and teaching methodologies.",
            icon: "📚",
        },
    ];
    return (_jsxs("div", { className: "min-h-screen", children: [_jsx("section", { className: "relative py-24 bg-gradient-to-r from-ocean to-sky", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "text-center text-white", children: [_jsx("h1", { className: "text-5xl font-bold font-poppins mb-6", children: "Meet Our Expert Coaches" }), _jsx("p", { className: "text-xl text-blue-100 max-w-3xl mx-auto", children: "World-class instructors with Olympic training experience, dedicated to helping you achieve your swimming goals through personalized instruction and proven techniques." })] }) }) }), _jsx("section", { className: "py-20 bg-white", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Our Team by Numbers" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "The collective experience and achievements of our coaching staff." })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8", children: teamStats.map((stat, index) => (_jsx(Card, { className: "text-center p-6 hover:shadow-lg transition-shadow", children: _jsxs(CardContent, { className: "p-0", children: [_jsx("div", { className: "w-16 h-16 bg-ocean/10 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx(stat.icon, { className: "w-8 h-8 text-ocean" }) }), _jsx("h3", { className: "text-3xl font-bold text-ocean mb-2", children: stat.value }), _jsx("h4", { className: "text-lg font-semibold text-slate-800 mb-2", children: stat.title }), _jsx("p", { className: "text-slate-600", children: stat.description })] }) }, index))) })] }) }), _jsx("section", { className: "py-20 bg-slate-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Our Coaching Team" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "Meet the experienced professionals who will guide your swimming journey." })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: isLoading ? (Array.from({ length: 6 }).map((_, index) => (_jsxs("div", { className: "bg-slate-50 rounded-xl p-6 text-center", children: [_jsx(Skeleton, { className: "w-32 h-32 rounded-full mx-auto mb-4" }), _jsx(Skeleton, { className: "h-6 w-3/4 mx-auto mb-2" }), _jsx(Skeleton, { className: "h-4 w-1/2 mx-auto mb-2" }), _jsx(Skeleton, { className: "h-4 w-full mx-auto mb-4" }), _jsxs("div", { className: "flex justify-center space-x-2", children: [_jsx(Skeleton, { className: "h-6 w-16" }), _jsx(Skeleton, { className: "h-6 w-16" })] })] }, index)))) : (coaches?.map((coach) => (_jsx(CoachCard, { name: coach.fullName, title: "Swimming Coach", experience: `${coach.experience}+ years experience`, specialties: coach.specialties, imageUrl: coach.imageUrl, bio: coach.bio }, coach.id)))) })] }) }), _jsx("section", { className: "py-20 bg-white", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Our Coaching Philosophy" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "The principles that guide our approach to swimming instruction and student development." })] }), _jsx("div", { className: "grid md:grid-cols-2 gap-8", children: coachingPhilosophy.map((principle, index) => (_jsx(Card, { className: "p-6 hover:shadow-lg transition-shadow", children: _jsx(CardContent, { className: "p-0", children: _jsxs("div", { className: "flex items-start space-x-4", children: [_jsx("div", { className: "text-4xl", children: principle.icon }), _jsxs("div", { className: "flex-1", children: [_jsx("h3", { className: "text-xl font-semibold text-slate-800 mb-2", children: principle.title }), _jsx("p", { className: "text-slate-600", children: principle.description })] })] }) }) }, index))) })] }) }), _jsx("section", { className: "py-20 bg-slate-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold font-poppins text-slate-800 mb-4", children: "Coach Qualifications" }), _jsx("p", { className: "text-lg text-slate-600 max-w-2xl mx-auto", children: "Every coach at Aquaguard Swimming Academy meets our rigorous standards for education and certification." })] }), _jsxs("div", { className: "grid lg:grid-cols-2 gap-12", children: [_jsx(Card, { className: "p-8", children: _jsxs(CardContent, { className: "p-0", children: [_jsx("h3", { className: "text-2xl font-bold text-slate-800 mb-6", children: "Required Certifications" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center", children: [_jsx(Badge, { className: "bg-ocean/10 text-ocean mr-3", children: "Required" }), _jsx("span", { className: "text-slate-600", children: "Water Safety Instructor (WSI)" })] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Badge, { className: "bg-ocean/10 text-ocean mr-3", children: "Required" }), _jsx("span", { className: "text-slate-600", children: "CPR/AED Certification" })] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Badge, { className: "bg-ocean/10 text-ocean mr-3", children: "Required" }), _jsx("span", { className: "text-slate-600", children: "First Aid Certification" })] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Badge, { className: "bg-emerald/10 text-emerald mr-3", children: "Preferred" }), _jsx("span", { className: "text-slate-600", children: "Swim Coaching Certification" })] }), _jsxs("div", { className: "flex items-center", children: [_jsx(Badge, { className: "bg-emerald/10 text-emerald mr-3", children: "Preferred" }), _jsx("span", { className: "text-slate-600", children: "Competitive Swimming Background" })] })] })] }) }), _jsx(Card, { className: "p-8", children: _jsxs(CardContent, { className: "p-0", children: [_jsx("h3", { className: "text-2xl font-bold text-slate-800 mb-6", children: "Ongoing Training" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-start", children: [_jsx("div", { className: "w-2 h-2 bg-ocean rounded-full mt-2 mr-3 flex-shrink-0" }), _jsx("span", { className: "text-slate-600", children: "Monthly professional development workshops" })] }), _jsxs("div", { className: "flex items-start", children: [_jsx("div", { className: "w-2 h-2 bg-ocean rounded-full mt-2 mr-3 flex-shrink-0" }), _jsx("span", { className: "text-slate-600", children: "Annual swimming technique seminars" })] }), _jsxs("div", { className: "flex items-start", children: [_jsx("div", { className: "w-2 h-2 bg-ocean rounded-full mt-2 mr-3 flex-shrink-0" }), _jsx("span", { className: "text-slate-600", children: "Regular safety protocol updates" })] }), _jsxs("div", { className: "flex items-start", children: [_jsx("div", { className: "w-2 h-2 bg-ocean rounded-full mt-2 mr-3 flex-shrink-0" }), _jsx("span", { className: "text-slate-600", children: "Peer mentoring and collaboration" })] }), _jsxs("div", { className: "flex items-start", children: [_jsx("div", { className: "w-2 h-2 bg-ocean rounded-full mt-2 mr-3 flex-shrink-0" }), _jsx("span", { className: "text-slate-600", children: "Access to latest coaching resources" })] })] })] }) })] })] }) })] }));
}
