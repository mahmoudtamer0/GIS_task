import { useEffect, useState } from "react";
import { getFeatures } from "../api/features";

export default function useFeatures({ type, search } = {}) {
    const [bbox, setBbox] = useState(null);
    const [features, setFeatures] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [reloadKey, setReloadKey] = useState(0);


    useEffect(() => {
        if (!bbox) return;
        const controller = new AbortController();


        setLoading(true);
        setError(null);

        getFeatures({ bbox, type, search }, controller.signal)
            .then((data) => setFeatures(data.features)).catch((err) => {
                if (err.name !== "AbortError") setError(err.message);
            }).finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [bbox, type, search, reloadKey]);

    const refetch = () => setReloadKey((k) => k + 1);

    return { features, loading, error, setBbox, refetch };
}