'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Star, PlusCircle } from "lucide-react";
import { routes, stops } from "@/lib/data";

export default function PassengerRoutesPage() {

    const getStopName = (stopId: string) => {
        return stops.find(s => s.id === stopId)?.name || 'Unknown Stop';
    };

    return (
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold font-headline">My Routes</h1>
                        <p className="text-muted-foreground">View your saved routes and discover new ones.</p>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Favorite
                    </Button>
                </div>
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
                                {routes.map((route) => (
                                    <TableRow key={route.id}>
                                        <TableCell className="font-medium">{route.name}</TableCell>
                                        <TableCell className="max-w-xs truncate">{route.stops.map(getStopName).join(' → ')}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="outline" size="sm">
                                                <Star className="mr-2 h-4 w-4" />
                                                Favorite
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
    )
}
