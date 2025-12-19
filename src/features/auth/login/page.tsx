"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Mail, Lock, Apple, Smartphone } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { GoogleLoginButton } from "@/components/auth/GoogleLoginButton";

export default function LoginPage() {
    const [authMethod, setAuthMethod] = useState<"email" | "phone">("email");

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex w-1/2 bg-teal-900 relative overflow-hidden items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay" />
                <div className="relative z-10 p-12 text-white max-w-lg">
                    <h2 className="text-5xl font-heading font-bold mb-6">
                        Welcome back, <br /> Nomad.
                    </h2>
                    <p className="text-xl font-light text-gray-200">
                        Your next adventure is waiting. Log in to access your saved itineraries and connect with your travel tribe.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <h1 className="text-3xl font-heading font-bold text-foreground">Sign in</h1>
                        <p className="text-muted-foreground mt-2">
                            New to Nomadi Circle?{" "}
                            <Link href="/signup" className="text-primary hover:underline font-medium">
                                Create an account
                            </Link>
                        </p>
                    </div>

                    <div className="space-y-4">
                        {/* Social Auth */}
                        <div className="space-y-4">
                            <GoogleLoginButton />

                            <Button variant="outline" className="w-full h-12 text-base font-medium relative">
                                <Apple className="w-5 h-5 absolute left-4" />
                                Continue with Apple
                            </Button>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-muted" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                            </div>
                        </div>

                        {/* Toggle Method */}
                        <div className="flex justify-center">
                            <div className="flex items-center p-1 bg-muted rounded-lg">
                                <button
                                    onClick={() => setAuthMethod("email")}
                                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${authMethod === "email" ? "bg-white shadow-sm text-foreground" : "text-muted-foreground"
                                        }`}
                                >
                                    Email
                                </button>
                                <button
                                    onClick={() => setAuthMethod("phone")}
                                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${authMethod === "phone" ? "bg-white shadow-sm text-foreground" : "text-muted-foreground"
                                        }`}
                                >
                                    Phone
                                </button>
                            </div>
                        </div>

                        {/* Form Fields */}
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            {authMethod === "email" ? (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Email address</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input type="email" placeholder="hello@example.com" className="pl-10" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Password</label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input type="password" placeholder="••••••••" />
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Phone Number</label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input type="tel" placeholder="+91 98765 43210" className="pl-10" />
                                    </div>
                                </div>
                            )}

                            <Button className="w-full h-11 text-base" asChild>
                                <Link href="/onboarding">
                                    Sign In <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
