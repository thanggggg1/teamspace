import {memo} from 'react';
import {FlexCenter} from '@inside/utils/helper';
import {goBack} from '@true/core';
import {ActivityIndicator, Image} from 'react-native';
import { IC_OUTLINED_BACKWARD } from "@true/asset";
import {styled} from '@true/core';
import {Fonts} from '@true/core';

interface HeaderCreateProps {
  isActive: boolean;
  id?: number;
  onPress: () => void;
  loading: boolean;
  onGoBack?: () => void;
  title: string;
}

export const CustomHeaderCreate = memo(function (props: HeaderCreateProps) {
  const {isActive, id, onPress, loading, onGoBack, title} = props;
  return (
    <HeaderWrapper>
      <FlexCenter>
        <SBackIcon onPress={onGoBack ? onGoBack : goBack}>
          <Image source={IC_OUTLINED_BACKWARD} />
        </SBackIcon>
        <STitleHeader>{title}</STitleHeader>
      </FlexCenter>
      <SPostButton onPress={onPress} isActive={isActive}>
        {loading ? <ActivityIndicator /> : <STextButton>Create</STextButton>}
      </SPostButton>
    </HeaderWrapper>
  );
});
const HeaderWrapper = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-bottom-color: #e3e3e3;
  border-bottom-width: 1px;
  padding: 8px 16px 8px 0;
`;
const SBackIcon = styled.TouchableOpacity`
  width: 48px;
  height: 48px;
  align-items: center;
  justify-content: center;
`;
const STitleHeader = styled.Text`
  font-family: ${Fonts.Medium};
  font-size: 18px;
  line-height: 24px;
  color: ${p => p.theme.neutral1};
`;
const SPostButton = styled.TouchableOpacity<{isActive: boolean}>`
  background-color: ${p => (p.isActive ? p.theme.primaryColor : '#c7c7c7')};
  align-items: center;
  justify-content: center;
  padding: 8px 26px;
  border-radius: 8px;
`;
const STextButton = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 500;
  font-size: 14px;
  color: #ffffff;
`;
