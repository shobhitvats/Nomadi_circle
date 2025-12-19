"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Header() {
    const pathname = usePathname();

    const navItems = [
        { href: '/explore', label: 'Destinations' },
        { href: '/community', label: 'Community' },
        { href: '/go-out', label: 'Trips' },
        { href: '/wiki', label: 'Stories' },
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container flex h-20 max-w-7xl items-center justify-between px-8 mx-auto">
                <div className="flex items-center">
                    <Link className="flex items-center" href="/feed">
                        <span className="font-serif text-2xl font-bold text-gray-900 tracking-tight">
                            Offbeat Atlas
                        </span>
                    </Link>
                </div>

                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors",
                                    isActive ? "text-green-800" : "text-gray-500 hover:text-gray-800"
                                )}
                            >
                                {item.label}
                            </Link>
                        );
                    })}

                    <Link href="/profile/me">
                        <div className={cn(
                            "flex items-center gap-2 text-sm font-medium transition-colors",
                            pathname.startsWith('/profile') ? "text-green-800" : "text-gray-500 hover:text-gray-800"
                        )}>
                            <span>Profile</span>
                            <img
                                src="https://github.com/shadcn.png"
                                alt="Profile"
                                className="w-8 h-8 rounded-full border border-gray-200"
                            />
                        </div>
                    </Link>
                </nav>
            </div>
        </header>
    );
}
