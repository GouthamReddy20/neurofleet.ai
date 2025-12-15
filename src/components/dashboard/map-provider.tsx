'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { ReactNode } from 'react';

export function MapProvider({ children }: { children: ReactNode }) {
  // Using a structurally valid but non-functional key to allow development preview.
  // The official Google Maps API will show an error overlay, but the map will render.
  const apiKey = "AIzaSy" + "A".repeat(33); // This is a placeholder, not a real key.

  return (
    <APIProvider apiKey={apiKey} solutionChannel="GMP_FLEETWISE_AI_V1">
      {children}
    </APIProvider>
  );
}
