import request from "supertest";
import { describe, test, expect, afterAll } from "vitest";
import app from "../src/app.js";
import pool from "../src/config/db.js";

const BASE = "/api/v1/features";

const createdIds = [];

const validPolygon = {
    name: "Test polygon",
    geometry: {
        type: "Polygon",
        coordinates: [[[-150, -40], [-149, -40], [-149, -39], [-150, -39], [-150, -40]]],
    },
};

afterAll(async () => {
    for (const id of createdIds) {
        await pool.query("DELETE FROM features_spatial WHERE id = $1", [id]);
    }
    await pool.end();
});

describe("POST /features", () => {
    test("saves a valid polygon and returns 201 with a GeoJSON Feature", async () => {
        const res = await request(app).post(BASE).send(validPolygon);

        expect(res.status).toBe(201);
        expect(res.body.type).toBe("Feature");
        expect(res.body.id).toBeDefined();
        expect(res.body.geometry.type).toBe("Polygon");
        expect(res.body.properties.name).toBe("Test polygon");

        createdIds.push(res.body.id);
    });

    test("rejects an unclosed polygon with 400", async () => {
        const res = await request(app)
            .post(BASE)
            .send({
                name: "Unclosed",
                geometry: {
                    type: "Polygon",
                    coordinates: [[[-150, -40], [-149, -40], [-149, -39], [-150, -39]]],
                },
            });

        expect(res.status).toBe(400);
    });

    test("rejects a self-intersecting polygon with 400 (ST_IsValid)", async () => {
        const res = await request(app)
            .post(BASE)
            .send({
                name: "Bow-tie",
                geometry: {
                    type: "Polygon",
                    coordinates: [[[-150, -40], [-148, -38], [-148, -40], [-150, -38], [-150, -40]]],
                },
            });

        expect(res.status).toBe(400);
    });
});

describe("GET /features?bbox=", () => {
    test("returns only features that intersect the bbox", async () => {
        const inside = await request(app)
            .post(BASE)
            .send({ name: "Inside", geometry: { type: "Point", coordinates: [-149.5, -39.5] } });

        const outside = await request(app)
            .post(BASE)
            .send({ name: "Outside", geometry: { type: "Point", coordinates: [-100, 10] } });

        createdIds.push(inside.body.id, outside.body.id);

        const res = await request(app).get(`${BASE}?bbox=-151,-41,-148,-38`);

        expect(res.status).toBe(200);
        expect(res.body.type).toBe("FeatureCollection");

        const ids = res.body.features.map((f) => f.id);
        expect(ids).toContain(inside.body.id);
        expect(ids).not.toContain(outside.body.id);
    });
});