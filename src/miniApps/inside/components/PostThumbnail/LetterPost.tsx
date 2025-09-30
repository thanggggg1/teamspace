import {HTMLRenderer, UIText} from '@true/ui';
import {memo, useCallback, useMemo} from 'react';
import {styled} from '@true/core';
import {ButtonHTMLExtend} from '@inside/components/ButtonHTMLExtend';
import {navigateToDetailPostScreen} from '@inside/utils';
import {useUpdates} from '@inside/store/updates';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import {LayoutChangeEvent, Pressable, View} from 'react-native';
import {MAX_HEIGHT_POST} from '@inside/components/PostThumbnail/index';
import FastImage from 'react-native-fast-image';
import {PostImage} from '@inside/components/PostThumbnail/PostImage';
import {
  MAX_IMAGE_HEIGHT_PINNED_POST,
  MAX_IMAGE_HEIGHT_POST,
} from '@inside/screens/HomeScreen/PinnedPostThumbnail';

interface LetterPostProps {
  content: string | undefined;
  isInFeed: boolean;
  id: number;
  title: string;
  isPin?: boolean;
}

export const LetterPost = memo(function (props: LetterPostProps) {
  const {content, isInFeed, id, title, isPin} = props;
  const height = useSharedValue(0);
  const data = useUpdates(id);
  const onNavigateToDetail = useCallback(() => {
    navigateToDetailPostScreen({
      id: data?.id || 0,
    });
  }, [data?.id]);
  const imageW = useDerivedValue(() => (isPin ? 300 : 0), [isPin]);

  const onLayout = useCallback(
    (e: LayoutChangeEvent) => {
      const _height = e.nativeEvent?.layout?.height;
      height.value = _height;
    },
    [height],
  );

  const animatedStyle = useAnimatedStyle(() => {
    return {
      maxHeight: isInFeed ? MAX_HEIGHT_POST : undefined,
    };
  });
  const imageStyle = useMemo(() => {
    if (isPin) {
      return {
        maxHeight: MAX_IMAGE_HEIGHT_PINNED_POST,
      };
    }

    if (isInFeed) {
      return {
        maxHeight: MAX_IMAGE_HEIGHT_POST,
      };
    }

    return {};
  }, [isInFeed, isPin]);

  return (
    <SContainer onPress={onNavigateToDetail} isPin={isPin}>
      <Animated.View style={[animatedStyle, {overflow: 'hidden'}]}>
        <View onLayout={onLayout}>
          <SContent>
            <STitle>{title}</STitle>
            <SDivider />
          </SContent>
          <SImageView style={imageStyle}>
            <PostImage image={data?.attachment?.image} imageWidth={imageW} />
          </SImageView>
          <View
            style={{
              overflow: 'hidden',
              backgroundColor: 'white',
              paddingTop: 8,
              paddingHorizontal: isPin ? 12 : 16,
            }}>
            <HTMLRenderer
              htmlContent={content || ''}
              // defaultTextProps={{
              //   style: {
              //     fontSize: 14,
              //     lineHeight: 20,
              //     color: '#242424',
              //   },
              // }}
            />
          </View>
        </View>
      </Animated.View>
      {isInFeed ? (
        <ButtonHTMLExtend
          onPress={onNavigateToDetail}
          height_content={height}
        />
      ) : null}
    </SContainer>
  );
});
const SContainer = styled(Pressable)<{isPin?: boolean}>`
  padding-top: ${p => (p.isPin ? 8 : 12)}px;
`;

const STitle = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
`;
const SImage = styled(FastImage)`
  width: 100%;
  height: 160px;
  max-height: 160px;
  background-color: #2a91d6;
`;
const SImageView = styled.View`
  width: 100%;
`;

const SDivider = styled.View`
  height: 1px;
  width: 100%;
  margin: 8px 0;
  background-color: ${p => p.theme.neutral5};
`;

const SContent = styled.View<{isPin?: boolean}>`
  padding-left: ${p => (p.isPin ? 12 : 16)}px;
  padding-right: ${p => (p.isPin ? 12 : 16)}px;
`;
