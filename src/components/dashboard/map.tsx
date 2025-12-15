'use client';

import { useState, useEffect } from 'react';
import { Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import { buses as initialBuses } from '@/lib/data';
import type { Bus } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';

function BusMarker({ bus, onSelect }: { bus: Bus, onSelect: (bus: Bus | null) => void }) {
  return (
    <AdvancedMarker
      position={bus.location}
      onClick={() => onSelect(bus)}
      title={bus.name}
    >
      <div className="group relative">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 transform rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100">
          {bus.name}
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 6H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Z" fill="hsl(var(--primary))" stroke="hsl(var(--primary-foreground))"/>
          <path d="M14 16.5V18" stroke="hsl(var(--foreground))" /><path d="M8 16.5V18" stroke="hsl(var(--foreground))" /><path d="M16 5V3" stroke="hsl(var(--foreground))" /><path d="M6 5V3" stroke="hsl(var(--foreground))" />
        </svg>
      </div>
    </AdvancedMarker>
  );
}

export function BusMap() {
  const [buses, setBuses] = useState<Bus[]>(initialBuses);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(currentBuses =>
        currentBuses.map(bus => ({
          ...bus,
          location: {
            lat: bus.location.lat + (Math.random() - 0.5) * 0.001,
            lng: bus.location.lng + (Math.random() - 0.5) * 0.001,
          },
          seatStatus: {
            ...bus.seatStatus,
            occupied: Math.min(bus.seatStatus.total, Math.max(0, bus.seatStatus.occupied + Math.floor(Math.random() * 5) - 2)),
          }
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const seatOccupancyPercentage = selectedBus ? (selectedBus.seatStatus.occupied / selectedBus.seatStatus.total) * 100 : 0;


  return (
    <div className="w-full h-full">
      <Map
        mapId="fleetwise-map"
        defaultCenter={{ lat: 34.0522, lng: -118.2437 }}
        defaultZoom={13}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        className="w-full h-full"
      >
        {buses.map(bus => (
          <BusMarker key={bus.id} bus={bus} onSelect={setSelectedBus} />
        ))}
        {selectedBus && (
          <InfoWindow position={selectedBus.location} onCloseClick={() => setSelectedBus(null)} >
            <Card className="border-none shadow-none w-64">
              <CardHeader className="p-2">
                <CardTitle className="font-headline text-base">{selectedBus.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-2 space-y-2">
                <div>
                  <div className="flex justify-between text-xs font-medium text-muted-foreground">
                    <span>Seat Availability</span>
                    <span>{selectedBus.seatStatus.occupied} / {selectedBus.seatStatus.total}</span>
                  </div>
                  <Progress value={seatOccupancyPercentage} className="h-2 mt-1" />
                </div>
                <p className="text-xs text-muted-foreground">Route ID: {selectedBus.routeId}</p>
              </CardContent>
            </Card>
          </InfoWindow>
        )}
      </Map>
    </div>
  );
}
