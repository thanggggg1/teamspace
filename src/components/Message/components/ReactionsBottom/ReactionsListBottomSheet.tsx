import React, {memo, useEffect, useMemo, useState} from 'react';
import UserList from './UserList';
import TopBar from './TopBar';
import {Keyboard} from 'react-native';
import {getBottomSpace} from 'react-native-iphone-x-helper';
import {useInteractionManager} from '@react-native-community/hooks';
import {EReaction, IReaction, styled, useNavigationParams} from '@true/core';

const Container = styled.View`
  flex: 1;
  background-color: ${props => props.theme.backgroundColor};
  padding-top: 24px;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
`;

export interface ReactionsListBottomSheetProps {
  reactions: IReaction[];
}
export const ReactionsListBottomSheet = memo(
  function ReactionsListBottomSheet() {
    const {reactions} =
      useNavigationParams<ReactionsListBottomSheetProps>() || {};
    const isMounted = useInteractionManager();

    const [activeReaction, setActiveReaction] = useState<EReaction | ''>('');

    useEffect(() => {
      Keyboard.dismiss();
    }, []);

    useEffect(() => {
      setActiveReaction('');
    }, []);

    const contentContainerStyle = useMemo(() => {
      return {paddingBottom: getBottomSpace()};
    }, []);

    return (
      <Container>
        <TopBar
          setActiveReaction={setActiveReaction}
          activeReaction={activeReaction}
          reactions={reactions}
        />
        {isMounted ? (
          <UserList
            reactions={reactions}
            activeReaction={activeReaction}
            contentContainerStyle={contentContainerStyle}
          />
        ) : null}
      </Container>
    );
  },
);
export default ReactionsListBottomSheet;
