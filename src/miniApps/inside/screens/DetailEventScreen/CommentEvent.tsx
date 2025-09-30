import {Fonts, styled} from '@true/core';
import React, {memo} from 'react';
import {View} from 'react-native';
import {globalStyles} from '@inside/utils/globalStyle';
import {Comment, CommentPreview, UIText} from '@true/ui';

export const CommentEvent = memo(function ({}: {}) {
  return (
    <SWrapper>
      <STitle>Comments</STitle>
      <CommentPreview.List maxNum={3} />
    </SWrapper>
  );
});

const STitle = styled(UIText.HeaderMedium)`
  padding: 0 16px;
  margin-top: 8px;
`;

const SWrapper = styled.View`
  background-color: white;
  margin-top: 8px;
  padding-bottom: 8px;
`;
