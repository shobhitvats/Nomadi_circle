"use client";

import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { useState } from "react";

interface PartnerCardProps {
    request: {
        id: string;
        user: {
            name: string;
            image: string;
            age: number;
        };
        trip: {
            title: string;
            destination: string;
            date: string;
            type: string;
            budget: string;
        };
        description: string;
    };
}

export function PartnerCard({ request }: PartnerCardProps) {
    const [status, setStatus] = useState<"idle" | "requested">("idle");

    return (
        <div className="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden hover:shadow-md transition-all">
            <div className="p-4">
                {/* Header */}
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img src={request.user?.image || "https://github.com/shadcn.png"} alt={request.user?.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-sm">{request.user?.name}, {request.user?.age}</h3>
                        <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded-full">
                            {request.trip?.type}
                        </span>
                    </div>
                </div>

                {/* Trip Info */}
                <h4 className="font-heading font-bold text-lg mb-2">{request.trip?.title || "Untitled Trip"}</h4>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{request.description}</p>

                <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" /> {request.trip?.destination}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" /> {request.trip?.date}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="w-4 h-4" /> Budget: {request.trip?.budget}
                    </div>
                </div>

                {/* Action */}
                <Button
                    className={`w-full ${status === "requested" ? "bg-muted text-muted-foreground hover:bg-muted" : ""}`}
                    onClick={() => setStatus("requested")}
                    disabled={status === "requested"}
                >
                    {status === "requested" ? "Request Sent" : "Join Trip"}
                    {status === "idle" && <ArrowRight className="w-4 h-4 ml-2" />}
                </Button>
            </div>
        </div>
    );
}
