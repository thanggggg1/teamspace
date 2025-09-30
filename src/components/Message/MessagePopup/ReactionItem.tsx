import React, {ComponentType, memo, useMemo} from 'react';
import {styled, useAutoToastError, Reaction, EReaction} from '@true/core';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {ReactionEnum} from '@/utils/enum/MessageEnum';
import {getMessages} from '@/store/messages';
import {getMe, goBack, styledValue, useAsyncFn} from '@true/core';
import {reactMessage} from '@/store/messages/functions';
import fakeMessage from '@/components/Message/mock';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';
import {setAnimatedReaction} from '@/components/Message/components/MyAnimationReaction';
import {trigger} from 'react-native-haptic-feedback';

const ReactionImage = styled.Image`
  width: 36px;
  height: 36px;
`;

const ReactionItem = memo(
  ({reaction, messageId}: {reaction: ReactionEnum; messageId: string}) => {
    const message = getMessages(messageId) || fakeMessage;

    const me = getMe();

    const [{error}, onPress] = useAsyncFn(async () => {
      dimsissBottomSheet();
      setAnimatedReaction(reaction as any);
      trigger('impactLight');
      await reactMessage({
        message,
        reaction,
      });
    }, [message, reaction]);

    const active = useMemo(() => {
      return !!(
        me &&
        message?.reactions?.find(
          item => item.user_id === me?.id && item.reaction === reaction,
        )
      );
    }, [me, message?.reactions]);

    useAutoToastError(error);

    return (
      <TouchableOpacity onPress={onPress}>
        <ReactionImage
          // @ts-ignore
          source={Reaction.getReactionImage(reaction)}
          resizeMode={'contain'}
        />
        <ViewPoint activeItem={active} />
      </TouchableOpacity>
    );
  },
);

export default ReactionItem;

const ViewPoint = styled.View<{activeItem: boolean}>`
  width: 4px;
  height: 4px;
  border-radius: 4px;
  background-color: ${p =>
    p.activeItem ? styledValue.primaryColor : 'transparent'};
  align-self: center;
  margin-top: 4px;
`;
const styles = StyleSheet.create({
  iconSize: {
    width: 36,
    height: 36,
  },
});
