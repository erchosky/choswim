import type { GeoPoint } from './types';

const earthRadiusMeters = 6371000;

export function destinationPoint(start: GeoPoint, distanceMeters: number, bearingDegrees: number): GeoPoint {
  const angularDistance = distanceMeters / earthRadiusMeters;
  const bearing = toRadians(bearingDegrees);
  const lat1 = toRadians(start.lat);
  const lng1 = toRadians(start.lng);

  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(angularDistance) + Math.cos(lat1) * Math.sin(angularDistance) * Math.cos(bearing));
  const lng2 = lng1 + Math.atan2(
    Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(lat1),
    Math.cos(angularDistance) - Math.sin(lat1) * Math.sin(lat2)
  );

  return { lat: roundCoord(toDegrees(lat2)), lng: roundCoord(toDegrees(lng2)) };
}

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

function toDegrees(value: number) {
  return (value * 180) / Math.PI;
}

function roundCoord(value: number) {
  return Number(value.toFixed(6));
}
