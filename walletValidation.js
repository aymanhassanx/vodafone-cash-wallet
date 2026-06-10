const Joi = require('joi');

exports.depositSchema = Joi.object({
    amount: Joi.number().positive().required()
});

exports.transferSchema = Joi.object({
    resiverEmail: Joi.string().email().required(),
    amount: Joi.number().positive().required()
});