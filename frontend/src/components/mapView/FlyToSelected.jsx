import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

export default function FlyToSelected({ selected }) {
    const map = useMap();

    useEffect(() => {
        if (!selected) return;

        const bounds = L.geoJSON(selected).getBounds();

        map.flyToBounds(bounds, { maxZoom: 16, padding: [40, 40] });
    }, [selected, map]);

    return null;
}