import React, { useCallback, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import FormSection from 'components/shared/FormSection/index';
import NewsInformation from '../Form/Information';
import Status from '../Form/Status';

const NewsInformationTab = ({ disabled }) => {
  const { pathname } = useLocation();
  let disabledView = useMemo(() => pathname.includes('/detail'), [pathname]);
  disabled = disabledView ? disabledView : disabled;
  const detailForm = [
    {
      title: 'Thông tin',
      id: 'information_news',
      component: NewsInformation,
      fieldActive: [
        'category_name',
        'category_name_en',
      ],
    },
    {
      id: 'status',
      title: 'Trạng thái',
      component: Status,
      fieldActive: ['is_active'],
    },
  ];

  return <FormSection detailForm={detailForm} disabled={disabled} />;
};

export default NewsInformationTab;
