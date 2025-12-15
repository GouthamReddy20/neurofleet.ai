import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PassengerRoutesPage() {
    return (
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold font-headline">My Routes</h1>
                    <p className="text-muted-foreground">This feature is under construction.</p>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Coming Soon</CardTitle>
                        <CardDescription>An interface to view and save your favorite routes will be available here.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>You will be able to see upcoming buses for your saved routes and get notifications.</p>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
