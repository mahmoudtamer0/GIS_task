import pool from "../config/db.js";
import ApiError from "../utils/ApiError.js";

const toFeature = (row) => ({
    type: "Feature",
    id: row.id,
    geometry: row.geometry,
    properties: { ...row.properties, name: row.name, category: row.category },
});

async function checkGeometry(geometry) {
    const result = await pool.query(
        `SELECT ST_IsValid(g) AS valid, ST_IsValidReason(g) AS reason
            FROM (SELECT ST_SetSRID(ST_GeomFromGeoJSON($1), 4326) AS g) t`,
        [JSON.stringify(geometry)]
    );

    if (!result.rows[0].valid) {
        throw new ApiError(400, result.rows[0].reason);
    }
}

export async function createFeature({ name, category, properties, geometry }) {
    await checkGeometry(geometry);

    const { rows } = await pool.query(
        `INSERT INTO features_spatial (name, category, properties, geometry)
        VALUES ($1, $2, $3, ST_SetSRID(ST_GeomFromGeoJSON($4), 4326))
        RETURNING id, name, category, properties, ST_AsGeoJSON(geometry)::json AS geometry`,
        [name, category, properties || {}, JSON.stringify(geometry)]
    );

    return toFeature(rows[0]);
}

export async function getFeatures({ type, bbox, search }) {

    const conditions = [];
    const values = [];

    if (type) {
        values.push("ST_" + type);
        conditions.push(`ST_GeometryType(geometry) = $${values.length}`);

    }

    if (bbox) {

        values.push(...bbox);
        const n = values.length;
        conditions.push(
            `ST_Intersects(geometry, ST_MakeEnvelope($${n - 3}, $${n - 2}, $${n - 1}, $${n}, 4326))`
        );
    }

    if (search) {
        values.push(`%${search}%`);
        conditions.push(`name ILIKE $${values.length}`);
    }

    let sql = `SELECT id, name, category, properties, ST_AsGeoJSON(geometry)::json AS geometry
            FROM features_spatial`;

    if (conditions.length > 0) {
        sql += " WHERE " + conditions.join(" AND ");
    }

    const { rows } = await pool.query(sql, values);

    return { type: "FeatureCollection", features: rows.map(toFeature) };
}

export async function updateFeature(id, { name, category, properties, geometry }) {

    if (geometry) {
        await checkGeometry(geometry);
    }

    const { rows } = await pool.query(
        `UPDATE features_spatial SET
            name = COALESCE($1, name),
            category = COALESCE($2, category),
            properties = COALESCE($3, properties),
            geometry = COALESCE(ST_SetSRID(ST_GeomFromGeoJSON($4), 4326), geometry),
            updated_at = now()
            WHERE id = $5
            RETURNING id, name, category, properties, ST_AsGeoJSON(geometry)::json AS geometry`,
        [name, category, properties, geometry ? JSON.stringify(geometry) : null, id]
    );

    if (rows.length === 0) {
        throw new ApiError(404, "Feature not found");
    }

    return toFeature(rows[0]);
}

export async function deleteFeature(id) {

    const { rowCount } = await pool.query(
        "DELETE FROM features_spatial WHERE id = $1",
        [id]
    );

    if (rowCount === 0) {
        throw new ApiError(404, "Feature not found");
    }
}