import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PassengerBusesPage() {
    return (
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Buses</h1>
                    <p className="text-muted-foreground">This feature is under construction.</p>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Coming Soon</CardTitle>
                        <CardDescription>A list of all active buses and their details will be available here.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>You will be able to search for specific buses and view their current status.</p>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
