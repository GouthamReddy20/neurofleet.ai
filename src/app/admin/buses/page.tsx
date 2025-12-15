import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function BusesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Bus Management</h1>
                <p className="text-muted-foreground">This feature is under construction.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>The interface for managing your bus fleet will be available here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>You will be able to add new buses, assign them to routes, and monitor their status.</p>
                </CardContent>
            </Card>
        </div>
    )
}