"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { EditProfileModal } from "./EditProfileModal";

export default function ProfilePage() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const { token } = useAuth();

    useEffect(() => {
        fetch('http://localhost:3001/profile')
            .then(res => res.json())
            .then(data => {
                setUser(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch profile:", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-gray-900 font-sans pb-20">
            <div className="max-w-6xl mx-auto py-12 px-6">
                {/* Header Profile Section */}
                <div className="flex flex-col items-center text-center space-y-6 mb-16">
                    <div className="relative">
                        <img src={user?.avatar || "https://github.com/shadcn.png"} className="w-40 h-40 rounded-full border-8 border-white shadow-xl object-cover" alt={user?.name} />
                        <div className="absolute inset-0 rounded-full border border-gray-100"></div>
                    </div>
                    <div className="space-y-2">
                        <h1 className="font-heading text-5xl font-bold">{user?.name}</h1>
                        <p className="text-gray-500 max-w-md text-sm leading-relaxed mx-auto">
                            {user?.bio || "Passionate traveler, storyteller, and seeker of hidden cultural gems. Based in Paris. Sharing stories from offbeat paths."}
                        </p>
                    </div>
                    <button
                        onClick={() => setIsEditModalOpen(true)}
                        className="bg-[#c58f7a] text-white px-8 py-2 rounded-full font-bold text-sm shadow-sm hover:bg-[#b07b68] transition"
                    >
                        Edit Profile
                    </button>
                </div>

                const [activeTab, setActiveTab] = useState('My Trips');

                // ... (rest of the code)

                {/* Tabs */}
                <div className="flex justify-center border-b border-gray-100 mb-10 gap-8 md:gap-16 overflow-x-auto">
                    {['My Trips', 'Saved Places', 'Posts', 'Settings'].map((tab, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 text-sm font-medium transition whitespace-nowrap ${activeTab === tab ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Grid of Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {activeTab === 'My Trips' && (
                        <>
                            <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex gap-4 hover:shadow-md transition cursor-pointer">
                                <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=200&h=200&auto=format&fit=crop" className="w-32 h-32 rounded-2xl object-cover" alt="" />
                                <div className="flex flex-col justify-center space-y-1">
                                    <h3 className="font-heading text-xl font-bold">Hidden Kyoto & Rural Japan</h3>
                                    <p className="text-xs text-gray-400">Date: Oct 2023</p>
                                    <p className="text-xs text-gray-500">Status: <span className="text-green-600 font-bold uppercase tracking-widest text-[8px]">Completed</span></p>
                                </div>
                            </div>
                            <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex gap-4 hover:shadow-md transition cursor-pointer">
                                <img src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=200&h=200&auto=format&fit=crop" className="w-32 h-32 rounded-2xl object-cover" alt="" />
                                <div className="flex flex-col justify-center space-y-1">
                                    <h3 className="font-heading text-xl font-bold">Moroccan Atlas Trek</h3>
                                    <p className="text-xs text-gray-400">Date: Upcoming: May 2024</p>
                                    <p className="text-xs text-gray-500">Status: <span className="text-orange-500 font-bold uppercase tracking-widest text-[8px]">Planning</span></p>
                                </div>
                            </div>
                        </>
                    )}
                    {activeTab === 'Saved Places' && (
                        <div className="col-span-2 text-center py-10 text-gray-400">
                            No saved places yet.
                        </div>
                    )}
                    {activeTab === 'Posts' && (
                        <div className="col-span-2 text-center py-10 text-gray-400">
                            No posts yet.
                        </div>
                    )}
                    {activeTab === 'Settings' && (
                        <div className="col-span-2 text-center py-10 text-gray-400">
                            Settings coming soon.
                        </div>
                    )}
                </div>

                {/* Decorative Illustrations Placeholder */}
                <div className="mt-20 opacity-10 flex justify-between pointer-events-none">
                    {/* SVGs would go here */}
                </div>
            </div>

            <EditProfileModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                user={user}
                onUpdate={setUser}
            />
        </div>
    );
}
