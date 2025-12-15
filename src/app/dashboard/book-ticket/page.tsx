'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Ticket } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

interface BookedTicket {
    id: string;
    routeName: string;
    busName: string;
    seats: string[];
    date: string;
    amount: number;
    status: 'Confirmed' | 'Used';
}

const initialBookedTickets: BookedTicket[] = [
    {
        id: 'tkt-2',
        routeName: 'Scenic Route',
        busName: 'Coastal 301',
        seats: ['S12'],
        date: '2024-07-27',
        amount: 150,
        status: 'Used'
    },
     {
        id: 'tkt-3',
        routeName: 'Downtown Express',
        busName: 'Metro 202',
        seats: ['S21', 'S22', 'S23'],
        date: '2024-07-26',
        amount: 450,
        status: 'Used'
    }
]


export default function MyTicketsPage() {
    const [bookedTickets, setBookedTickets] = useState<BookedTicket[]>([]);

    useEffect(() => {
        // This effect runs only on the client side
        const storedTickets = localStorage.getItem('fleetwise-tickets');
        const allTickets = [...initialBookedTickets];
        if (storedTickets) {
            try {
                const parsedTickets = JSON.parse(storedTickets);
                allTickets.push(...parsedTickets);
            } catch (e) {
                console.error("Failed to parse tickets from localStorage", e);
            }
        }
        // Sort tickets by date, newest first
        allTickets.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setBookedTickets(allTickets);
    }, []);

    return (
        <div className="space-y-6 p-4 md:p-6 lg:p-8">
            <div className="flex items-center gap-4">
                <Ticket className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold font-headline">My Tickets</h1>
                    <p className="text-muted-foreground">View your booking history.</p>
                </div>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Booking History</CardTitle>
                    <CardDescription>A list of all tickets you have booked.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Route</TableHead>
                                <TableHead>Bus</TableHead>
                                <TableHead>Seats</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead className="text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {bookedTickets.length > 0 ? (
                                bookedTickets.map((ticket) => (
                                    <TableRow key={ticket.id}>
                                        <TableCell className="font-medium">{ticket.routeName}</TableCell>
                                        <TableCell>{ticket.busName}</TableCell>
                                        <TableCell>{ticket.seats.join(', ')}</TableCell>
                                        <TableCell>{new Date(ticket.date).toLocaleDateString()}</TableCell>
                                        <TableCell>₹{ticket.amount.toFixed(2)}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant={ticket.status === 'Confirmed' ? 'default' : 'secondary'}>
                                                {ticket.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center">
                                        No tickets booked yet.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
