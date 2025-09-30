import {Fonts, styled} from '@true/core';
import {memo, useCallback} from 'react';
import {
  navigateToCreateEvent,
  navigateToCreatePollScreen,
  navigateToCreatePostScreen,
  navigateToCreateStyledUpdateScreen,
  navigateToCreateTopicScreen,
} from '@inside/utils';
import {ERowLeftType, UIRow} from '@true/ui';

interface TypePostThumbnailProps {
  icon: any;
  text: string;
  type: string;
}

export const TypePostThumbnail = memo(function (props: TypePostThumbnailProps) {
  const {icon, text, type} = props;
  const _onPress = useCallback(() => {
    if (
      type === 'update' ||
      type === 'welcome' ||
      type === 'idea' ||
      type === 'announcement'
    ) {
      navigateToCreatePostScreen({
        type: type,
      });
    }
    if (type === 'styled') {
      navigateToCreateStyledUpdateScreen({});
    }
    if (type === 'events') {
      navigateToCreateEvent({
        id: -1,
      });
    }
    if (type === 'polls') {
      navigateToCreatePollScreen({
        id: -1,
      });
    }
    if (type === 'topics') {
      navigateToCreateTopicScreen({
        id: -1,
      });
    }
    return;
  }, [type]);
  return (
    <SContainer onPress={_onPress}>
      <StyledUIRow
        leftCompProps={{
          type: ERowLeftType.ICON,
          source: icon,
        }}
        title={text}
      />
    </SContainer>
  );
});
const SContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items: flex-start;
  padding: 16px 16px 0 16px;
`;
const StyledUIRow = styled(UIRow)`
  border-bottom-width: 1px;
  border-bottom-color: ${p => p.theme.neutral5};
  padding: 12px 0;
`;
