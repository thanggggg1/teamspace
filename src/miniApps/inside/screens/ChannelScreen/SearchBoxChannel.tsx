import {memo} from 'react';
import {FlexSpaceBetween} from '@inside/utils/helper';
import {styled} from '@true/core';
import {Fonts} from '@true/core';
import {Icons} from '@true/asset';
import {globalStyles} from '@inside/utils/globalStyle';
import {Image} from 'react-native';

interface SearchBoxChannelProps {
  text: string;
}

export const SearchBoxChannel = memo(function (props:SearchBoxChannelProps) {
  const {text}=props;
  return (
    <SContainer>
      <FlexSpaceBetween>
        <FilterChannel>
          <STextBold style={globalStyles.mr4}>{text}</STextBold>
        </FilterChannel>
        <SSearchIcon>
          <Image source={Icons.Outlined.MAGNIFYING_GLASS} />
        </SSearchIcon>
      </FlexSpaceBetween>
    </SContainer>
  );
});
const SContainer = styled.View`
  background-color: transparent;
  padding: 12px 16px 12px 0;
`;
const STextBold = styled.Text`
  font-family: ${Fonts.Regular};
  
  font-weight: 700;
  font-size: 16px;
  color: #242424;
`;
const FilterChannel = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
`;
const SSearchIcon = styled.TouchableOpacity`
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
`;
