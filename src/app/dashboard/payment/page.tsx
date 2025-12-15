'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, CreditCard, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { routes } from '@/lib/data';
import { addAlert } from '@/lib/alert-manager';
import { useAuth } from '@/lib/auth';

interface BookingDetails {
  busId: string;
  busName: string;
  routeId: string;
  seats: string[];
  totalCost: number;
}

const paymentSchema = z.object({
  cardName: z.string().min(1, 'Name on card is required'),
  cardNumber: z.string().refine((val) => /^\d{16}$/.test(val), 'Invalid card number (must be 16 digits)'),
  expiryDate: z.string().refine((val) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(val), 'Invalid expiry date (MM/YY)'),
  cvv: z.string().refine((val) => /^\d{3,4}$/.test(val), 'Invalid CVV'),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

const MockQrCode = () => (
    <svg width="192" height="192" viewBox="0 0 100 100" className="rounded-lg" data-ai-hint="qr code">
        <rect width="100" height="100" fill="white"/>
        <rect x="10" y="10" width="30" height="30" fill="black"/>
        <rect x="15" y="15" width="20" height="20" fill="white"/>
        <rect x="20" y="20" width="10" height="10" fill="black"/>
        <rect x="60" y="10" width="30" height="30" fill="black"/>
        <rect x="65" y="15" width="20" height="20" fill="white"/>
        <rect x="70" y="20" width="10" height="10" fill="black"/>
        <rect x="10" y="60" width="30" height="30" fill="black"/>
        <rect x="15" y="65" width="20" height="20" fill="white"/>
        <rect x="20" y="70" width="10" height="10" fill="black"/>
        <rect x="45" y="45" width="10" height="10" fill="black"/>
        <rect x="55" y="55" width="10" height="10" fill="black"/>
        <rect x="45" y="65" width="10" height="10" fill="black"/>
        <rect x="65" y="45" width="10" height="10" fill="black"/>
        <rect x="75" y="55" width="10" height="10" fill="black"/>
        <rect x="85" y="65" width="10" height="10" fill="black"/>
        <rect x="55" y="85" width="10" height="10" fill="black"/>
        <rect x="45" y="25" width="10" height="10" fill="black"/>
        <rect x="25" y="45" width="10" height="10" fill="black"/>
    </svg>
)

export default function PaymentPage() {
  const [details, setDetails] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const router = useRouter();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    const storedDetails = sessionStorage.getItem('bookingDetails');
    if (storedDetails) {
      setDetails(JSON.parse(storedDetails));
    } else {
      router.replace('/dashboard/buses');
    }
  }, [router]);

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardName: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
    },
  });
  
  const getRouteName = (routeId: string) => {
    return routes.find(r => r.id === routeId)?.name || 'Unknown Route';
  };

  const processPayment = (method: string) => {
    if (!details || !user) return;

    setLoading(true);
    setPaymentMethod(method);
    console.log(`Mock Payment submitted via ${method}`);

    // Simulate API call for payment processing
    setTimeout(() => {
      setLoading(false);
      setPaymentSuccess(true);
      
      const routeName = getRouteName(details.routeId);
      const newTicket = {
        id: `tkt-${Date.now()}`,
        routeName: routeName,
        busName: details.busName,
        seats: details.seats,
        date: new Date().toISOString().split('T')[0],
        amount: details.totalCost,
        status: 'Confirmed' as const,
        paymentMethod: method,
      };

      try {
        const storageKey = `fleetwise-tickets-${user.id}`;
        const existingTickets = JSON.parse(localStorage.getItem(storageKey) || '[]');
        existingTickets.push(newTicket);
        localStorage.setItem(storageKey, JSON.stringify(existingTickets));

        addAlert(user.id, {
          type: 'ticket_booked',
          message: `Ticket booked for ${details.seats.length} seat(s) on ${details.busName} (${routeName}).`,
        });

      } catch (e) {
          console.error("Could not save ticket to localStorage", e);
      }
      
      sessionStorage.removeItem('bookingDetails'); // Clear details after successful payment
      toast({
        title: 'Payment Successful!',
        description: `Your booking for ${details?.seats.length} seat(s) on ${details?.busName} is confirmed.`,
      });
    }, 2000);
  }

  const onCardSubmit = (data: PaymentFormValues) => {
    processPayment(`Visa ending in ${data.cardNumber.slice(-4)}`);
  };

  const onUpiSubmit = () => {
    processPayment('UPI');
  }

  if (paymentSuccess) {
    return (
        <main className="p-4 md:p-6 lg:p-8 flex items-center justify-center min-h-[calc(100vh-10rem)]">
          <Card className="w-full max-w-lg text-center">
            <CardHeader>
                <div className='flex justify-center'>
                    <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                </div>
              <CardTitle className="text-2xl font-headline">Booking Confirmed!</CardTitle>
              <CardDescription>Your payment via {paymentMethod} was successful and your seats are booked.</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>What's next?</AlertTitle>
                <AlertDescription>
                  You can now view your active tickets on the My Tickets page.
                </AlertDescription>
              </Alert>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href="/dashboard/book-ticket">Go to My Tickets</Link>
              </Button>
            </CardFooter>
          </Card>
      </main>
    );
  }

  return (
    <main className="p-4 md:p-6 lg:p-8">
      <div className="max-w-lg mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">
              Secure Payment
            </CardTitle>
            <CardDescription>
              Total Amount: <strong>₹{details?.totalCost.toFixed(2)}</strong>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="credit-card" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="credit-card">Credit Card</TabsTrigger>
                <TabsTrigger value="upi">UPI</TabsTrigger>
              </TabsList>
              <TabsContent value="credit-card">
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onCardSubmit)} className="space-y-4 pt-4">
                      <FormField
                        control={form.control}
                        name="cardName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name on Card</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="cardNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Card Number</FormLabel>
                            <FormControl>
                              <Input placeholder="0000 0000 0000 0000" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="expiryDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Expiry Date</FormLabel>
                              <FormControl>
                                <Input placeholder="MM/YY" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="cvv"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>CVV</FormLabel>
                              <FormControl>
                                <Input placeholder="123" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                       <Button type="submit" className="w-full" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {loading ? 'Processing...' : `Pay ₹${details?.totalCost.toFixed(2)}`}
                      </Button>
                    </form>
                  </Form>
              </TabsContent>
              <TabsContent value="upi">
                <div className="space-y-4 pt-4">
                    <div className="flex flex-col items-center justify-center space-y-2">
                         <div className="w-48 h-48 bg-background flex items-center justify-center p-2 border rounded-lg">
                            <MockQrCode />
                         </div>
                         <p className="text-sm text-muted-foreground">Scan the QR code with your UPI app</p>
                    </div>
                    <div className="text-center text-muted-foreground">OR</div>
                    <div className="text-center">
                        <p className="font-mono text-sm p-2 bg-secondary rounded-md">fleetwise-ai@fakebank</p>
                    </div>
                    <Button onClick={onUpiSubmit} className="w-full" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {loading ? 'Processing...' : `Pay ₹${details?.totalCost.toFixed(2)}`}
                    </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
