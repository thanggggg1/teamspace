import {memo} from 'react';
import {IC_CLOSE} from '@/assets';
import {styled} from '@true/core';

interface Props {
  title: string;
  onPress: () => void;
}

const BottomSheetHeader = memo(({title, onPress}: Props) => {
  return (
    <SHeaderWrapper>
      <SHeaderContainer>
        <STitleHeader>{title}</STitleHeader>
        <SCloseButton onPress={onPress}>
          <SImage source={IC_CLOSE} />
        </SCloseButton>
      </SHeaderContainer>
      <SMenuDivider />
    </SHeaderWrapper>
  );
});

const SHeaderWrapper = styled.View``;

const SHeaderContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
`;

const SMenuDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral8};
`;

const STitleHeader = styled.Text`
  font-weight: 700;
  font-size: 20px;
  line-height: 28px;
  color: ${p => p.theme.neutral1};
`;

const SCloseButton = styled.TouchableOpacity`
  padding: 12px;
`;

const SImage = styled.Image`
  width: 24px;
  height: 24px;
`;

export default BottomSheetHeader;
