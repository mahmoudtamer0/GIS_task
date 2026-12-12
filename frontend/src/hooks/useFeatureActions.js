import { useState } from "react";
import useCreateFeature from "./useCreateFeature";
import useUpdateFeature from "./useUpdateFeature";
import { deleteFeature } from "../api/features";

export default function useFeatureActions({ drawing, refetch, selected, setSelected }) {
    const creator = useCreateFeature();
    const updater = useUpdateFeature();

    const [editing, setEditing] = useState(null);
    const [replacing, setReplacing] = useState(null);
    const [deleteError, setDeleteError] = useState(null);

    const create = async ({ name, category }) => {
        const ok = await creator.save({
            name,
            category: category || null,
            geometry: drawing.toGeometry(),
        });
        if (ok) {
            drawing.reset();
            refetch();
        }
    };

    const closeCreate = () => {
        creator.clearError();
        drawing.backToEditing();
    };

    const update = async ({ name, category }) => {
        const ok = await updater.update(editing.id, { name, category: category || null });
        if (ok) {
            setEditing(null);
            refetch();
        }
    };

    const closeEdit = () => {
        updater.clearError();
        setEditing(null);
    };

    const startRedraw = () => {
        const feature = editing;
        setEditing(null);
        setReplacing(feature);
        drawing.start(feature.geometry.type);
    };

    const replace = async ({ name, category }) => {
        const ok = await updater.update(replacing.id, {
            name,
            category: category || null,
            geometry: drawing.toGeometry(),
        });
        if (ok) {
            drawing.reset();
            setReplacing(null);
            setSelected(null);
            refetch();
        }
    };

    const closeReplace = () => {
        updater.clearError();
        drawing.backToEditing();
    };

    const startDrawing = (mode) => {
        setReplacing(null);
        drawing.start(mode);
    };

    const cancelDrawing = () => {
        setReplacing(null);
        drawing.reset();
    };

    const remove = async (feature) => {
        if (!window.confirm(`Delete "${feature.properties.name}"?`)) return;

        setDeleteError(null);
        try {
            await deleteFeature(feature.id);
            if (selected?.id === feature.id) setSelected(null);
            refetch();
        } catch (err) {
            setDeleteError(err.message);
        }
    };

    return {
        editing, replacing, deleteError,
        creator, updater,
        setEditing,
        create, closeCreate,
        update, closeEdit,
        startRedraw, replace, closeReplace,
        startDrawing, cancelDrawing,
        remove,
    };
}