import React, {memo, useCallback, useMemo} from 'react';
import {Fonts, styled} from '@true/core';
import {Icons, IMG_CALENDAR_EVENT} from '@true/asset';
import {FlexCenter} from '@inside/utils/helper';
import {HTMLRenderer, UIButton, UIText} from '@true/ui';
import {globalStyles} from '@inside/utils/globalStyle';
import moment from 'moment';
import {ButtonHTMLExtend} from '@inside/components/ButtonHTMLExtend';
import {openDetailEventScreen} from '@inside/utils';
import {ImageBackground, LayoutChangeEvent, View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import {MAX_HEIGHT_POST} from '@inside/components/PostThumbnail';
import {useUpdates} from '@inside/store/updates';
import {PostImage} from '@inside/components/PostThumbnail/PostImage';
import {
  MAX_IMAGE_HEIGHT_PINNED_POST,
  MAX_IMAGE_HEIGHT_POST,
} from '@inside/screens/HomeScreen/PinnedPostThumbnail';

interface EventPostProps {
  id: number;
  isInFeed: boolean;
  isPin?: boolean;
}

export const EventPost = memo(function (props: EventPostProps) {
  const {id, isInFeed, isPin} = props;
  const data = useUpdates(id);
  const height = useSharedValue(0);
  const imageW = useDerivedValue(() => (isPin ? 300 : 0), [isPin]);
  const onNavigateToDetail = useCallback(() => {
    openDetailEventScreen({
      id: data?.attachment.id,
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

  const imageStyle = useMemo(() => {
    if (isPin) return {maxHeight: MAX_IMAGE_HEIGHT_PINNED_POST};

    if (isInFeed) return {maxHeight: MAX_IMAGE_HEIGHT_POST};

    return {};
  }, [isPin, isInFeed]);

  return (
    <SWrapper onPress={onNavigateToDetail}>
      <Animated.View style={[animatedStyle, {overflow: 'hidden'}]}>
        <View onLayout={onLayout}>
          <SContainer isPin={isPin}>
            <SCardTitle>{data?.attachment?.name}</SCardTitle>
            <SDivider />
          </SContainer>
          <SImageWrapper style={imageStyle}>
            <PostImage image={data?.attachment.cover} imageWidth={imageW} />
          </SImageWrapper>
          <SContainer isPin={isPin}>
            <SCardEventWrapper>
              <SCardInfo>
                <View
                  style={{
                    marginRight: 24,
                    width: '70%',
                  }}>
                  <FlexCenter>
                    <SIcon>
                      <SImage source={Icons.Filled.CALENDAR} />
                    </SIcon>
                    <SCardContent numberOfLines={1}>
                      {moment((data?.attachment?.time || 0) * 1000).format(
                        'dddd HH:mm DD/MM/YYYY',
                      )}
                    </SCardContent>
                  </FlexCenter>
                  <FlexCenter style={globalStyles.mt8}>
                    <SIcon>
                      <SImage source={Icons.Filled.MAP_PIN} />
                    </SIcon>
                    <SCardContent numberOfLines={1}>
                      {data?.attachment?.address}
                    </SCardContent>
                  </FlexCenter>
                </View>
                <SCalendar source={IMG_CALENDAR_EVENT}>
                  <SMonthCalendar>
                    {moment(
                      // @ts-ignore
                      data?.attachment?.time * 1000,
                    )
                      .format('MMMM')
                      .slice(0, 3)}
                  </SMonthCalendar>
                  <SDayCalendar>
                    {moment(
                      // @ts-ignore
                      data?.attachment?.time * 1000,
                    ).format('D')}
                  </SDayCalendar>
                </SCalendar>
              </SCardInfo>
            </SCardEventWrapper>
            <View
              style={{
                overflow: 'hidden',
                backgroundColor: 'white',
                paddingTop: 8,
              }}>
              <HTMLRenderer
                htmlContent={data?.attachment?.content || ''}
                // defaultTextProps={{
                //   style: {
                //     fontSize: 14,
                //     lineHeight: 20,
                //     color: '#242424',
                //   },
                // }}
              />
            </View>
          </SContainer>
        </View>
      </Animated.View>
      {isInFeed ? (
        <ButtonHTMLExtend
          onPress={onNavigateToDetail}
          height_content={height}
        />
      ) : null}
      {/*<PostImage image={data?.attachment.cover} />*/}
    </SWrapper>
  );
});
const SWrapper = styled(UIButton)``;

const SContainer = styled.View<{isPin?: boolean}>`
  padding-left: ${p => (p.isPin ? 12 : 16)}px;
  padding-right: ${p => (p.isPin ? 12 : 16)}px;
`;

const SCardEventWrapper = styled.View`
  padding: 12px;
  border-radius: 8px;
  border-width: 1px;
  border-color: ${p => p.theme.neutral5};
  margin-top: 8px;
`;
const SCardTitle = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
  margin-top: 8px;
`;
const SCardContent = styled.Text.attrs(p => ({
  numberOfLines: 1,
}))`
  font-family: ${Fonts.Regular};

  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: ${p => p.theme.neutral2};
`;
const SCardInfo = styled(FlexCenter)`
  justify-content: space-between;
`;
const SIcon = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
  margin-right: 4px;
`;
const SImage = styled.Image`
  width: 20px;
  height: 20px;
  tint-color: ${p => p.theme.neutral2};
`;
const SCalendar = styled(ImageBackground)`
  width: 48px;
  height: 48px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const SMonthCalendar = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 500;
  font-size: 10px;
  line-height: 16px;
  color: ${p => p.theme.white};
  margin-bottom: 4px;
`;
const SDayCalendar = styled.Text`
  font-family: ${Fonts.Medium};

  font-size: 16px;
  line-height: 24px;
  color: ${p => p.theme.neutral2};
`;
const SImageWrapper = styled.View`
  width: 100%;
  overflow: hidden;
`;

const SDivider = styled.View`
  height: 1px;
  width: 100%;
  background-color: ${p => p.theme.neutral5}
  margin: 8px 0;
`;
