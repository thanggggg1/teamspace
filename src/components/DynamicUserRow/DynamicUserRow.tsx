import React, {memo, ReactElement, useCallback} from 'react';
import Avatar from '@/components/Avatar';
import {ListItem} from '../ListItem';
import {
  InteractionManager,
  StyleSheet,
  TouchableOpacityProps,
} from 'react-native';
import {
  navigateToInsideProfileScreen,
  openProfileModal,
} from '@/utils/navigation';
import {Fonts, getMe, goBack, interactManager, useUser} from '@true/core';

export interface DynamicUserRowProps extends TouchableOpacityProps {
  userId: string;
  rightContent?: ReactElement;
}

export const DynamicUserRow = memo(function DynamicUserRow({
  userId,
  ...props
}: DynamicUserRowProps) {
  const user = useUser(userId);
  const userName = user ? user.name : 'None';

  const onPress = useCallback(() => {
    const me = getMe();
    if (me?.id == userId) return;

    goBack(); // close bottom sheet
    interactManager(() => {
      navigateToInsideProfileScreen({
        username: user?.username || '',
        user_id: user?.id,
      });
      // openProfileModal({profileId: userId});
    });
  }, [userId]);

  return (
    <ListItem
      onPress={onPress}
      leftContent={<Avatar userId={userId} size={40} />}
      title={userName}
      // titleStyle={styles.titleStyle}
      subTitleProps={{
        numberOfLines: 1,
      }}
      subtitle={[user?.username ? '@' + user?.username : '', user?.title]
        .filter(Boolean)
        .join(' • ')}
      {...props}
    />
  );
});

const styles = StyleSheet.create({
  titleStyle: {
    fontFamily: Fonts.Bold,
    fontSize: 16,
  },
});
