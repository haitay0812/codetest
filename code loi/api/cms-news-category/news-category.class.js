const Transform = require('../../common/helpers/transform.helper');
const config = require('../../../config/config');

const template = {
    category_id: '{{#? CATEGORYID}}',
    category_name: '{{#? NEWSCATEGORYNAME}}',
    category_name_en: '{{#? CATEGORYNAMEEN}}',
    category_status_id: '{{#? CATEGORYSTATUSID}}',
    short_description: '{{#? SHORTDESCRIPTION}}',

    image_url: [
        {
            '{{#if IMAGEURL}}': `${config.domain_cdn}{{IMAGEURL}}`,
        },
        {
            '{{#else}}': null,
        },
    ],

    is_active: '{{ISACTIVE ? 1 : 0}}',
    is_system: '{{ISSYSTEM ? 1 : 0}}',
    created_user: '{{#? CREATEDUSER}}',
    created_date: '{{#? CREATEDDATE}}',

    total_items: '{{TOTALITEMS ? TOTALITEMS : 0}}',
    page_index: '{{PAGEINDEX ? PAGEINDEX : 1}}',
};

let transform = new Transform(template);

/**
 * Danh sách category (đầy đủ)
 */
const list = (data = []) => {
    return transform.transform(data, [
        'category_id',
        'category_name',
        'category_status_id',
        'short_description',
        'image_url',
        'is_active',
        'is_system',
        'created_user',
        'created_date',
        'total_items',
        'page_index',
    ]);
};

/**
 * Chi tiết category
 */
const detail = (data) => {
    return transform.transform(data, [
        'category_id',
        'category_name',
        'category_name_en',
        'category_status_id',
        'short_description',
        'image_url',
        'is_active',
        'is_system',
        'created_user',
        'created_date',
    ]);
};

/**
 * Category INSIDE (dùng cho trang hiển thị nội dung bên trong)
 */
const listInside = (data = []) => {
    return transform.transform(data, ['category_id', 'category_name', 'short_description', 'image_url', 'is_active']);
};

/**
 * Chi tiết INSIDE
 */
const detailInside = (data) => {
    return transform.transform(data, ['category_id', 'category_name', 'short_description', 'image_url']);
};

module.exports = {
    list,
    detail,
    listInside,
    detailInside,
};
