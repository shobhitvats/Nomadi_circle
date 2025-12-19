"use client";

import { Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { StoryViewer } from "./StoryViewer";

export function StoriesRail() {
    const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);
    const [stories, setStories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3001/stories')
            .then(res => res.json())
            .then(data => {
                setStories(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch stories:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="h-24 flex items-center justify-center text-muted-foreground text-sm">Loading stories...</div>;
    }

    return (
        <>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-4 md:px-0">
                {stories.map((story, index) => (
                    <button
                        key={story.id}
                        onClick={() => setSelectedStoryIndex(index)}
                        className="flex flex-col items-center space-y-2 min-w-[72px] focus:outline-none group"
                    >
                        <div className={`relative w-16 h-16 rounded-full p-[2px] ${story.isUser ? "bg-muted" : "bg-gradient-to-tr from-primary to-secondary"} group-hover:scale-105 transition-transform duration-300`}>
                            <div className="w-full h-full rounded-full border-2 border-background overflow-hidden relative">
                                <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                                {story.isUser && (
                                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                        <Plus className="w-6 h-6 text-white" />
                                    </div>
                                )}
                            </div>
                        </div>
                        <span className="text-xs font-medium truncate w-full text-center text-muted-foreground group-hover:text-foreground transition-colors">{story.name}</span>
                    </button>
                ))}
            </div>

            {selectedStoryIndex !== null && (
                <StoryViewer
                    stories={stories}
                    initialStoryIndex={selectedStoryIndex}
                    onClose={() => setSelectedStoryIndex(null)}
                />
            )}
        </>
    );
}
