'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { ReactNode } from 'react';

export function MapProvider({ children }: { children: ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey || apiKey === 'YOUR_API_KEY_HERE' || apiKey.startsWith('AIzaSy')) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-foreground">
        <div className="w-1/2 rounded-md border p-8 text-center">
          <h2 className="text-2xl font-bold text-destructive">Missing Google Maps API Key</h2>
          <p className="mt-2 text-muted-foreground">
            Please add your Google Maps API key to a `.env.local` file to enable map features.
          </p>
          <pre className="mt-4 rounded-md bg-muted p-4 text-left font-mono text-sm">
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="YOUR_API_KEY_HERE"
          </pre>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} solutionChannel="GMP_FLEETWISE_AI_V1">
      {children}
    </APIProvider>
  );
}
