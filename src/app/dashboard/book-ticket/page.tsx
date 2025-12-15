'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Ticket, XCircle } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { addAlert } from '@/lib/alert-manager';
import { useAuth } from '@/lib/auth';

interface BookedTicket {
    id: string;
    routeName: string;
    busName: string;
    seats: string[];
    date: string;
    amount: number;
    status: 'Confirmed' | 'Used' | 'Cancelled';
    paymentMethod: string;
}

const initialBookedTickets: BookedTicket[] = [
    {
        id: 'tkt-2',
        routeName: 'Scenic Route',
        busName: 'Coastal 301',
        seats: ['S12'],
        date: '2024-07-27',
        amount: 150,
        status: 'Used',
        paymentMethod: 'Visa ending in 4567'
    },
     {
        id: 'tkt-3',
        routeName: 'Downtown Express',
        busName: 'Metro 202',
        seats: ['S21', 'S22', 'S23'],
        date: '2024-07-26',
        amount: 450,
        status: 'Used',
        paymentMethod: 'UPI'
    }
]

export default function MyTicketsPage() {
    const [bookedTickets, setBookedTickets] = useState<BookedTicket[]>([]);
    const { toast } = useToast();
    const { user } = useAuth();

    useEffect(() => {
        if (!user) return;
        
        const storageKey = `fleetwise-tickets-${user.id}`;
        const storedTickets = localStorage.getItem(storageKey);
        const allTickets = user.id === '2' ? [...initialBookedTickets] : [];

        if (storedTickets) {
            try {
                const parsedTickets = JSON.parse(storedTickets);
                allTickets.push(...parsedTickets);
            } catch (e) {
                console.error("Failed to parse tickets from localStorage", e);
            }
        }
        allTickets.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setBookedTickets(allTickets);
    }, [user]);

    const handleCancelTicket = (ticketId: string) => {
        if (!user) return;
        let cancelledTicket: BookedTicket | undefined;

        const updatedTickets = bookedTickets.map(ticket => {
            if (ticket.id === ticketId) {
                cancelledTicket = { ...ticket, status: 'Cancelled' as const };
                return cancelledTicket;
            }
            return ticket;
        });
        setBookedTickets(updatedTickets);

        try {
            const storageKey = `fleetwise-tickets-${user.id}`;
            const storedTickets = JSON.parse(localStorage.getItem(storageKey) || '[]');
            const updatedStoredTickets = storedTickets.map((ticket: BookedTicket) => {
                 if (ticket.id === ticketId) {
                    return { ...ticket, status: 'Cancelled' as const };
                }
                return ticket;
            });
            localStorage.setItem(storageKey, JSON.stringify(updatedStoredTickets));

            if (cancelledTicket) {
                addAlert(user.id, {
                    type: 'ticket_cancelled',
                    message: `Your ticket for ${cancelledTicket.routeName} on ${cancelledTicket.busName} has been cancelled.`,
                });
            }

            toast({
                title: 'Ticket Cancelled',
                description: 'Your booking has been successfully cancelled.',
            });
        } catch (e) {
            console.error("Could not update ticket in localStorage", e);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not cancel the ticket. Please try again.',
            });
        }
    };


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
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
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
                                        <TableCell>
                                            <Badge variant={
                                                ticket.status === 'Confirmed' ? 'default' :
                                                ticket.status === 'Cancelled' ? 'destructive' : 'secondary'
                                            }>
                                                {ticket.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {ticket.status === 'Confirmed' && (
                                                <Button 
                                                    variant="ghost" 
                                                    size="sm"
                                                    onClick={() => handleCancelTicket(ticket.id)}
                                                    className="text-destructive hover:text-destructive"
                                                >
                                                    <XCircle className="mr-2 h-4 w-4" />
                                                    Cancel
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={7} className="h-24 text-center">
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
