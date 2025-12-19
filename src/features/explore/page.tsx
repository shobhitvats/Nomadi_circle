"use client";

import { useState, useEffect } from "react";
import { Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const CHIPS = ["Manali", "Goa", "Spiti", "Varkala", "Rishikesh", "Udaipur"];

export default function ExplorePage() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [activeFilter, setActiveFilter] = useState<string | null>(null);
    const [isAIModalOpen, setIsAIModalOpen] = useState(false);
    const [destinations, setDestinations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { token } = useAuth();

    useEffect(() => {
        fetch('http://localhost:3001/destinations')
            .then(res => res.json())
            .then(data => {
                setDestinations(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch destinations:", err);
                setLoading(false);
            });
    }, []);

    const filteredDestinations = destinations.filter(dest => {
        const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dest.tags.toLowerCase().includes(searchQuery.toLowerCase());

        // Simple chip matching logic
        const matchesChip = activeFilter
            ? (dest.name.includes(activeFilter) || dest.tags.includes(activeFilter))
            : true;

        return matchesSearch && matchesChip;
    });

    return (
        <div className="min-h-screen bg-background text-foreground font-sans pb-24">
            {/* Status Bar Placeholder */}
            <div className="h-6 w-full" />

            <main className="container max-w-2xl mx-auto px-4">
                {/* Search Section */}
                <section className="mt-4">
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                            <Search className="text-muted-foreground w-5 h-5" />
                        </span>
                        <input
                            className="w-full bg-muted/50 border border-border/40 rounded-xl pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground focus:ring-1 focus:ring-primary outline-none transition-all"
                            placeholder="Search destinations, activities..."
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Filter Chips */}
                    <div className="mt-4">
                        <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-2">
                            <button
                                onClick={() => setActiveFilter(null)}
                                className={cn(
                                    "px-4 py-1.5 rounded-full text-sm font-medium flex-shrink-0 transition-colors border",
                                    activeFilter === null
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "bg-background text-muted-foreground border-border hover:border-primary hover:text-foreground"
                                )}
                            >
                                All
                            </button>
                            {CHIPS.map((chip) => (
                                <button
                                    key={chip}
                                    onClick={() => setActiveFilter(chip === activeFilter ? null : chip)}
                                    className={cn(
                                        "px-4 py-1.5 rounded-full text-sm font-medium flex-shrink-0 transition-colors border",
                                        activeFilter === chip
                                            ? "bg-primary text-primary-foreground border-primary"
                                            : "bg-background text-muted-foreground border-border hover:border-primary hover:text-foreground"
                                    )}
                                >
                                    {chip}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* AI Itinerary Button */}
                <section className="mt-6">
                    <button
                        onClick={() => setIsAIModalOpen(true)}
                        className="w-full bg-gradient-to-r from-primary to-secondary text-white rounded-2xl py-4 flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all transform hover:scale-[1.02]"
                    >
                        <Sparkles className="w-6 h-6" />
                        <span className="font-semibold text-lg">Ask AI Travel Itinerary</span>
                    </button>
                </section>

                {/* Discover Next Section */}
                <section className="mt-8">
                    <h2 className="text-foreground text-xl font-heading font-bold mb-4">Discover Next</h2>
                    <div className="space-y-4">
                        {loading ? (
                            <div className="text-center py-10 text-muted-foreground">Loading destinations...</div>
                        ) : filteredDestinations.length > 0 ? (
                            filteredDestinations.map((dest) => (
                                <article
                                    key={dest.id}
                                    className="relative h-48 rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-md transition-all"
                                    onClick={() => router.push(`/explore/details?id=${dest.id}`)}
                                >
                                    <img
                                        alt={dest.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src={dest.image}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    <div className="absolute bottom-0 left-0 p-4 text-white">
                                        <h3 className="text-2xl font-bold font-heading">{dest.name}</h3>
                                        <p className="text-sm text-gray-200">{dest.tags}</p>
                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="text-center py-10 text-muted-foreground">
                                <p>No destinations found.</p>
                                <button
                                    onClick={() => { setSearchQuery(""); setActiveFilter(null); }}
                                    className="mt-2 text-primary hover:underline"
                                >
                                    Clear filters
                                </button>
                            </div>
                        )}
                    </div>
                </section>
            </main>

            {/* AI Modal */}
            {isAIModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-card w-full max-w-md rounded-2xl p-6 border border-border shadow-2xl">
                        <h3 className="text-xl font-bold text-foreground mb-2 font-heading">AI Travel Planner</h3>
                        <p className="text-muted-foreground mb-6 text-sm">Describe your dream trip and let our AI build an itinerary for you.</p>
                        <textarea
                            className="w-full h-32 bg-muted/30 rounded-xl p-4 text-foreground placeholder:text-muted-foreground border border-border focus:ring-1 focus:ring-primary mb-4 resize-none"
                            placeholder="e.g. A 5-day backpacking trip to Spiti Valley in October..."
                        />
                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsAIModalOpen(false)}
                                className="flex-1 py-3 rounded-xl bg-muted text-foreground font-medium hover:bg-muted/80 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={async () => {
                                    try {
                                        const textarea = document.querySelector('textarea');
                                        const prompt = textarea ? textarea.value : "";
                                        if (!prompt) return;

                                        const res = await fetch('http://localhost:3001/ai/generate', {
                                            method: 'POST',
                                            headers: {
                                                'Content-Type': 'application/json',
                                                'Authorization': `Bearer ${token}`
                                            },
                                            body: JSON.stringify({ prompt })
                                        });

                                        if (res.ok) {
                                            const data = await res.json();
                                            alert(data.itinerary);
                                            setIsAIModalOpen(false);
                                        }
                                    } catch (err) {
                                        console.error("AI generation failed:", err);
                                        alert("Failed to generate itinerary");
                                    }
                                }}
                                className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                            >
                                Generate
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
