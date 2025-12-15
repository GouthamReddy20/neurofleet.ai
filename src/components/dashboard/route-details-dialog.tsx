'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Route, Stop, Bus, User } from '@/lib/types';
import { MapPin, Bus as BusIcon, Users, UserCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface RouteDetailsDialogProps {
  route: Route;
  stops: Stop[];
  buses: Bus[];
  users: User[];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function RouteDetailsDialog({ route, stops, buses, users, isOpen, setIsOpen }: RouteDetailsDialogProps) {
  const getStopName = (stopId: string) => {
    return stops.find(s => s.id === stopId)?.name || 'Unknown Stop';
  };

  const getDriverName = (driverId?: string) => {
    if (!driverId) return 'N/A';
    return users.find(u => u.id === driverId && u.role === 'driver')?.name || 'Unknown';
  };

  const routeBuses = buses.filter(bus => bus.routeId === route.id);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{route.name}</DialogTitle>
          <DialogDescription>
            Detailed information for this route and the buses currently in service.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] pr-6 -mr-6">
          <div className="space-y-6 py-4">

            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><BusIcon className="h-5 w-5 text-primary"/> Active Buses</h3>
              {routeBuses.length > 0 ? (
                <div className="space-y-4">
                  {routeBuses.map(bus => (
                    <Card key={bus.id}>
                      <CardHeader className="flex-row items-center justify-between p-4">
                        <CardTitle className="text-base font-medium">{bus.name}</CardTitle>
                        <Badge variant="secondary">On Time</Badge>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 space-y-3">
                         <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <UserCircle className="h-4 w-4"/>
                                <span>Driver</span>
                            </div>
                            <span className="font-semibold text-right">{getDriverName(bus.driverId)}</span>
                         </div>
                         <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Users className="h-4 w-4"/>
                                <span>Seat Availability</span>
                            </div>
                            <span className="font-semibold text-right">{bus.seatStatus.occupied} / {bus.seatStatus.total}</span>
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
            
            <Separator />

            <div>
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><MapPin className="h-5 w-5 text-primary"/> Route Stops</h3>
              <div className="relative pl-4">
                {route.stops.map((stopId, index) => (
                  <div key={stopId} className="relative flex items-start pb-8 last:pb-0">
                    <div className="absolute left-[-7px] top-1.5 h-full w-px bg-border last:h-0"></div>
                    <div className="absolute left-[-11px] top-1 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-background">
                       <div className="h-3 w-3 rounded-full bg-primary ring-4 ring-background"></div>
                    </div>
                    <div className="ml-8">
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
