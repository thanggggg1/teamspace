import {stripSpecialCharacters, styled} from '@true/core';
import {HTMLRenderer, UIText, UITextStyle} from '@true/ui';
import {memo, useCallback, useMemo} from 'react';
import {ButtonHTMLExtend} from '@inside/components/ButtonHTMLExtend';
import {navigateToDetailPostScreen} from '@inside/utils';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import {LayoutChangeEvent, Pressable} from 'react-native';
import {MAX_HEIGHT_POST} from '@inside/components/PostThumbnail';
import {useUpdates} from '@inside/store/updates';
import {PostImage} from '@inside/components/PostThumbnail/PostImage';
import {
  MAX_IMAGE_HEIGHT_PINNED_POST,
  MAX_IMAGE_HEIGHT_POST,
} from '@inside/screens/HomeScreen/PinnedPostThumbnail';

interface AnnouncementPostProps {
  isInFeed: boolean;
  id: number;
  isPin?: boolean;
}

export const AnnouncementPost = memo(function (props: AnnouncementPostProps) {
  const {isInFeed, id, isPin} = props;
  const height = useSharedValue(0);
  const data = useUpdates(id);
  const onNavigateToDetail = useCallback(() => {
    navigateToDetailPostScreen({
      id: id,
    });
  }, []);
  const imageW = useDerivedValue(() => (isPin ? 300 : 0), [isPin]);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const _height = e.nativeEvent?.layout?.height;
    height.value = _height;
  }, []);

  const maxHeight = useDerivedValue(() => {
    if (isInFeed) return MAX_HEIGHT_POST;

    return undefined;
  }, [isInFeed, height]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      maxHeight: maxHeight.value,
    };
  }, [isInFeed]);

  const imageStyle = useMemo(() => {
    if (isPin) return {maxHeight: MAX_IMAGE_HEIGHT_PINNED_POST};

    if (isInFeed) return {maxHeight: MAX_IMAGE_HEIGHT_POST};

    return {};
  }, [isPin, isInFeed]);

  return (
    <SWrapper disabled={!isInFeed} onPress={onNavigateToDetail} isPin={isPin}>
      <Animated.View style={[animatedStyle, {overflow: 'hidden'}]}>
        <Animated.View onLayout={onLayout} style={{overflow: 'hidden'}}>
          <SContainer isPin={isPin}>
            <STitle>{stripSpecialCharacters(data?.name || '')}</STitle>
            {data?.image || data?.content ? <SDivider /> : null}
          </SContainer>
          <SImageWrapper style={imageStyle}>
            <SPostImage image={data?.image} imageWidth={imageW} />
          </SImageWrapper>
          <SContainer isPin={isPin}>
            <SHTMLContainer>
              <HTMLRenderer
                htmlContent={data?.content || ''}
                // defaultTextProps={{
                //   style: {
                //     ...UITextStyle.body_medium_400,
                //     // color: '#242424',
                //   },
                // }}
              />
            </SHTMLContainer>
          </SContainer>
        </Animated.View>
      </Animated.View>
      {isInFeed ? (
        <ButtonHTMLExtend
          onPress={onNavigateToDetail}
          height_content={height}
        />
      ) : null}
    </SWrapper>
  );
});
const SWrapper = styled(Pressable)<{isPin?: boolean}>`
  padding-top: ${p => (p.isPin ? 8 : 12)}px;
  width: 100%;
`;

const SContainer = styled.View<{isPin?: boolean}>`
  padding-left: ${p => (p.isPin ? 12 : 16)}px;
  padding-right: ${p => (p.isPin ? 12 : 16)}px;
`;

const STitle = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
`;

const SDivider = styled.View`
  width: 100%;
  height: 1px;
  margin-top: 8px;
  background-color: ${p => p.theme.neutral5};
`;

const SHTMLContainer = styled(Animated.View)`
  padding: 8px 0;
  background-color: ${p => p.theme.backgroundColor};
`;

const SPostImage = styled(PostImage)``;

const SImageWrapper = styled.View`
  margin-top: 8px;
  overflow: hidden;
`;
