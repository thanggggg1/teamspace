import {
  EReaction,
  Fonts,
  goBack,
  interactManager,
  Reaction,
  styled,
  useMe,
  useTheme,
} from '@true/core';
import {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {View} from 'react-native';
import {IC_OUTLINED_BOOKMARK, IC_OUTLINED_CHECK, Icons} from '@true/asset';
import {AttendeeAvatarList} from '@inside/screens/EventScreen/AttendeeAvatarList';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import {requestReaction} from '@inside/store/updates/function';
import {ETypeUpdate, IReaction} from '@inside/store/updates/type';
import {ReactionModalButton} from '@true/ui';
import {useUpdates} from '@inside/store/updates';
import {FlexCenter} from '@inside/utils/helper';
import {globalStyles} from '@inside/utils/globalStyle';
import {navigateToDetailPostScreen, openDetailEventScreen} from '@inside/utils';
import {requestToggleSaved} from '@inside/store/saved/function';
import {useSavedByQuery} from '@inside/store/saved';
import {navigateToAvatarListBottomSheet} from '@/utils/navigation';

interface ActionPostSectionProps {
  listSeens: number[] | undefined;
  type: string;
  reactions: IReaction[] | undefined;
  isPinned: boolean | undefined;
  id: number | undefined;
}

export const ActionPostSection = memo(function (props: ActionPostSectionProps) {
  const {listSeens, reactions, id, type} = props;
  const dataPost = useUpdates(id || 0);
  const scale_value = useSharedValue(1);
  const me = useMe();
  const theme = useTheme();
  const listSaved = useSavedByQuery('all');

  const isSaved = useMemo(() => {
    return listSaved?.includes(dataPost?.hid || '');
  }, [dataPost?.hid, listSaved]);

  const hid = useMemo(
    () => (dataPost?.attachment ? dataPost?.attachment.hid : dataPost?.hid),
    [dataPost?.attachment, dataPost?.hid],
  );

  const token = useMemo(
    () => (dataPost?.attachment ? dataPost?.attachment.token : dataPost?.token),
    [dataPost?.attachment, dataPost?.token],
  );

  const [myReaction, setMyReaction] = useState<EReaction | string>('');

  // const onPin = useCallback(async () => {
  //   await requestPinnedPost({
  //     id: id || 0,
  //   }).then();
  // }, [id]);

  const onSaved = useCallback(async () => {
    await requestToggleSaved(hid).then();
    return;
  }, [hid]);

  const onNavigateToDetail = useCallback(() => {
    if (
      type == ETypeUpdate.ANNOUNCEMENT ||
      type === ETypeUpdate.UPDATE ||
      type === ETypeUpdate.IDEA ||
      type === ETypeUpdate.TOPIC ||
      type === ETypeUpdate.POLL
    ) {
      navigateToDetailPostScreen({
        id: id || 0,
      });
      return;
    }
    if (type === ETypeUpdate.EVENT) {
      openDetailEventScreen({
        id: dataPost?.attachment.id,
      });
      return;
    }
    if (dataPost?.attachment) {
      navigateToDetailPostScreen({
        id: dataPost?.attachment.id || 0,
      });
      return;
    }
    return;
  }, [dataPost?.attachment, id, type]);

  useEffect(() => {
    reactions?.map((item, _) => {
      if (item.user_id == me?.id) {
        // @ts-ignore
        setMyReaction(item?.reaction);
        return;
      }
      return;
    });
  }, [me?.id, reactions]);

  const onReaction = useCallback(
    async (params: {hid: string; token: string; reaction: string}) => {
      setMyReaction(params.reaction);
      scale_value.value = withSequence(withTiming(1.2), withTiming(1));
      interactManager(() => {
        requestReaction(params).then();
      }, 150);
    },
    [scale_value],
  );

  const useIconStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: scale_value.value,
        },
      ],
    };
  });

  const onSeenPress = useCallback(() => {
    navigateToAvatarListBottomSheet({data: listSeens as any[]});
  }, [listSeens]);

  return (
    <SContainer>
      <SContentContainer>
        <SReactionModalButton
          params={{
            hid: hid,
            token: token,
          }}
          requestFn={onReaction}>
          <SIcon>
            {myReaction === '' ? (
              <SActionIconDefault source={Icons.Outlined.HAND_THUMB_UP} />
            ) : (
              <SActionIcon
                source={Reaction.getReactionImage(myReaction)}
                style={[useIconStyle]}
              />
            )}
          </SIcon>
          <STextItemReaction
            // @ts-ignore
            color={
              myReaction !== ''
                ? Reaction.getReactionColor(myReaction)
                : theme.neutral2
            }
            style={[useIconStyle]}>
            {myReaction !== '' ? Reaction.getReactionText(myReaction) : 'Like'}
          </STextItemReaction>
        </SReactionModalButton>
        <SItemView onPress={onNavigateToDetail}>
          <SIcon>
            <SActionIconDefault
              source={Icons.Outlined.CHAT_BUBBLE_OVAL_LEFT_ELLIPSIS}
            />
          </SIcon>
          <STextItem>Comment</STextItem>
        </SItemView>
        <SItemView onPress={onSaved}>
          <SIcon>
            {isSaved ? (
              <SActionIconDefault source={Icons.Filled.BOOKMARK} />
            ) : (
              <SActionIconDefault source={Icons.Outlined.BOOKMARK} />
            )}
          </SIcon>
          <STextItem>Save</STextItem>
        </SItemView>
        {/*<SItemView onPress={onPin}>*/}
        {/*  <SIcon>*/}
        {/*    <SPinnedIcon*/}
        {/*      source={isPinned ? IC_FILLED_PUSH_PIN : IC_OUTLINED_PUSH_PIN}*/}
        {/*      isActive={isPinned}*/}
        {/*    />*/}
        {/*  </SIcon>*/}
        {/*  <STextItem isActive={isPinned}>*/}
        {/*    {isPinned ? `Pinned` : `Pin`}*/}
        {/*  </STextItem>*/}
        {/*</SItemView>*/}
      </SContentContainer>
      {listSeens && listSeens?.length > 0 ? (
        <SRowSeens onPress={onSeenPress}>
          <View style={globalStyles.ml4}>
            <AttendeeAvatarList size={20} ids={listSeens} maxUsers={3} />
          </View>
          <STextDivider />
          <FlexCenter>
            <SGreenText>Seen by {listSeens?.length} </SGreenText>
            <STickIcon source={IC_OUTLINED_CHECK} />
          </FlexCenter>
        </SRowSeens>
      ) : null}
    </SContainer>
  );
});

