"use client";

import { cn } from "@/lib/utils";
import { PostCard } from "@/components/feed/PostCard";
import { CreatePostButton } from "@/components/feed/CreatePostButton";
import { useEffect, useState } from "react";
import { useGeolocation } from "@/hooks/useGeolocation";
import { Plus } from "lucide-react";

const CATEGORIES = [
    { name: 'Cultural Immersions', img: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=150&h=150&auto=format&fit=crop' },
    { name: 'Hidden Gems', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=150&h=150&auto=format&fit=crop' },
    { name: 'Local Flavors', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=150&h=150&auto=format&fit=crop' },
    { name: 'Sustainable Treks', img: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=150&h=150&auto=format&fit=crop' },
    { name: 'Art & Craft', img: 'https://images.unsplash.com/photo-1459749411177-3c2ea81583aa?q=80&w=150&h=150&auto=format&fit=crop' },
];

export default function FeedPage() {
    const [activeTab, setActiveTab] = useState<"global" | "following" | "near_me">("global");
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { location, getCurrentPosition } = useGeolocation();

    useEffect(() => {
        if (activeTab === "near_me") {
            getCurrentPosition();
        }
    }, [activeTab]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch('http://localhost:3001/feed');
                const data = await res.json();

                // Map API data to PostCard props
                const mappedPosts = data.map((post: any) => ({
                    id: post.id,
                    user: {
                        name: post.user.name,
                        image: post.user.avatar,
                        location: post.location
                    },
                    content: {
                        image: post.image,
                        text: post.caption,
                        date: "July 5, 2023", // Mock date for now
                        tags: ["Offbeat", "Travel"], // Mock tags
                        tripSummary: post.tripData ? {
                            duration: `${post.tripData.days} Days`,
                            cost: post.tripData.budget,
                            stops: post.tripData.stops
                        } : undefined
                    },
                    stats: {
                        likes: post.likes,
                        comments: post.comments
                    }
                }));
                setPosts(mappedPosts);
            } catch (error) {
                console.error("Failed to fetch posts:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [activeTab, location]);

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-gray-900 font-sans pb-20">
            <div className="max-w-6xl mx-auto px-4 py-8">

                {/* Category Circles */}
                <div className="flex justify-center gap-6 md:gap-10 mb-12 overflow-x-auto pb-4 scrollbar-hide">
                    {CATEGORIES.map((cat, i) => (
                        <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer min-w-[80px]">
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-white shadow-md overflow-hidden transition-transform group-hover:scale-105 ring-2 ring-transparent group-hover:ring-green-700/20">
                                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="text-xs font-medium text-gray-600 text-center leading-tight">{cat.name}</span>
                        </div>
                    ))}
                </div>

                {/* Feed Tabs */}
                <div className="flex gap-6 mb-8 border-b border-gray-200 text-sm">
                    <button
                        onClick={() => setActiveTab("global")}
                        className={cn("pb-2 font-semibold transition-colors", activeTab === "global" ? "border-b-2 border-green-800 text-green-900" : "text-gray-400 hover:text-gray-600")}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setActiveTab("following")}
                        className={cn("pb-2 font-semibold transition-colors", activeTab === "following" ? "border-b-2 border-green-800 text-green-900" : "text-gray-400 hover:text-gray-600")}
                    >
                        Following
                    </button>
                    <button
                        onClick={() => setActiveTab("near_me")}
                        className={cn("pb-2 font-semibold transition-colors", activeTab === "near_me" ? "border-b-2 border-green-800 text-green-900" : "text-gray-400 hover:text-gray-600")}
                    >
                        Near Me
                    </button>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Main Post (Large) - Takes 2 columns */}
                    <div className="md:col-span-2 space-y-6">
                        {loading ? (
                            <div className="bg-white rounded-xl border border-gray-100 h-96 animate-pulse" />
                        ) : posts.filter(p => activeTab === 'global' || (activeTab === 'following' && p.id % 2 === 0) || (activeTab === 'near_me' && p.user.location.includes('India'))).length > 0 ? (
                            posts
                                .filter(p => activeTab === 'global' || (activeTab === 'following' && p.id % 2 === 0) || (activeTab === 'near_me' && p.user.location.includes('India')))
                                .slice(0, 2).map(post => (
                                    <PostCard key={post.id} post={post} variant="default" />
                                ))
                        ) : (
                            <div className="text-center py-10 text-gray-400">No posts found.</div>
                        )}
                    </div>

                    {/* Sidebar Posts (Small) - Takes 1 column */}
                    <div className="space-y-6">
                        {loading ? (
                            <div className="bg-white rounded-xl border border-gray-100 h-64 animate-pulse" />
                        ) : posts.filter(p => activeTab === 'global' || (activeTab === 'following' && p.id % 2 === 0) || (activeTab === 'near_me' && p.user.location.includes('India'))).length > 2 ? (
                            posts
                                .filter(p => activeTab === 'global' || (activeTab === 'following' && p.id % 2 === 0) || (activeTab === 'near_me' && p.user.location.includes('India')))
                                .slice(2).map(post => (
                                    <PostCard key={post.id} post={post} variant="compact" />
                                ))
                        ) : (
                            <div className="bg-white p-6 rounded-xl border border-gray-100 text-center">
                                <p className="text-sm text-gray-500">More posts coming soon!</p>
                            </div>
                        )}

                        {/* Sticky Create Button (Desktop) */}
                        <div className="hidden md:flex justify-center mt-8 sticky top-24">
                            <button className="w-16 h-16 bg-green-700 text-white rounded-full shadow-2xl flex flex-col items-center justify-center transition-transform hover:scale-110 active:scale-95">
                                <Plus className="w-8 h-8" />
                                <span className="text-[10px] uppercase tracking-tighter font-bold mt-1">Create</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Create Button */}
            <div className="md:hidden">
                <CreatePostButton />
            </div>
        </div>
    );
}
