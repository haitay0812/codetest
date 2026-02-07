import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import FormSection from 'components/shared/FormSection/index';
import SEO from '../Form/SEO';

const NewsSeoTab = ({ disabled }) => {
  const { pathname } = useLocation();
  let disabledView = useMemo(() => pathname.includes('/detail'), [pathname]);
  disabled = disabledView ? disabledView : disabled;
  const detailForm = [
    {
      title: 'Thông tin',
      id: 'information_news',
      component: SEO,
      fieldActive: [
        'seo_name',
        'meta_title',
        'meta_key_words',
        'meta_description',
        'seo_name_en',
        'meta_title_en',
        'meta_key_words_en',
        'meta_description_en',
      ],
    },
  ];

  return <FormSection detailForm={detailForm} disabled={disabled} />;
};

export default NewsSeoTab;
