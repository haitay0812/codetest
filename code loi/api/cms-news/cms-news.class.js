const Transform = require('../../common/helpers/transform.helper');
const config = require('../../../config/config');

const template = {
    news_id: '{{#? NEWSID}}',
    news_category_id: '{{#? NEWSCATEGORYID}}',
    news_category_name: '{{#? CATEGORYNAME}}',
    news_status_id: '{{#? NEWSSTATUSID}}',
    news_title: '{{#? TITLE}}',
    news_number_index: '{{NUMBERINDEX}}',
    meta_key_words: '{{#? METAKEYWORDS}}',
    meta_description: '{{#? METADESCRIPTIONS}}',
    meta_title: '{{#? METATITLE}}',
    seo_name: '{{#? SEONAME}}',
    news_tag: '{{#? NEWSTAG}}',
    description: '{{#? DESCRIPTION}}',
    short_description: '{{#? SHORTDESCRIPTION}}',

    image_url: [
        {
            '{{#if IMAGEURL}}': `${config.domain_cdn}{{IMAGEURL}}`,
        },
        {
            '{{#else}}': null,
        },
    ],

    files: '{{#? FILES}}',

    is_active: '{{#? ISACTIVE}}',
    is_system: '{{#? ISSYSTEM}}',
    is_deleted: '{{#? ISDELETED}}',

    created_user: '{{#? CREATEDUSER}}',
    created_date: '{{#? CREATEDDATE}}',
    updated_user: '{{#? UPDATEDUSER}}',
    updated_date: '{{#? UPDATEDDATE}}',
    deleted_user: '{{#? DELETEDUSER}}',
    deleted_date: '{{#? DELETEDDATE}}',

    // EN fields
    news_title_en: '{{#? TITLEEN}}',
    short_description_en: '{{#? SHORTDESCRIPTIONEN}}',
    content_en: '{{#? DESCRIPTIONEN}}',

    meta_key_words_en: '{{#? METAKEYWORDSEN}}',
    meta_description_en: '{{#? METADESCRIPTIONSEN}}',
    meta_title_en: '{{#? METATITLEEN}}',
    seo_name_en: '{{#? SEOTITLEEN}}',
};

let transform = new Transform(template);

const detail = (newsData, filesData) => {
    // Map news
    let news = transform.transform(newsData, [
        'news_id',
        'news_category_id',
        'news_category_name',
        'news_status_id',
        'news_title',
        'news_number_index',
        'meta_key_words',
        'meta_description',
        'meta_title',
        'seo_name',
        'news_tag',
        'description',
        'short_description',
        'image_url',
        'is_active',
        'is_system',
        'is_deleted',
        'created_user',
        'created_date',
        'updated_user',
        'updated_date',
        'deleted_user',
        'deleted_date',
        'news_title_en',
        'short_description_en',
        'content_en',
        'meta_key_words_en',
        'meta_description_en',
        'meta_title_en',
        'seo_name_en',
    ]);

    // GÁN FILES TIẾNG VIỆT
    news.attachment_list_vi =
        filesData
            ?.filter((f) => f.LANGUAGE === 'vi')
            .map((f) => ({
                attachment_name: f.FILENAME,
                file_format: f.FILEFORMAT,
                file_hash: f.FILEHASH,
                file_ext: f.FILEEXT,
                file_mime: f.FILEMIME,
                file_size: f.FILESIZE,
                attachment_path: `${config.domain_cdn}${f.FILEURL}`,
            })) || [];

    // GÁN FILES TIẾNG ANH
    news.attachment_list_en =
        filesData
            ?.filter((f) => f.LANGUAGE === 'en')
            .map((f) => ({
                attachment_name: f.FILENAME,
                file_format: f.FILEFORMAT,
                file_hash: f.FILEHASH,
                file_ext: f.FILEEXT,
                file_mime: f.FILEMIME,
                file_size: f.FILESIZE,
                attachment_path: `${config.domain_cdn}${f.FILEURL}`,
            })) || [];

    return news;
};

const list = (data = []) => {
    return transform.transform(data, [
        'news_id',
        'news_title',
        'news_category_id',
        'news_category_name',
        'news_status_id',
        'news_number_index',
        'short_description',
        'image_url',
        'files',
        'is_active',
        'is_system',
        'created_user',
        'created_date',
        'seo_name',
    ]);
};

const detailInside = (data) => {
    return transform.transform(data, [
        'news_id',
        'news_title',
        'short_description',
        'description',
        'content',
        'news_category_name',
        'files',
    ]);
};

const listInside = (data = []) => {
    return transform.transform(data, [
        'news_id',
        'news_title',
        'short_description',
        'description',
        'content',
        'news_category_name',
        'files',
    ]);
};

module.exports = {
    detail,
    list,
    detailInside,
    listInside,
};
