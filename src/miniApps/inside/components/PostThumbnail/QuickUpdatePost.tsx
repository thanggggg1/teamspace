import {HTMLRenderer} from '@true/ui';
import {memo, useCallback} from 'react';
import {LayoutChangeEvent, View} from 'react-native';
import {useUpdates} from '@inside/store/updates';
import {styled} from '@true/core';
import {ButtonHTMLExtend} from '@inside/components/ButtonHTMLExtend';
import {navigateToDetailPostScreen} from '@inside/utils';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {MAX_HEIGHT_POST} from '@inside/components/PostThumbnail/index';

interface QuickUpdatePostProps {
  isInFeed: boolean;
  id: number;
}

export const QuickUpdatePost = memo(function (props: QuickUpdatePostProps) {
  const {isInFeed, id} = props;
  const height = useSharedValue(0);
  const data = useUpdates(id);
  const onNavigateToDetail = useCallback(() => {
    navigateToDetailPostScreen({
      id: id,
    });
  }, []);
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const _height = e.nativeEvent?.layout?.height;
    height.value = _height;
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: isInFeed ? MAX_HEIGHT_POST : undefined,
    };
  });
  return (
    <SContainer onPress={onNavigateToDetail}>
      <Animated.View style={animatedStyle}>
        <View
          onLayout={onLayout}
          style={{
            overflow: 'hidden',
            backgroundColor: 'white',
          }}>
          <HTMLRenderer
            htmlContent={data?.content || ''}
            // defaultTextProps={{
            //   style: {
            //     fontSize: 14,
            //     lineHeight: 20,
            //     color: '#333',
            //   },
            // }}
          />
        </View>
      </Animated.View>
      {isInFeed ? (
        <ButtonHTMLExtend
          onPress={onNavigateToDetail}
          height_content={height}
        />
      ) : null}
      {/*<Image source={data?.attachment} />*/}
    </SContainer>
  );
});
const SContainer = styled.TouchableOpacity``;
