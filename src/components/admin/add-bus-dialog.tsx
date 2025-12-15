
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Route } from '@/lib/types';

const busSchema = z.object({
  name: z.string().min(3, 'Bus name must be at least 3 characters.'),
  routeId: z.string().min(1, 'Please select a route.'),
  numberOfSeats: z.coerce.number().min(10, 'A bus must have at least 10 seats.').max(80, 'A bus can have at most 80 seats.'),
});

type BusFormValues = z.infer<typeof busSchema>;

interface AddBusDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddBus: (data: BusFormValues) => void;
  routes: Route[];
}

export function AddBusDialog({ isOpen, setIsOpen, onAddBus, routes }: AddBusDialogProps) {
  const form = useForm<BusFormValues>({
    resolver: zodResolver(busSchema),
    defaultValues: {
      name: '',
      routeId: '',
      numberOfSeats: 40,
    },
  });

  const onSubmit = (data: BusFormValues) => {
    onAddBus(data);
    form.reset();
    setIsOpen(false);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      form.reset();
    }
    setIsOpen(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add a New Bus</DialogTitle>
          <DialogDescription>Enter the details for the new bus to add it to the fleet.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bus Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Express 909" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="routeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Assign to Route</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a route" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {routes.map(route => (
                        <SelectItem key={route.id} value={route.id}>
                          {route.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="numberOfSeats"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Seats</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Bus</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
