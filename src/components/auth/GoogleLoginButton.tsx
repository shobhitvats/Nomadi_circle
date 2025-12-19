"use client";

import { Button } from "@/components/ui/button";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function GoogleLoginButton() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleGoogleLogin = async () => {
        setIsLoading(true);
        try {
            await signInWithPopup(auth, googleProvider);
            // AuthContext will detect the change and update state
            router.push("/feed");
        } catch (error) {
            console.error("Login failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            variant="outline"
            className="w-full h-12 text-base font-medium relative"
            onClick={handleGoogleLogin}
            disabled={isLoading}
        >
            {isLoading ? (
                "Connecting..."
            ) : (
                <>
                    <img
                        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                        alt="Google"
                        className="w-5 h-5 absolute left-4"
                    />
                    Continue with Google
                </>
            )}
        </Button>
    );
}
