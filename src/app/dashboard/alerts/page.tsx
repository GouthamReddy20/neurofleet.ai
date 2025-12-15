import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

export default function PassengerAlertsPage() {
    return (
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Alerts</h1>
                    <p className="text-muted-foreground">View service alerts and notifications.</p>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>No Active Alerts</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center text-center py-12">
                        <AlertCircle className="w-16 h-16 text-muted-foreground/50" />
                        <p className="mt-4 text-muted-foreground">There are currently no service alerts.</p>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
