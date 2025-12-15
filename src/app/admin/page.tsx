import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Bus, Route, Users, AlertCircle } from "lucide-react"

export default function AdminDashboardPage() {
    const stats = [
        { title: "Total Buses", value: "3", icon: Bus },
        { title: "Active Routes", value: "2", icon: Route },
        { title: "Total Users", value: "5", icon: Users },
        { title: "Active Alerts", value: "0", icon: AlertCircle },
    ]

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
                        <CardTitle className="font-headline">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">No recent activity to display.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">System Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="text-green-500">All systems operational.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
