'use client';

import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import React, { createContext, ReactNode, useEffect, useState } from 'react';
import { Skeleton } from '../ui/skeleton';

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export const MapContext = createContext<{ isLoaded: boolean }>({ isLoaded: false });

export function MapProvider({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);

  // The API key is valid if it's a non-empty string.
  const isKeyValid = apiKey && apiKey.length > 0;

  useEffect(() => {
    // We only set isLoaded to true if there is a valid key.
    if (isKeyValid) {
      setIsLoaded(true);
    }
  }, [isKeyValid]);

  if (!isKeyValid) {
    // If the key is not valid, we provide a context value of isLoaded: false
    // and render the children. The children (like the dashboard page) will
    // use this context to decide whether to render the map or a placeholder.
    return (
      <MapContext.Provider value={{ isLoaded: false }}>
        {children}
      </MapContext.Provider>
    );
  }

  // If the key IS valid, we wrap with the real APIProvider.
  return (
    <APIProvider 
        apiKey={apiKey} 
        solutionChannel="GMP_FLEETWISE_AI_V1"
        onLoad={() => setIsLoaded(true)}
    >
      <MapContext.Provider value={{ isLoaded }}>
        {children}
      </MapContext.Provider>
    </APIProvider>
  );
}