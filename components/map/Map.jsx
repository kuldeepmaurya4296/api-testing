"use client"

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default marker icon in Next.js
const icon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
})

// Bird Icon (Gold/Orange)
const birdIcon = L.icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-gold.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
})

// User Icon (Green)
const userIcon = L.icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
})

function ChangeView({ center, zoom }) {
    const map = useMap();
    map.setView(center, zoom || map.getZoom());
    return null;
}

export default function MapComponent({ lat = 51.505, lng = -0.09, zoom = 13, markers = [], route = [], showCenterMarker = true }) {
    const [position, setPosition] = useState([lat, lng])

    useEffect(() => {
        setPosition([lat, lng])
    }, [lat, lng])

    const getIcon = (type) => {
        switch (type) {
            case 'user': return userIcon;
            case 'bird': return birdIcon;
            case 'station': return birdIcon; // Align station with bird visually if desired, or use default
            default: return icon;
        }
    }

    return (
        <MapContainer
            center={position}
            zoom={zoom}
            style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}
        >
            <ChangeView center={position} zoom={zoom} />
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Dynamic Markers */}
            {markers.map((marker, idx) => (
                <Marker
                    key={idx}
                    position={[marker.lat, marker.lng]}
                    icon={getIcon(marker.type)}
                >
                    <Popup>{marker.title}</Popup>
                </Marker>
            ))}

            {/* Main Marker (Centered) - Optional */}
            {showCenterMarker && (
                <Marker position={position} icon={icon}>
                    <Popup>Selected Location</Popup>
                </Marker>
            )}

            {/* Route Polyline */}
            {route.length > 0 && (
                <Polyline
                    positions={route}
                    color="blue"
                    dashArray="10, 10"
                    weight={3}
                    opacity={0.6}
                />
            )}

        </MapContainer>
    )
}
