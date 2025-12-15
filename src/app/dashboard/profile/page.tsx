
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ProfilePage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Profile</h1>
                <p className="text-muted-foreground">This feature is under construction.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>An interface to manage your profile settings will be available here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>You will be able to update your name, email, and password.</p>
                </CardContent>
            </Card>
        </div>
    )
}
