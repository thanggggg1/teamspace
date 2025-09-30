import {memo, useCallback} from 'react';
import {useCoreValues} from '@inside/store/corevalues';
import {styled, useTheme} from '@true/core';
import {Fonts} from '@true/core';
import {HTMLRenderer} from '@true/ui';
import {formatPlainText, navigateToDetailPostScreen} from '@inside/utils';
import {Dimensions, Text, View} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {SvgIcon} from '@inside/utils/Svgts';
import SeeMore from '@inside/components/Text/SeeMore';

interface CoreValueThumbnailProps {
  id: number;
  index: number;
}

export const CoreValueThumbnail = memo(function (
  props: CoreValueThumbnailProps,
) {
  const {id, index} = props;
  const data = useCoreValues(id);
  const theme = useTheme();
  const onNavigateToDetail = useCallback(() => {
    navigateToDetailPostScreen({
      id: data?.update_id || 0,
    });
  }, []);
  return (
    <SContainer onPress={onNavigateToDetail}>
      <SImageBackground backgroundColor={data?.icon.split(' ')[1]} />
      <SStyleSvg backgroundColor={data?.icon.split(' ')[1]}>
        <SvgXml
          // @ts-ignore
          xml={SvgIcon[data?.icon.split(' ')[0] || 'icon_home']}
          width={24}
          height={24}
          fill={'#FFFFFF'}
        />
      </SStyleSvg>
      <STitle>{`0${index}. ${data?.name}`}</STitle>
      <View
        style={{
          overflow: 'hidden',
          paddingTop: 4,
        }}>
        <SeeMore
          id={'corevalue' + id.toString()}
          numberOfLines={4}
          style={{fontSize: 14, lineHeight: 20, color: theme.neutral1}}
          linkStyle={{fontSize: 14, lineHeight: 20}}>
          {formatPlainText(data?.content || '')}
        </SeeMore>
      </View>
    </SContainer>
  );
});

const margin = 12;
const widthScreen = Dimensions.get('window').width;
const width = widthScreen / 2 - margin * 2;

const SContainer = styled.TouchableOpacity`
  width: ${width}px;
  height: ${width * 1.2}px;
  border-radius: 8px;
  padding: 12px;
  margin-top: 12px;
`;
const STitle = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 700;
  font-size: 20px;
  line-height: 28px;
  color: #242424;
`;
const SImageBackground = styled.View<{backgroundColor?: string}>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${p => p.backgroundColor || '#2A91D6'};
  opacity: 0.1;
  border-radius: 8px;
`;
const SStyleSvg = styled.View<{backgroundColor?: string}>`
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: ${p => p.backgroundColor || '#7A8DED'};
  margin-bottom: 8px;
`;
