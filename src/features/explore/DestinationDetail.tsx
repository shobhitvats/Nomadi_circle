"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Calendar, Wallet, Star, Share2, Heart } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

// Mock data lookup


export default function DestinationDetail({ id }: { id: string }) {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:3001/destinations/${id}`)
            .then(res => res.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch destination details:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className="min-h-screen bg-background flex items-center justify-center text-white">Loading...</div>;
    }

    if (!data) {
        return <div className="min-h-screen bg-background flex items-center justify-center text-white">Destination not found</div>;
    }

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Hero Image */}
            <div className="relative h-[40vh] md:h-[50vh]">
                <img src={data.image} alt={data.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 z-10">
                    <Button variant="secondary" size="icon" className="rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 text-white" asChild>
                        <Link href="/explore">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                    </Button>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="container mx-auto">
                        <div className="flex items-end justify-between">
                            <div>
                                <h1 className="text-4xl md:text-6xl font-heading font-bold mb-2">{data.name}</h1>
                                <p className="text-lg opacity-90 flex items-center gap-2">
                                    <MapPin className="w-5 h-5" /> {data.region}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Button size="icon" variant="ghost" className="rounded-full bg-white/10 hover:bg-white/20 text-white">
                                    <Share2 className="w-5 h-5" />
                                </Button>
                                <Button size="icon" variant="ghost" className="rounded-full bg-white/10 hover:bg-white/20 text-white">
                                    <Heart className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Main Info */}
                    <div className="md:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-2xl font-heading font-bold mb-4">Overview</h2>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                {data.description}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-heading font-bold mb-4">Highlights</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {data.highlights?.map((item: string) => (
                                    <div key={item} className="p-4 rounded-xl bg-muted/50 border border-border/50 flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-primary" />
                                        <span className="font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar / Quick Stats */}
                    <div className="space-y-6">
                        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-6">
                            <h3 className="font-bold text-lg border-b pb-2">Trip Essentials</h3>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                    <Calendar className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">Best Time</div>
                                    <div className="font-semibold">{data.stats?.bestTime}</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                    <Wallet className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">Avg Budget</div>
                                    <div className="font-semibold">{data.stats?.budget}</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center">
                                    <Star className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">Vibe Score</div>
                                    <div className="font-semibold">{data.vibeScore} / 10</div>
                                </div>
                            </div>

                            <Button className="w-full h-12 text-lg">Plan a Trip Here</Button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
