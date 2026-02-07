const Joi = require('joi');

const ruleCreateOrUpdate = {
    news_title: Joi.string().required(),
    news_title_en: Joi.string().allow('', null),
    content: Joi.string().allow('', null),
    content_en: Joi.string().allow('', null),
    image_url: Joi.string().allow('', null),
    banner_url: Joi.string().allow('', null),
    is_active: Joi.number().valid(0, 1).required(),
    is_high_light: Joi.number().valid(0, 1).allow(null),
    is_video: Joi.number().valid(0, 1).allow(null),
    is_inside: Joi.number().valid(0, 1).allow(null),
    is_show_home: Joi.number().valid(0, 1).allow(null),
    is_slide: Joi.number().valid(0, 1).allow(null),
    is_grateful: Joi.number().valid(0, 1).allow(null),
    is_show_product_gift: Joi.number().valid(0, 1).allow(null),
    news_category_id: Joi.number().allow(null),
    news_date: Joi.string().allow('', null),
    order_index: Joi.number().allow(null),
    short_description: Joi.string().allow('', null),
    short_description_en: Joi.string().allow('', null),
    description: Joi.string().allow('', null),
    seo_name: Joi.string().allow('', null),
    seo_name_en: Joi.string().allow('', null),
    meta_title: Joi.string().allow('', null),
    meta_title_en: Joi.string().allow('', null),
    meta_key_words: Joi.string().allow('', null),
    meta_key_words_en: Joi.string().allow('', null),
    meta_description: Joi.string().allow('', null),
    meta_description_en: Joi.string().allow('', null),
    is_system: Joi.number().valid(0, 1).allow(null),
};

const validateRules = {
    createCMSNews: {
        body: ruleCreateOrUpdate,
    },
    updateCMSNews: {
        body: ruleCreateOrUpdate,
    },
    changeStatusCMSNews: {
        body: {
            is_active: Joi.number().valid(0, 1).required(),
        },
    },
};

module.exports = validateRules;
