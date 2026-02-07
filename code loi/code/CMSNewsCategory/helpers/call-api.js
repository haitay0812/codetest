import api from 'utils/httpClient';

export const getListCMSNewsCategory = (params) => {
  return api.get('/cms-new-category', { params });
};

export const createCMSNewsCategory = (params) => {
  return api.post('/cms-new-category', params);
};

export const updateCMSNewsCategory = (id, params) => {
  return api.put(`/cms-new-category/${id}`, params);
};

export const getDetailCMSNewsCategory = (id) => {
  return api.get(`/cms-new-category/${id}`);
};

export const deleteCMSNewsCategory = (params) => {
  let ids;
  if (Array.isArray(params)) {
    ids = (params || []).map((x) => x.Category_id).join(',');
  } else {
    ids = `${params}`;
  }
  return api.delete(`/cms-new-category/delete`, { data: { ids } });
};
