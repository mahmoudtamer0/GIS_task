const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

async function request(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (res.status === 204) return null;

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}

export function getFeatures({ bbox, type, search } = {}, signal) {
    const params = new URLSearchParams();

    if (bbox) params.set("bbox", bbox);
    if (type) params.set("type", type);
    if (search) params.set("search", search);

    const query = params.toString();
    return request(`/features${query ? `?${query}` : ""}`, { signal });
}

export function createFeature(body) {
    return request("/features", {
        method: "POST",
        body: JSON.stringify(body),
    });
}

export function updateFeature(id, body) {
    return request(`/features/${id}`, {
        method: "PUT",
        body: JSON.stringify(body),
    });
}

export function deleteFeature(id) {
    return request(`/features/${id}`, { method: "DELETE" });
}