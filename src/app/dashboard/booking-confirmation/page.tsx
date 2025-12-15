'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { routes } from '@/lib/data';
import { Bus, Route, Armchair, CreditCard, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

interface BookingDetails {
  busId: string;
  busName: string;
  routeId: string;
  seats: string[];
  totalCost: number;
}

export default function BookingConfirmationPage() {
  const [details, setDetails] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedDetails = sessionStorage.getItem('bookingDetails');
    if (storedDetails) {
      const parsedDetails: BookingDetails = JSON.parse(storedDetails);
      setDetails(parsedDetails);
    } else {
      // If no details, redirect back to buses page
      router.replace('/dashboard/buses');
    }
    setLoading(false);
  }, [router]);

  const getRouteName = (routeId: string) => {
    return routes.find(r => r.id === routeId)?.name || 'Unknown Route';
  };

  if (loading || !details) {
    return (
      <div className="p-4 md:p-6 lg:p-8 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
          <CardFooter className="flex justify-between">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-32" />
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <main className="p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/dashboard/buses">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Buses
          </Link>
        </Button>
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-headline">Confirm Your Booking</CardTitle>
            <CardDescription>Please review the details of your trip before proceeding to payment.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 border rounded-lg space-y-4">
              <h3 className="font-semibold text-lg">Trip Details</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Bus className="h-5 w-5" />
                  <span>Bus</span>
                </div>
                <span className="font-medium">{details.busName}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Route className="h-5 w-5" />
                  <span>Route</span>
                </div>
                <span className="font-medium">{getRouteName(details.routeId)}</span>
              </div>
            </div>

            <div className="p-4 border rounded-lg space-y-4">
              <h3 className="font-semibold text-lg">Seat Selection</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Armchair className="h-5 w-5" />
                  <span>Seats</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {details.seats.map(seat => (
                    <Badge key={seat} variant="secondary" className="text-base">
                      {seat}
                    </Badge>
                  ))}
                </div>
              </div>
               <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span>Tickets</span>
                </div>
                <span className="font-medium">{details.seats.length}</span>
              </div>
            </div>

            <div className="p-4 bg-secondary rounded-lg space-y-2">
                <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>₹{details.totalCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                    <span>Taxes & Fees</span>
                    <span>₹0.00</span>
                </div>
                <div className="flex justify-between font-bold text-2xl">
                    <span>Total</span>
                    <span>₹{details.totalCost.toFixed(2)}</span>
                </div>
            </div>

          </CardContent>
          <CardFooter>
            <Button size="lg" asChild className='w-full'>
              <Link href="/dashboard/payment">
                <CreditCard className="mr-2 h-5 w-5" />
                Proceed to Payment
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
