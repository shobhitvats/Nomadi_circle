"use client";

import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

interface Story {
    id: number;
    name: string;
    image: string;
    isUser?: boolean;
}

interface StoryViewerProps {
    stories: Story[];
    initialStoryIndex: number;
    onClose: () => void;
}

export function StoryViewer({ stories, initialStoryIndex, onClose }: StoryViewerProps) {
    const [currentIndex, setCurrentIndex] = useState(initialStoryIndex);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Reset progress when index changes
        setProgress(0);

        // Auto-advance timer
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    handleNext();
                    return 0;
                }
                return prev + 2; // 50ms * 50 = 2.5s duration roughly
            });
        }, 50);

        return () => clearInterval(timer);
    }, [currentIndex]);

    const handleNext = () => {
        if (currentIndex < stories.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            onClose();
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const currentStory = stories[currentIndex];

    return (
        <div className="fixed inset-0 z-[60] bg-black flex items-center justify-center">
            {/* Progress Bar */}
            <div className="absolute top-4 left-4 right-4 flex gap-1 z-20">
                {stories.map((story, idx) => (
                    <div key={story.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-white transition-all duration-100 ease-linear"
                            style={{
                                width: idx < currentIndex ? "100%" : idx === currentIndex ? `${progress}%` : "0%"
                            }}
                        />
                    </div>
                ))}
            </div>

            {/* Header */}
            <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-20 text-white">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-white/50">
                        <img src={currentStory.image} alt={currentStory.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="font-semibold text-sm">{currentStory.name}</span>
                    <span className="text-xs text-white/70">2h</span>
                </div>
                <button onClick={onClose}>
                    <X className="w-6 h-6" />
                </button>
            </div>

            {/* Navigation Areas */}
            <div className="absolute inset-0 flex z-10">
                <div className="w-1/3 h-full" onClick={handlePrev} />
                <div className="w-1/3 h-full" onClick={handleNext} /> {/* Center tap also next */}
                <div className="w-1/3 h-full" onClick={handleNext} />
            </div>

            {/* Story Image */}
            <div className="w-full h-full relative">
                <img
                    src={currentStory.image}
                    alt={currentStory.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40 pointer-events-none" />
            </div>

            {/* Reply Input */}
            <div className="absolute bottom-4 left-4 right-4 z-20">
                <input
                    type="text"
                    placeholder="Send a message..."
                    className="w-full bg-transparent border border-white/50 rounded-full px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:border-white focus:bg-black/20"
                />
            </div>
        </div>
    );
}
