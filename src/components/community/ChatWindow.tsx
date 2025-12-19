"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, MoreVertical, Paperclip, Send, Image as ImageIcon, Smile } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ChatWindowProps {
    chatId: string;
    onBack: () => void; // For mobile
}



export function ChatWindow({ chatId, onBack }: ChatWindowProps) {
    const [messages, setMessages] = useState<any[]>([]);
    const [inputText, setInputText] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetch(`http://localhost:3001/community/chats/${chatId}/messages`)
            .then(res => res.json())
            .then(data => setMessages(data))
            .catch(err => console.error("Failed to fetch messages:", err));
    }, [chatId]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!inputText.trim()) return;

        try {
            const res = await fetch(`http://localhost:3001/community/chats/${chatId}/messages`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: inputText })
            });

            if (res.ok) {
                const newMessage = await res.json();
                setMessages([...messages, newMessage]);
                setInputText("");
            }
        } catch (error) {
            console.error("Failed to send message:", error);
        }
    };

    return (
        <div className="flex flex-col h-full bg-muted/30">
            {/* Header */}
            <div className="h-16 bg-background border-b border-border/50 flex items-center justify-between px-4 flex-shrink-0">
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" className="md:hidden" onClick={onBack}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img
                            src={chatId === "1" ? "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop" : "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=2070&auto=format&fit=crop"}
                            alt="Group"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm">{chatId === "1" ? "r/Manali" : "Spiti Trip 2025"}</h3>
                        <p className="text-xs text-muted-foreground">{chatId === "1" ? "1.2k members" : "4 members"}</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon">
                    <MoreVertical className="w-5 h-5" />
                </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                {messages.map((msg) => (
                    <div key={msg.id} className={cn("flex gap-2 max-w-[80%]", msg.isMe ? "ml-auto flex-row-reverse" : "")}>
                        {!msg.isMe && (
                            <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mt-1">
                                <img src={msg.avatar} alt={msg.sender} className="w-full h-full object-cover" />
                            </div>
                        )}
                        <div className={cn(
                            "p-3 rounded-2xl text-sm shadow-sm",
                            msg.isMe ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-card border border-border/50 rounded-tl-none"
                        )}>
                            {!msg.isMe && <p className="text-[10px] font-bold text-primary mb-1">{msg.sender}</p>}
                            <p>{msg.text}</p>
                            <p className={cn("text-[10px] mt-1 text-right opacity-70", msg.isMe ? "text-primary-foreground" : "text-muted-foreground")}>
                                {msg.time}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Input */}
            <div className="p-4 bg-background border-t border-border/50 flex-shrink-0">
                <div className="flex items-center gap-2 bg-muted/50 p-2 rounded-xl border border-border/50 focus-within:ring-1 focus-within:ring-primary transition-all">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <Smile className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <Paperclip className="w-5 h-5" />
                    </Button>
                    <Input
                        className="flex-1 border-none bg-transparent shadow-none focus-visible:ring-0 h-9"
                        placeholder="Type a message..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />
                    <Button
                        size="icon"
                        className={cn("h-8 w-8 transition-all", inputText.trim() ? "bg-primary" : "bg-muted text-muted-foreground")}
                        onClick={handleSend}
                        disabled={!inputText.trim()}
                    >
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
