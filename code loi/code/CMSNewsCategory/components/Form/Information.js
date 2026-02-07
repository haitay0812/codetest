import React, { useEffect, useState } from 'react';
import BWAccordion from 'components/shared/BWAccordion/index';
import { useFormContext } from 'react-hook-form';
import { getBase64, handleChangeAlias } from 'utils/helpers';
import FormItem from 'components/shared/BWFormControl/FormItem';
import FormInput from 'components/shared/BWFormControl/FormInput';
import ErrorMessage from 'components/shared/BWFormControl/ErrorMessage';
import CloseCircleButton from 'components/shared/CloseCircleButton';

const Information = ({ title, disabled }) => {
  const methods = useFormContext();
  const { setValue, watch, register, setError, clearErrors } = methods;
  const [imageInputKey, setImageInputKey] = useState(0);

  useEffect(() => {
    register('image_url');
  }, [register]);

  const handleChangeNewsTitle = (key, value) => {
    if (key === 'vn') {
      setValue('seo_name', handleChangeAlias(value));
    }
    if (key === 'en') {
      setValue('seo_name_en', handleChangeAlias(value));
    }
  };

  const handleFileUpload = async (e) => {
    clearErrors('image_url');
    const file = e.target.files[0];
    if (!file) return;

    if (file.size / 1000 > 5000) {
      setError('image_url', {
        type: 'custom',
        message: 'Dung lượng ảnh vượt quá 5MB',
      });
      return;
    }

    const base64 = await getBase64(file);
    setValue('image_url', base64, { shouldDirty: true });
  };

  const removeImage = () => {
    setValue('image_url', '', { shouldDirty: true });
    clearErrors('image_url');
    setImageInputKey((k) => k + 1);
  };

  return (
    <BWAccordion title={title}>
      <div className='bw_row'>
        <div className='bw_col_6'>
          <FormItem label='Tên danh mục' isRequired disabled={disabled}>
            <FormInput
              field='category_name'
              placeholder='Nhập tiêu đề'
              validation={{ required: 'Tiêu đề là bắt buộc' }}
              onBlur={(e) => handleChangeNewsTitle('vn', e.target.value)}
            />
          </FormItem>
        </div>

        <div className='bw_col_6'>
          <FormItem label='Tên danh mục (tiếng anh)' disabled={disabled}>
            <FormInput
              field='category_name_en'
              placeholder='Nhập tiêu đề (tiếng anh)'
              onBlur={(e) => handleChangeNewsTitle('en', e.target.value)}
            />
          </FormItem>
        </div>
      </div>

      {/* ===== Upload ảnh danh mục ===== */}
      <div className='bw_row'>
        <div className='bw_col_12'>
          <p className='bw_titleS'>Ảnh đại diện danh mục</p>
          <label className='bw_choose_file'>
            <input key={imageInputKey} type='file' accept='image/*' onChange={handleFileUpload} disabled={disabled} />

            {watch('image_url') ? (
              <div style={{ position: 'relative' }}>
                <img
                  src={watch('image_url')}
                  alt=''
                  style={{
                    width: '100%',
                    height: 200,
                    objectFit: 'contain',
                    borderRadius: '0%',
                  }}
                />
                <CloseCircleButton
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    removeImage();
                  }}
                  disabled={disabled}>
                  ×
                </CloseCircleButton>
              </div>
            ) : (
              <span className='fi fi-rr-picture' />
            )}
          </label>

          {methods.formState.errors.image_url && <ErrorMessage message={methods.formState.errors.image_url.message} />}
        </div>
      </div>
    </BWAccordion>
  );
};

export default Information;
