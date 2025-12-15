'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Route, Stop } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';

const routeSchema = z.object({
  name: z.string().min(3, 'Route name must be at least 3 characters long.'),
  stops: z.array(z.string()).min(2, 'A route must have at least 2 stops.'),
});

type RouteFormValues = z.infer<typeof routeSchema>;

interface AddRouteDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddRoute: (newRoute: Omit<Route, 'id'>) => void;
  allStops: Stop[];
}

export function AddRouteDialog({ isOpen, setIsOpen, onAddRoute, allStops }: AddRouteDialogProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<RouteFormValues>({
    resolver: zodResolver(routeSchema),
    defaultValues: { name: '', stops: [] },
  });

  const onSubmit = (data: RouteFormValues) => {
    onAddRoute(data);
    setIsOpen(false);
    reset();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Add New Route</DialogTitle>
            <DialogDescription>Create a new bus route by giving it a name and selecting stops.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Route Name</Label>
              <Input id="name" {...register('name')} placeholder="e.g., University Loop" />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Stops</Label>
              <Controller
                name="stops"
                control={control}
                render={({ field }) => (
                  <ScrollArea className="h-48 rounded-md border p-4">
                    <div className="space-y-2">
                      {allStops.map(stop => (
                        <div key={stop.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={stop.id}
                            checked={field.value.includes(stop.id)}
                            onCheckedChange={checked => {
                              return checked
                                ? field.onChange([...field.value, stop.id])
                                : field.onChange(field.value.filter(value => value !== stop.id));
                            }}
                          />
                          <label htmlFor={stop.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {stop.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              />
              {errors.stops && <p className="text-sm text-destructive">{errors.stops.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add Route</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
