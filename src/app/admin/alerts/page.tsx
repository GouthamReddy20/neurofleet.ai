import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AlertsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Emergency Alerts</h1>
                <p className="text-muted-foreground">This feature is under construction.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>An interface to broadcast emergency alerts will be available here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>You will be able to send alerts to all drivers and passengers instantly.</p>
                    <Button disabled>Broadcast New Alert</Button>
                </CardContent>
            </Card>
        </div>
    )
}