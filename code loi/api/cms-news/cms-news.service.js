const cmsNewsClass = require('./cms-news.class');
const PROCEDURE_NAME = require('../../common/const/procedureName.const');
const apiHelper = require('../../common/helpers/api.helper');
const mssql = require('../../models/mssql');
const ServiceResponse = require('../../common/responses/service.response');
const RESPONSE_MSG = require('../../common/const/responseMsg.const');
const logger = require('../../common/classes/logger.class');
const fileHelper = require('../../common/helpers/file.helper');
const config = require('../../../config/config');

const getListCMSNews = async (queryParams = {}) => {
    try {
        const currentPage = apiHelper.getCurrentPage(queryParams);
        const itemsPerPage = apiHelper.getItemsPerPage(queryParams);
        const keyword = apiHelper.getSearch(queryParams);

        var is_active = apiHelper.getFilterBoolean(queryParams, 'is_active');
        if (is_active > 1) {
            is_active = null;
        }

        const pool = await mssql.pool;
        const data = await pool
            .request()
            .input('PAGESIZE', itemsPerPage)
            .input('PAGEINDEX', currentPage)
            .input('KEYWORD', `${keyword}`.trim())
            .input('NEWSCATEGORYID', apiHelper.getValueFromObject(queryParams, 'news_category_id'))
            .input('EXCLUDEID', apiHelper.getValueFromObject(queryParams, 'exclude_id'))
            .input('CREATEDDATEFROM', apiHelper.getValueFromObject(queryParams, 'create_date_from'))
            .input('CREATEDDATETO', apiHelper.getValueFromObject(queryParams, 'create_date_to'))
            .input('ISACTIVE', is_active)
            .execute(PROCEDURE_NAME.CMS_NEWS_GetList_AdminWeb);

        let news = cmsNewsClass.list(data.recordset);
        return new ServiceResponse(true, '', {
            data: news,
            page: currentPage,
            limit: itemsPerPage,
            total: apiHelper.getTotalData(data.recordset),
        });
    } catch (e) {
        logger.error(e, { function: 'recuitmentBenefitService.getListNews' });
        return new ServiceResponse(true, '', {});
    }
};

const detailCMSNews = async (newsId, bodyParams = {}) => {
    try {
        const pool = await mssql.pool;
        const data = await pool
            .request()
            .input('NEWSID', newsId)
            .execute(PROCEDURE_NAME.CMS_NEWS_GetById_AdminWeb);
        let news = cmsNewsClass.detail(data.recordsets[0][0], data.recordsets[1]);
        news.is_can_edit = 1;
        // console.log(data.recordsets);
        const auth_name = apiHelper.getValueFromObject(bodyParams, 'auth_name');
        if (news.is_system == 1 && auth_name != 'administrator') {
            news.is_can_edit = 0;
        }
        return new ServiceResponse(true, '', news);
    } catch (e) {
        logger.error(e, { function: 'recuitmentBenefitService.detailNews' });
        return new ServiceResponse(false, e.message);
    }
};

