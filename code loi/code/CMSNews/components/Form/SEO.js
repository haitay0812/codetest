import React from 'react';
import BWAccordion from 'components/shared/BWAccordion/index';
import FormItem from 'components/shared/BWFormControl/FormItem';
import FormInput from 'components/shared/BWFormControl/FormInput';
import FormTextArea from 'components/shared/BWFormControl/FormTextArea';
const SEO = ({ title, id, disabled }) => {
  return (
    <BWAccordion title={title}>
      <div className='bw_row'>
        <div className='bw_col_6'>
          <FormItem label='Tên SEO' isRequired={false} disabled={disabled}>
            <FormInput field='seo_name' placeholder='Nhập Tên SEO' />
          </FormItem>
        </div>
        <div className='bw_col_6'>
          <FormItem label='Meta title' isRequired={false} disabled={disabled}>
            <FormInput field='meta_title' placeholder='Nhập Meta title' />
          </FormItem>
        </div>
        <div className='bw_col_12'>
          <FormItem label='Meta keyword' isRequired={false} disabled={disabled}>
            <FormInput field='meta_key_words' placeholder='Nhập Meta keyword' />
          </FormItem>
        </div>
        <div className='bw_col_12'>
          <FormItem label='Meta description' isRequired={true} disabled={disabled}>
            <FormTextArea type='text' field='meta_description' placeholder='Nhập Meta description' />
          </FormItem>
        </div>
        <div className='bw_col_6'>
          <FormItem label='Tên SEO (tiếng anh)' isRequired={false} disabled={disabled}>
            <FormInput field='seo_name_en' placeholder='Nhập Tên SEO (tiếng anh)' />
          </FormItem>
        </div>
        <div className='bw_col_6'>
          <FormItem label='Meta title (tiếng anh)' isRequired={false} disabled={disabled}>
            <FormInput field='meta_key_words_en' placeholder='Nhập Meta title' />
          </FormItem>
        </div>
        <div className='bw_col_12'>
          <FormItem label='Meta keyword (tiếng anh)' isRequired={false} disabled={disabled}>
            <FormInput field='meta_key_words_en' placeholder='Nhập Meta keyword (tiếng anh)' />
          </FormItem>
        </div>
        <div className='bw_col_12'>
          <FormItem label='Meta description (tiếng anh)' isRequired={true} disabled={disabled}>
            <FormTextArea type='text' field='meta_description_en' placeholder='Nhập Meta description (tiếng anh)' />
          </FormItem>
        </div>
      </div>
    </BWAccordion>
  );
};

export default SEO;
