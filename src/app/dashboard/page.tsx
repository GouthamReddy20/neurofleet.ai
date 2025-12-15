'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Star, Bus, Wifi, MapIcon } from "lucide-react";
import { routes, buses } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
    return (
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-3 h-full">
                <div className="lg:col-span-2 space-y-6">
                     <Card>
                        <CardHeader>
                            <CardTitle>Dashboard</CardTitle>
                            <CardDescription>Welcome to your FleetWise AI dashboard.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <div className="flex h-full min-h-96 items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/20 bg-secondary/50 text-center">
                                <div className="p-4">
                                     <MapIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                                     <h3 className="mt-4 text-lg font-semibold">Live Map Feature Coming Soon</h3>
                                     <p className="mt-2 text-sm text-muted-foreground">
                                       Real-time bus tracking will be available here.
                                     </p>
                                </div>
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
            </div>
        </main>
    );
}
