import { useEffect, useMemo, useState } from "react";
import { CircleMarker, MapContainer, Polyline, Popup, TileLayer, useMap } from "react-leaflet";
import type { Machine } from "@/lib/mock-data";
import { fetchDrivingRoute, type LatLng } from "@/lib/geo";
import "leaflet/dist/leaflet.css";

function FitRoute({ points }: { points: LatLng[] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length < 2) {
      map.setView([points[0]?.lat ?? 34.2, points[0]?.lng ?? -119.18], 13);
      return;
    }
    map.fitBounds(
      points.map((p) => [p.lat, p.lng] as [number, number]),
      { padding: [48, 48], maxZoom: 16 },
    );
  }, [map, points]);
  return null;
}

export type InAppMapProps = {
  origin: LatLng;
  machines: Machine[];
  routeTo?: Machine;
  className?: string;
};

export function InAppMap({ origin, machines, routeTo, className }: InAppMapProps) {
  const [route, setRoute] = useState<LatLng[]>([]);

  useEffect(() => {
    if (!routeTo) {
      setRoute([]);
      return;
    }
    let cancelled = false;
    void fetchDrivingRoute(origin, { lat: routeTo.lat, lng: routeTo.lng }).then((pts) => {
      if (!cancelled) setRoute(pts);
    });
    return () => {
      cancelled = true;
    };
  }, [origin.lat, origin.lng, routeTo?.id, routeTo?.lat, routeTo?.lng]);

  const fitPoints = useMemo(() => {
    if (route.length >= 2) return route;
    if (routeTo) return [origin, { lat: routeTo.lat, lng: routeTo.lng }];
    return [origin, ...machines.map((m) => ({ lat: m.lat, lng: m.lng }))];
  }, [origin, route, routeTo, machines]);

  return (
    <MapContainer
      center={[origin.lat, origin.lng]}
      zoom={13}
      className={className}
      scrollWheelZoom
      zoomControl
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitRoute points={fitPoints} />
      <CircleMarker
        center={[origin.lat, origin.lng]}
        radius={9}
        pathOptions={{ color: "#ffffff", weight: 2, fillColor: "#40FFFF", fillOpacity: 1 }}
      >
        <Popup>You are here</Popup>
      </CircleMarker>
      {machines.map((m) => (
        <CircleMarker
          key={m.id}
          center={[m.lat, m.lng]}
          radius={routeTo?.id === m.id ? 10 : 7}
          pathOptions={{
            color: "#ffffff",
            weight: 2,
            fillColor: routeTo?.id === m.id ? "#0000FF" : "#0000CC",
            fillOpacity: 1,
          }}
        >
          <Popup>
            <strong>{m.name}</strong>
            <br />
            {m.address}
          </Popup>
        </CircleMarker>
      ))}
      {route.length >= 2 && (
        <Polyline
          positions={route.map((p) => [p.lat, p.lng] as [number, number])}
          pathOptions={{ color: "#0000FF", weight: 5, opacity: 0.9 }}
        />
      )}
    </MapContainer>
  );
}
