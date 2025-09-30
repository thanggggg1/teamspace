import React, {ComponentType, memo, useMemo} from 'react';
import {EReaction, IReaction, Reaction, styled} from '@true/core';
import {ViewStyle} from 'react-native';
import {BottomSheetFlatList} from '@gorhom/bottom-sheet';
import FastImage from 'react-native-fast-image';
import {DynamicUserRow} from '@/components/DynamicUserRow/DynamicUserRow';
import {ListRenderItem} from '@react-native/virtualized-lists/Lists/VirtualizedList';

const StyledWrapper = styled(BottomSheetFlatList)`
  background-color: ${props => props.theme.backgroundColor};
  padding-left: 8px;
`;

const ReactionImage = styled(FastImage)`
  align-content: flex-end;
  border-radius: 0;
  width: 30px;
  height: 30px;
` as ComponentType<{as: ComponentType<any>; width: number; height: number}>;

const UserRow = memo(function UserRow({user_id, reaction}: IReaction) {
  return (
    <DynamicUserRow
      userId={user_id}
      rightContent={
        //@ts-ignore
        <ReactionImage source={Reaction.getReactionImage(reaction)} />
      }
    />
  );
});

const renderItem: ListRenderItem<IReaction> = ({item}) => {
  return <UserRow reaction={item.reaction} user_id={item.user_id} />;
};

const keyExtractor = (item: any) => item.user_id;

const UserList = memo(function UserList(props: {
  activeReaction: EReaction | '';
  reactions: IReaction[];
  contentContainerStyle?: ViewStyle;
}) {
  const {activeReaction, contentContainerStyle, reactions, ...restProps} =
    props;
  const data = useMemo(() => {
    const output = reactions || [];

    if (!activeReaction) return output;

    return output.filter(reaction => reaction.reaction === activeReaction);
  }, [activeReaction, reactions]);

  return (
    <StyledWrapper
      contentContainerStyle={contentContainerStyle}
      data={data}
      renderItem={renderItem as any}
      keyExtractor={keyExtractor}
      {...restProps}
    />
  );
});

export default UserList;
