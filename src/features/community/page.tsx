"use client";

import { ChatList } from "@/components/community/ChatList";
import { ChatWindow } from "@/components/community/ChatWindow";
import { CreateGroupModal } from "@/components/community/CreateGroupModal";
import { BottomNav } from "@/components/layout/BottomNav";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function CommunityPage() {
    const [activeChatId, setActiveChatId] = useState<string | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    return (
        <div className="h-screen bg-background flex flex-col md:flex-row overflow-hidden pb-16 md:pb-0 md:pl-64">
            {/* Sidebar / List */}
            <div className={cn(
                "w-full md:w-80 lg:w-96 h-full flex-shrink-0 transition-transform duration-300 absolute md:relative z-10 bg-background",
                activeChatId ? "-translate-x-full md:translate-x-0" : "translate-x-0"
            )}>
                <ChatList
                    activeChatId={activeChatId || ""}
                    onSelectChat={setActiveChatId}
                    onOpenCreateModal={() => setIsCreateModalOpen(true)}
                />
            </div>

            {/* Main Window */}
            <div className={cn(
                "flex-1 h-full w-full absolute md:relative transition-transform duration-300 bg-muted/30",
                activeChatId ? "translate-x-0" : "translate-x-full md:translate-x-0"
            )}>
                {activeChatId ? (
                    <ChatWindow chatId={activeChatId} onBack={() => setActiveChatId(null)} />
                ) : (
                    <div className="hidden md:flex flex-col items-center justify-center h-full text-muted-foreground p-8 text-center">
                        <div className="w-64 h-64 bg-muted rounded-full mb-6 flex items-center justify-center opacity-50">
                            <img src="https://illustrations.popsy.co/amber/surr-message-sent.svg" alt="Select Chat" className="w-48 h-48 opacity-50" />
                        </div>
                        <h2 className="text-2xl font-heading font-bold mb-2">Select a chat to start messaging</h2>
                        <p>Join public groups or plan your next trip with friends.</p>
                    </div>
                )}
            </div>

            <CreateGroupModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
            <BottomNav />
        </div>
    );
}
