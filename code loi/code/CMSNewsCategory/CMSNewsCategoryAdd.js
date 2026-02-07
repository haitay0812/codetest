import React, { useCallback, useMemo, useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import CategoryInformationTab from './components/Tab/InformationTab';
import Panel from 'components/shared/Panel/index';
import { showToast } from 'utils/helpers';
import {
  createCMSNewsCategory,
  updateCMSNewsCategory,
  getDetailCMSNewsCategory,
} from './helpers/call-api';
import { useHistory, useLocation, useParams } from 'react-router-dom';
import { urlToList } from 'utils';
import { useAuth } from 'context/AuthProvider';
import { defaultValues } from '../CMSNewsCategory/helpers/const';
import NewsSeoTab from './components/Tab/SeoTab';

const CMSNewsCategoryAdd = (isEdit = true) => {
  const methods = useForm({ defaultValues: defaultValues });
  const { user: userEnt } = useAuth();
  const { id: category_id } = useParams();
  let disabled = false;
  if (methods.watch('is_system') === 1 && userEnt?.user_name !== 'administrator' && category_id) {
    disabled = true;
  }
  const panel = [
    {
      key: 'NEWS',
      label: 'Thông tin danh mục',
      component: CategoryInformationTab,
      disabled: !methods.watch('is_can_edit') ? true : !isEdit,
    },
    {
      key: 'SEO',
      label: 'Thông tin SEO',
      component: NewsSeoTab,
      disabled: !methods.watch('is_can_edit') ? true : !isEdit,
    },
  ];
  //4/2/2026
  const test = methods.watch('created_user');
  console.log(test);
  //---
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
    history.push(`${path}/edit/${category_id}`);
  };

  const onSubmit = async (payload) => {
    try {
      payload.is_active = payload.is_active ? 1 : 0;
      let label;
      if (category_id) {
        await updateCMSNewsCategory(category_id, payload);
        label = 'Chỉnh sửa';
      } else {
        await createCMSNewsCategory(payload);
        console.log(payload);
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
    if (category_id) {
      getDetailCMSNewsCategory(category_id).then((value) => {
        methods.reset({
          ...value,
        });
        console.log(value);
      });
    }
  }, [category_id]);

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

export default CMSNewsCategoryAdd;
