import {Fonts} from '@true/core';
import {HTMLRenderer} from '@true/ui';
import {memo, useCallback} from 'react';
import {styled} from '@true/core';
import {ButtonHTMLExtend} from '@inside/components/ButtonHTMLExtend';
import {navigateToDetailPostScreen} from '@inside/utils';
import {useUpdates} from '@inside/store/updates';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {LayoutChangeEvent, View} from 'react-native';
import {MAX_HEIGHT_POST} from '@inside/components/PostThumbnail/index';

interface TopicPostProps {
  isInFeed: boolean;
  id: number;
}

export const TopicPost = memo(function (props: TopicPostProps) {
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
      maxHeight: isInFeed ? MAX_HEIGHT_POST : undefined,
    };
  });
  return (
    <SContainer onPress={onNavigateToDetail}>
      <SContentContainer style={[animatedStyle]}>
        <View onLayout={onLayout}>
          <View style={{marginBottom: 4}}>
            <STitle>{data?.name}</STitle>
          </View>
          <View
            style={{
              overflow: 'hidden',
              backgroundColor: 'white',
            }}>
            <HTMLRenderer
              htmlContent={data?.attachment.content || ''}
              // defaultTextProps={{
              //   style: {
              //     fontSize: 14,
              //     lineHeight: 20,
              //     color: '#333',
              //   },
              // }}
            />
          </View>
        </View>
      </SContentContainer>
      {isInFeed ? (
        <ButtonHTMLExtend
          onPress={onNavigateToDetail}
          height_content={height}
        />
      ) : null}
    </SContainer>
  );
});
const SContentContainer = styled(Animated.View)`
  overflow: hidden;
`;

const SContainer = styled.TouchableOpacity`
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid ${p => p.theme.neutral5};
`;

const STitle = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 700;
  font-size: 16px;
  line-height: 24px;
  color: #242424;
`;
