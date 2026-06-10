const validate = (schema) => {

    return (req, res, next) => {

        const { error } = schema.validate(req.body);
        if (error) {
            // لو الداتا غلط، هنرمي إيرور للمستشفى المركزي
            const err = new Error(error.details[0].message);
            err.statusCode = 400;
            return next(err);
        }

        
        next();
    };
};
module.exports = validate;