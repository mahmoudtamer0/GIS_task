import { Polyline, Polygon, CircleMarker } from "react-leaflet";

export default function DraftLayer({ mode, points }) {
    if (!mode || points.length === 0) return null

    const color = "#ea7272";
    const lineStyle = { color, weight: 3, dashArray: "6 6" }

    return (
        <>
            {mode === "LineString" && points.length > 1 && (
                <Polyline positions={points} pathOptions={lineStyle} />
            )}

            {mode === "Polygon" && points.length > 1 && (
                <Polygon positions={points} pathOptions={{ ...lineStyle, fillOpacity: 0.15 }} />
            )}

            {points.map((p, i) => (
                <CircleMarker
                    key={i}
                    center={p}
                    radius={5}
                    pathOptions={{ color, fillColor: "#fff", fillOpacity: 1, weight: 2 }}
                />
            ))}
        </>
    );
}