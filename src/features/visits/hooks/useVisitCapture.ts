import * as Location from 'expo-location';
import { useState } from 'react';
import { Alert } from 'react-native';

declare function require(moduleName: string): {
  requestCameraPermissionsAsync: () => Promise<{ granted: boolean }>;
  launchCameraAsync: (options: {
    mediaTypes: string[];
    quality: number;
    allowsEditing: boolean;
  }) => Promise<{ canceled: boolean; assets?: Array<{ uri: string }> }>;
};

export interface GeoSnapshot {
  latitude: number;
  longitude: number;
  accuracy: number | null;
}

export function useVisitCapture() {
  const [photos, setPhotos] = useState<string[]>([]);
  const [geo, setGeo] = useState<GeoSnapshot | null>(null);
  const [geoStatus, setGeoStatus] = useState('Location not captured');

  async function captureLocation() {
    setGeoStatus('Checking location...');
    const permission = await Location.requestForegroundPermissionsAsync();
    if (permission.status !== 'granted') {
      setGeo(null);
      setGeoStatus('Location permission denied');
      return;
    }
    const enabled = await Location.hasServicesEnabledAsync();
    if (!enabled) {
      setGeo(null);
      setGeoStatus('GPS services unavailable');
      return;
    }
    const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    setGeo({
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy,
    });
    setGeoStatus('Location verified');
  }

  async function capturePhoto() {
    const ImagePicker = require('expo-image-picker');
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Camera permission needed', 'Visit photos cannot be captured without camera access.');
      return;
    }
    const photo = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.7,
      allowsEditing: false,
    });
    const asset = photo.assets?.[0];
    if (!photo.canceled && asset?.uri) {
      setPhotos((current) => [...current, asset.uri]);
    }
  }

  function clearCapture() {
    setPhotos([]);
    setGeo(null);
    setGeoStatus('Location not captured');
  }

  return { photos, geo, geoStatus, captureLocation, capturePhoto, clearCapture };
}
