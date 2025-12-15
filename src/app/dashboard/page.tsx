'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MapIcon, Star, Bus, Wifi } from "lucide-react";
import { routes, buses } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { BusMap } from "@/components/dashboard/map";
import { useEffect, useState } from "react";

export default function DashboardPage() {
    const [apiKey, setApiKey] = useState<string | undefined>(undefined);

    useEffect(() => {
        // This ensures the env variable is read only on the client side, after hydration
        setApiKey(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
    }, []);

    const isApiKeyMissing = !apiKey || apiKey === "YOUR_API_KEY_HERE" || apiKey === "";

    return (
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            {apiKey === undefined ? (
                // Loading state while checking for API key
                <div className="grid gap-6 grid-cols-1 lg:grid-cols-3 h-full">
                     <div className="lg:col-span-2 h-[calc(100vh-10rem)]">
                        <Card className="h-full flex items-center justify-center">
                           <p className="text-muted-foreground">Loading map...</p>
                        </Card>
                     </div>
                </div>
            ) : isApiKeyMissing ? (
                 <div className="w-full h-full flex items-center justify-center">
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
                                After adding the key, you will need to restart the development server. The live map will appear here once configured.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            ) : (
                <div className="grid gap-6 grid-cols-1 lg:grid-cols-3 h-full">
                    <div className="lg:col-span-2 h-[calc(100vh-10rem)]">
                        <Card className="h-full">
                            <CardHeader>
                                <CardTitle>Live Map</CardTitle>
                                <CardDescription>Real-time location of all active buses.</CardDescription>
                            </CardHeader>
                            <CardContent className="h-full pb-6">
                                <BusMap />
                            </CardContent>
                        </Card>
                    </div>
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><Star className="text-primary"/> My Favorite Routes</CardTitle>
                            </CardHeader>
                            <CardContent>
                            <ul className="space-y-2">
                                <li className="flex justify-between items-center">
                                    <span>{routes[0].name}</span>
                                    <Button variant="outline" size="sm">View</Button>
                                </li>
                                    <li className="flex justify-between items-center">
                                    <span>{routes[1].name}</span>
                                    <Button variant="outline" size="sm">View</Button>
                                </li>
                            </ul>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><Bus className="text-primary" /> Real-time Bus Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                    <TableRow>
                                        <TableHead>Bus</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {buses.slice(0, 3).map(bus => (
                                            <TableRow key={bus.id}>
                                                <TableCell>{bus.name}</TableCell>
                                                <TableCell className="flex items-center gap-2 text-green-500">
                                                <Wifi className="h-4 w-4"/> On Time
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </main>
    );
