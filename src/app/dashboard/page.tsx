
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Star, Bus, Wifi, Ticket } from "lucide-react";
import { buses } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAuth } from '@/lib/auth';
import type { Route } from '@/lib/types';

const ROUTES_STORAGE_KEY = 'fleetwise-routes';

export default function DashboardPage() {
    const { user } = useAuth();
    const [activeTickets, setActiveTickets] = useState(0);
    const [favoriteRoutes, setFavoriteRoutes] = useState<Route[]>([]);
    const [allRoutes, setAllRoutes] = useState<Route[]>([]);

    const loadRoutes = useCallback(() => {
        try {
            const storedRoutes = localStorage.getItem(ROUTES_STORAGE_KEY);
            if (storedRoutes) {
                setAllRoutes(JSON.parse(storedRoutes));
            } else {
                setAllRoutes([]);
            }
        } catch (e) {
            console.error("Failed to load routes from localStorage", e);
            setAllRoutes([]);
        }
    }, []);

    useEffect(() => {
        loadRoutes();

        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === ROUTES_STORAGE_KEY) {
                loadRoutes();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [loadRoutes]);

    useEffect(() => {
        if (!user) return;
        
        // Calculate Active Tickets
        const ticketsStorageKey = `fleetwise-tickets-${user.id}`;
        const storedTickets = localStorage.getItem(ticketsStorageKey);
        let ticketCount = 0;
        if (storedTickets) {
            try {
                const parsedTickets = JSON.parse(storedTickets);
                ticketCount = parsedTickets.filter((t: any) => t.status === 'Confirmed').length;
            } catch (e) {
                console.error("Failed to parse tickets from localStorage", e);
            }
        }
        // Add initial tickets for demo user '2'
        if (user.id === '2') {
             const initialConfirmed = [].filter((t: any) => t.status === 'Confirmed').length;
             ticketCount += initialConfirmed;
        }
        setActiveTickets(ticketCount);

        // Calculate Favorite Routes
        const favoritesStorageKey = `fleetwise-favorites-${user.id}`;
        try {
            const storedFavorites = localStorage.getItem(favoritesStorageKey);
            if (storedFavorites) {
                const favoriteIds = JSON.parse(storedFavorites);
                setFavoriteRoutes(allRoutes.filter(r => favoriteIds.includes(r.id)));
            } else {
                setFavoriteRoutes([]);
            }
        } catch(e) {
            console.error("Failed to parse favorites from localStorage", e);
            setFavoriteRoutes([]);
        }

    }, [user, allRoutes]);

    const stats = [
        { title: "Active Tickets", value: activeTickets.toString(), icon: Ticket },
        { title: "Favorite Routes", value: favoriteRoutes.length.toString(), icon: Star },
        { title: "Buses Nearby", value: "3", icon: Bus }, // This can be made dynamic later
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
                        {favoriteRoutes.length > 0 ? (
                            <ul className="space-y-2">
                                {favoriteRoutes.slice(0, 2).map(route => (
                                     <li key={route.id} className="flex justify-between items-center">
                                        <span>{route.name}</span>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href="/dashboard/routes">View</Link>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground">You have no favorite routes yet.</p>
                        )}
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
