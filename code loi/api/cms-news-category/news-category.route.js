const express = require('express');
const validate = require('express-validation');
const controller = require('./news-category.controller');
const routes = express.Router();
const rules = require('./news-category.rule');

const prefix = '/shareholder-relationship-category';

// ============================
// LIST
// ============================
routes.route('').get(controller.getListCMSNewsCategory);

// ============================
// DETAIL
// ============================
routes.route('/:categoryId(\\d+)').get(controller.detailCMSNewsCategory);

// ============================
// CREATE
// ============================
routes
    .route('')
    .post(validate(rules.createCMSNewsCategory), controller.createCMSNewsCategory);

// ============================
// UPDATE
// ============================
routes
    .route('/:categoryId(\\d+)')
    .put(validate(rules.updateCMSNewsCategory), controller.updateCMSNewsCategory);

// ============================
// DELETE
// ============================
routes.route('/delete').delete(controller.deleteCMSNewsCategory);

// ============================
// DELETE RELATED
// ============================
routes.route('/:categoryId(\\d+)/:relatedId(\\d+)').delete(controller.deleteCMSNewsCategoryRelated);

// ============================
// LIST INSIDE
// ============================
routes.route('/inside').get(controller.getListCMSNewsCategoryInside);

// ============================
// DETAIL INSIDE
// ============================
routes.route('/inside/:categoryId(\\d+)').get(controller.detailCMSNewsCategoryInside);

module.exports = {
    prefix,
    routes,
};
