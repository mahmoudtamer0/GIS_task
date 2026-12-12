import { useEffect } from "react";
import { useMap, useMapEvents } from "react-leaflet";
import { getBboxString } from "../../utils/geo";

export default function BoundsWatcher({ onChange }) {
    const map = useMap();

    useEffect(() => {
        onChange(getBboxString(map));
    }, [map, onChange]);

    useMapEvents({

        moveend: () => onChange(getBboxString(map)),
    });

    return null;
}