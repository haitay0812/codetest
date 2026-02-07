import api from 'utils/httpClient';

export const getListCMSNews = (params) => {
  return api.get('/cms-news', { params });
};

export const createCMSNews = (params) => {
  return api.post('/cms-news', params);
};

export const updateCMSNews = (id, params) => {
  return api.put(`/cms-news/${id}`, params);
};

export const getDetailCMSNews = (id) => {
  return api.get(`/cms-news/${id}`);
};

export const uploadDocumentsFile = (file, onUploadProgress) => {
  console.log(file);
  let formData = new FormData();
  formData.append('files', file);
  return api.post('/cms-news/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress,
  });
};

export const deleteCMSNews = (params) => {
  let ids;
  if (Array.isArray(params)) {
    ids = (params || []).map((x) => x.news_id).join(',');
  } else {
    ids = `${params}`;
  }
  return api.delete(`/cms-news/delete`, { data: { ids } });
};
