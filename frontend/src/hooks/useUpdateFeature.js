import { useState } from "react";
import { updateFeature } from "../api/features";

export default function useUpdateFeature() {
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    const update = async (id, body) => {
        setSaving(true);
        setError(null);
        try {
            await updateFeature(id, body);
            return true;
        } catch (err) {
            setError(err.message);
            return false;
        } finally {
            setSaving(false);
        }
    };

    const clearError = () => setError(null);

    return { update, saving, error, clearError };
}