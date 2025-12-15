'use client';

import { useContext } from 'react';
import { MapContext } from '@/components/dashboard/map-provider';

export function useMap() {
  const context = useContext(MapContext);
  if (context === undefined) {
    throw new Error('useMap must be used within a MapProvider');
  }
  return context;
}
