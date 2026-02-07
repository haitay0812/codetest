const express = require('express');
const validate = require('express-validation');
const controller = require('./cms-news.controller');
const routes = express.Router();
const rules = require('./cms-news.rule');
const multer = require('multer');
const path = require('path');
const prefix = '/shareholder-relationship-news';

const uploadCDN = multer({
    fileFilter: (req, file, cb) => {
        if (!file) return cb(null, false);
        // Allowed ext
        const filetypes = /doc|docx|pdf|xlsx|xls|jpg|png|image\/jpeg/;
        // Check ext
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        // Check mime
        const mimetype = filetypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            return cb(null, false);
        }
    },
});

// ======================================
// GET LIST
// ======================================
routes.route('').get(controller.getCMSNews);

// ======================================
// DETAIL
// ======================================
routes.route('/:newsId(\\d+)').get(controller.detailCMSNews);

// ======================================
// CREATE
// ======================================
routes.route('').post(validate(rules.createCMSNews), controller.createCMSNews);

// ======================================
// UPDATE
// ======================================
routes
    .route('/:newsId(\\d+)')
    .put(validate(rules.updateCMSNews), controller.updateCMSNews);

// ======================================
// DELETE
// ======================================
routes.route('/delete').delete(controller.deleteCMSNews);

// ======================================
// UPLOAD
// ======================================
routes.route('/upload').post(uploadCDN.any(), controller.upload);

module.exports = {
    prefix,
    routes,
};
