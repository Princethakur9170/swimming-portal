import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    useEffect(() => {
        const token = localStorage.getItem("token");
        const userData = localStorage.getItem("user");
        const profileData = localStorage.getItem("profile");
        if (token && userData) {
            setUser(JSON.parse(userData));
            if (profileData) {
                setProfile(JSON.parse(profileData));
            }
        }
        setLoading(false);
    }, []);
    const login = async (email, password) => {
        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });
            if (!response.ok) {
                throw new Error("Login failed");
            }
            const data = await response.json();
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            if (data.profile) {
                localStorage.setItem("profile", JSON.stringify(data.profile));
            }
            setUser(data.user);
            setProfile(data.profile);
            toast({
                title: "Login successful",
                description: "Welcome back!",
            });
        }
        catch (error) {
            toast({
                title: "Login failed",
                description: "Please check your credentials and try again.",
                variant: "destructive",
            });
            throw error;
        }
    };
    const register = async (data) => {
        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                throw new Error("Registration failed");
            }
            const result = await response.json();
            localStorage.setItem("token", result.token);
            localStorage.setItem("user", JSON.stringify(result.user));
            localStorage.setItem("profile", JSON.stringify(result.member));
            setUser(result.user);
            setProfile(result.member);
            toast({
                title: "Registration successful",
                description: "Welcome to Aquaguard Swimming Academy!",
            });
        }
        catch (error) {
            toast({
                title: "Registration failed",
                description: "Please try again.",
                variant: "destructive",
            });
            throw error;
        }
    };
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("profile");
        setUser(null);
        setProfile(null);
        toast({
            title: "Logged out",
            description: "See you soon!",
        });
    };
    return (_jsx(AuthContext.Provider, { value: {
            user,
            profile,
            login,
            register,
            logout,
            loading,
        }, children: children }));
}
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
