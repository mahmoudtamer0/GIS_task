

export const validate = (schema, source = "body") => (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
        abortEarly: false,
        stripUnknown: true,
    });

    if (error) {
        const err = new Error(error.details.map((d) => d.message).join(", "));
        err.statusCode = 400;
        return next(err);
    }

    if (source === "body") req.body = value;
    next();
};