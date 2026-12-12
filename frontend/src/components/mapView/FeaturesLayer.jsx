import { GeoJSON } from "react-leaflet";
import L from "leaflet";

export default function FeaturesLayer({ features, selectedId }) {
    const color = "#41c383";

    const valid = features.filter((f) => f.geometry && f.geometry.type);


    const key =
        valid
            .map((f) => f.id + f.properties.name + JSON.stringify(f.geometry.coordinates))
            .join("|") + selectedId;

    const isSelected = (f) => f.id === selectedId;

    return (
        <GeoJSON
            key={key}
            data={{ type: "FeatureCollection", features: valid }}
            style={(f) => ({
                color,
                weight: isSelected(f) ? 6 : 3,
                fillOpacity: isSelected(f) ? 0.4 : 0.2,
            })}
            pointToLayer={(f, latlng) =>
                L.circleMarker(latlng, {
                    radius: isSelected(f) ? 12 : 8,
                    color,
                    fillColor: color,
                    fillOpacity: 0.8,
                })
            }
            onEachFeature={(f, layer) => layer.bindTooltip(f.properties.name)}
        />
    );
}