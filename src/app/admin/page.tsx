
'use client'

import { useState, useEffect, useCallback } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Bus, Route, Users, AlertCircle, MapPin } from "lucide-react"
import { buses, users } from "@/lib/data"
import type { Route as RouteType, Stop } from "@/lib/types";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

const ROUTES_STORAGE_KEY = 'fleetwise-routes';
const ACTIVITY_LOG_KEY = 'fleetwise-activity-log';

interface Activity {
    type: string;
    message: string;
    timestamp: string;
}

export default function AdminDashboardPage() {
    const [routes, setRoutes] = useState<RouteType[]>([]);
    const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
    
    const loadData = useCallback(() => {
        try {
            const storedRoutes = localStorage.getItem(ROUTES_STORAGE_KEY);
            setRoutes(storedRoutes ? JSON.parse(storedRoutes) : []);

            const storedActivities = localStorage.getItem(ACTIVITY_LOG_KEY);
            setRecentActivities(storedActivities ? JSON.parse(storedActivities) : []);
        } catch (e) {
            console.error("Failed to load data from localStorage", e);
            setRoutes([]);
            setRecentActivities([]);
        }
    }, []);

    useEffect(() => {
        loadData();

        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === ROUTES_STORAGE_KEY || event.key === ACTIVITY_LOG_KEY) {
                loadData();
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, [loadData]);
    
    const totalBuses = buses.length;
    const totalRoutes = routes.length;
    const totalUsers = users.filter(u => u.role !== 'admin').length;
    
    const stats = [
        { title: "Total Buses", value: totalBuses.toString(), icon: Bus },
        { title: "Active Routes", value: totalRoutes.toString(), icon: Route },
        { title: "Total Users", value: totalUsers.toString(), icon: Users },
        { title: "Active Alerts", value: "0", icon: AlertCircle },
    ]

    const busesPerRoute = routes.map(route => ({
        name: route.name,
        buses: buses.filter(bus => bus.routeId === route.id).length
    }));

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Dashboard Overview</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Buses on Route</CardTitle>
                        <CardDescription>Distribution of active buses across routes.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={busesPerRoute} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                                <Tooltip cursor={{fill: 'hsl(var(--secondary))'}} contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}/>
                                <Bar dataKey="buses" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Recent Activity</CardTitle>
                         <CardDescription>A log of recent system events.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentActivities.length > 0 ? recentActivities.map((activity, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <div className="p-2 bg-secondary rounded-full">
                                        {activity.type.includes('Route') ? <Route className="h-4 w-4 text-muted-foreground" /> : <MapPin className="h-4 w-4 text-muted-foreground" />}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">{activity.type}</p>
                                        <p className="text-sm text-muted-foreground">{activity.message}</p>
                                        <p className="text-xs text-muted-foreground/80">{new Date(activity.timestamp).toLocaleString()}</p>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-sm text-muted-foreground text-center py-4">No recent activity.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
