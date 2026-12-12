import * as Location from 'expo-location';

export interface LocationSnapshot {
  latitude: number; longitude: number; accuracy: number | null; timestamp: number;
}
export class LocationService {
  async requestPermission() { return (await Location.requestForegroundPermissionsAsync()).status; }
  async getCurrentLocation(): Promise<LocationSnapshot | null> {
    const permission = await this.requestPermission();
    if (permission !== 'granted') return null;
    const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    return { latitude: location.coords.latitude, longitude: location.coords.longitude, accuracy: location.coords.accuracy, timestamp: location.timestamp };
  }
}
