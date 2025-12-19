"use client";

import { PartnerCard } from "@/components/go-out/PartnerCard";
import { PostNeedModal } from "@/components/go-out/PostNeedModal";
import { BottomNav } from "@/components/layout/BottomNav";
import { Button } from "@/components/ui/button";
import { Plus, Users } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Trekking", "Road Trip", "Backpacking", "Event"];

export default function GoOutPage() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [isPostModalOpen, setIsPostModalOpen] = useState(false);
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3001/go-out/requests', { headers: { 'Cache-Control': 'no-cache' } })
            .then(res => res.json())
            .then(data => {
                setRequests(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch requests:", err);
                setLoading(false);
            });
    }, []);

    const filteredRequests = activeFilter === "All"
        ? requests
        : requests.filter(req => req.trip.type === activeFilter);

    return (
        <div className="min-h-screen bg-muted/30 pb-20 md:pl-64">
            {/* Header */}
            <div className="bg-background border-b border-border/50 p-6 sticky top-0 z-30">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
                            <Users className="w-6 h-6 text-primary" /> Find Travel Partners
                        </h1>
                        <p className="text-muted-foreground text-sm">Connect with travelers heading your way.</p>
                    </div>
                    <Button onClick={() => setIsPostModalOpen(true)} className="bg-secondary hover:bg-secondary/90">
                        <Plus className="w-4 h-4 mr-2" /> Post Your Need
                    </Button>
                </div>

                {/* Filters */}
                <div className="max-w-5xl mx-auto mt-6 flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                    {FILTERS.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border",
                                activeFilter === filter
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "bg-background border-border hover:border-primary/50 text-muted-foreground"
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <main className="max-w-5xl mx-auto p-6">
                {loading ? (
                    <div className="text-center py-12 text-muted-foreground">Loading requests...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredRequests.map((req) => (
                            <PartnerCard key={req.id} request={req} />
                        ))}
                    </div>
                )}
            </main>

            <PostNeedModal isOpen={isPostModalOpen} onClose={() => setIsPostModalOpen(false)} />
            <BottomNav />
        </div>
    );
}
