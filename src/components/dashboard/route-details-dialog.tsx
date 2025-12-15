'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Route, Stop, Bus } from '@/lib/types';
import { MapPin, Bus as BusIcon, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';

interface RouteDetailsDialogProps {
  route: Route;
  stops: Stop[];
  buses: Bus[];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function RouteDetailsDialog({ route, stops, buses, isOpen, setIsOpen }: RouteDetailsDialogProps) {
  
  const getStopName = (stopId: string) => {
    return stops.find(s => s.id === stopId)?.name || 'Unknown Stop';
  };

  const routeBuses = buses.filter(bus => bus.routeId === route.id);
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-lg max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{route.name}</DialogTitle>
          <DialogDescription>
            Detailed information for this route and the buses currently in service.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="pr-6 -mr-6">
          <div className="grid gap-6 py-4">

            <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><BusIcon className="h-5 w-5 text-primary"/> Active Buses</h3>
                {routeBuses.length > 0 ? (
                  <div className="grid gap-4">
                    {routeBuses.map(bus => (
                      <Card key={bus.id}>
                        <CardHeader className="flex-row items-center justify-between p-4">
                          <CardTitle className="text-base font-medium">{bus.name}</CardTitle>
                          <Badge variant="secondary">On Time</Badge>
                        </CardHeader>
                        <CardContent className="p-4 pt-0">
                          <div className="flex items-center justify-between text-sm">
                             <span className="flex items-center gap-2 text-muted-foreground"><Users className="h-4 w-4"/> Seat Availability</span>
                             <span className="font-semibold">{bus.seatStatus.occupied} / {bus.seatStatus.total}</span>
                          </div>
                          <Progress value={(bus.seatStatus.occupied / bus.seatStatus.total) * 100} className="mt-2 h-2" />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4 bg-secondary rounded-md">No buses are currently active on this route.</p>
                )}
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><MapPin className="h-5 w-5 text-primary"/> Route Stops</h3>
              <div className="relative pl-4">
                {route.stops.map((stopId, index) => (
                  <div key={stopId} className="relative flex items-start pb-6 last:pb-0">
                    <div className="absolute left-[-7px] top-1.5 h-full w-px bg-border last:h-0"></div>
                    <div className="absolute left-[-11px] top-1 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-background">
                       <div className="h-3 w-3 rounded-full bg-primary"></div>
                    </div>
                    <div className="ml-6">
                      <p className="font-medium">{getStopName(stopId)}</p>
                      <p className="text-xs text-muted-foreground">Stop {index + 1}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
