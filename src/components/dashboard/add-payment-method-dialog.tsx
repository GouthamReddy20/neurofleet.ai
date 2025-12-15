'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import type { PaymentMethod } from '@/app/dashboard/billing/page';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const cardSchema = z.object({
  cardName: z.string().min(1, 'Name on card is required'),
  cardNumber: z.string().refine((val) => /^\d{16}$/.test(val), 'Invalid card number (must be 16 digits)'),
  expiryDate: z.string().refine((val) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(val), 'Invalid expiry date (MM/YY)'),
  cvv: z.string().refine((val) => /^\d{3,4}$/.test(val), 'Invalid CVV'),
});

const upiSchema = z.object({
  upiId: z.string().refine((val) => /^[\w.-]+@[\w.-]+$/.test(val), 'Invalid UPI ID format.'),
});

const paymentSchema = z.discriminatedUnion("type", [
    z.object({ type: z.literal("card") }).merge(cardSchema),
    z.object({ type: z.literal("upi") }).merge(upiSchema)
]);

type PaymentFormValues = z.infer<typeof paymentSchema>;

interface AddPaymentMethodDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddMethod: (data: Omit<PaymentMethod, 'id' | 'isPrimary'>) => void;
}

export function AddPaymentMethodDialog({ isOpen, setIsOpen, onAddMethod }: AddPaymentMethodDialogProps) {
  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      type: "card",
    },
  });

  const onSubmit = (data: PaymentFormValues) => {
    if (data.type === 'card') {
      onAddMethod({
        type: 'Card',
        cardType: 'Visa', // Mocking card type
        last4: data.cardNumber.slice(-4),
        expiry: data.expiryDate,
      });
    } else if (data.type === 'upi') {
        onAddMethod({
            type: 'UPI',
            upiId: data.upiId,
        });
    }
    form.reset({ type: 'card' });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add a New Payment Method</DialogTitle>
          <DialogDescription>Enter your card details or UPI ID. This is a demo and information will not be saved.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
            <Tabs defaultValue="card" className="w-full" onValueChange={(value) => form.setValue('type', value as 'card' | 'upi')}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="card">Card</TabsTrigger>
                <TabsTrigger value="upi">UPI</TabsTrigger>
              </TabsList>
              <TabsContent value="card">
                 <form id="card-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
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
                    </form>
              </TabsContent>
              <TabsContent value="upi">
                <form id="upi-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                    <FormField
                        control={form.control}
                        name="upiId"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>UPI ID</FormLabel>
                                <FormControl>
                                    <Input placeholder="yourname@bank" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </form>
              </TabsContent>
            </Tabs>
        </Form>
        <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button type="submit" form={form.getValues().type === 'card' ? 'card-form' : 'upi-form'}>Add Method</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
