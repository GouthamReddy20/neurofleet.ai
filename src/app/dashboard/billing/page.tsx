'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CreditCard, PlusCircle } from "lucide-react";

interface BookedTicket {
    id: string;
    routeName: string;
    busName: string;
    seats: string[];
    date: string;
    amount: number;
    status: 'Confirmed' | 'Used' | 'Cancelled';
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

export default function BillingPage() {
    const [billingHistory, setBillingHistory] = useState<BookedTicket[]>([]);

    useEffect(() => {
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
        allTickets.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setBillingHistory(allTickets);
    }, []);

    return (
        <div className="space-y-8 p-4 md:p-6 lg:p-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Billing</h1>
                <p className="text-muted-foreground">Manage your payment methods and view your transaction history.</p>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Payment Methods</CardTitle>
                        <CardDescription>Your saved credit and debit cards.</CardDescription>
                    </div>
                    <Button disabled>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Method
                    </Button>
                </CardHeader>
                <CardContent>
                   <div className="rounded-lg border bg-secondary p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <CreditCard className="h-8 w-8 text-muted-foreground" />
                            <div>
                                <p className="font-semibold">Visa ending in 1234</p>
                                <p className="text-sm text-muted-foreground">Expires 08/2026</p>
                            </div>
                        </div>
                        <Badge variant="outline">Primary</Badge>
                   </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Billing History</CardTitle>
                    <CardDescription>A record of all your payments and transactions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {billingHistory.length > 0 ? (
                                billingHistory.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                                        <TableCell className="font-medium">
                                            Ticket for {item.routeName} ({item.seats.length} seat(s))
                                        </TableCell>
                                        <TableCell>
                                             <Badge variant={
                                                item.status === 'Confirmed' ? 'default' :
                                                item.status === 'Cancelled' ? 'destructive' : 'secondary'
                                            }>
                                                {item.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">₹{item.amount.toFixed(2)}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">
                                        No billing history found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
