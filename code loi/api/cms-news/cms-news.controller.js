const cmsNewsService = require('./CMS-news.service');
const SingleResponse = require('../../common/responses/single.response');
const ListResponse = require('../../common/responses/list.response');
const RESPONSE_MSG = require('../../common/const/responseMsg.const');
const config = require('../../../config/config');
const fileHelper = require('../../common/helpers/file.helper');
const axios = require('axios');
/**
 * Get list Recruitment Benefits
 */

const getCMSNews = async (req, res, next) => {
    try {
        const serviceRes = await cmsNewsService.getListCMSNews(req.query);
        const { data, total, page, limit } = serviceRes.getData();
        return res.json(new ListResponse(data, total, page, limit));
    } catch (error) {
        return next(error);
    }
};

/**
 * Get detail
 */
const detailCMSNews = async (req, res, next) => {
    try {
        const serviceRes = await cmsNewsService.detailCMSNews(
            req.params.newsId,
            req.body,
        );
        if (serviceRes.isFailed()) {
            return next(serviceRes);
        }
        console.log(serviceRes.getData());
        return res.json(new SingleResponse(serviceRes.getData()));
    } catch (error) {
        return next(error);
    }
};

/**
 * Create
 */
const createCMSNews = async (req, res, next) => {
    try {
        req.body.news_id = null;
        const serviceRes = await cmsNewsService.createCMSNewsOrUpdate(req.body);
        if (serviceRes.isFailed()) {
            return next(serviceRes);
        }

        axios({
            method: 'post',
            url: `${config.domain_service}/news`,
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
const updateCMSNews = async (req, res, next) => {
    try {
        const newsId = req.params.newsId;
        req.body.news_id = newsId;

        const serviceResDetail = await cmsNewsService.deleteCMSNews(newsId);
        if (serviceResDetail.isFailed()) {
            return next(serviceResDetail);
        }
        const serviceRes = await cmsNewsService.createCMSNewsOrUpdate(req.body);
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
const deleteCMSNews = async (req, res, next) => {
    try {
        const serviceRes = await cmsNewsService.deleteCMSNews(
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

/**
 * Upload
 */
const upload = async (req, res, next) => {
    try {
        if (!req.files || !req.files[0])
            return next(
                new ErrorResponse(
                    httpStatus.NOT_IMPLEMENTED,
                    RESPONSE_MSG.REQUEST_FAILED,
                    'Tải tệp lên không thành công !',
                ),
            );
        const file = req.files[0];
        if (file.buffer || !file.includes(config.domain_cdn)) {
            url = await fileHelper.saveFileV2(file);
        } else {
            url = file.split(config.domain_cdn)[1];
        }
        return res.json(
            new SingleResponse({
                attachment_name: file.originalname,
                attachment_path: `${url}`,
            }),
        );
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    getCMSNews,
    detailCMSNews,
    createCMSNews,
    updateCMSNews,
    deleteCMSNews,
    upload,
};
