import { useState } from "react";

const MIN_POINTS = { Point: 1, LineString: 2, Polygon: 3 };

export default function useDrawing() {
    const [mode, setMode] = useState(null);
    const [points, setPoints] = useState([]);
    const [finished, setFinished] = useState(false);

    const start = (newMode) => {
        setMode(newMode);
        setPoints([]);
        setFinished(false);
    };

    const addPoint = (latlng) => {
        if (!mode || finished) return;

        const { lat, lng } = latlng.wrap();
        const point = [lat, lng];

        if (mode === "Point") {
            setPoints([point]);
            setFinished(true);
            return;
        }
        setPoints((prev) => [...prev, point]);
    };

    const undo = () => setPoints((prev) => prev.slice(0, -1));

    const reset = () => {
        setMode(null);
        setPoints([]);
        setFinished(false);
    };

    const canFinish = mode !== null && points.length >= MIN_POINTS[mode];
    const finish = () => { if (canFinish) setFinished(true); };

    const backToEditing = () => setFinished(false);

    const toGeometry = () => {
        const coords = points.map(([lat, lng]) => [lng, lat]);

        if (mode === "Point") return { type: "Point", coordinates: coords[0] };
        if (mode === "LineString") return { type: "LineString", coordinates: coords };
        return { type: "Polygon", coordinates: [[...coords, coords[0]]] };
    };

    return {
        mode, points, finished, canFinish,
        start, addPoint, undo, reset, finish, backToEditing, toGeometry,
    };
}