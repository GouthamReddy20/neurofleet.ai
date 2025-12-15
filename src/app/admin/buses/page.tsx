
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { buses as initialBuses, routes as initialRoutes, users as initialUsers } from "@/lib/data";
import type { Bus, Route, User } from "@/lib/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from '@/components/ui/progress';
import { AddBusDialog } from '@/components/admin/add-bus-dialog';

const BUSES_STORAGE_KEY = 'fleetwise-buses';
const ROUTES_STORAGE_KEY = 'fleetwise-routes';
const USERS_STORAGE_KEY = 'fleetwise-users';

export default function BusesPage() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    try {
      const storedBuses = localStorage.getItem(BUSES_STORAGE_KEY);
      if (storedBuses) {
        setBuses(JSON.parse(storedBuses));
      } else {
        localStorage.setItem(BUSES_STORAGE_KEY, JSON.stringify(initialBuses));
        setBuses(initialBuses);
      }

      const storedRoutes = localStorage.getItem(ROUTES_STORAGE_KEY);
      setRoutes(storedRoutes ? JSON.parse(storedRoutes) : initialRoutes);

      // For this demo, we'll assume users list is static from data.ts
      setUsers(initialUsers);

    } catch (e) {
      console.error("Failed to access localStorage", e);
      setBuses(initialBuses);
      setRoutes(initialRoutes);
      setUsers(initialUsers);
    }
  }, []);

  const updateBuses = (newBuses: Bus[]) => {
    setBuses(newBuses);
    try {
      localStorage.setItem(BUSES_STORAGE_KEY, JSON.stringify(newBuses));
      window.dispatchEvent(new StorageEvent('storage', { key: BUSES_STORAGE_KEY, newValue: JSON.stringify(newBuses) }));
    } catch(e) {
      console.error("Failed to save buses to localStorage", e);
    }
  }

  const handleAddBus = (newBusData: { name: string; routeId: string; numberOfSeats: number }) => {
    const newBus: Bus = {
      id: `bus-${Date.now()}`,
      name: newBusData.name,
      routeId: newBusData.routeId,
      location: { lat: 34.0522, lng: -118.2437 }, // Default location
      seatStatus: { total: newBusData.numberOfSeats, occupied: 0 },
      seats: Array.from({ length: newBusData.numberOfSeats }, (_, i) => ({ id: `seat-${i + 1}`, number: `S${i + 1}`, status: 'available' })),
    };
    updateBuses([...buses, newBus]);
  };

  const getRouteName = (routeId: string) => {
    return routes.find(r => r.id === routeId)?.name || 'Unassigned';
  };
  
  const getDriverName = (driverId?: string) => {
    if (!driverId) return 'N/A';
    return users.find(u => u.id === driverId)?.name || 'Unknown';
  };

  const drivers = users.filter(u => u.role === 'driver');

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline">Bus Management</h1>
            <p className="text-muted-foreground">Monitor, add, and manage your fleet of buses.</p>
          </div>
          <Button onClick={() => setIsDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Bus
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Buses</CardTitle>
            <CardDescription>A list of all buses in the fleet.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus Name</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Occupancy</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {buses.map((bus) => (
                  <TableRow key={bus.id}>
                    <TableCell className="font-medium">{bus.name}</TableCell>
                    <TableCell>{getRouteName(bus.routeId)}</TableCell>
                    <TableCell>{getDriverName(bus.driverId)}</TableCell>
                    <TableCell>
                        <div className='flex items-center gap-2 max-w-48'>
                            <Progress value={(bus.seatStatus.occupied / bus.seatStatus.total) * 100} className="h-2" />
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {bus.seatStatus.occupied} / {bus.seatStatus.total}
                            </span>
                        </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <AddBusDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onAddBus={handleAddBus}
        routes={routes}
      />
    </>
  );
}
