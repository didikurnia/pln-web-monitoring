import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create custom icon for markers
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
};

export default function IndonesiaMap({ selectedRegion, onRegionClick }) {
  // Adjusted center and zoom for Java, Madura, and Bali only
  const centerJavaBali = [-7.5, 110.5];
  const zoomLevel = 7;
  
  // Define bounds for Java-Bali region (latitude, longitude format for Leaflet)
  // Southwest corner [latitude, longitude] and Northeast corner [latitude, longitude]
  const bounds = [
    [-9.0, 106.0], // Southwest: [lat, lng]
    [-5.5, 116.5]  // Northeast: [lat, lng]
  ];
  
  // Allow flexible zoom
  const minZoom = 6;
  const maxZoom = 11;
  
  // Mock GeoJSON data for Indonesian regions - 5 regions
  const regionsData = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {
          name: 'UP2B JAKBAN',
          code: 'JAKBAN',
          status: 'active',
          devices: 24,
          load: '850 MW'
        },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [106.5, -6.3],
            [106.7, -6.3],
            [106.7, -6.0],
            [106.5, -6.0],
            [106.5, -6.3]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: {
          name: 'UP2B JABAR',
          code: 'JABAR',
          status: 'active',
          devices: 45,
          load: '1250 MW'
        },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [106.8, -7.5],
            [108.5, -7.5],
            [108.5, -6.0],
            [106.8, -6.0],
            [106.8, -7.5]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: {
          name: 'UP2B JATENG',
          code: 'JATENG',
          status: 'active',
          devices: 38,
          load: '980 MW'
        },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [108.6, -7.8],
            [111.2, -7.8],
            [111.2, -6.3],
            [108.6, -6.3],
            [108.6, -7.8]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: {
          name: 'UP2B JATIM',
          code: 'JATIM',
          status: 'active',
          devices: 52,
          load: '1450 MW'
        },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [111.3, -8.5],
            [114.5, -8.5],
            [114.5, -6.8],
            [111.3, -6.8],
            [111.3, -8.5]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: {
          name: 'UP2B BALI',
          code: 'BALI',
          status: 'active',
          devices: 18,
          load: '470 MW'
        },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [114.6, -8.8],
            [115.8, -8.8],
            [115.8, -8.0],
            [114.6, -8.0],
            [114.6, -8.8]
          ]]
        }
      }
    ]
  };

  const getRegionStyle = (feature) => {
    const code = feature.properties.code;
    let fillColor = '#06b6d4'; // cyan for default
    
    // Match colors with the legend
    if (code === 'JAKBAN') fillColor = '#facc15'; // yellow
    else if (code === 'JABAR') fillColor = '#d946ef'; // pink/magenta
    else if (code === 'JATENG') fillColor = '#06b6d4'; // cyan
    else if (code === 'JATIM') fillColor = '#06b6d4'; // cyan
    else if (code === 'BALI') fillColor = '#22c55e'; // green
    
    return {
      fillColor: fillColor,
      fillOpacity: selectedRegion?.code === feature.properties.code ? 0.7 : 0.4,
      color: '#ffffff',
      weight: selectedRegion?.code === feature.properties.code ? 3 : 1,
      opacity: 1
    };
  };

  const onEachFeature = (feature, layer) => {
    const { name, devices, load, status } = feature.properties;
    
    layer.bindPopup(`
      <div style="font-family: 'Space Grotesk', sans-serif; padding: 4px;">
        <strong style="color: #06b6d4; font-size: 14px;">${name}</strong><br/>
        <span style="font-size: 12px; color: #a1a1aa;">Devices: ${devices}</span><br/>
        <span style="font-size: 12px; color: #a1a1aa;">Load: ${load}</span><br/>
        <span style="font-size: 11px; color: ${status === 'active' ? '#22c55e' : '#facc15'}; text-transform: uppercase; font-weight: 600;">${status}</span>
      </div>
    `);

    layer.on({
      click: () => {
        if (onRegionClick) {
          onRegionClick(feature.properties);
        }
      },
      mouseover: (e) => {
        e.target.setStyle({
          fillOpacity: 0.7,
          weight: 2
        });
      },
      mouseout: (e) => {
        e.target.setStyle(getRegionStyle(feature));
      }
    });
  };

  return (
    <div className="w-full h-full rounded-lg overflow-hidden border border-border">
      <MapContainer
        center={centerJavaBali}
        zoom={zoomLevel}
        minZoom={minZoom}
        maxZoom={maxZoom}
        maxBounds={bounds}
        maxBoundsViscosity={0.7}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
        scrollWheelZoom={true}
        dragging={true}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <GeoJSON
          data={regionsData}
          style={getRegionStyle}
          onEachFeature={onEachFeature}
        />
        {/* Region markers */}
        <Marker position={[-6.15, 106.6]} icon={createCustomIcon('#facc15')}>
          <Popup>
            <strong className="text-primary">UP2B JAKBAN</strong>
          </Popup>
        </Marker>
        <Marker position={[-6.9, 107.6]} icon={createCustomIcon('#d946ef')}>
          <Popup>
            <strong className="text-primary">UP2B JABAR</strong>
          </Popup>
        </Marker>
        <Marker position={[-7.0, 110.4]} icon={createCustomIcon('#06b6d4')}>
          <Popup>
            <strong className="text-primary">UP2B JATENG</strong>
          </Popup>
        </Marker>
        <Marker position={[-7.5, 112.7]} icon={createCustomIcon('#06b6d4')}>
          <Popup>
            <strong className="text-primary">UP2B JATIM</strong>
          </Popup>
        </Marker>
        <Marker position={[-8.4, 115.2]} icon={createCustomIcon('#22c55e')}>
          <Popup>
            <strong className="text-primary">UP2B BALI</strong>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
