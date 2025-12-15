
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { routes as initialRoutes, stops as initialStops } from "@/lib/data";
import type { Route, Stop } from "@/lib/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AddRouteDialog } from '@/components/admin/add-route-dialog';
import { useAuth } from '@/lib/auth';

const ROUTES_STORAGE_KEY = 'fleetwise-routes';
const STOPS_STORAGE_KEY = 'fleetwise-stops';
const ACTIVITY_LOG_KEY = 'fleetwise-activity-log';

const addActivity = (type: string, message: string) => {
    try {
        const newActivity = {
            type,
            message,
            timestamp: new Date().toISOString(),
        };
        const existingActivities = JSON.parse(localStorage.getItem(ACTIVITY_LOG_KEY) || '[]');
        const updatedActivities = [newActivity, ...existingActivities].slice(0, 10); // Keep last 10 activities
        localStorage.setItem(ACTIVITY_LOG_KEY, JSON.stringify(updatedActivities));
    } catch (error) {
        console.error("Failed to add activity to localStorage", error);
    }
};

export default function RoutesPage() {
  const { user } = useAuth();
  const [routes, setRoutes] = useState<Route[]>([]);
  const [stops, setStops] = useState<Stop[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    try {
      const storedRoutes = localStorage.getItem(ROUTES_STORAGE_KEY);
      if (storedRoutes) {
        setRoutes(JSON.parse(storedRoutes));
      } else {
        localStorage.setItem(ROUTES_STORAGE_KEY, JSON.stringify(initialRoutes));
        setRoutes(initialRoutes);
      }

      const storedStops = localStorage.getItem(STOPS_STORAGE_KEY);
      if (storedStops) {
          setStops(JSON.parse(storedStops));
      } else {
          localStorage.setItem(STOPS_STORAGE_KEY, JSON.stringify(initialStops));
          setStops(initialStops);
      }
    } catch (e) {
      console.error("Failed to access localStorage", e);
      setRoutes(initialRoutes);
      setStops(initialStops);
    }
  }, []);

  const updateRoutes = (newRoutes: Route[]) => {
    setRoutes(newRoutes);
    try {
      localStorage.setItem(ROUTES_STORAGE_KEY, JSON.stringify(newRoutes));
      // Manually dispatch a storage event so other tabs can update
      window.dispatchEvent(new StorageEvent('storage', {
          key: ROUTES_STORAGE_KEY,
          newValue: JSON.stringify(newRoutes),
      }));
    } catch(e) {
      console.error("Failed to save routes to localStorage", e);
    }
  }

  const handleAddRoute = (newRoute: Omit<Route, 'id'>) => {
    const routeWithId: Route = {
      ...newRoute,
      id: `route-${Date.now()}`,
    };
    const updatedRoutes = [...routes, routeWithId];
    updateRoutes(updatedRoutes);
    addActivity('Route Added', `Route "${routeWithId.name}" was created.`);
    window.dispatchEvent(new StorageEvent('storage', { key: ACTIVITY_LOG_KEY }));
  };

  const getStopName = (stopId: string) => {
    return stops.find(s => s.id === stopId)?.name || 'Unknown Stop';
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline">Route Management</h1>
            <p className="text-muted-foreground">Add, edit, and manage bus routes.</p>
          </div>
          <Button onClick={() => setIsDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Route
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Routes</CardTitle>
            <CardDescription>A list of all registered bus routes.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route ID</TableHead>
                  <TableHead>Route Name</TableHead>
                  <TableHead>Stops</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routes.map((route) => (
                  <TableRow key={route.id}>
                    <TableCell className="font-medium">{route.id}</TableCell>
                    <TableCell>{route.name}</TableCell>
                    <TableCell className="max-w-xs truncate">
                      {route.stops.map(getStopName).join(' → ')}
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
      <AddRouteDialog 
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onAddRoute={handleAddRoute}
        allStops={stops}
      />
    </>
  );
}
