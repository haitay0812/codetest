import React, { useCallback, useEffect } from 'react';
import BWAccordion from 'components/shared/BWAccordion/index';
import { useFormContext } from 'react-hook-form';
import FormItem from 'components/shared/BWFormControl/FormItem';
import FormInput from 'components/shared/BWFormControl/FormInput';
import { useDispatch, useSelector } from 'react-redux';
import { getOptionsGlobal } from 'actions/global';
import { mapDataOptions4Select } from 'pages/SaleChannelFacebook/utils/html';
import FormSelect from 'components/shared/BWFormControl/FormSelect';
import UploadFile from './UploadFile';

const Information = ({ title, id, disabled }) => {
  const methods = useFormContext();
  const { watch, setValue } = methods;
  const dispatch = useDispatch();

  const { cmsNewsData } = useSelector((state) => state.global);

  const handleChangeNewsTitle = (key, value) => {
    if (key === 'vn') {
      setValue('seo_name', value); // Có thể dùng handleChangeAlias nếu cần
    }
    if (key === 'en') {
      setValue('seo_name_en', value);
    }
  };

  const getOptions1Time = useCallback(() => {
    dispatch(getOptionsGlobal('cmsNews'));
  }, [dispatch]);

  useEffect(getOptions1Time, [getOptions1Time]);

  return (
    <BWAccordion title={title}>
      <div className='bw_row'>
        <div className='bw_col_6'>
          <FormItem label='Tiêu đề' isRequired={true} disabled={disabled}>
            <FormInput
              field='news_title'
              placeholder='Nhập tiêu đề'
              validation={{ required: 'Tiêu đề là bắt buộc' }}
              onBlur={(e) => handleChangeNewsTitle('vn', e.target.value)}
            />
          </FormItem>
        </div>

        <div className='bw_col_6'>
          <FormItem label='Tiêu đề (tiếng anh)' isRequired={false} disabled={disabled}>
            <FormInput
              field='news_title_en'
              placeholder='Nhập tiêu đề (tiếng anh)'
              onBlur={(e) => handleChangeNewsTitle('en', e.target.value)}
            />
          </FormItem>
        </div>

        <div className='bw_col_6'>
          <FormItem label='Danh mục tin tức' isRequired={false} disabled={disabled}>
            <FormSelect field={'news_category_id'} list={mapDataOptions4Select(cmsNewsData)} />
          </FormItem>
        </div>

        <div className='bw_col_6'>
          <FormItem label='Số thứ tự' isRequired={false} disabled={disabled}>
            <FormInput field={'news_number_index'} placeholder='Số thứ tự' />
          </FormItem>
        </div>
      </div>

      <div className='bw_row'>
        <div className='bw_col_6'>
          <FormItem label='Tài liệu' isRequired={false} disabled={disabled}>
            <UploadFile fieldName='attachment_list_vi' />
          </FormItem>
        </div>

        <div className='bw_col_6'>
          <FormItem label='Tài liệu (tiếng anh)' isRequired={false} disabled={disabled}>
            <UploadFile fieldName='attachment_list_en' />
          </FormItem>
        </div>
      </div>
    </BWAccordion>
  );
};

export default Information;
