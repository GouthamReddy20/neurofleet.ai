'use client';

import { BusMap } from "@/components/dashboard/map";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapIcon } from "lucide-react";

export default function DashboardPage() {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    // A key is considered missing if it's undefined, null, or an empty string.
    if (!apiKey || apiKey === "") {
        return (
            <main className="flex-1 flex items-center justify-center p-4 md:p-6 lg:p-8">
                <Card className="w-full max-w-md text-center">
                    <CardHeader>
                        <div className="mx-auto bg-muted rounded-full p-3 w-fit">
                            <MapIcon className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <CardTitle className="mt-4">Missing Google Maps API Key</CardTitle>
                        <CardDescription>
                            Please add your Google Maps API key to a <code>.env.local</code> file to enable map features.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-secondary p-4 rounded-md text-sm text-secondary-foreground font-mono">
                            <p>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="YOUR_API_KEY_HERE"</p>
                        </div>
                         <p className="text-xs text-muted-foreground mt-4">
                            After adding the key, you will need to restart the development server.
                        </p>
                    </CardContent>
                </Card>
            </main>
        )
    }

    return (
        <main className="flex-1 relative">
            <BusMap />
        </main>
    );
}
