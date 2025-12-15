
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { stops as initialStops } from "@/lib/data";
import type { Stop } from "@/lib/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AddStopDialog } from '@/components/admin/add-stop-dialog';

const STOPS_STORAGE_KEY = 'fleetwise-stops';

const addActivity = (type: string, message: string) => {
    const ACTIVITY_LOG_KEY = 'fleetwise-activity-log';
    try {
        const newActivity = {
            type,
            message,
            timestamp: new Date().toISOString(),
        };
        const existingActivities = JSON.parse(localStorage.getItem(ACTIVITY_LOG_KEY) || '[]');
        const updatedActivities = [newActivity, ...existingActivities].slice(0, 10);
        localStorage.setItem(ACTIVITY_LOG_KEY, JSON.stringify(updatedActivities));
        window.dispatchEvent(new StorageEvent('storage', { key: ACTIVITY_LOG_KEY }));
    } catch (error) {
        console.error("Failed to add activity to localStorage", error);
    }
};

export default function StopsPage() {
  const [stops, setStops] = useState<Stop[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    try {
      const storedStops = localStorage.getItem(STOPS_STORAGE_KEY);
      if (storedStops) {
        setStops(JSON.parse(storedStops));
      } else {
        localStorage.setItem(STOPS_STORAGE_KEY, JSON.stringify(initialStops));
        setStops(initialStops);
      }
    } catch (e) {
      console.error("Failed to access stops from localStorage", e);
      setStops(initialStops);
    }
  }, []);

  const updateStops = (newStops: Stop[]) => {
    setStops(newStops);
    try {
      localStorage.setItem(STOPS_STORAGE_KEY, JSON.stringify(newStops));
      window.dispatchEvent(new StorageEvent('storage', { key: STOPS_STORAGE_KEY, newValue: JSON.stringify(newStops) }));
    } catch(e) {
      console.error("Failed to save stops to localStorage", e);
    }
  }

  const handleAddStop = (newStop: Omit<Stop, 'id'>) => {
    const stopWithId: Stop = {
      ...newStop,
      id: `stop-${Date.now()}`,
    };
    updateStops([...stops, stopWithId]);
    addActivity('Stop Added', `Stop "${stopWithId.name}" was created.`);
  };

  return (
    <>
        <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
            <h1 className="text-3xl font-bold font-headline">Stop Management</h1>
            <p className="text-muted-foreground">Add, edit, and manage bus stops.</p>
            </div>
            <Button onClick={() => setIsDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Stop
            </Button>
        </div>

        <Card>
            <CardHeader>
            <CardTitle>All Stops</CardTitle>
            <CardDescription>A list of all registered bus stops.</CardDescription>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Stop ID</TableHead>
                    <TableHead>Stop Name</TableHead>
                    <TableHead>Location (Lat, Lng)</TableHead>
                    <TableHead>
                    <span className="sr-only">Actions</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {stops.map((stop) => (
                    <TableRow key={stop.id}>
                    <TableCell className="font-medium">{stop.id}</TableCell>
                    <TableCell>{stop.name}</TableCell>
                    <TableCell className="font-mono text-xs">
                        {stop.location.lat.toFixed(4)}, {stop.location.lng.toFixed(4)}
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
        <AddStopDialog
            isOpen={isDialogOpen}
            setIsOpen={setIsDialogOpen}
            onAddStop={handleAddStop}
        />
    </>
  );
}
