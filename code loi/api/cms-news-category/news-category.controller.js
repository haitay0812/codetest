const newscategoryService = require('./news-category.service');
const SingleResponse = require('../../common/responses/single.response');
const ListResponse = require('../../common/responses/list.response');
const RESPONSE_MSG = require('../../common/const/responseMsg.const');
const config = require('../../../config/config');
const axios = require('axios');
/**
 * Get list Shareholder Category
 */

const getCMSNewsCategory = async (req, res, next) => {
    try {
        const serviceRes = await newscategoryService.getListCMSNewsCategory(req.query);
        const { data, total, page, limit } = serviceRes.getData();
        return res.json(new ListResponse(data, total, page, limit));
    } catch (error) {
        return next(error);
    }
};

/**
 * Get detail
 */
const detailCMSNewsCategory = async (req, res, next) => {
    try {
        const serviceRes = await newscategoryService.detailCMSNewsCategory(req.params.categoryId, req.body);
        if (serviceRes.isFailed()) {
            return next(serviceRes);
        }
        return res.json(new SingleResponse(serviceRes.getData()));
    } catch (error) {
        return next(error);
    }
};

/**
 * Create
 */
const createCMSNewsCategory = async (req, res, next) => {
    try {
        req.body.category_id = null;
        const serviceRes = await newscategoryService.createCMSNewsCategoryOrUpdate(req.body);
        if (serviceRes.isFailed()) {
            return next(serviceRes);
        }

        axios({
            method: 'post',
            url: `${config.domain_service}/category`,
            data: {
                ...req.body,
                new_id: serviceRes.getData() || '',
            },
            headers: { Authorization: `APIKEY ${config.service_apikey}` },
        })
            .then((response) => {})
            .catch((error) => {})
            .finally(() => {});

        return res.json(new SingleResponse(serviceRes.getData(), RESPONSE_MSG.NEWS.CREATE_SUCCESS));
    } catch (error) {
        return next(error);
    }
};

/**
 * Update
 */
const updateCMSNewsCategory = async (req, res, next) => {
    console.log(req.params);
    try {
        const categoryId = req.params.categoryId;
        req.body.categoryId_id = categoryId;

        const serviceResDetail = await newscategoryService.detailCMSNewsCategory(categoryId);
        if (serviceResDetail.isFailed()) {
            return next(serviceResDetail);
        }
        const serviceRes = await newscategoryService.createCMSNewsCategoryOrUpdate(req.body);
        if (serviceRes.isFailed()) {
            return next(serviceRes);
        }
        return res.json(new SingleResponse(serviceRes.getData(), RESPONSE_MSG.NEWS.UPDATE_SUCCESS));
    } catch (error) {
        return next(error);
    }
};

/**
 * Delete
 */
const deleteCMSNewsCategory = async (req, res, next) => {
    try {
        const serviceRes = await newscategoryService.deleteCMSNewsCategory(
            Object.assign({}, req.body, req.query),
        );
        if (serviceRes.isFailed()) {
            return next(serviceRes);
        }

        return res.json(new SingleResponse(null, RESPONSE_MSG.NEWS.DELETE_SUCCESS));
    } catch (error) {
        return next(error);
    }
};

const deleteCMSNewsCategoryRelated = async (req, res, next) => {
    try {
        const newsId = req.params.news_id;
        const relatedId = req.params.related_id;

        const serviceResDetail = await newscategoryService.detailCMSNewsCategory(newsId);
        if (serviceResDetail.isFailed()) {
            return next(serviceResDetail);
        }

        const serviceRes = await newscategoryService.deleteCMSNewsCategory(
            newsId,
            Object.assign(req.body, { news_id: relatedId }),
        );
        if (serviceRes.isFailed()) {
            return next(serviceRes);
        }

        return res.json(new SingleResponse(null, RESPONSE_MSG.NEWS.DELETE_SUCCESS));
    } catch (error) {
        return next(error);
    }
};

const getListCMSNewsCategoryInside = async (req, res, next) => {
    try {
        const serviceRes = await newscategoryService.getListCMSNewsCategory(req.query);
        const { data, total, page, limit } = serviceRes.getData();
        return res.json(new ListResponse(data, total, page, limit));
    } catch (error) {
        return next(error);
    }
};

const detailCMSNewsCategoryInside = async (req, res, next) => {
    try {
        const serviceRes = await newscategoryService.detailCMSNewsCategory(req.params.newsId);
        if (serviceRes.isFailed()) {
            return next(serviceRes);
        }
        return res.json(new SingleResponse(serviceRes.getData()));
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    getListCMSNewsCategory,
    detailCMSNewsCategory,
    createCMSNewsCategory,
    updateCMSNewsCategory,
    deleteCMSNewsCategory,
    deleteCMSNewsCategoryRelated,
    getListCMSNewsCategoryInside,
    detailCMSNewsCategoryInside,
};
