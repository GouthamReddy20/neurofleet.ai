'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Star, Bus, Wifi, Ticket } from "lucide-react";
import { routes, buses } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAuth } from '@/lib/auth';

export default function DashboardPage() {
    const { user } = useAuth();
    const [activeTickets, setActiveTickets] = useState(0);

    useEffect(() => {
        if (!user) return;
        
        const storageKey = `fleetwise-tickets-${user.id}`;
        const storedTickets = localStorage.getItem(storageKey);
        let count = 0;
        if (storedTickets) {
            try {
                const parsedTickets = JSON.parse(storedTickets);
                count = parsedTickets.filter((t: any) => t.status === 'Confirmed').length;
            } catch (e) {
                console.error("Failed to parse tickets from localStorage", e);
            }
        }
        // Add initial tickets for demo user '2'
        if (user.id === '2') {
             const initialConfirmed = [].filter((t: any) => t.status === 'Confirmed').length;
             count += initialConfirmed;
        }
        setActiveTickets(count);
    }, [user]);

    const stats = [
        { title: "Active Tickets", value: activeTickets.toString(), icon: Ticket },
        { title: "Favorite Routes", value: "2", icon: Star },
        { title: "Buses Nearby", value: "3", icon: Bus },
    ]

    return (
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="space-y-6">
                <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
                 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {stats.map((stat) => (
                        <Card key={stat.title}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                                <stat.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">My Favorite Routes</CardTitle>
                        </CardHeader>
                        <CardContent>
                        <ul className="space-y-2">
                            <li className="flex justify-between items-center">
                                <span>{routes[0].name}</span>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href="/dashboard/routes">View</Link>
                                </Button>
                            </li>
                                <li className="flex justify-between items-center">
                                <span>{routes[1].name}</span>
                                <Button variant="outline" size="sm" asChild>
                                     <Link href="/dashboard/routes">View</Link>
                                </Button>
                            </li>
                        </ul>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">Real-time Bus Status</CardTitle>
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
