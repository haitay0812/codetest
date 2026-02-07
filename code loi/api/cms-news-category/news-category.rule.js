const Joi = require('joi');

const ruleCreateOrUpdate = {
    category_id: Joi.number().allow(null),

    category_name: Joi.string().trim().min(1).required(),
    category_status_id: Joi.number().allow(null),

    short_description: Joi.string().allow(null, ''),
    image_url: Joi.string().allow(null, ''),

    is_active: Joi.number().valid(0, 1).required(),
    is_system: Joi.number().valid(0, 1).default(0),
    is_deleted: Joi.number().valid(0, 1).default(0),

    created_user: Joi.string().allow(null, ''),
    created_date: Joi.string().allow(null, ''),

    is_can_edit: Joi.number().valid(0, 1).allow(null),
};
const validateRules = {
    createCMSNewsCategory: {
        body: ruleCreateOrUpdate,
    },

    updateCMSNewsCategory: {
        body: ruleCreateOrUpdate,
    },

    changeStatusCMSNewsCategory: {
        body: {
            is_active: Joi.number().valid(0, 1).required(),
        },
    },
};

module.exports = validateRules;
