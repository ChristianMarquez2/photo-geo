export interface PhotoEntry {
  id: string;
  dataUrl: string;      // Foto en base64 (para mostrar en la UI)
  latitude: number;
  longitude: number;
  timestamp: string;    // ISO
  mapsUrl: string;      // https://www.google.com/maps/@lat,lng
}
