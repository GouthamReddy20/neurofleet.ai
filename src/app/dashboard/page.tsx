'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MapIcon, Star, Bus, Clock, Wifi } from "lucide-react";
import { routes, buses } from "@/lib/data";

export default function DashboardPage() {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (!apiKey || apiKey === "YOUR_API_KEY_HERE" || apiKey === "") {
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
                            After adding the key, you will need to restart the development server. The live map will appear here once configured.
                        </p>
                    </CardContent>
                </Card>
            </main>
        )
    }

    // This part will only be rendered if a valid API key is present.
    // For now, the above message will be shown.
    // In a real scenario with a key, you would render the <BusMap /> component here.
    return (
      <main className="flex-1 p-4 md:p-6 lg:p-8 grid gap-6 grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2">
             <Card>
                <CardHeader>
                    <CardTitle>Live Map Placeholder</CardTitle>
                    <CardDescription>The interactive map would be displayed here.</CardDescription>
                </CardHeader>
                <CardContent className="h-[60vh] flex items-center justify-center bg-secondary rounded-b-lg">
                    <div className="text-center">
                        <MapIcon className="h-16 w-16 mx-auto text-muted-foreground" />
                        <p className="mt-4 text-muted-foreground">Live bus tracking map is active.</p>
                    </div>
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
      </main>
    );
}
