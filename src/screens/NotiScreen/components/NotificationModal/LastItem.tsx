import React, {memo} from 'react';
import {INotificationLast} from '@/store/notifications/types';
import {styled} from '@true/core';
import HTML from 'react-native-render-html';
import moment from 'moment';
import {RelativeTime} from '@/components/RelativeTime';

const Wrapper = styled.View`
  padding: 4px 0;
  border-top-width: 1px;
  border-top-color: ${p => p.theme.neutral5};
`;

const LastItemText = styled(HTML).attrs(p => ({
  tagsStyles: {
    p: {fontSize: 14, color: p.theme.neutral2},
  },
}))``;

const CreatedText = styled.Text`
  margin-top: 4px;
  color: ${p => p.theme.primaryColor};
  font-size: 12px;
`;

const LastItem = memo(function LastItem({last}: {last: INotificationLast}) {
  return (
    <Wrapper>
      <LastItemText source={{html: `<p>${last?.title}</p>`}} />
      <CreatedText>
        <RelativeTime time={moment(last?.since)} />
      </CreatedText>
    </Wrapper>
  );
});

export default LastItem;
