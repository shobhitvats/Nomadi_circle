"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Send, Sparkles, Map, Calendar, Home } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface AIChatWindowProps {
    onClose: () => void;
}

const QUICK_ACTIONS = [
    { label: "Plan a Trip", icon: Map, action: "/explore" },
    { label: "Find Stays", icon: Home, action: "/stays" },
    { label: "Festivals", icon: Calendar, action: "/festivals" },
];

export function AIChatWindow({ onClose }: AIChatWindowProps) {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm Nomadi AI. Where are you dreaming of going next?", sender: "ai" }
    ]);
    const [inputText, setInputText] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!inputText.trim()) return;

        const userMsg = { id: Date.now(), text: inputText, sender: "user" };
        setMessages(prev => [...prev, userMsg]);
        setInputText("");
        setIsTyping(true);

        // Mock AI response
        setTimeout(() => {
            setIsTyping(false);
            const aiMsg = {
                id: Date.now() + 1,
                text: "That sounds exciting! I can help you find the best spots, stays, and events there. Check out the Explore tab for more.",
                sender: "ai"
            };
            setMessages(prev => [...prev, aiMsg]);
        }, 1500);
    };

    const handleQuickAction = (action: string) => {
        onClose();
        router.push(action);
    };

    return (
        <div className="fixed bottom-24 right-4 md:right-8 w-[90vw] md:w-96 h-[500px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 animate-in slide-in-from-bottom-10 fade-in duration-300">
            {/* Header */}
            <div className="p-4 bg-primary text-primary-foreground flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold">
                    <Sparkles className="w-5 h-5" /> Nomadi AI
                </div>
                <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30" ref={scrollRef}>
                {messages.map((msg) => (
                    <div key={msg.id} className={cn("flex gap-2 max-w-[85%]", msg.sender === "user" ? "ml-auto flex-row-reverse" : "")}>
                        {msg.sender === "ai" && (
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-teal-400 flex items-center justify-center flex-shrink-0 shadow-sm">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                        )}
                        <div className={cn(
                            "p-3 rounded-2xl text-sm shadow-sm",
                            msg.sender === "user"
                                ? "bg-primary text-primary-foreground rounded-tr-none"
                                : "bg-background border border-border/50 rounded-tl-none"
                        )}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-teal-400 flex items-center justify-center flex-shrink-0 shadow-sm">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-background border border-border/50 p-3 rounded-2xl rounded-tl-none flex gap-1 items-center">
                            <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                            <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                            <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                    </div>
                )}
            </div>

            {/* Quick Actions */}
            <div className="p-2 bg-background border-t border-border/50 flex gap-2 overflow-x-auto scrollbar-hide">
                {QUICK_ACTIONS.map((action) => (
                    <button
                        key={action.label}
                        onClick={() => handleQuickAction(action.action)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-muted hover:bg-muted/80 rounded-full text-xs font-medium whitespace-nowrap transition-colors"
                    >
                        <action.icon className="w-3 h-3" /> {action.label}
                    </button>
                ))}
            </div>

            {/* Input */}
            <div className="p-3 bg-background border-t border-border/50 flex gap-2">
                <Input
                    placeholder="Ask anything..."
                    className="flex-1 bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <Button size="icon" onClick={handleSend} disabled={!inputText.trim()}>
                    <Send className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}
