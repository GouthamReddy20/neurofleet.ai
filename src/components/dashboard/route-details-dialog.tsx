'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Route, Stop } from '@/lib/types';
import { MapPin } from 'lucide-react';

interface RouteDetailsDialogProps {
  route: Route;
  stops: Stop[];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function RouteDetailsDialog({ route, stops, isOpen, setIsOpen }: RouteDetailsDialogProps) {
  
  const getStopName = (stopId: string) => {
    return stops.find(s => s.id === stopId)?.name || 'Unknown Stop';
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{route.name}</DialogTitle>
          <DialogDescription>
            Details for this route and its stops.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 space-y-4">
            <h3 className="font-semibold">Stops</h3>
            <ul className="space-y-2">
                {route.stops.map((stopId, index) => (
                    <li key={stopId} className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-primary" />
                        <span className="font-medium">{getStopName(stopId)}</span>
                        {index < route.stops.length - 1 && (
                            <div className="flex-1 border-b border-dashed"></div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
