'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, CreditCard, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';

interface BookingDetails {
  busName: string;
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

export default function PaymentPage() {
  const [details, setDetails] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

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

  const onSubmit = (data: PaymentFormValues) => {
    setLoading(true);
    console.log('Mock Payment submitted:', data);

    // Simulate API call for payment processing
    setTimeout(() => {
      setLoading(false);
      setPaymentSuccess(true);
      sessionStorage.removeItem('bookingDetails'); // Clear details after successful payment
      toast({
        title: 'Payment Successful!',
        description: `Your booking for ${details?.seats.length} seat(s) on ${details?.busName} is confirmed.`,
      });
    }, 2000);
  };

  if (paymentSuccess) {
    return (
        <main className="p-4 md:p-6 lg:p-8 flex items-center justify-center min-h-[calc(100vh-10rem)]">
          <Card className="w-full max-w-lg text-center">
            <CardHeader>
                <div className='flex justify-center'>
                    <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                </div>
              <CardTitle className="text-2xl font-headline">Booking Confirmed!</CardTitle>
              <CardDescription>Your payment was successful and your seats are booked.</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>What's next?</AlertTitle>
                <AlertDescription>
                  You will receive an email confirmation shortly with your ticket details. You can also view your active tickets on the dashboard.
                </AlertDescription>
              </Alert>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href="/dashboard">Return to Dashboard</Link>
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
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle className="text-2xl font-headline flex items-center gap-2">
                  <CreditCard /> Secure Payment
                </CardTitle>
                <CardDescription>
                  Enter your payment details to complete the booking. Total: <strong>${details?.totalCost.toFixed(2)}</strong>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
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
                 <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Demo Only</AlertTitle>
                  <AlertDescription>
                    This is a mock payment form. Do not enter real credit card details.
                  </AlertDescription>
                </Alert>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {loading ? 'Processing...' : `Pay $${details?.totalCost.toFixed(2)}`}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </main>
  );
}
