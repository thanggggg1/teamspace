import React, {memo, useMemo} from 'react';
import {ChatMessagePosition} from '@/global';
import {EReaction, Fonts, getMe, Reaction, styled, translate} from '@true/core';
import {useMessages} from '@/store/messages';
import MessageContent from '@/components/Message/MessageContent';
import {ReactionModalButton, UIButton} from '@true/ui';
import {ReactionEnum} from '@/utils/enum/MessageEnum';
import FastImage from 'react-native-fast-image';
import {Icons} from '@true/asset';
import {View} from 'react-native';
import {openReactionList} from '@/utils/navigation';
import {reactMessage} from '@/store/messages/functions';
import {CommentInputRef} from '@true/ui/src/components/Comment/CommentInput';
import {SPinButton} from '@/screens/MessageScreen/screens/CommentScreen/SPinButton';
import {SSaveButton} from '@/screens/MessageScreen/screens/CommentScreen/SSaveButton';

const Container = styled.View`
  width: 100%;
  padding-top: 12px;
`;

const HeaderView = styled.View`
  height: 40px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  //border-top-width: 1px;
  border-color: ${p => p.theme.neutral5};
  margin-top: 12px;
  padding-left: 16px;
`;

const TextReplies = styled.Text`
  font-size: 14px;
  color: ${p => p.theme.neutral1};
  text-transform: uppercase;
  font-family: ${Fonts.Bold};
`;

const RowIcons = styled.View`
  flex: 1;
  align-items: center;
  flex-direction: row;
  justify-content: flex-end;
`;

interface Props {
  messageId: string;
}

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export const HeaderMessage = memo(function HeaderMessage({messageId}: Props) {
  const message = useMessages(messageId);

  const reactionData = useMemo(() => {
    let data: {
      reactions: EReaction[];
      text: string;
      myReaction: EReaction | null;
    } = {
      reactions: [],
      text: '',
      myReaction: null,
    };
    let isIncludeMe = false;

    if (!message?.reactions) return data;

    for (let index = 0; index < message.reactions.length; index++) {
      const reaction = message.reactions[index];

      if (data.reactions.indexOf(reaction.reaction) === -1) {
        data.reactions.push(reaction.reaction);
      }

      if (getMe()?.id == reaction.user_id) {
        isIncludeMe = true;
        data.myReaction = reaction.reaction;
      }
    }

    if (isIncludeMe) {
      const other =
        message.reactions.length - 1 > 0
          ? ' and ' + (message.reactions.length - 1) + ' others'
          : '';
      data.text = 'You' + other;
    } else {
      data.text = (message.reactions.length || '') + '';
    }

    return data;
  }, [message?.reactions]);

  return (
    <Container>
      <MessageContent
        message={message}
        position={ChatMessagePosition.LEFT}
        hideInfo={true}
      />
      <SView1>
        <SReactionView
          hitSlop={12}
          onPress={() => {
            openReactionList({reactions: message?.reactions || []});
          }}>
          {reactionData.reactions
            .slice(
              reactionData.reactions.length - 3,
              reactionData.reactions.length,
            )
            .map((item, index) => {
              return (
                <SReactionImage
                  index={index}
                  source={Reaction.getReactionImage(item)}
                />
              );
            })}
          <View style={{width: 6}} />
          <SCommentText>{reactionData.text}</SCommentText>
        </SReactionView>
        <SCommentView>
          <SCommentText>{message?.stats?.comments || 0} comments</SCommentText>
        </SCommentView>
      </SView1>
      <SView2>
        <SLikeButton
          myReaction={reactionData.myReaction}
          params={{
            message: message,
          }}
          requestFn={reactMessage}
        />
        <SActionButton
          source={Icons.Outlined.CHAT_BUBBLE_OVAL_LEFT_ELLIPSIS}
          title={'Comment'}
          onPress={() => CommentInputRef.current?.focus()}
        />
        <SPinButton messageId={messageId} />
        <SSaveButton messageId={messageId} />
      </SView2>

      <HeaderView>
        <TextReplies>
          {translate(`Comments (${message?.stats?.comments || 0})`)}
        </TextReplies>
        <RowIcons></RowIcons>
      </HeaderView>
    </Container>
  );
});

const SView1 = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding: 8px 16px;
`;
const SReactionView = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  //background-color: #15528a;
`;
const SCommentView = styled.View``;
const SView2 = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding: 4px 0;
  margin: 0 16px;
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-color: ${p => p.theme.neutral6};
`;

const SLikeButton = styled(ReactionModalButton).attrs<{
  myReaction: ReactionEnum | null;
}>(p => ({
  title: p.myReaction ? Reaction.getReactionText(p.myReaction) : 'Like',
  source: p.myReaction
    ? Reaction.getReactionImage(p.myReaction)
    : Icons.Outlined.HAND_THUMB_UP,
  noWait: true,
  textStyle: {
    fontFamily: p.myReaction ? Fonts.Medium : Fonts.Regular,
    color: p.myReaction
      ? Reaction.getReactionColor(p.myReaction)
      : p.theme.neutral2,
    fontSize: 14,
  },
  imageSize: 21,
  imageStyle: {
    tintColor: p.myReaction ? undefined : p.theme.neutral2,
    marginRight: 4,
  },
}))<{myReaction: EReaction | null}>`
  padding: 6px 8px;
  width: 23.33%;
`;

export const SActionButton = styled(UIButton).attrs(p => ({
  textStyle: {
    color: p.theme.neutral2,
    fontSize: 14,
  },
  imageSize: 20,
  imageStyle: {
    tintColor: p.theme.neutral2,
    marginRight: 4,
  },
}))`
  padding: 6px 8px;
  width: 30%;
`;
const SReactionImage = styled(FastImage)<{index: number}>`
  height: 16px;
  width: 16px;
  margin-right: -2px;
`;
const SCommentText = styled.Text`
  color: ${p => p.theme.neutral2};
  font-size: 14px;
`;
