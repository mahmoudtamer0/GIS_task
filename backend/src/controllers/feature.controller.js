import ApiError from "../utils/ApiError.js";
import catchAsync from "../utils/catchAsync.js";
import * as featureService from "../services/feature.service.js"

export const createFeature = catchAsync(async (req, res) => {

    const feature = await featureService.createFeature(req.body);

    res.status(201).json(feature);
});

export const getFeatures = catchAsync(async (req, res) => {
    const { type, bbox, search } = req.query;

    const features = await featureService.getFeatures({
        type,
        search,
        bbox: bbox ? bbox.split(",").map(Number) : undefined,
    });

    res.status(200).json(features);
});


export const updateFeature = catchAsync(async (req, res) => {

    const feature = await featureService.updateFeature(req.params.id, req.body);
    res.status(200).json(feature);
});

export const deleteFeature = catchAsync(async (req, res) => {

    await featureService.deleteFeature(req.params.id);

    res.status(204).send();
});