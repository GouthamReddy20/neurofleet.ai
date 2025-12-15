
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function BillingPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Billing</h1>
                <p className="text-muted-foreground">This feature is under construction.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>An interface to manage your billing and payment methods will be available here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>You will be able to view your payment history and update your credit card information.</p>
                </CardContent>
            </Card>
        </div>
    )
}
