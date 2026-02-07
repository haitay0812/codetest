import React, { useState } from 'react';
import { useAuth } from 'context/AuthProvider';
import { useFormContext } from 'react-hook-form';
import { Progress } from 'antd';
import { showConfirmModal } from 'actions/global';
import { useDispatch } from 'react-redux';
import { cdnPath, getExtension } from 'utils/index';
import { uploadDocumentsFile, deleteFile } from '../../helpers/call-api.js';
import { showToast } from 'utils/helpers';
import styled from 'styled-components';

const UploadButton = styled.label`
  width: fit-content;
  height: fix-content;
  height: 40px;
  padding: 10px;
  transition: all 0.3s;
  :hover {
    background-color: #ccc;
  }
`;

const UploadFile = ({ disabled, onRefesh, onUploadProgress, title, fieldName = 'attachment_list' }) => {
  const methods = useFormContext();
  const { watch, setValue } = methods;

  const handleRemoveFile = (idx, e) => {
    e.preventDefault();
    if (!disabled) {
      let _files = watch(fieldName); // <-- dùng fieldName
      const file = _files[idx];
      if (file) {
        // confirm xóa file
      } else {
        _files.splice(idx, 1);
        setValue(fieldName, _files || []); // <-- dùng fieldName
      }
    }
  };

  const handleUploadFile = async (e) => {
    const files = Object.values(e.target.files);
    const file = files[0];
    let uploadedFile = null;
    await uploadDocumentsFile(file, onUploadProgress)
      .then((response) => {
        uploadedFile = { ...response, file_name: file.name, file_size: file.size, file_mime: file.type };
      })
      .catch((error) => {
        showToast.error(error.message || 'Có lỗi xảy ra !');
      });

    if (uploadedFile) {
      setValue(fieldName, [uploadedFile]); // <-- dùng fieldName
    }
  };

  return (
    <div>
      <UploadButton className='bw_choose_image_banner'>
        <input field={fieldName} onChange={handleUploadFile} type='file' multiple disabled={disabled} />
        <span style={{ color: '#333', fontSize: '1rem' }}>
          <i className='fi fi-rr-upload' /> Thêm mới tập tin
        </span>
      </UploadButton>
      {watch(fieldName)?.map((item, idx) => (
        <div key={idx}>
          <a target='_blank' href={cdnPath(item?.attachment_path)}>
            {item?.attachment_name}
          </a>
          <span onClick={(e) => handleRemoveFile(idx, e)}>
            <i className='fi fi-rr-trash' />
          </span>
        </div>
      ))}
    </div>
  );
};

export default UploadFile;
