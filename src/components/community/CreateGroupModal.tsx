"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Camera, Users } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

interface CreateGroupModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CreateGroupModal({ isOpen, onClose }: CreateGroupModalProps) {
    const [groupName, setGroupName] = useState("");
    const [description, setDescription] = useState("");
    const [isPublic, setIsPublic] = useState(true);
    const { token } = useAuth();

    if (!isOpen) return null;

    const handleSubmit = async () => {
        if (!groupName) {
            alert("Please enter a group name.");
            return;
        }

        try {
            const res = await fetch('http://localhost:3001/community/groups', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: groupName,
                    description,
                    isPublic,
                    members: 1, // Creator
                    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2070&auto=format&fit=crop" // Mock image
                })
            });

            if (res.ok) {
                alert("Group Created Successfully!");
                onClose();
                // Reset form
                setGroupName("");
                setDescription("");
                setIsPublic(true);
            } else {
                alert("Failed to create group.");
            }
        } catch (error) {
            console.error("Error creating group:", error);
            alert("Error creating group.");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-card w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
                <div className="p-4 border-b flex items-center justify-between">
                    <h3 className="font-bold text-lg">Create New Group</h3>
                    <button onClick={onClose} className="p-1 hover:bg-muted rounded-full">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center border-2 border-dashed border-muted-foreground/50 hover:border-primary cursor-pointer transition-colors">
                            <Camera className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <span className="text-xs text-muted-foreground">Add Group Icon</span>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Group Name</label>
                            <Input
                                placeholder="e.g. Kasol Trip 2025"
                                value={groupName}
                                onChange={(e) => setGroupName(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Description (Optional)</label>
                            <Input
                                placeholder="What's this group about?"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Group Type</label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        checked={isPublic}
                                        onChange={() => setIsPublic(true)}
                                        className="accent-primary"
                                    />
                                    <span>Public</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        checked={!isPublic}
                                        onChange={() => setIsPublic(false)}
                                        className="accent-primary"
                                    />
                                    <span>Private</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <Button className="w-full h-11" onClick={handleSubmit}>Create Group</Button>
                </div>
            </div>
        </div>
    );
}
