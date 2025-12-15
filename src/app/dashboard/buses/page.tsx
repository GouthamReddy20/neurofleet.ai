
'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress";
import { buses as initialBuses, routes as allRoutes, users as allUsers } from "@/lib/data";
import type { Bus } from '@/lib/types';
import { Wifi, UserCircle, Search, Route } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SeatSelectionDialog } from '@/components/dashboard/seat-selection-dialog';

const BUSES_STORAGE_KEY = 'fleetwise-buses';

export default function PassengerBusesPage() {
    const [buses, setBuses] = useState<Bus[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBus, setSelectedBus] = useState<Bus | null>(null);

    const loadBuses = useCallback(() => {
        try {
            const storedBuses = localStorage.getItem(BUSES_STORAGE_KEY);
            if (storedBuses) {
                setBuses(JSON.parse(storedBuses));
            } else {
                setBuses(initialBuses);
            }
        } catch (e) {
            console.error("Failed to load buses from localStorage", e);
            setBuses(initialBuses);
        }
    }, []);

    useEffect(() => {
        loadBuses();

        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === BUSES_STORAGE_KEY) {
                loadBuses();
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, [loadBuses]);

    const getRouteName = (routeId: string) => {
        return allRoutes.find(r => r.id === routeId)?.name || 'N/A';
    };

    const getDriverName = (driverId?: string) => {
        if (!driverId) return 'N/A';
        return allUsers.find(u => u.id === driverId)?.name || 'Unknown';
    };

    const filteredBuses = useMemo(() => {
        if (!searchTerm) return buses;

        const lowercasedFilter = searchTerm.toLowerCase();
        return buses.filter(bus => {
            const routeName = getRouteName(bus.routeId).toLowerCase();
            const driverName = getDriverName(bus.driverId).toLowerCase();
            return (
                bus.name.toLowerCase().includes(lowercasedFilter) ||
                routeName.includes(lowercasedFilter) ||
                driverName.includes(lowercasedFilter)
            );
        });
    }, [searchTerm, buses]);

    return (
        <>
            <main className="flex-1 p-4 md:p-6 lg:p-8">
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold font-headline">Buses</h1>
                        <p className="text-muted-foreground">View real-time status and book your seat.</p>
                    </div>

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search by bus, route, or driver..."
                            className="w-full pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {filteredBuses.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredBuses.map((bus) => (
                                <Card key={bus.id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedBus(bus)}>
                                    <CardHeader>
                                        <CardTitle className="flex items-center justify-between">
                                            <span>{bus.name}</span>
                                            <div className="flex items-center gap-2 text-sm font-medium text-green-500">
                                                <Wifi className="h-4 w-4" /> On Time
                                            </div>
                                        </CardTitle>
                                        <CardDescription className="flex items-center gap-2 pt-1">
                                            <Route className="h-4 w-4" /> {getRouteName(bus.routeId)}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-sm text-muted-foreground mb-1">
                                                <span>Seat Availability</span>
                                                <span>{bus.seatStatus.occupied}/{bus.seatStatus.total}</span>
                                            </div>
                                            <Progress value={(bus.seatStatus.occupied / bus.seatStatus.total) * 100} className="h-2" />
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <UserCircle className="h-5 w-5" />
                                            <span className="font-medium">{getDriverName(bus.driverId)}</span>
                                        </div>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <Card className="mt-8">
                            <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                                <Search className="w-16 h-16 text-muted-foreground/50" />
                                <h3 className="mt-4 text-lg font-semibold">No Buses Found</h3>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    Try adjusting your search term.
                                </p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </main>
            {selectedBus && (
                <SeatSelectionDialog
                    bus={selectedBus}
                    isOpen={!!selectedBus}
                    setIsOpen={() => setSelectedBus(null)}
                />
            )}
        </>
    )
}
