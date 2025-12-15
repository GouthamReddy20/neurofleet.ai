'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Star, MinusCircle } from "lucide-react";
import { routes as initialRoutes, stops, buses, users } from "@/lib/data";
import type { Route } from '@/lib/types';
import { RouteDetailsDialog } from '@/components/dashboard/route-details-dialog';
import { useAuth } from '@/lib/auth';

const ROUTES_STORAGE_KEY = 'fleetwise-routes';

export default function PassengerRoutesPage() {
    const { user } = useAuth();
    const [allRoutes, setAllRoutes] = useState<Route[]>([]);
    const [favoriteRouteIds, setFavoriteRouteIds] = useState<string[]>([]);
    const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);

    const loadRoutes = useCallback(() => {
        try {
            const storedRoutes = localStorage.getItem(ROUTES_STORAGE_KEY);
            if (storedRoutes) {
                setAllRoutes(JSON.parse(storedRoutes));
            } else {
                setAllRoutes(initialRoutes);
            }
        } catch (e) {
            console.error("Failed to load routes from localStorage", e);
            setAllRoutes(initialRoutes);
        }
    }, []);

    useEffect(() => {
        loadRoutes();
        
        // Listen for storage changes from other tabs/windows
        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === ROUTES_STORAGE_KEY) {
                loadRoutes();
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, [loadRoutes]);

    useEffect(() => {
        if (!user) return;
        const storageKey = `fleetwise-favorites-${user.id}`;
        try {
            const storedFavorites = localStorage.getItem(storageKey);
            if (storedFavorites) {
                setFavoriteRouteIds(JSON.parse(storedFavorites));
            } else {
                setFavoriteRouteIds([]); // No favorites for new user
            }
        } catch (e) {
            console.error("Failed to parse favorites from localStorage", e);
            setFavoriteRouteIds([]);
        }
    }, [user]);

    const getStopName = (stopId: string) => {
        return stops.find(s => s.id === stopId)?.name || 'Unknown Stop';
    };

    const isFavorite = (routeId: string) => favoriteRouteIds.includes(routeId);

    const toggleFavorite = (routeId: string) => {
        const newFavorites = isFavorite(routeId)
            ? favoriteRouteIds.filter(id => id !== routeId)
            : [...favoriteRouteIds, routeId];
        
        setFavoriteRouteIds(newFavorites);

        if (user) {
            const storageKey = `fleetwise-favorites-${user.id}`;
            localStorage.setItem(storageKey, JSON.stringify(newFavorites));
        }
    };

    const favoriteRoutes = allRoutes.filter(route => isFavorite(route.id));

    return (
        <>
            <main className="flex-1 p-4 md:p-6 lg:p-8">
                <div className="space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold font-headline">My Routes</h1>
                        <p className="text-muted-foreground">View your saved routes and discover new ones.</p>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Your Favorite Routes</CardTitle>
                            <CardDescription>Quick access to the routes you use most often.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             {favoriteRoutes.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Route Name</TableHead>
                                            <TableHead>Stops</TableHead>
                                            <TableHead className="text-right">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {favoriteRoutes.map((route) => (
                                            <TableRow key={route.id} className="cursor-pointer" onClick={() => setSelectedRoute(route)}>
                                                <TableCell className="font-medium">{route.name}</TableCell>
                                                <TableCell className="max-w-xs truncate">{route.stops.map(getStopName).join(' → ')}</TableCell>
                                                <TableCell className="text-right">
                                                     <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); toggleFavorite(route.id); }}>
                                                        <MinusCircle className="mr-2 h-4 w-4 text-destructive" />
                                                        Remove
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                             ) : (
                                <p className="text-sm text-muted-foreground">You haven't added any favorite routes yet. You can add them from the list below.</p>
                             )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>All Available Routes</CardTitle>
                            <CardDescription>A list of all routes currently in service.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Route Name</TableHead>
                                        <TableHead>Stops</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {allRoutes.map((route) => (
                                        <TableRow key={route.id} className="cursor-pointer" onClick={() => setSelectedRoute(route)}>
                                            <TableCell className="font-medium">{route.name}</TableCell>
                                            <TableCell className="max-w-xs truncate">{route.stops.map(getStopName).join(' → ')}</TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); toggleFavorite(route.id); }}>
                                                    {isFavorite(route.id) ? (
                                                        <>
                                                            <MinusCircle className="mr-2 h-4 w-4" />
                                                            Unfavorite
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Star className="mr-2 h-4 w-4" />
                                                            Favorite
                                                        </>
                                                    )}
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </main>
            {selectedRoute && (
                <RouteDetailsDialog
                    route={selectedRoute}
                    stops={stops}
                    buses={buses}
                    users={users}
                    isOpen={!!selectedRoute}
                    setIsOpen={() => setSelectedRoute(null)}
                />
            )}
        </>
    )
}
