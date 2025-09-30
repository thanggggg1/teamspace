import React, {memo} from 'react';
import {Image, StyleSheet} from 'react-native';
import {IC_REACTION_LIKE} from '@/assets';
import {useTheme} from '@true/core';

const style = StyleSheet.create({
  image: {
    width: 70,
    height: 70,
  },
});

const LikeMessage = memo(function LikeMessage() {
  const theme = useTheme();

  return (
    <Image
      source={require('@/screens/MessageScreen/component/Input/assets/like.png')}
      style={style.image}
      tintColor={theme.primaryColor}
    />
  );
});

export default LikeMessage;
