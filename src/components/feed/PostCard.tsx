"use client";

import { Heart, MessageCircle, Bookmark, Share2, MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

interface PostProps {
    post: {
        id: number;
        user: {
            name: string;
            image: string;
            location: string;
        };
        content: {
            image?: string;
            text: string;
            date?: string; // Added date
            tags?: string[]; // Added tags
        };
        stats: {
            likes: number;
            comments: number;
        };
    };
    variant?: "default" | "compact";
}

export function PostCard({ post, variant = "default" }: PostProps) {
    const [isLiked, setIsLiked] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [likeCount, setLikeCount] = useState(post.stats.likes);
    const { token } = useAuth();

    const handleLike = async () => {
        const newIsLiked = !isLiked;
        setIsLiked(newIsLiked);
        setLikeCount(prev => newIsLiked ? prev + 1 : prev - 1);

        try {
            const res = await fetch(`http://localhost:3001/posts/${post.id}/like`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                // Sync with server response if needed, but optimistic is usually enough
                setIsLiked(data.liked);
                // Revert if server disagrees (optional, but good practice)
                if (data.liked !== newIsLiked) {
                    setLikeCount(prev => data.liked ? prev + 1 : prev - 1);
                }
            } else {
                // Revert on error
                setIsLiked(!newIsLiked);
                setLikeCount(prev => !newIsLiked ? prev + 1 : prev - 1);
            }
        } catch (err) {
            console.error("Failed to like post:", err);
            // Revert on error
            setIsLiked(!newIsLiked);
            setLikeCount(prev => !newIsLiked ? prev + 1 : prev - 1);
        }
    };

    const handleSave = async () => {
        const newIsSaved = !isSaved;
        setIsSaved(newIsSaved);

        try {
            const res = await fetch(`http://localhost:3001/posts/${post.id}/save`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!res.ok) {
                setIsSaved(!newIsSaved);
            }
        } catch (err) {
            console.error("Failed to save post:", err);
            setIsSaved(!newIsSaved);
        }
    };

    if (variant === "compact") {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-3 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <img src={post.user.image} className="w-8 h-8 rounded-full object-cover" alt={post.user.name} />
                        <h4 className="font-semibold text-xs text-gray-900">{post.user.name} • {post.user.location.split(',')[0]}</h4>
                    </div>
                    <button className="text-gray-400 text-xs"><MoreHorizontal className="w-4 h-4" /></button>
                </div>
                {post.content.image && (
                    <img src={post.content.image} className="w-full h-48 object-cover" alt="Post content" />
                )}
                <div className="p-3 space-y-2">
                    <p className="text-xs text-gray-700 line-clamp-2">{post.content.text}</p>
                    <div className="flex justify-between text-[10px] text-gray-400 items-center">
                        <div className="flex gap-3">
                            <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {likeCount}</span>
                            <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {post.stats.comments}</span>
                        </div>
                        <div className="flex gap-3">
                            <Bookmark className="w-3 h-3" />
                            <Share2 className="w-3 h-3" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <img src={post.user.image} className="w-10 h-10 rounded-full object-cover" alt={post.user.name} />
                    <div>
                        <h4 className="font-semibold text-sm text-gray-900">{post.user.name} • {post.user.location}</h4>
                        <p className="text-[10px] text-gray-400">{post.content.date || "Just now"}</p>
                    </div>
                </div>
                <button className="text-gray-400"><MoreHorizontal className="w-5 h-5" /></button>
            </div>

            {post.content.image && (
                <img src={post.content.image} className="w-full object-cover max-h-[500px]" alt="Post content" />
            )}

            <div className="p-4 space-y-3">
                <p className="text-sm text-gray-700 leading-relaxed">
                    {post.content.text}
                    {post.content.tags && post.content.tags.length > 0 && (
                        <span className="block mt-1 text-green-700 font-medium cursor-pointer">
                            {post.content.tags.map(tag => `#${tag}`).join(' ')}
                        </span>
                    )}
                </p>
                <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                    <div className="flex gap-4">
                        <button onClick={handleLike} className={cn("flex items-center gap-1 text-xs transition-colors", isLiked ? "text-red-500" : "text-gray-500 hover:text-gray-700")}>
                            <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
                            <span className="text-sm">{likeCount}</span>
                        </button>
                        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
                            <MessageCircle className="w-5 h-5" />
                            <span className="text-sm">{post.stats.comments}</span>
                        </button>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={handleSave} className={cn("text-gray-400 hover:text-green-700 transition-colors", isSaved && "text-green-700")}>
                            <Bookmark className={cn("w-5 h-5", isSaved && "fill-current")} />
                        </button>
                        <button className="text-gray-400 hover:text-gray-600">
                            <Share2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
