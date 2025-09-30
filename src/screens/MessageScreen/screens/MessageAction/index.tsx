import React, {memo, useCallback} from 'react';
import {BottomSheetView, useBottomSheetNavigator} from '@true/ui';
import {goBack, styled, styledValue, useNavigationParams} from '@true/core';
import MessageActions from '@/components/Message/MessagePopup/MessageActions';
import {ReactionPopup} from '@/components/Message/MessagePopup/ReactionPopup';
import {MessageContainer} from '@/components/Message/MessageContent';
import {Dimensions, TouchableOpacity, View} from 'react-native';
import {useMessages} from '@/store/messages';
import {ChatMessagePosition} from '@/global';
import Animated from 'react-native-reanimated';

const ContainerView = styled.View`
  padding-top: 8px;
  background-color: ${styledValue.backgroundColor};
  border-radius: 60px;
  margin-top: 8px;
  width: 100%;
`;
const SContainerView = styled.View`
  background-color: ${styledValue.backgroundColor};
  border-radius: 12px;
  margin-top: 8px;
`;
const SBottomSheetView = styled(BottomSheetView)`
  margin: 0 12px;
`;

export interface MessageActionBottomSheetParams {
  messageId: string;
  name: string;
  children?: JSX.Element;
}

export const MessageActionScreen = memo(function () {
  const {messageId} = useNavigationParams<MessageActionBottomSheetParams>();
  // const {onViewLayout} = useBottomSheetNavigator();

  return (
    // <SBottomSheetView onLayout={onViewLayout('MessageActionModal')}>
    <Comp id={messageId} />
    // </SBottomSheetView>
  );
});

const Comp = memo(({id}: {id: string}) => {
  const message = useMessages(id);
  const onPress = useCallback(() => {
    goBack();
  }, []);

  return (
    <SContainer>
      {/*<TouchableOpacity activeOpacity={1} onPress={onPress}>*/}
      {/*  <SView pointerEvents={'none'} pos={message?.position}>*/}
      {/*    <MessageContainer message={message} hideReactions={true} />*/}
      {/*  </SView>*/}
      {/*</TouchableOpacity>*/}
      <ContainerView>
        <ReactionPopup messageId={id} />
      </ContainerView>
      <SContainerView>
        <MessageActions messageId={id} />
      </SContainerView>
    </SContainer>
  );
});

const SContainer = styled.View<{pos?: ChatMessagePosition}>`
  //overflow: scroll;
  width: ${Dimensions.get('window').width * 0.9}px;
`;
