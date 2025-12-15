'use client';

import { useState } from 'react';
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

export default function StopsPage() {
  const [stops, setStops] = useState<Stop[]>(initialStops);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Stop Management</h1>
          <p className="text-muted-foreground">Add, edit, and manage bus stops.</p>
        </div>
        <Button disabled>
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
  );
}
