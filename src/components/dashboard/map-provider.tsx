'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { ReactNode } from 'react';

// The key is now read from the environment variable exposed by Next.js config
const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export function MapProvider({ children }: { children: ReactNode }) {
  if (!apiKey) {
    // If the key is not provided, we won't render the provider,
    // preventing the API call and the error. The page using the map
    // will need to handle this case.
    return <>{children}</>;
  }

  return (
    <APIProvider apiKey={apiKey} solutionChannel="GMP_FLEETWISE_AI_V1">
      {children}
    </APIProvider>
  );
}
