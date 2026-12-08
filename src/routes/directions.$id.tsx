import { createFileRoute, Link } from "@tanstack/react-router";
import { Navigation } from "lucide-react";
import { useEffect, useState } from "react";
import { InAppMapLazy } from "@/components/InAppMapLazy";
import { Header } from "@/components/kit";
import { PrimaryLink } from "@/components/PrimaryButton";
import { DEFAULT_USER, haversineMiles, watchUserLocation, type LatLng } from "@/lib/geo";
import { machineById } from "@/lib/mock-data";

export const Route = createFileRoute("/directions/$id")({
  head: () => ({ meta: [{ title: "Directions · Glacial Enterprises" }] }),
  component: DirectionsScreen,
});

function DirectionsScreen() {
  const { id } = Route.useParams();
  const machine = machineById(id);
  const [origin, setOrigin] = useState<LatLng>(DEFAULT_USER);
  const [located, setLocated] = useState(false);

  useEffect(() => {
    return watchUserLocation((point, fromGps) => {
      setOrigin(point);
      setLocated(fromGps);
    });
  }, []);

  if (!machine) {
    return (
      <div className="min-h-dvh bg-background">
        <Header title="Directions" fallbackTo="/map" />
        <p className="px-4 text-sm text-muted-foreground">This machine could not be found.</p>
      </div>
    );
  }

  const miles = haversineMiles(origin, { lat: machine.lat, lng: machine.lng });

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header title="Directions" subtitle="Your location to this machine" fallbackTo="/map" />
      <div className="relative min-h-[52vh] flex-1">
        <InAppMapLazy
          origin={origin}
          machines={[machine]}
          routeTo={machine}
          className="h-full min-h-[52vh] w-full"
        />
      </div>
      <div className="border-t border-border bg-card px-4 py-4">
        <div className="flex items-start gap-3">
          <Navigation size={18} className="mt-0.5 text-primary" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg">{machine.name}</p>
            <p className="text-xs text-muted-foreground">
              {machine.address}, {machine.city}
            </p>
            <p className="mt-1 text-sm font-semibold text-primary">
              {miles.toFixed(1)} mi from {located ? "your location" : "Oxnard area"}
            </p>
          </div>
        </div>
        <PrimaryLink to="/machines/$id" params={{ id: machine.id }} full className="mt-4">
          Shop ice &amp; water here
        </PrimaryLink>
        <Link to="/map" className="mt-3 block text-center text-sm font-semibold text-primary">
          All nearby machines
        </Link>
      </div>
    </div>
  );
}
