"use client";

import { useState, useEffect } from "react";
import { Send } from "lucide-react";

export default function CommunityPage() {
    const [activeGroup, setActiveGroup] = useState<string | null>(null);
    const [groups, setGroups] = useState<any[]>([]);
    const [messages, setMessages] = useState<any[]>([]);
    const [newMessage, setNewMessage] = useState("");

    // Mock initial messages for demo purposes
    const INITIAL_MESSAGES = [
        { author: 'Arjun K.', time: '10:30 AM', text: 'Just arrived in Old Manali. The vibe is incredible! Any recommendations for a quiet cafe with a view?', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop' },
        { author: 'Maya S.', time: '10:35 AM', text: 'Welcome! You have to check out \'Cafe 1947\' by the river. It\'s peaceful and has great local food.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop' },
        { author: 'Rohan D.', time: '10:42 AM', text: 'Also, don\'t miss the Jogini Waterfall trek early in the morning. The path is serene and less crowded.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop' },
        { author: 'Priya L.', time: '11:15 AM', text: 'Thanks for the tips! I\'m heading there tomorrow. Is the Hadimba Temple area walkable from Old Manali?', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop' },
    ];

    useEffect(() => {
        // Fetch groups (using existing endpoint or mock)
        // For now, we'll use a static list that matches the design, 
        // but in a real app this would come from GET /community/groups
        const MOCK_GROUPS = [
            { id: '1', name: 'r/Manali: Himalayan Hideaways', count: 'Active members', img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=150&auto=format&fit=crop' },
            { id: '2', name: 'r/Pune: Cultural Canvas', count: '1.9K members', img: 'https://images.unsplash.com/photo-1572433556627-223d6a506540?q=80&w=150&auto=format&fit=crop' },
            { id: '3', name: 'r/Jibhi: Offbeat Escapes', count: '1.3K members', img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=150&auto=format&fit=crop' }, // Reusing image for demo
            { id: '4', name: 'r/backpacker: Global Trekkers', count: '1.3K members', img: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=150&auto=format&fit=crop' },
            { id: '5', name: 'r/Ladakh: High Desert', count: '1.3K members', img: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?q=80&w=150&auto=format&fit=crop' },
        ];
        setGroups(MOCK_GROUPS);
        setActiveGroup('1');
        setMessages(INITIAL_MESSAGES);
    }, []);

    const handleSendMessage = () => {
        if (!newMessage.trim()) return;
        const msg = {
            author: 'You',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            text: newMessage,
            avatar: 'https://github.com/shadcn.png'
        };
        setMessages([...messages, msg]);
        setNewMessage("");
    };

    const activeGroupData = groups.find(g => g.id === activeGroup);

    return (
        <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-[#FDFBF7]">
            {/* Sidebar */}
            <div className="w-80 border-r border-gray-200 bg-[#f8f8f5] p-6 space-y-6 flex-shrink-0 hidden md:block overflow-y-auto">
                <h3 className="uppercase tracking-widest text-xs font-bold text-gray-500">Community Groups</h3>
                <div className="space-y-4">
                    {groups.map(group => (
                        <div
                            key={group.id}
                            onClick={() => setActiveGroup(group.id)}
                            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${activeGroup === group.id ? 'bg-[#e5e7e0] shadow-sm' : 'hover:bg-white hover:shadow-sm'
                                }`}
                        >
                            <img src={group.img} className="w-10 h-10 rounded-lg object-cover" alt="" />
                            <div>
                                <h4 className="text-xs font-bold leading-tight text-gray-900">{group.name}</h4>
                                <p className="text-[10px] text-gray-400">{group.count}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-grow flex flex-col bg-white">
                {activeGroupData && (
                    <div className="p-6 border-b border-gray-100 flex items-center gap-4 bg-white/50 backdrop-blur-sm">
                        <img src={activeGroupData.img} className="w-12 h-12 rounded-xl object-cover" alt="" />
                        <div>
                            <h3 className="font-heading text-xl font-bold text-gray-900">{activeGroupData.name}</h3>
                            <p className="text-xs text-gray-500">Discussing offbeat paths, local culture, and hidden gems.</p>
                        </div>
                    </div>
                )}

                <div className="flex-grow overflow-y-auto p-8 space-y-8 custom-scrollbar">
                    {messages.map((msg, i) => (
                        <div key={i} className="flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <img src={msg.avatar} className="w-10 h-10 rounded-full flex-shrink-0 object-cover" alt="" />
                            <div className="space-y-1 max-w-2xl">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-gray-800">{msg.author}</span>
                                    <span className="text-[10px] text-gray-400">{msg.time}</span>
                                </div>
                                <div className="bg-[#f0f1ea] p-4 rounded-2xl rounded-tl-none text-sm text-gray-700 leading-relaxed shadow-sm">
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-6 bg-white border-t border-gray-100">
                    <div className="relative flex items-center gap-3">
                        <input
                            type="text"
                            placeholder="Share your thoughts or ask a question..."
                            className="flex-grow bg-white border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-green-800 transition-shadow"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <button
                            onClick={handleSendMessage}
                            className="bg-[#789a8e] text-white p-3 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-[#65857a] transition shadow-sm"
                        >
                            Send <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
