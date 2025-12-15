'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Ticket, XCircle, Route, AlertCircle, User, KeyRound } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { addAlert } from '@/lib/alert-manager';

export interface Alert {
    id: string;
    type: 'ticket_booked' | 'ticket_cancelled' | 'new_route' | 'new_bus' | 'profile_updated' | 'password_changed';
    message: string;
    timestamp: string;
    isRead: boolean;
}

const alertIcons = {
    ticket_booked: Ticket,
    ticket_cancelled: XCircle,
    new_route: Route,
    new_bus: AlertCircle,
    profile_updated: User,
    password_changed: KeyRound,
};

const alertColors = {
    ticket_booked: 'text-green-500',
    ticket_cancelled: 'text-red-500',
    new_route: 'text-blue-500',
    new_bus: 'text-orange-500',
    profile_updated: 'text-indigo-500',
    password_changed: 'text-purple-500',
}


export default function PassengerAlertsPage() {
    const [alerts, setAlerts] = useState<Alert[]>([]);

    useEffect(() => {
        try {
            const storedAlerts = localStorage.getItem('fleetwise-alerts');
            if (storedAlerts) {
                const parsedAlerts: Alert[] = JSON.parse(storedAlerts);
                parsedAlerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
                setAlerts(parsedAlerts);
            }
        } catch (error) {
            console.error("Failed to parse alerts from localStorage", error);
        }
    }, []);

    return (
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Alerts & Notifications</h1>
                    <p className="text-muted-foreground">View service updates and a log of your recent activity.</p>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Activity Log</CardTitle>
                        <CardDescription>A chronological record of events and notifications.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {alerts.length > 0 ? (
                            <div className="space-y-6">
                                {alerts.map((alert) => {
                                    const Icon = alertIcons[alert.type] || AlertCircle;
                                    const iconColor = alertColors[alert.type] || 'text-muted-foreground';
                                    return (
                                        <div key={alert.id} className="relative flex items-start gap-4 pl-10">
                                            <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                                                <Icon className={cn("h-5 w-5", iconColor)} />
                                            </div>
                                            <div className='flex-1'>
                                                <p className="font-medium">{alert.message}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {new Date(alert.timestamp).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                             <div className="flex flex-col items-center justify-center text-center py-12">
                                <AlertCircle className="w-16 h-16 text-muted-foreground/50" />
                                <p className="mt-4 text-muted-foreground">There are currently no alerts or notifications.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
