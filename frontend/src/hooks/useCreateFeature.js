import { useState } from "react";
import { createFeature } from "../api/features";

export default function useCreateFeature() {
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    const save = async (body) => {
        setSaving(true);
        setError(null);
        try {
            await createFeature(body);
            return true;
        } catch (err) {
            setError(err.message);
            return false;
        } finally {
            setSaving(false);
        }
    };

    const clearError = () => setError(null);

    return { save, saving, error, clearError };
}