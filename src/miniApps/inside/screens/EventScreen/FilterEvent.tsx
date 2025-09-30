import {memo} from 'react';
import {FlexSpaceBetween} from '@inside/utils/helper';
import {styled} from '@true/core';
import {Fonts} from '@true/core';
import {Icons} from '@true/asset';
import {globalStyles} from '@inside/utils/globalStyle';
import {Image} from 'react-native';

export const FilterEvent = memo(function () {
  return (
    <SContainer>
      <FlexSpaceBetween>
        <FilterChannel>
          <STextBold style={globalStyles.mr4}>All channels</STextBold>
          <SArrowIcon source={Icons.Outlined.CHEVRON_LEFT} />
        </FilterChannel>
        <SSearchIcon>
          <Image source={Icons.Outlined.MAGNIFYING_GLASS} />
        </SSearchIcon>
      </FlexSpaceBetween>
    </SContainer>
  );
});
const SContainer = styled.View`
  background-color: ${p => p.theme.grey4};
  padding: 12px 16px;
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
const SArrowIcon = styled.Image`
  width: 8px;
  height: 8px;
  transform: rotate(90deg);
`;

const SSearchIcon = styled.TouchableOpacity`
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
`;
