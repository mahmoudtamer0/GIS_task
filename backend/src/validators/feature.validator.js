import Joi from "joi";

const TYPES = ["Point", "LineString", "Polygon"];

const checkGeometry = (geometry, helpers) => {
    const nums = geometry.coordinates.flat(Infinity);

    if (nums.length === 0 || nums.length % 2 !== 0) {
        return helpers.message("Invalid coordinates");
    }

    for (let i = 0; i < nums.length; i += 2) {
        const lng = nums[i];
        const lat = nums[i + 1];

        if (typeof lng !== "number" || typeof lat !== "number") {
            return helpers.message("Coordinates must be numbers");
        }
        if (lng < -180 || lng > 180 || lat < -90 || lat > 90) {
            return helpers.message("Coordinates out of range");
        }
    }

    if (geometry.type === "Polygon") {
        for (const ring of geometry.coordinates) {
            const first = ring[0];
            const last = ring[ring.length - 1];
            if (first[0] !== last[0] || first[1] !== last[1]) {
                return helpers.message("Polygon must be closed");
            }
        }
    }

    return geometry;
};

const geometrySchema = Joi.object({
    type: Joi.string().valid(...TYPES).required(),
    coordinates: Joi.array().required(),
}).custom(checkGeometry);

export const createFeatureSchema = Joi.object({
    name: Joi.string().trim().max(255).required(),
    category: Joi.string().trim().max(100).allow(null, ""),
    properties: Joi.object().default({}),
    geometry: geometrySchema.required(),
});

export const updateFeatureSchema = Joi.object({
    name: Joi.string().trim().max(255),
    category: Joi.string().trim().max(100).allow(null, ""),
    properties: Joi.object(),
    geometry: geometrySchema,
}).min(1);

export const getFeaturesQuerySchema = Joi.object({
    type: Joi.string().valid(...TYPES),
    search: Joi.string().trim().max(100),
    bbox: Joi.string(),
});

export const idParamSchema = Joi.object({
    id: Joi.string().uuid().required(),
});