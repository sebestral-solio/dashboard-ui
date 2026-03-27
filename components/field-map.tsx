"use client";

import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L, { LatLngTuple } from "leaflet";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const center: LatLngTuple = [12.9344, 77.6101]; // Koramangala area, Bengaluru

// Function to create a custom marker icon based on risk
const createMarkerIcon = (risk: number, order: number) => {
  const color = risk > 90 ? "#f43f5e" : "#2563eb";
  
  return L.divIcon({
    html: `
      <div class="relative group">
        <div class="absolute -inset-3 rounded-full blur-md opacity-40 animate-pulse" style="background-color: ${color}"></div>
        <div class="relative flex h-9 w-9 items-center justify-center rounded-full text-white font-bold text-sm shadow-[0_0_15px_rgba(0,0,0,0.5)] ring-2 ring-white/80" style="background-color: ${color}">
          ${order}
        </div>
      </div>
    `,
    className: "",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
};

interface MarkerData {
  order: number;
  rr: string;
  name: string;
  issue: string;
  risk: number;
  lat: string;
  lng: string;
}

interface FieldMapProps {
  inspections: MarkerData[];
}

// Simple component to handle map interactions or theme adjustments
function MapAdjuster() {
  const map = useMap();
  useEffect(() => {
    // Standard Leaflet controls look a bit dated, so we can tweak them if needed
    map.invalidateSize();
  }, [map]);
  return null;
}

export default function FieldMap({ inspections }: FieldMapProps) {
  return (
    <div className="h-full w-full bg-slate-900 border-none rounded-none shadow-none z-0">
      <MapContainer
        center={center}
        zoom={15}
        scrollWheelZoom={true}
        className="h-full w-full grayscale-[0.2] dark:invert-[0.9] dark:hue-rotate-180"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapAdjuster />
        
        {inspections.map((item) => (
          <Marker
            key={item.rr}
            position={[parseFloat(item.lat), parseFloat(item.lng)] as [number, number]}
            icon={createMarkerIcon(item.risk, item.order)}
          >
            <Popup className="custom-popup border-none p-0 bg-transparent shadow-none [&_.leaflet-popup-content-wrapper]:p-0 [&_.leaflet-popup-content-wrapper]:bg-transparent [&_.leaflet-popup-tip]:bg-popover [&_.leaflet-popup-content]:m-0">
              <Card className="min-w-[200px] border-border bg-popover/90 backdrop-blur-md overflow-hidden p-3 shadow-2xl">
                <div className="flex items-center justify-between mb-2">
                   <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{item.rr}</div>
                   <Badge variant="outline" className={
                     item.risk > 90 ? "bg-rose-500/10 text-rose-500 border-rose-500/30" : "bg-blue-500/10 text-blue-500 border-blue-500/30"
                   }>
                     {item.risk}% Risk
                   </Badge>
                </div>
                <h3 className="font-bold text-sm text-foreground mb-1 mt-1 leading-tight">{item.name}</h3>
                <div className="text-xs text-muted-foreground flex items-center gap-1.5 mt-2">
                   <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></div>
                   {item.issue}
                </div>
              </Card>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
