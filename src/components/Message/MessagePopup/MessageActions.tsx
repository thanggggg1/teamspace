import React, {memo} from 'react';
import Pin from './Actions/Pin';
import Reply from './Actions/Reply';
import Copy from './Actions/Copy';
import Forward from './Actions/Forward';
import Delete from './Actions/Delete';
import Save from './Actions/Save';
import Share from './Actions/Share';
import Retry from './Actions/Retry';
import {CommentMessage} from './Actions/Comment';
import {View} from 'react-native';
import {Fonts, styledValue, translate, styled} from '@true/core';
import {getMessages} from '@/store/messages';
import {ActionCreate} from '@/components/Message/MessagePopup/Actions/ActionCreate';
import Download from '@/components/Message/MessagePopup/Actions/Download';
import {CreateRemind} from '@/components/Message/MessagePopup/Actions/CreateRemind';

const TitleRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  padding-bottom: 12px;
`;

const TitleSetting = styled.Text`
  font-size: 12px;
  color: ${p => p.theme.neutral3};
  font-family: ${Fonts.SemiBold};
  text-transform: uppercase;
  margin-right: 12px;
`;

const DividerFill = styled.View`
  flex: 1;
  height: 1px;
  background-color: ${styledValue.neutral3};
`;

const ViewPd = styled.View`
  padding: 12px 6px;
  flex-direction: row;
  flex-wrap: wrap;
  //margin-top: 8px;
`;

export const MessageActions = memo(function MessageActions({
  messageId,
}: {
  messageId: string;
}) {
  const message = getMessages(messageId);

  if (!message) {
    return null;
  }

  return (
    <View
      style={{
        flex: 1,
      }}>
      {/*<ActionCreate message={message} />*/}
      <ViewPd>
        <View style={{height: 56 + 8, backgroundColor: 'red'}} />
        <Retry message={message} />
        <Reply message={message} />
        <Forward message={message} />
        <Copy message={message} />
        <CommentMessage message={message} />
        <Download message={message} />

        {/*<TitleRow>*/}
        {/*  <TitleSetting>{translate('More options')}</TitleSetting>*/}
        {/*  <DividerFill />*/}
        {/*</TitleRow>*/}
        {/*<Divider style={BaseStyles.mt6}/>*/}
        <Share message={message} />
        <Pin message={message} />
        <Save message={message} />
        {/*<CreateRemind message={message} />*/}
        <Delete message={message} />
      </ViewPd>
    </View>
  );
});

export default MessageActions;
