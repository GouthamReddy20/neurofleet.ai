'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { ReactNode } from 'react';

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export function MapProvider({ children }: { children: ReactNode }) {
  // The page logic will now prevent rendering of map components if the key is missing.
  // We can pass the key here, and if it's undefined, the APIProvider will handle it
  // without crashing, though the components using it are now guarded.
  return (
    <APIProvider apiKey={apiKey || ''} solutionChannel="GMP_FLEETWISE_AI_V1">
      {children}
    </APIProvider>
  );
}
