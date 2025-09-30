import {Fonts} from '@true/core';
import {memo, useCallback} from 'react';
import {styled} from '@true/core';
import {formatPlainText, navigateToDetailPostScreen} from '@inside/utils';
import {useUpdates} from '@inside/store/updates';
import Animated from 'react-native-reanimated';
import {Dimensions, ImageBackground, View} from 'react-native';
import {HTMLRenderer, UIText} from '@true/ui';
import SeeMore from '@inside/components/Text/SeeMore';
import {IMG_BACKGROUND_IDEA} from '@true/asset';

interface IdeaPostProps {
  isInFeed: boolean;
  id: number;
}

const AnimatedImageBackground =
  Animated.createAnimatedComponent(ImageBackground);

export const IdeaPost = memo(function (props: IdeaPostProps) {
  const {id, isInFeed} = props;
  const data = useUpdates(id);
  const onNavigateToDetail = useCallback(() => {
    navigateToDetailPostScreen({
      id: id,
    });
  }, []);
  return (
    <SContainer onPress={onNavigateToDetail}>
      <AnimatedImageBackground
        source={isInFeed ? IMG_BACKGROUND_IDEA : null}
        resizeMode={'cover'}
        style={{
          overflow: 'hidden',
          width: width,
          height: isInFeed ? 216 : undefined,
        }}>
        <SContentView
          isInFeed={isInFeed}
          style={{maxWidth: isInFeed ? 200 : undefined}}>
          {isInFeed ? (
            <View>
              <STitle>{data?.name}</STitle>
              <SeeMore
                id={'idea' + id.toString()}
                numberOfLines={4}
                style={{fontSize: 14, lineHeight: 20, color: '#333'}}
                linkStyle={{fontSize: 14, lineHeight: 20}}>
                {formatPlainText(data?.payload.content || '')}
              </SeeMore>
            </View>
          ) : (
            <View
              style={{
                overflow: 'hidden',
                backgroundColor: 'transparent',
                paddingVertical: 12,
                paddingHorizontal: 16,
              }}>
              <STitle>{data?.name}</STitle>
              <HTMLRenderer
                htmlContent={data?.payload.content || ''}
                // defaultTextProps={{
                //   style: {
                //     fontSize: 14,
                //     lineHeight: 20,
                //     color: '#333',
                //   },
                // }}
              />
            </View>
          )}
        </SContentView>
      </AnimatedImageBackground>
    </SContainer>
  );
});
const width = Dimensions.get('window').width;
const SContainer = styled.TouchableOpacity`
  padding-top: 12px;
`;
const STitle = styled(UIText.HeaderXLarge)`
  color: ${p => p.theme.neutral1};
`;
const SContentView = styled.View<{isInFeed: boolean}>`
  margin: ${p => (p.isInFeed ? '40px 54px' : '0')};
`;
