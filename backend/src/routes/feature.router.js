
import { Router } from "express";
import { validate } from "../middlewares/validate.js";
import { createFeatureSchema, updateFeatureSchema, getFeaturesQuerySchema, idParamSchema } from "../validators/feature.validator.js";
import { createFeature, getFeatures, updateFeature, deleteFeature, } from "../controllers/feature.controller.js";

const router = Router();

router.post("/",
    validate(createFeatureSchema),
    createFeature
);

router.get("/",
    validate(getFeaturesQuerySchema, "query"),
    getFeatures
);

router.put("/:id",
    validate(idParamSchema, "params"),
    validate(updateFeatureSchema),
    updateFeature
);
router.delete("/:id",
    validate(idParamSchema, "params"),
    deleteFeature
);

export default router;