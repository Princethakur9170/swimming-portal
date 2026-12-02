import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const { toast } = useToast();
    const contactMutation = useMutation({
        mutationFn: async (data) => {
            const response = await apiRequest("POST", "/api/contact", data);
            return response.json();
        },
        onSuccess: () => {
            toast({
                title: "Message sent successfully!",
                description: "We'll get back to you soon.",
            });
            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            });
        },
        onError: () => {
            toast({
                title: "Failed to send message",
                description: "Please try again later.",
                variant: "destructive",
            });
        },
    });
    const handleSubmit = (e) => {
        e.preventDefault();
        contactMutation.mutate(formData);
    };
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    return (_jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-2xl font-semibold text-slate-800", children: "Send Message" }) }), _jsx(CardContent, { children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "name", className: "block text-sm font-medium text-slate-700 mb-2", children: "Name" }), _jsx(Input, { id: "name", name: "name", type: "text", value: formData.name, onChange: handleChange, required: true, className: "focus:ring-ocean focus:border-ocean", placeholder: "Your name" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "email", className: "block text-sm font-medium text-slate-700 mb-2", children: "Email" }), _jsx(Input, { id: "email", name: "email", type: "email", value: formData.email, onChange: handleChange, required: true, className: "focus:ring-ocean focus:border-ocean", placeholder: "Your email" })] })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "phone", className: "block text-sm font-medium text-slate-700 mb-2", children: "Phone (Optional)" }), _jsx(Input, { id: "phone", name: "phone", type: "tel", value: formData.phone, onChange: handleChange, className: "focus:ring-ocean focus:border-ocean", placeholder: "Your phone number" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "subject", className: "block text-sm font-medium text-slate-700 mb-2", children: "Subject" }), _jsx(Input, { id: "subject", name: "subject", type: "text", value: formData.subject, onChange: handleChange, required: true, className: "focus:ring-ocean focus:border-ocean", placeholder: "Message subject" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "message", className: "block text-sm font-medium text-slate-700 mb-2", children: "Message" }), _jsx(Textarea, { id: "message", name: "message", rows: 5, value: formData.message, onChange: handleChange, required: true, className: "focus:ring-ocean focus:border-ocean", placeholder: "Your message" })] }), _jsx(Button, { type: "submit", className: "w-full btn-ocean", disabled: contactMutation.isPending, children: contactMutation.isPending ? "Sending..." : "Send Message" })] }) })] }));
}