const createCMSNewsOrUpdate = async (bodyParams) => {
    try {
        let image_url = apiHelper.getValueFromObject(bodyParams, 'image_url', null);
        const imageUrl = typeof image_url === 'string' ? image_url : null;

        // --- Xử lý file tiếng Việt ---
        let attachment = null;
        let attachment_list = apiHelper.getValueFromObject(bodyParams, 'attachment_list_vi', null);
        if (Array.isArray(attachment_list) && attachment_list.length === 1) {
            attachment = attachment_list[0];
        }

        let attachment_name, attachment_path, file_ext, file_mime, file_name, file_size;

        if (attachment && typeof attachment === 'object' && !Array.isArray(attachment)) {
            ({ attachment_name, attachment_path, file_ext, file_mime, file_name, file_size } = attachment);
        }

        // --- Xử lý file tiếng Anh ---
        let attachment_en = null;
        let attachment_list_en = apiHelper.getValueFromObject(bodyParams, 'attachment_list_en', null);
        let attachment_name_en, attachment_path_en, file_ext_en, file_mime_en, file_name_en, file_size_en;
        if (Array.isArray(attachment_list_en) && attachment_list_en.length === 1) {
            attachment_en = attachment_list_en[0];
        }
        if (attachment_en && typeof attachment_en === 'object' && !Array.isArray(attachment_en)) {
            ({
                attachment_name: attachment_name_en,
                attachment_path: attachment_path_en,
                file_ext: file_ext_en,
                file_mime: file_mime_en,
                file_name: file_name_en,
                file_size: file_size_en,
            } = attachment_en);
        }

        // Xử lý ảnh
        if (!imageUrl || imageUrl.trim() === '') {
            bodyParams.image_url = '';
        } else if (fileHelper.isBase64(imageUrl)) {
            bodyParams.image_url = await fileHelper.saveBase64(null, imageUrl);
        } else {
            bodyParams.image_url = imageUrl.replace(config.domain_cdn || '', '');
        }

        const pool = await mssql.pool;

        // Check trùng tiêu đề
        const dataCheck = await pool
            .request()
            .input('NEWSID', apiHelper.getValueFromObject(bodyParams, 'news_id'))
            .input('TITLE', apiHelper.getValueFromObject(bodyParams, 'title'))
            .execute(PROCEDURE_NAME.CMS_NEWS_CheckName_AdminWeb);

        if (!dataCheck.recordset || !dataCheck.recordset[0].RESULT) {
            return new ServiceResponse(false, RESPONSE_MSG.NEWS.EXISTS_NAME, null);
        }

        // Thực hiện create/update
        const data = await pool
            .request()
            .input('NEWSID', apiHelper.getValueFromObject(bodyParams, 'news_id'))
            .input('NEWSCATEGORYID', apiHelper.getValueFromObject(bodyParams, 'news_category_id'))
            .input('NEWSSTATUSID', apiHelper.getValueFromObject(bodyParams, 'news_status_id'))
            .input('NEWSTITLE', apiHelper.getValueFromObject(bodyParams, 'news_title'))
            .input('DESCRIPTION', apiHelper.getValueFromObject(bodyParams, 'description'))
            .input('SHORTDESCRIPTION', apiHelper.getValueFromObject(bodyParams, 'short_description'))
            .input('IMAGEURL', apiHelper.getValueFromObject(bodyParams, 'image_url'))
            .input('NUMBERINDEX', apiHelper.getValueFromObject(bodyParams, 'news_number_index'))
            .input('METAKEYWORDS', apiHelper.getValueFromObject(bodyParams, 'meta_key_words'))
            .input('METADESCRIPTIONS', apiHelper.getValueFromObject(bodyParams, 'meta_description'))
            .input('METATITLE', apiHelper.getValueFromObject(bodyParams, 'meta_title'))
            .input('SEONAME', apiHelper.getValueFromObject(bodyParams, 'seo_name'))
            .input('NEWSTAG', apiHelper.getValueFromObject(bodyParams, 'news_tag'))
            .input('ISACTIVE', apiHelper.getValueFromObject(bodyParams, 'is_active'))
            .input('ISSYSTEM', apiHelper.getValueFromObject(bodyParams, 'is_system'))
            .input('USER', apiHelper.getValueFromObject(bodyParams, 'auth_name'))
            .input('TITLEEN', apiHelper.getValueFromObject(bodyParams, 'news_title_en'))
            .input('SHORTDESCRIPTIONEN', apiHelper.getValueFromObject(bodyParams, 'short_description_en'))
            .input('DESCRIPTIONEN', apiHelper.getValueFromObject(bodyParams, 'description_en'))
            .input('METAKEYWORDSEN', apiHelper.getValueFromObject(bodyParams, 'meta_key_words_en'))
            .input('METADESCRIPTIONSEN', apiHelper.getValueFromObject(bodyParams, 'meta_description_en'))
            .input('METATITLEEN', apiHelper.getValueFromObject(bodyParams, 'meta_title_en'))
            .input('SEONAMEEN', apiHelper.getValueFromObject(bodyParams, 'seo_name_en'))

            // File tiếng Việt
            .input('FILENAME', file_name)
            .input('FILEFORMAT', attachment_name)
            .input('FILEHASH', null)
            .input('FILEEXT', file_ext)
            .input('FILEMIME', file_mime)
            .input('FILESIZE', file_size)
            .input('FILEURL', attachment_path)

            // File tiếng Anh
            .input('FILENAMEEN', file_name_en)
            .input('FILEFORMATEN', attachment_name_en)
            .input('FILEEXTEN', file_ext_en)
            .input('FILEMIMEEN', file_mime_en)
            .input('FILESIZEEN', file_size_en)
            .input('FILEURLEN', attachment_path_en)

            .execute(PROCEDURE_NAME.CMS_NEWS_CreateOrUpdate_AdminWeb);

        const newsId = data.recordset[0].RESULT;
        return new ServiceResponse(true, '', newsId);
    } catch (e) {
        logger.error(e, { function: 'recuitmentBenefitService.createNewsOrUpdate' });
        return new ServiceResponse(false, e.message);
    }
};

const deleteCMSNews = async (bodyParams) => {
    try {
        const pool = await mssql.pool;
        await pool
            .request()
            .input('NEWSIDS', apiHelper.getValueFromObject(bodyParams, 'ids'))
            .input('UPDATEDUSER', apiHelper.getValueFromObject(bodyParams, 'auth_name'))
            .execute(PROCEDURE_NAME.CMS_NEWS_Delete_AdminWeb);
        return new ServiceResponse(true, RESPONSE_MSG.NEWS.DELETE_SUCCESS, true);
    } catch (e) {
        logger.error(e, { function: 'recuitmentBenefitService.deleteNews' });
        return new ServiceResponse(false, e.message);
    }
};

module.exports = {
    getListCMSNews,
    detailCMSNews,
    createCMSNewsOrUpdate,
    deleteCMSNews,
};
