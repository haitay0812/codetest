const newscategoryClass = require('../shareholder-relationship-category/shareholder-relationship-category.class');
const PROCEDURE_NAME = require('../../common/const/procedureName.const');
const apiHelper = require('../../common/helpers/api.helper');
const mssql = require('../../models/mssql');
const ServiceResponse = require('../../common/responses/service.response');
const RESPONSE_MSG = require('../../common/const/responseMsg.const');
const logger = require('../../common/classes/logger.class');
const folderName = 'recruitment-benefits-category';
const fileHelper = require('../../common/helpers/file.helper');
const config = require('../../../config/config');
const uuidv1 = require('uuid/v1');

const getListCMSNewsCategory = async (queryParams = {}) => {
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
            .input('KEYWORD', `${keyword || ''}`.trim())
            .input('EXCLUDEID', apiHelper.getValueFromObject(queryParams, 'exclude_id'))
            .input('CREATEDDATEFROM', apiHelper.getValueFromObject(queryParams, 'create_date_from'))
            .input('CREATEDDATETO', apiHelper.getValueFromObject(queryParams, 'create_date_to'))
            .input('ISACTIVE', is_active)
            .execute(PROCEDURE_NAME.CMS_NEWS_CATEGORY_GetList_AdminWeb);

        const category = newscategoryClass.list(data.recordset);

        return new ServiceResponse(true, '', {
            data: category,
            page: currentPage,
            limit: itemsPerPage,
            total: apiHelper.getTotalData(data.recordset),
        });
    } catch (e) {
        logger.error(e, { function: 'categoryService.getListCategory' });
        return new ServiceResponse(false, e.message, {});
    }
};

const detailCMSNewsCategory = async (categoryId, bodyParams = {}) => {
    try {
        const pool = await mssql.pool;
        const data = await pool
            .request()
            .input('CATEGORYID', categoryId)
            .execute(PROCEDURE_NAME.CMS_NEWS_CATEGORY_GetById_AdminWeb);
        let categorys = newscategoryClass.detail(data.recordsets[0][0]);
        categorys.is_can_edit = 1;
        // Kiểm tra nếu là có trạng thái is_system = 1
        // ==> kiểm tra xem user login có phải administrator hay không
        //==> nếu administrator thì không cho phép chỉnh sửa
        const auth_name = apiHelper.getValueFromObject(bodyParams, 'auth_name');
        if (categorys.is_system == 1 && auth_name != 'administrator') {
            categorys.is_can_edit = 0;
        }
        return new ServiceResponse(true, '', categorys);
    } catch (e) {
        logger.error(e, { function: 'categoryService.detailCategory' });
        return new ServiceResponse(false, e.message);
    }
};

const createCMSNewsCategoryOrUpdate = async (bodyParams) => {
    let image_url = apiHelper.getValueFromObject(bodyParams, 'image_url', null);
    const imageUrl = typeof image_url === 'string' ? image_url : null;

    // Xử lý ảnh theo 3 trường hợp
    if (!imageUrl || imageUrl.trim() === '') {
        bodyParams.image_url = '';
    } else if (fileHelper.isBase64(imageUrl)) {
        bodyParams.image_url = await fileHelper.saveBase64(null, imageUrl);
    } else {
        bodyParams.image_url = imageUrl.replace(config.domain_cdn || '', '');
    }

    try {
        const pool = await mssql.pool;

        // Check trùng tên CATEGORY
        const dataCheck = await pool
            .request()
            .input('CATEGORYID', apiHelper.getValueFromObject(bodyParams, 'category_id'))
            .input('NEWSCATEGORYNAME', apiHelper.getValueFromObject(bodyParams, 'category_name'))
            .execute(PROCEDURE_NAME.CMS_NEWS_CATEGORY_CheckName_AdminWeb);

        if (!dataCheck.recordset || !dataCheck.recordset[0].RESULT) {
            return new ServiceResponse(false, RESPONSE_MSG.NEWS.EXISTS_NAME, null);
        }

        // Create / Update CATEGORY
        const data = await pool
            .request()
            .input('CATEGORYID', apiHelper.getValueFromObject(bodyParams, 'category_id'))
            .input('NEWSCATEGORYSTATUSID', apiHelper.getValueFromObject(bodyParams, 'category_status_id'))
            .input('NEWSCATEGORYNAME', apiHelper.getValueFromObject(bodyParams, 'category_name'))
            .input('CATEGORYNAMEEN', apiHelper.getValueFromObject(bodyParams, 'category_name_en'))
            .input('SHORTDESCRIPTION', apiHelper.getValueFromObject(bodyParams, 'short_description'))
            .input('IMAGEURL', apiHelper.getValueFromObject(bodyParams, 'image_url'))
            .input('ISACTIVE', apiHelper.getValueFromObject(bodyParams, 'is_active'))
            .input('ISSYSTEM', apiHelper.getValueFromObject(bodyParams, 'is_system'))
            .input('ISDELETED', apiHelper.getValueFromObject(bodyParams, 'is_deleted'))
            .input('USER', apiHelper.getValueFromObject(bodyParams, 'auth_name'))

            // optional fields (nếu sau này mở rộng)
            .input('DESCRIPTION', apiHelper.getValueFromObject(bodyParams, 'description'))
            .input('METAKEYWORDS', apiHelper.getValueFromObject(bodyParams, 'meta_keywords'))
            .input('METADESCRIPTIONS', apiHelper.getValueFromObject(bodyParams, 'meta_descriptions'))
            .input('METANAME', apiHelper.getValueFromObject(bodyParams, 'meta_name'))
            .input('SEONAME', apiHelper.getValueFromObject(bodyParams, 'seo_name'))

            .execute(PROCEDURE_NAME.CMS_NEWS_CATEGORY_CreateOrUpdate_AdminWeb);

        const categoryId = data.recordset[0].RESULT;

        return new ServiceResponse(true, '', categoryId);
    } catch (e) {
        console.log(e.message);
        return new ServiceResponse(false, e.message);
    }
};

const deleteCMSNewsCategory = async (bodyParams) => {
    try {
        const pool = await mssql.pool;
        await pool
            .request()
            .input('CATEGORYIDS', apiHelper.getValueFromObject(bodyParams, 'ids'))
            .input('UPDATEDUSER', apiHelper.getValueFromObject(bodyParams, 'auth_name'))
            .execute(PROCEDURE_NAME.CMS_NEWS_CATEGORY_Delete_AdminWeb);
        return new ServiceResponse(true, RESPONSE_MSG.NEWS.DELETE_SUCCESS, true);
    } catch (e) {
        logger.error(e, { function: 'categoryService.delete recruitment' });
        return new ServiceResponse(false, e.message);
    }
};

const saveImage = async (base64) => {
    let url = null;
    try {
        if (fileHelper.isBase64(base64)) {
            const extentions = ['.jpeg', '.jpg', '.png', '.gif'];
            const extention = fileHelper.getExtensionFromBase64(base64, extentions);
            if (extention) {
                const guid = createGuid();
                url = await fileHelper.saveBase64(folderName, base64, `${guid}.${extention}`);
            }
        } else {
            url = base64.split(config.domain_cdn)[1];
        }
    } catch (e) {
        logger.error(e, {
            function: 'categoryService.saveImage',
        });
    }
    return url || '/';
};
const createGuid = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        var r = (Math.random() * 16) | 0,
            v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
};

const createOption = (label) => ({
    label,
    value: uuidv1(),
});

module.exports = {
    getListCMSNewsCategory,
    detailCMSNewsCategory,
    createCMSNewsCategoryOrUpdate,
    deleteCMSNewsCategory,
};
