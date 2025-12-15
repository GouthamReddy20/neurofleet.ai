'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CreditCard, PlusCircle, Star } from "lucide-react";
import { AddPaymentMethodDialog } from '@/components/dashboard/add-payment-method-dialog';
import { useToast } from '@/hooks/use-toast';
import { TransactionDetailsDialog } from '@/components/dashboard/transaction-details-dialog';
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

export interface PaymentMethod {
    id: string;
    type: 'Card' | 'UPI';
    cardType?: 'Visa' | 'Mastercard';
    last4?: string;
    expiry?: string;
    upiId?: string;
    isPrimary: boolean;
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

const UpiIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" className="h-8 w-8 text-muted-foreground" data-ai-hint="upi logo"><path fill="currentColor" d="M14.53 10.47L12 7.94l-2.53 2.53l-1.06-1.06L12 5.81l3.59 3.59zM12 18.19l-3.59-3.59l-1.06 1.06L12 19.31l3.53-3.53l-1.06-1.06z"/></svg>
)

export default function BillingPage() {
    const { user } = useAuth();
    const [billingHistory, setBillingHistory] = useState<BookedTicket[]>([]);
    const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
    const [isAddMethodOpen, setIsAddMethodOpen] = useState(false);
    const [selectedTransaction, setSelectedTransaction] = useState<BookedTicket | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        if (!user) return;

        // Load payment methods for the current user
        const pmStorageKey = `fleetwise-pm-${user.id}`;
        const storedPMs = localStorage.getItem(pmStorageKey);
        if (storedPMs) {
            setPaymentMethods(JSON.parse(storedPMs));
        } else {
             // Set initial payment method for new users
            const initialPM = [{ id: 'pm-1', type: 'Card' as const, cardType: 'Visa' as const, last4: '1234', expiry: '08/26', isPrimary: true }];
            setPaymentMethods(initialPM);
            localStorage.setItem(pmStorageKey, JSON.stringify(initialPM));
        }

        // Load billing history for the current user
        const ticketsStorageKey = `fleetwise-tickets-${user.id}`;
        const storedTickets = localStorage.getItem(ticketsStorageKey);
        const allTickets = user.id === '2' ? [...initialBookedTickets] : []; // Pre-populate for demo user '2'
        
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
    }, [user]);

    const updatePaymentMethods = (newMethods: PaymentMethod[]) => {
        setPaymentMethods(newMethods);
        if (user) {
            const pmStorageKey = `fleetwise-pm-${user.id}`;
            localStorage.setItem(pmStorageKey, JSON.stringify(newMethods));
        }
    };

    const handleAddMethod = (newMethod: Omit<PaymentMethod, 'id' | 'isPrimary'>) => {
        const newPaymentMethod: PaymentMethod = {
            id: `pm-${Date.now()}`,
            ...newMethod,
            isPrimary: paymentMethods.length === 0,
        };
        updatePaymentMethods([...paymentMethods, newPaymentMethod]);
    };

    const handleSetPrimary = (methodId: string) => {
        const newMethods = paymentMethods.map(method => ({
            ...method,
            isPrimary: method.id === methodId
        }));
        updatePaymentMethods(newMethods);
        toast({
            title: "Primary Method Updated",
            description: "Your primary payment method has been changed.",
        });
    };

    return (
        <>
            <div className="space-y-8 p-4 md:p-6 lg:p-8">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Billing</h1>
                    <p className="text-muted-foreground">Manage your payment methods and view your transaction history.</p>
                </div>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Payment Methods</CardTitle>
                            <CardDescription>Your saved credit, debit cards and UPI IDs.</CardDescription>
                        </div>
                        <Button onClick={() => setIsAddMethodOpen(true)}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Method
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {paymentMethods.length > 0 ? paymentMethods.map(method => (
                            <div key={method.id} className="rounded-lg border bg-secondary p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    {method.type === 'Card' ? <CreditCard className="h-8 w-8 text-muted-foreground" /> : <UpiIcon />}
                                    <div>
                                        <p className="font-semibold flex items-center gap-2">
                                            {method.type === 'Card' ? `${method.cardType} ending in ${method.last4}` : method.upiId}
                                            {method.isPrimary && <Badge variant="outline" className="border-green-500 text-green-600">Primary</Badge>}
                                        </p>
                                        {method.type === 'Card' && <p className="text-sm text-muted-foreground">Expires {method.expiry}</p>}
                                    </div>
                                </div>
                                {!method.isPrimary && (
                                    <Button variant="outline" size="sm" onClick={() => handleSetPrimary(method.id)}>
                                        <Star className="mr-2 h-4 w-4" />
                                        Set as Primary
                                    </Button>
                                )}
                            </div>
                        )) : (
                             <p className="text-sm text-muted-foreground text-center py-4">No payment methods saved.</p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Billing History</CardTitle>
                        <CardDescription>A record of all your payments and transactions. Click a row for details.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Payment Method</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {billingHistory.length > 0 ? (
                                    billingHistory.map((item) => (
                                        <TableRow key={item.id} className="cursor-pointer" onClick={() => setSelectedTransaction(item)}>
                                            <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                                            <TableCell className="font-medium">
                                                Ticket for {item.routeName} ({item.seats.length} seat(s))
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">{item.paymentMethod}</TableCell>
                                            <TableCell>
                                                <Badge variant={
                                                    item.status === 'Confirmed' ? 'default' :
                                                    item.status === 'Cancelled' ? 'destructive' : 'secondary'
                                                }>
                                                    {item.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right font-mono">₹{item.amount.toFixed(2)}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center">
                                            No billing history found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
            <AddPaymentMethodDialog
                isOpen={isAddMethodOpen}
                setIsOpen={setIsAddMethodOpen}
                onAddMethod={handleAddMethod}
            />
            {selectedTransaction && (
                 <TransactionDetailsDialog
                    transaction={selectedTransaction}
                    isOpen={!!selectedTransaction}
                    setIsOpen={() => setSelectedTransaction(null)}
                />
            )}
        </>
    )
}
