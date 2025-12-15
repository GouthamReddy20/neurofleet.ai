import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ReportsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Reports & Analytics</h1>
                <p className="text-muted-foreground">This feature is under construction.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>Detailed reports and analytics will be available here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>You will be able to generate reports on ridership, on-time performance, and more.</p>
                </CardContent>
            </Card>
        </div>
    )
}