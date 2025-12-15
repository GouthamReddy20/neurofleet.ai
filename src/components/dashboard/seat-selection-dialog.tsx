'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Bus, Seat } from '@/lib/types';
import { Armchair, Ticket } from 'lucide-react';

interface SeatSelectionDialogProps {
  bus: Bus;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const SeatComponent = ({ seat, isSelected, onSelect }: { seat: Seat; isSelected: boolean; onSelect: (seat: Seat) => void }) => {
  const isBooked = seat.status === 'booked';
  return (
    <button
      onClick={() => onSelect(seat)}
      disabled={isBooked}
      className={cn(
        'flex flex-col items-center justify-center rounded-md p-1 aspect-square transition-colors',
        isBooked ? 'bg-muted text-muted-foreground cursor-not-allowed' : 'hover:bg-primary/10',
        isSelected ? 'bg-primary text-primary-foreground' : 'bg-secondary'
      )}
    >
      <Armchair className="h-4 w-4 sm:h-5 sm:w-5" />
      <span className="text-xs">{seat.number}</span>
    </button>
  );
};

const SeatLegend = () => (
  <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
    <div className="flex items-center gap-2">
      <div className="h-5 w-5 rounded bg-secondary border"></div>
      <span>Available</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="h-5 w-5 rounded bg-primary"></div>
      <span>Selected</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="h-5 w-5 rounded bg-muted"></div>
      <span>Booked</span>
    </div>
  </div>
);

export function SeatSelectionDialog({ bus, isOpen, setIsOpen }: SeatSelectionDialogProps) {
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const router = useRouter();
  const ticketPrice = 2.50;

  const handleSelectSeat = (seat: Seat) => {
    setSelectedSeats(prev => {
      if (prev.some(s => s.id === seat.id)) {
        return prev.filter(s => s.id !== seat.id);
      }
      return [...prev, seat];
    });
  };

  const handleBooking = () => {
    if (selectedSeats.length === 0) return;
    const bookingDetails = {
      busId: bus.id,
      busName: bus.name,
      routeId: bus.routeId,
      seats: selectedSeats.map(s => s.number),
      totalCost: selectedSeats.length * ticketPrice,
    };
    sessionStorage.setItem('bookingDetails', JSON.stringify(bookingDetails));
    router.push('/dashboard/booking-confirmation');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Select Your Seats</DialogTitle>
          <DialogDescription>
            Choose your seats for {bus.name}. Unavailable seats are marked in gray.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
          <div className="md:col-span-2">
            <ScrollArea className="h-80 w-full rounded-md border p-4">
              <div className="grid grid-cols-5 gap-2 sm:gap-3">
                {bus.seats.map(seat => (
                  <SeatComponent
                    key={seat.id}
                    seat={seat}
                    isSelected={selectedSeats.some(s => s.id === seat.id)}
                    onSelect={handleSelectSeat}
                  />
                ))}
              </div>
            </ScrollArea>
          </div>
          <div className="flex flex-col space-y-4">
            <h3 className="font-semibold text-lg text-center">Booking Summary</h3>
            <div className="p-4 bg-secondary rounded-lg space-y-3 flex-1">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Bus:</span>
                <span className="font-medium">{bus.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Ticket Price:</span>
                <span className="font-medium">${ticketPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Selected Seats:</span>
                <span className="font-medium">{selectedSeats.length}</span>
              </div>
              <div className="flex justify-between items-center font-bold text-xl">
                <span>Total:</span>
                <span>${(selectedSeats.length * ticketPrice).toFixed(2)}</span>
              </div>
              <div className="text-xs text-muted-foreground pt-2">
                Seats selected: {selectedSeats.map(s => s.number).join(', ') || 'None'}
              </div>
            </div>
             <SeatLegend />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={handleBooking} disabled={selectedSeats.length === 0}>
            <Ticket className="mr-2 h-4 w-4" />
            Book {selectedSeats.length > 0 ? `${selectedSeats.length} Seat(s)` : ''}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
