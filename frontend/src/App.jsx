import { useState } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import MapView from "./components/mapView/MapView";
import Toolbar from "./components/toolbar/Toolbar";
import FeatureModal from "./components/featureModal/FeatureModal";
import useFilters from "./hooks/useFilters";
import useFeatures from "./hooks/useFeatures";
import useDrawing from "./hooks/useDrawing";
import useFeatureActions from "./hooks/useFeatureActions";
import "./App.css";

export default function App() {
  const [selected, setSelected] = useState(null);

  const filters = useFilters();
  const { features, loading, error, setBbox, refetch } = useFeatures(filters.query);
  const drawing = useDrawing();
  const actions = useFeatureActions({ drawing, refetch, selected, setSelected });

  const { editing, replacing, creator, updater } = actions;

  return (
    <div className="app">
      <Sidebar
        features={features}
        loading={loading}
        error={error || actions.deleteError}
        type={filters.type}
        onTypeChange={filters.setType}
        search={filters.search}
        onSearchChange={filters.setSearch}
        selectedId={selected?.id}
        onSelect={setSelected}
        onEdit={actions.setEditing}
        onDelete={actions.remove}
      />

      <main className="map-area">
        <Toolbar
          mode={drawing.mode}
          pointsCount={drawing.points.length}
          canFinish={drawing.canFinish}
          onStart={actions.startDrawing}
          onUndo={drawing.undo}
          onCancel={actions.cancelDrawing}
          onFinish={drawing.finish}
        />

        <MapView
          features={features}
          selected={selected}
          onBoundsChange={setBbox}
          draft={{ mode: drawing.mode, points: drawing.points }}
          onMapClick={drawing.addPoint}
        />
      </main>

      {drawing.finished && (replacing ? (
        <FeatureModal
          key={replacing.id}
          title="Update shape"
          initialValues={{
            name: replacing.properties.name,
            category: replacing.properties.category ?? "",
          }}
          saving={updater.saving}
          error={updater.error}
          onSave={actions.replace}
          onClose={actions.closeReplace}
        />
      ) : (
        <FeatureModal
          title={`Save ${drawing.mode}`}
          saving={creator.saving}
          error={creator.error}
          onSave={actions.create}
          onClose={actions.closeCreate}
        />
      ))}

      {editing && (
        <FeatureModal
          key={editing.id}
          title="Edit feature"
          initialValues={{
            name: editing.properties.name,
            category: editing.properties.category ?? "",
          }}
          saving={updater.saving}
          error={updater.error}
          onSave={actions.update}
          onClose={actions.closeEdit}
          onRedraw={actions.startRedraw}
        />
      )}
    </div>
  );
}