import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function UsersPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">User Management</h1>
                <p className="text-muted-foreground">This feature is under construction.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>The interface for managing users will be available here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>You will be able to view all registered users, edit their roles, and manage permissions.</p>
                </CardContent>
            </Card>
        </div>
    )
}