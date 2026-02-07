import React, { useCallback, useMemo, useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import NewsInformationTab from './components/Tab/InformationTab';
import Panel from 'components/shared/Panel/index';
import { showToast } from 'utils/helpers';
import {
  createCMSNews,
  updateCMSNews,
  getDetailCMSNews,
} from './helpers/call-api';
import { useHistory, useLocation, useParams } from 'react-router-dom';
import { urlToList } from 'utils';
import { useAuth } from 'context/AuthProvider';
import { defaultValues } from '../News/helpers/const';
import NewsSeoTab from './components/Tab/SeoTab';

const CMSNewsAdd = (isEdit = true) => {
  const methods = useForm({ defaultValues: defaultValues });
  const { user: userEnt } = useAuth();
  const { id: news_id } = useParams();
  let disabled = false;
  if (methods.watch('is_system') === 1 && userEnt?.user_name !== 'administrator' && news_id) {
    disabled = true;
  }
  const panel = [
    {
      key: 'NEWS',
      label: 'Thông tin bài viết',
      component: NewsInformationTab,
      disabled: !methods.watch('is_can_edit') ? true : !isEdit,
    },
    {
      key: 'SEO',
      label: 'Thông tin SEO',
      component: NewsSeoTab,
      disabled: !methods.watch('is_can_edit') ? true : !isEdit,
    },
  ];
  const history = useHistory();
  const { pathname } = useLocation();
  const isView = useMemo(() => pathname.includes('/detail') || pathname.includes('/view'), [pathname]);
  const isAdd = useMemo(() => pathname.includes('/add'), [pathname]);
  const path = urlToList(useLocation().pathname)[0];
  const goToPreviousPath = () => {
    history.push(`${path}`);
  };

  const goToEditPath = (e) => {
    e.preventDefault();
    history.push(`${path}/edit/${news_id}`);
  };

  const onSubmit = async (payload) => {
    try {
      payload.is_active = payload.is_active ? 1 : 0;
      console.log(payload);
      let label;
      if (news_id) {
        await updateCMSNews(news_id, payload);
        console.log(payload);
        label = 'Chỉnh sửa';
      } else {
        await createCMSNews(payload);
        label = 'Thêm mới';
        methods.reset({
          is_active: 1,
        });
      }
      showToast.success(`${label} thành công!!!`);
    } catch (error) {
      showToast.error(error ? error.message : 'Có lỗi xảy ra!');
    }
  };

  const loadDetail = useCallback(() => {
    if (news_id) {
      getDetailCMSNews(news_id).then((value) => {
        methods.reset({
          ...value,
        });
      });
    }
  }, [news_id]);

  const buttonFooter = useMemo(() => {
    if (isView) {
      return (
        <button type='button' className='bw_btn_outline bw_btn_outline_success' onClick={goToEditPath}>
          Chỉnh sửa
        </button>
      );
    } else if (!disabled && (isAdd || isEdit)) {
      return (
        <button type='submit' className='bw_btn bw_btn_success'>
          <span className='fi fi-rr-check'></span>Hoàn tất {!isAdd ? 'chỉnh sửa' : 'thêm mới'}
        </button>
      );
    } else {
      return '';
    }
  }, [isView, isEdit, isAdd]);

  const buttonClose = useMemo(() => {
    return (
      <button type='button' className='bw_btn_outline' onClick={goToPreviousPath}>
        Đóng
      </button>
    );
  }, []);

  useEffect(loadDetail, [loadDetail]);

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <div className='bw_main_wrapp'>
          <Panel panes={panel} />
          <div className='bw_btn_save bw_btn_group bw_flex bw_justify_content_right bw_align_items_center'>
            {buttonFooter}
            {buttonClose}
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default CMSNewsAdd;
