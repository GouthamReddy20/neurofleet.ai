
'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Stop } from '@/lib/types';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

const stopSchema = z.object({
  name: z.string().min(3, 'Stop name must be at least 3 characters.'),
  lat: z.coerce.number().min(-90, 'Latitude must be between -90 and 90.').max(90, 'Latitude must be between -90 and 90.'),
  lng: z.coerce.number().min(-180, 'Longitude must be between -180 and 180.').max(180, 'Longitude must be between -180 and 180.'),
});

type StopFormValues = z.infer<typeof stopSchema>;

interface AddStopDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddStop: (newStop: Omit<Stop, 'id'>) => void;
}

export function AddStopDialog({ isOpen, setIsOpen, onAddStop }: AddStopDialogProps) {
  const form = useForm<StopFormValues>({
    resolver: zodResolver(stopSchema),
    defaultValues: { name: '', lat: 0, lng: 0 },
  });

  const { handleSubmit, reset } = form;

  const onSubmit = (data: StopFormValues) => {
    onAddStop({
        name: data.name,
        location: { lat: data.lat, lng: data.lng }
    });
    reset();
    setIsOpen(false);
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
        reset();
    }
    setIsOpen(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)}>
            <DialogHeader>
                <DialogTitle>Add New Stop</DialogTitle>
                <DialogDescription>Create a new bus stop with its name and location.</DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Stop Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., City Hall" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="grid grid-cols-2 gap-4">
                     <FormField
                        control={form.control}
                        name="lat"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Latitude</FormLabel>
                                <FormControl>
                                    <Input type="number" step="0.0001" placeholder="34.0522" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="lng"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Longitude</FormLabel>
                                <FormControl>
                                    <Input type="number" step="0.0001" placeholder="-118.2437" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            </div>

            <DialogFooter className='pt-4'>
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit">Add Stop</Button>
            </DialogFooter>
            </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
