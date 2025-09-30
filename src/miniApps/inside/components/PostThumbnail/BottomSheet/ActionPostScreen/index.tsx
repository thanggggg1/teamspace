import {BottomSheetView, useBottomSheetNavigator} from '@true/ui';
import React, {memo, useCallback} from 'react';
import {ImageSourcePropType} from 'react-native';
import {useActiveUpdate} from '@inside/zustand/activeUpdate';
import {
  navigateToCreateEvent,
  navigateToCreatePollScreen,
  navigateToCreatePostScreen,
  navigateToCreateStyledUpdateScreen,
  navigateToCreateTopicScreen,
} from '@inside/utils';
import {Fonts, getMe, goBack, styled} from '@true/core';
import {IC_FILLED_BOOKMARK, Icons} from '@true/asset';
import {
  requestPinnedPost,
  requestRemovePost,
} from '@inside/store/updates/function';
import {getUpdates} from '@inside/store/updates';
import {requestToggleSaved} from '@inside/store/saved/function';
import {ETypeUpdate} from '@inside/store/updates/type';

interface ItemActionProps {
  text: string;
  image: ImageSourcePropType;
  onPress: () => void;
  highlight?: boolean;
}

const ItemAction = memo(function (props: ItemActionProps) {
  const {text, image, onPress, highlight} = props;
  return (
    <SItemWrapper onPress={onPress}>
      <SIcon>
        <SImage source={image} highlight={highlight} />
      </SIcon>
      <STextView>
        <SText highlight={highlight}>{text}</SText>
      </STextView>
    </SItemWrapper>
  );
});

export const ActionPostScreen = memo(function () {
  const {type, id, user_id, hid} = useActiveUpdate();
  const myId = getMe()?.id;
  const {onViewLayout} = useBottomSheetNavigator();
  const onNavigateToEditScreen = useCallback(() => {
    const update = getUpdates(id);
    if (type === ETypeUpdate.EVENT) {
      navigateToCreateEvent({
        id: id,
      });
    } else if (type === ETypeUpdate.POLL) {
      navigateToCreatePollScreen({
        id: id,
      });
    } else if (type === ETypeUpdate.TOPIC) {
      navigateToCreateTopicScreen({
        id: update?.attachment.id,
      });
    } else if (type === ETypeUpdate.STYLED) {
      navigateToCreateStyledUpdateScreen({
        id: id,
      });
    } else {
      navigateToCreatePostScreen({
        // @ts-ignore
        type: type || ETypeUpdate.TOPIC,
        id: id,
      });
    }
    // goBack();
    return;
  }, [type, id]);

  const onSaved = useCallback(async () => {
    await requestToggleSaved(hid || '').then();
    goBack();
    return;
  }, [hid]);

  const onPin = useCallback(async () => {
    await requestPinnedPost({
      id: id || 0,
    }).then();
    goBack();
    return;
  }, [id]);

  const onRemove = useCallback(async () => {
    await requestRemovePost({
      id: id,
      metatype: type || 'update',
    });
    goBack();
    return;
  }, [id, type]);

  return (
    <BottomSheetView onLayout={onViewLayout('headers')}>
      <SContainer>
        <ItemAction
          image={IC_FILLED_BOOKMARK}
          text={'Save update'}
          onPress={onSaved}
        />
        {myId === user_id ? (
          <ItemAction
            image={Icons.Filled.UNDERLINE_PENCIL}
            text={'Edit update'}
            onPress={onNavigateToEditScreen}
          />
        ) : null}
        <ItemAction
          image={Icons.Filled.PIN}
          text={'Pin update'}
          onPress={onPin}
        />
        <ItemAction
          image={Icons.Filled.TRASH}
          text={'Remove update'}
          onPress={onRemove}
          highlight
        />
      </SContainer>
    </BottomSheetView>
  );
});
const SContainer = styled.View`
  width: 100%;
  padding: 0 16px;
  margin-top: 16px;
`;
const SItemWrapper = styled.TouchableOpacity`
  flex-direction: row;
  align-items: flex-start;
  margin-bottom: 16px;
`;
const STextView = styled.View`
  flex: 1;
  padding-bottom: 16px;
  border-bottom-width: 1px;
  border-bottom-color: #ebebeb;
`;
const SIcon = styled.View`
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
`;
const SImage = styled.Image<{highlight?: boolean}>`
  width: 24px;
  height: 24px;
  tint-color: ${p => (p.highlight ? p.theme.red1 : p.theme.neutral1)};
`;
const SText = styled.Text<{highlight?: boolean}>`
  font-family: ${Fonts.Regular};
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: ${p => (p.highlight ? p.theme.red1 : p.theme.neutral1)};
`;
