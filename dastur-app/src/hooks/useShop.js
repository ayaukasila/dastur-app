import { useMemo } from 'react';
import { vendors } from '../data/shopData';

export function useShop({ regionId, category, type }) {
  const filteredByType = useMemo(() => {
    if (!type) {
      return vendors;
    }
    return vendors.filter((item) => item.type === type);
  }, [type]);

  const filteredByRegion = useMemo(() => {
    if (!regionId) {
      return filteredByType;
    }
    return filteredByType.filter((item) => item.regionId === regionId || item.regionId === 'all');
  }, [regionId, filteredByType]);

  const filteredByCategory = useMemo(() => {
    if (!category) {
      return filteredByRegion;
    }
    return filteredByRegion.filter((item) => item.category === category);
  }, [filteredByRegion, category]);

  return {
    all: vendors,
    byType: filteredByType,
    byRegion: filteredByRegion,
    byCategory: filteredByCategory,
  };
}
