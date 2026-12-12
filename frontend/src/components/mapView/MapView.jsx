import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import BoundsWatcher from "./BoundsWatcher";
import FlyToSelected from "./FlyToSelected";
import ClickHandler from "./ClickHandler";
import FeaturesLayer from "./FeaturesLayer";
import DraftLayer from "./DraftLayer";
import styles from "./MapView.module.css";

const CAIRO = [30.0744, 31.4057];

export default function MapView({ features = [], selected, onBoundsChange, draft, onMapClick }) {
    const isDrawing = draft.mode !== null;

    return (
        <MapContainer
            center={CAIRO}
            zoom={11}
            className={`${styles.map} ${isDrawing ? styles.drawing : ""}`}
        >
            <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <BoundsWatcher onChange={onBoundsChange} />
            <FlyToSelected selected={selected} />
            <ClickHandler onClick={onMapClick} />
            <FeaturesLayer features={features} selectedId={selected?.id} />
            <DraftLayer mode={draft.mode} points={draft.points} />
        </MapContainer>
    );
}