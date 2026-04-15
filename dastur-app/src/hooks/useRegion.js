import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { regions } from '../data/regions';

export function useRegion() {
  const [regionId, setRegionId] = useState(null);
  const [zone, setZone] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem('@dastur_region').then((val) => {
      if (val) {
        setRegionId(val);
        const region = regions.find((item) => item.id === val);
        if (region) {
          setZone(region.zone);
        }
      }
    });
  }, []);

  const saveRegion = async (id) => {
    const region = regions.find((item) => item.id === id);
    setRegionId(id);
    setZone(region?.zone || null);
    await AsyncStorage.setItem('@dastur_region', id);
    await AsyncStorage.setItem('@dastur_zone', region?.zone || '');
  };

  return { regionId, zone, saveRegion };
}
