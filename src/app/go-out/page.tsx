"use client";

import { useState, useEffect } from "react";
import { Search, Calendar, MapPin } from "lucide-react";

export default function GoOutPage() {
    const [trips, setTrips] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3001/trips')
            .then(res => res.json())
            .then(data => {
                setTrips(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch trips:", err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="min-h-screen bg-[#FDFBF7] text-gray-900 font-sans pb-20">
            <div className="max-w-7xl mx-auto px-6 py-10">
                {/* Hero Banner */}
                <div className="relative h-96 rounded-3xl overflow-hidden mb-12 shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover brightness-75" alt="" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-4">
                        <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">Find Your Tribe.<br />Share the Adventure.</h1>
                        <p className="text-lg font-light mb-10">Connect with like-minded explorers for offbeat<br />journeys and cultural discoveries.</p>

                        <div className="bg-white/10 backdrop-blur-md p-2 rounded-2xl flex gap-2 border border-white/20 w-full max-w-2xl hidden md:flex">
                            <div className="flex-grow relative">
                                <input type="text" placeholder="Location" className="w-full bg-transparent border-none rounded-xl py-3 pl-10 text-sm focus:ring-0 placeholder-white/70 text-white" />
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/70" />
                            </div>
                            <div className="w-px bg-white/20"></div>
                            <div className="flex-grow px-2 flex items-center text-sm font-medium cursor-pointer hover:bg-white/10 rounded-lg transition">Activity ▾</div>
                            <div className="w-px bg-white/20"></div>
                            <div className="flex-grow px-2 flex items-center text-sm font-medium cursor-pointer hover:bg-white/10 rounded-lg transition">Date ▾</div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {loading ? (
                        [1, 2, 3, 4].map(i => (
                            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-80 animate-pulse" />
                        ))
                    ) : (
                        trips.map(event => (
                            <div key={event.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col gap-6 hover:shadow-md transition duration-300">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        <img src={event.hostAvatar} className="w-12 h-12 rounded-full object-cover" alt="" />
                                        <span className="font-bold text-sm text-gray-800">{event.host}</span>
                                    </div>
                                    <div className="w-10 h-10 bg-[#eef1ed] rounded-xl flex items-center justify-center text-xl grayscale opacity-60">
                                        {event.type === 'trek' ? '🎒' : event.type === 'photo' ? '📷' : event.type === 'cycling' ? '🚲' : '🏄'}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="font-heading text-2xl font-bold leading-tight text-gray-900">{event.title}</h3>
                                    <p className="text-sm text-gray-500 leading-relaxed">{event.desc}</p>
                                </div>

                                <div className="flex flex-col gap-2 pt-2 border-t border-gray-50">
                                    <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                                        <Calendar className="w-4 h-4" /> {event.date}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                                        <MapPin className="w-4 h-4" /> {event.loc}
                                    </div>
                                </div>

                                <button className="w-full bg-[#789a8e] text-white py-3 rounded-xl font-bold hover:bg-[#65857a] transition shadow-inner">
                                    Join
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="flex justify-center mt-12">
                    <button className="px-10 py-3 border border-gray-200 rounded-full text-sm font-bold text-gray-500 hover:bg-white transition shadow-sm">
                        Load More
                    </button>
                </div>
            </div>
        </div>
    );
}
