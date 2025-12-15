import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function StopsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Stop Management</h1>
                <p className="text-muted-foreground">This feature is under construction.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>The interface for managing bus stops will be available here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>You will be able to add, edit, and view all bus stops on a map.</p>
                </CardContent>
            </Card>
        </div>
    )
}