import { useEffect, useState, type ComponentType } from "react";
import type { InAppMapProps } from "./InAppMap";

export function InAppMapLazy(props: InAppMapProps) {
  const [MapView, setMapView] = useState<ComponentType<InAppMapProps> | null>(null);

  useEffect(() => {
    void import("./InAppMap").then((mod) => setMapView(() => mod.InAppMap));
  }, []);

  if (!MapView) {
    return <div className={props.className} style={{ background: "#d8eef5" }} />;
  }

  return <MapView {...props} />;
}
