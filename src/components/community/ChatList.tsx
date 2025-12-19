"use client";

// import { Avatar } from "@/components/ui/avatar"; // Removed unused import
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Users, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

import { useState, useEffect } from "react";

interface ChatListProps {
    activeChatId: string;
    onSelectChat: (id: string) => void;
    onOpenCreateModal: () => void;
}

export function ChatList({ activeChatId, onSelectChat, onOpenCreateModal }: ChatListProps) {
    const [chats, setChats] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3001/community/chats')
            .then(res => res.json())
            .then(data => {
                setChats(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch chats:", err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="flex flex-col h-full bg-card border-r border-border/50">
            {/* Header */}
            <div className="p-4 border-b border-border/50 space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="font-heading font-bold text-xl">Chats</h2>
                    <Button size="icon" variant="ghost" onClick={onOpenCreateModal}>
                        <Plus className="w-5 h-5" />
                    </Button>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search groups..." className="pl-9 bg-muted/50 border-none" />
                </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {loading ? (
                    <div className="text-center py-4 text-muted-foreground">Loading chats...</div>
                ) : (
                    chats.map((chat) => (
                        <button
                            key={chat.id}
                            onClick={() => onSelectChat(chat.id)}
                            className={cn(
                                "w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left",
                                activeChatId === chat.id ? "bg-muted" : "hover:bg-muted/50"
                            )}
                        >
                            <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                                <img src={chat.image} alt={chat.name} className="w-full h-full object-cover" />
                                {chat.type === "private" && (
                                    <div className="absolute bottom-0 right-0 bg-background rounded-full p-0.5">
                                        <Lock className="w-3 h-3 text-muted-foreground" />
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                    <span className="font-semibold truncate">{chat.name}</span>
                                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">{chat.time}</span>
                                </div>
                                <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                            </div>

                            {chat.unread > 0 && (
                                <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                                    {chat.unread}
                                </div>
                            )}
                        </button>
                    ))
                )}
            </div>
        </div>
    );
}
