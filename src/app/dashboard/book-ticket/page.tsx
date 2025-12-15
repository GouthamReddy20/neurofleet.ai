'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { routes } from '@/lib/data';
import { Ticket, Minus, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const bookingSchema = z.object({
  routeId: z.string().min(1, 'Please select a route.'),
  tickets: z.number().min(1, 'Please specify at least one ticket.').max(10, 'You can book a maximum of 10 tickets.'),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function BookTicketPage() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      routeId: '',
      tickets: 1,
    },
  });

  const { handleSubmit, control, watch, setValue } = form;
  const tickets = watch('tickets');
  const routeId = watch('routeId');
  const ticketPrice = 2.50; // Example price
  const totalCost = (tickets * ticketPrice).toFixed(2);
  const selectedRoute = routes.find(r => r.id === routeId);

  const onSubmit = (data: BookingFormValues) => {
    setLoading(true);
    console.log('Booking submitted:', data);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: 'Booking Successful!',
        description: `You've booked ${data.tickets} ticket(s) for ${selectedRoute?.name}. Total cost: $${totalCost}`,
      });
      form.reset();
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Ticket className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold font-headline">Book a Ticket</h1>
          <p className="text-muted-foreground">Select your route and number of tickets to book.</p>
        </div>
      </div>
      <Card className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>New Booking</CardTitle>
            <CardDescription>All tickets are valid for 24 hours from the time of booking.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Controller
              name="routeId"
              control={control}
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>Route</Label>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a bus route" />
                    </SelectTrigger>
                    <SelectContent>
                      {routes.map((route) => (
                        <SelectItem key={route.id} value={route.id}>
                          {route.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.error && <p className="text-sm text-destructive">{fieldState.error.message}</p>}
                </div>
              )}
            />

            <div className="space-y-2">
              <Label>Number of Tickets</Label>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setValue('tickets', Math.max(1, tickets - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  {...form.register('tickets', { valueAsNumber: true })}
                  type="number"
                  className="w-16 text-center"
                  readOnly
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setValue('tickets', Math.min(10, tickets + 1))}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
               {form.formState.errors.tickets && <p className="text-sm text-destructive">{form.formState.errors.tickets.message}</p>}
            </div>

            <div className="space-y-2 rounded-lg bg-secondary p-4">
              <h3 className="font-semibold">Booking Summary</h3>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ticket Price:</span>
                <span>${ticketPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quantity:</span>
                <span>x {tickets}</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total Cost:</span>
                <span>${totalCost}</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading || !routeId}>
              {loading ? 'Booking...' : 'Confirm & Book'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
