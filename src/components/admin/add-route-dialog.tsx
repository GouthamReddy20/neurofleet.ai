'use client';

import { useState, useEffect } from 'react';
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
import { PlusCircle, XCircle, GripVertical, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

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
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<RouteFormValues>({
    resolver: zodResolver(routeSchema),
    defaultValues: { name: '', stops: [] },
  });

  const selectedStopIds = watch('stops');

  useEffect(() => {
    // This will re-trigger validation when selectedStopIds changes.
    setValue('stops', selectedStopIds, { shouldValidate: true, shouldDirty: true });
  }, [selectedStopIds, setValue]);

  const onDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.dataTransfer.setData('draggedIndex', index.toString());
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>, dropIndex: number) => {
    const draggedIndex = Number(e.dataTransfer.getData('draggedIndex'));
    if (draggedIndex === dropIndex) return;

    const newOrderedStops = Array.from(selectedStopIds);
    const [removed] = newOrderedStops.splice(draggedIndex, 1);
    newOrderedStops.splice(dropIndex, 0, removed);
    
    setValue('stops', newOrderedStops);
  };
  
  const onSubmit = (data: RouteFormValues) => {
    onAddRoute(data);
    reset();
    setIsOpen(false);
  };
  
  const handleStopToggle = (stopId: string) => {
    const currentStops = selectedStopIds || [];
    const newStops = currentStops.includes(stopId)
      ? currentStops.filter(id => id !== stopId)
      : [...currentStops, stopId];
    setValue('stops', newStops);
  };

  const availableStops = allStops.filter(stop => !selectedStopIds.includes(stop.id));
  const selectedStops = selectedStopIds.map(id => allStops.find(s => s.id === id)).filter(Boolean) as Stop[];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) reset(); setIsOpen(open); }}>
      <DialogContent className="max-w-3xl">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Add New Route</DialogTitle>
            <DialogDescription>Create a new bus route by giving it a name and selecting stops in order.</DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Route Name</Label>
              <Input id="name" {...register('name')} placeholder="e.g., University Loop" />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-80">
            {/* Available Stops */}
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold">Available Stops</h3>
              <ScrollArea className="flex-1 rounded-md border p-2">
                <div className="space-y-2">
                  {availableStops.map(stop => (
                    <div 
                        key={stop.id}
                        onClick={() => handleStopToggle(stop.id)}
                        className="flex items-center justify-between p-2 rounded-md bg-secondary hover:bg-secondary/80 cursor-pointer"
                    >
                      <span className="text-sm font-medium">{stop.name}</span>
                      <PlusCircle className="h-4 w-4 text-green-500"/>
                    </div>
                  ))}
                  {availableStops.length === 0 && <p className="text-center text-sm text-muted-foreground p-4">All stops selected</p>}
                </div>
              </ScrollArea>
            </div>
            
            {/* Selected Stops */}
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold">Selected Stops (Drag to reorder)</h3>
              <ScrollArea className="flex-1 rounded-md border p-2">
                 <div className="space-y-2">
                    {selectedStops.map((stop, index) => (
                      <div
                        key={stop.id}
                        draggable
                        onDragStart={(e) => onDragStart(e, index)}
                        onDrop={(e) => onDrop(e, index)}
                        onDragOver={(e) => e.preventDefault()}
                        className="flex items-center justify-between p-2 rounded-md bg-background border hover:bg-muted/50 cursor-grab active:cursor-grabbing"
                      >
                         <div className="flex items-center gap-2">
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{index + 1}. {stop.name}</span>
                         </div>
                        <button type="button" onClick={() => handleStopToggle(stop.id)}>
                            <XCircle className="h-4 w-4 text-red-500"/>
                        </button>
                      </div>
                    ))}
                    {selectedStops.length === 0 && <p className="text-center text-sm text-muted-foreground p-4">Select stops from the left</p>}
                 </div>
              </ScrollArea>
            </div>
          </div>
            {errors.stops && <p className="text-sm text-destructive mt-2">{errors.stops.message}</p>}


          <DialogFooter className='pt-4'>
             <Button type="button" variant="outline" onClick={() => { setIsOpen(false); reset(); }}>Cancel</Button>
            <Button type="submit">Add Route</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
