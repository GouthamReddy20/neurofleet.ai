'use client';

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import type { User } from '@/lib/types';
import { IndianRupee, Ticket, Users } from 'lucide-react';

const USERS_STORAGE_KEY = 'fleetwise-users';

interface BookedTicket {
    id: string;
    routeName: string;
    amount: number;
}

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--chart-3))'];

export default function ReportsPage() {
    const [allUsers, setAllUsers] = useState<User[]>([]);
    const [allTickets, setAllTickets] = useState<BookedTicket[]>([]);

    useEffect(() => {
        // Fetch all users
        const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);
        const users = storedUsers ? JSON.parse(storedUsers) : [];
        setAllUsers(users);

        // Fetch and aggregate tickets from all users
        let aggregatedTickets: BookedTicket[] = [];
        users.forEach((user: User) => {
            const ticketsStorageKey = `fleetwise-tickets-${user.id}`;
            const storedTickets = localStorage.getItem(ticketsStorageKey);
            if (storedTickets) {
                try {
                    const parsedTickets = JSON.parse(storedTickets);
                    aggregatedTickets = [...aggregatedTickets, ...parsedTickets];
                } catch (e) {
                    console.error(`Failed to parse tickets for user ${user.id}`, e);
                }
            }
        });
        setAllTickets(aggregatedTickets);
    }, []);

    const ridershipByRoute = useMemo(() => {
        const counts: { [key: string]: number } = {};
        allTickets.forEach(ticket => {
            counts[ticket.routeName] = (counts[ticket.routeName] || 0) + 1;
        });
        return Object.entries(counts).map(([name, tickets]) => ({ name, tickets }));
    }, [allTickets]);

    const userRoles = useMemo(() => {
        const counts: { [key: string]: number } = {};
        allUsers.forEach(user => {
            counts[user.role] = (counts[user.role] || 0) + 1;
        });
        return Object.entries(counts).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }));
    }, [allUsers]);
    
    const totalRevenue = useMemo(() => {
        return allTickets.reduce((sum, ticket) => sum + ticket.amount, 0);
    }, [allTickets]);

    const stats = [
        { title: "Total Revenue", value: `₹${totalRevenue.toFixed(2)}`, icon: IndianRupee },
        { title: "Total Tickets Sold", value: allTickets.length, icon: Ticket },
        { title: "Total Users", value: allUsers.length, icon: Users },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Reports & Analytics</h1>
                <p className="text-muted-foreground">Key metrics and visualizations for your transit system.</p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-3">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle className="font-headline">Ridership by Route</CardTitle>
                        <CardDescription>Total tickets sold per route.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            {ridershipByRoute.length > 0 ? (
                                <BarChart data={ridershipByRoute} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                                    <Tooltip cursor={{fill: 'hsl(var(--secondary))'}} contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}/>
                                    <Bar dataKey="tickets" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            ) : (
                                <div className="flex items-center justify-center h-full text-muted-foreground">
                                    No ticket data available.
                                </div>
                            )}
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="font-headline">User Distribution</CardTitle>
                        <CardDescription>Breakdown of user roles.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={userRoles}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                >
                                    {userRoles.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip cursor={{fill: 'hsl(var(--secondary))'}} contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}/>
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
