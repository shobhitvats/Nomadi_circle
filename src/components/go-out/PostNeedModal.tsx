"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, MapPin, Calendar, Users } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

interface PostNeedModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function PostNeedModal({ isOpen, onClose }: PostNeedModalProps) {
    const [title, setTitle] = useState("");
    const [destination, setDestination] = useState("");
    const [dates, setDates] = useState("");
    const [activityType, setActivityType] = useState("");
    const [description, setDescription] = useState("");
    const { token } = useAuth();

    if (!isOpen) return null;

    const handleSubmit = async () => {
        if (!title || !destination || !dates || !activityType) {
            alert("Please fill in all required fields.");
            return;
        }

        try {
            const res = await fetch('http://localhost:3001/go-out/requests', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    user: { name: "You", age: 25, image: "https://github.com/shadcn.png" }, // Mock user for now
                    trip: { title, destination, date: dates, type: activityType, budget: "₹5000" },
                    description
                })
            });

            if (res.ok) {
                alert("Request Posted Successfully!");
                onClose();
                // Reset form
                setTitle("");
                setDestination("");
                setDates("");
                setActivityType("");
                setDescription("");
            } else {
                alert("Failed to post request.");
            }
        } catch (error) {
            console.error("Error posting request:", error);
            alert("Error posting request.");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-card w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
                <div className="p-4 border-b flex items-center justify-between">
                    <h3 className="font-bold text-lg">Post Travel Need</h3>
                    <button onClick={onClose} className="p-1 hover:bg-muted rounded-full">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Trip Title</label>
                        <Input
                            placeholder="e.g. Weekend Trek to Triund"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Destination</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    className="pl-9"
                                    placeholder="McLeod Ganj"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Dates</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    className="pl-9"
                                    placeholder="Oct 12 - 14"
                                    value={dates}
                                    onChange={(e) => setDates(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Activity Type</label>
                        <div className="flex flex-wrap gap-2">
                            {["Trekking", "Road Trip", "Backpacking", "Event"].map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setActivityType(type)}
                                    className={`px-3 py-1.5 rounded-full border text-sm transition-colors ${activityType === type
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "border-border hover:border-primary hover:bg-primary/5"
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <textarea
                            className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            placeholder="Looking for 2-3 people to join me..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <Button className="w-full h-11" onClick={handleSubmit}>Post Request</Button>
                </div>
            </div>
        </div>
    );
}
