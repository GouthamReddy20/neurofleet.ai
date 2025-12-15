'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Bus, Calendar, CreditCard, Route, Armchair, Tag, Ticket, XCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface BookedTicket {
    id: string;
    routeName: string;
    busName: string;
    seats: string[];
    date: string;
    amount: number;
    status: 'Confirmed' | 'Used' | 'Cancelled';
    paymentMethod: string;
}

interface TransactionDetailsDialogProps {
  transaction: BookedTicket;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const DetailRow = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: React.ReactNode }) => (
    <div className="flex items-start justify-between">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Icon className="h-4 w-4" />
            <span>{label}</span>
        </div>
        <span className="font-medium text-sm text-right">{value}</span>
    </div>
);

export function TransactionDetailsDialog({ transaction, isOpen, setIsOpen }: TransactionDetailsDialogProps) {
    
    const getStatusBadge = (status: BookedTicket['status']) => {
        const variant = status === 'Confirmed' ? 'default' :
                        status === 'Cancelled' ? 'destructive' : 'secondary';
        const Icon = status === 'Confirmed' ? Ticket :
                     status === 'Cancelled' ? XCircle : undefined;
        return (
            <Badge variant={variant} className="flex items-center gap-1.5">
                {Icon && <Icon className="h-3 w-3" />}
                {status}
            </Badge>
        );
    }
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Transaction Details</DialogTitle>
          <DialogDescription>
            Detailed information for transaction #{transaction.id}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
            <div className="p-4 border rounded-lg space-y-3 bg-secondary/50">
                <DetailRow icon={Route} label="Route" value={transaction.routeName} />
                <DetailRow icon={Bus} label="Bus" value={transaction.busName} />
                <DetailRow icon={Calendar} label="Date" value={new Date(transaction.date).toLocaleDateString()} />
                <DetailRow icon={Armchair} label="Seats" value={
                    <div className="flex flex-wrap gap-1 justify-end">
                        {transaction.seats.map(seat => <Badge variant="outline" key={seat}>{seat}</Badge>)}
                    </div>
                }/>
            </div>
            
            <Separator />
            
            <div className="p-4 border rounded-lg space-y-3 bg-secondary/50">
                <DetailRow icon={CreditCard} label="Payment Method" value={transaction.paymentMethod} />
                <DetailRow icon={Tag} label="Status" value={getStatusBadge(transaction.status)} />
                <div className="flex justify-between items-baseline pt-2">
                    <span className="font-semibold">Total Amount</span>
                    <span className="font-bold text-xl font-mono">₹{transaction.amount.toFixed(2)}</span>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
