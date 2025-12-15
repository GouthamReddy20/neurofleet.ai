'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { routes, stops } from "@/lib/data";
import type { Route, Stop } from "@/lib/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AddRouteDialog } from '@/components/admin/add-route-dialog';
import { addAlert } from '@/lib/alert-manager';


export default function RoutesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  // This is a dummy state to trigger re-renders.
  const [, setForceUpdate] = useState(0);

  const handleAddRoute = (newRoute: Omit<Route, 'id'>) => {
    const routeWithId: Route = {
      ...newRoute,
      id: `route-${Math.floor(Math.random() * 1000)}`,
    };
    // Directly mutate the imported routes array.
    // This is generally not recommended in React, but for this demo app
    // it's the simplest way to create a shared state without a proper backend or state manager.
    routes.push(routeWithId);
    
    addAlert({
        type: 'new_route',
        message: `Admin added a new route: ${newRoute.name}.`
    });

    setForceUpdate(n => n + 1); // Trigger a re-render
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
