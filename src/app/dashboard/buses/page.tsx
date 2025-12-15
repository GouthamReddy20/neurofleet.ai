'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { buses as initialBuses, routes as allRoutes, users as allUsers } from "@/lib/data";
import type { Bus, Route, User } from '@/lib/types';
import { Wifi, UserCircle } from 'lucide-react';

export default function PassengerBusesPage() {
    const [buses, setBuses] = useState<Bus[]>(initialBuses);

    const getRouteName = (routeId: string) => {
        return allRoutes.find(r => r.id === routeId)?.name || 'N/A';
    };

    const getDriverName = (driverId?: string) => {
        if (!driverId) return 'N/A';
        return allUsers.find(u => u.id === driverId)?.name || 'Unknown';
    };

    return (
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Buses</h1>
                    <p className="text-muted-foreground">View real-time status and details for all active buses.</p>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>All Buses</CardTitle>
                        <CardDescription>A list of all buses currently in service.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Bus</TableHead>
                                    <TableHead>Route</TableHead>
                                    <TableHead>Driver</TableHead>
                                    <TableHead>Seat Availability</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {buses.map((bus) => (
                                    <TableRow key={bus.id}>
                                        <TableCell className="font-medium">{bus.name}</TableCell>
                                        <TableCell>{getRouteName(bus.routeId)}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <UserCircle className="h-4 w-4 text-muted-foreground" />
                                                {getDriverName(bus.driverId)}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Progress value={(bus.seatStatus.occupied / bus.seatStatus.total) * 100} className="w-24 h-2" />
                                                <span className="text-xs text-muted-foreground">{bus.seatStatus.occupied}/{bus.seatStatus.total}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="flex items-center gap-2 text-green-500">
                                            <Wifi className="h-4 w-4" /> On Time
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