const SContainer = styled.View`
  background-color: white;
  padding: 0 16px;
`;
const SContentContainer = styled.View`
  background-color: white;
  flex-direction: row;
  align-items: center;
  border-bottom-width: 1px;
  border-top-width: 1px;
  border-bottom-color: #ebebeb;
  border-top-color: #ebebeb;
  padding: 12px 0;
`;
const SItemView = styled.TouchableOpacity`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;
const SReactionModalButton = styled(ReactionModalButton)`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;
const SIcon = styled.View`
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
  margin-right: 4px;
`;
const STextItem = styled.Text<{isActive?: boolean}>`
  font-family: ${Fonts.Medium};
  font-size: 14px;
  line-height: 20px;
  color: ${p => (p.isActive ? p.theme.primaryColor : p.theme.neutral2)};
`;
const STextItemReaction = styled(Animated.Text)<{color: string}>`
  font-family: ${Fonts.Medium};
  font-size: 14px;
  line-height: 20px;
  color: ${p => p.color};
`;
const SText = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: #666666;
`;
const SRowSeens = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: 8px 0;
`;
const STextDivider = styled.View`
  width: 1px;
  height: 8px;
  margin-left: 16px;
  margin-right: 8px;
  background: ${p => p.theme.neutral5};
`;
const SGreenText = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: #05944f;
`;
const SActionIcon = styled(Animated.Image)`
  width: 20px;
  height: 20px;
`;

const SActionIconDefault = styled(Animated.Image)`
  width: 20px;
  height: 20px;
  tint-color: ${p => p.theme.neutral2};
`;

const SPinnedIcon = styled.Image<{isActive: boolean | undefined}>`
  width: 20px;
  height: 20px;
  tint-color: ${p => (p.isActive ? p.theme.primaryColor : '#666666')};
`;
const STickIcon = styled.Image`
  width: 12px;
  height: 12px;
  tint-color: #05944f;
`;
