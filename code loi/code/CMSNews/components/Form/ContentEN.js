import BWAccordion from 'components/shared/BWAccordion/index';
import FormEditorQuill from 'components/shared/BWFormControl/FormEditorQuill';
import React from 'react';

const ContentEN = ({ disabled, title, id }) => {
  return (
    <BWAccordion title={title} id={id} isRequired>
      <FormEditorQuill
        field='content_en'
        disabled={disabled}
        validation={{
          required: 'Nội dung (tiếng anh) là bắt buộc',
        }}
      />
    </BWAccordion>
  );
};

export default ContentEN;
