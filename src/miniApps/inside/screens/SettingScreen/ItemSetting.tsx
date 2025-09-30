import {Fonts} from '@true/core';
import {memo} from 'react';
import {styled} from '@true/core';
import { IC_OUTLINED_BACKWARD} from '@true/asset';

interface ItemMenuProps {
  title: string;
  onPress: () => void;
}

export const ItemSetting = memo(function (props: ItemMenuProps) {
  const {title, onPress} = props;
  return (
    <SContainer onPress={onPress}>
      <SecondSection>
        <STextItem>{title}</STextItem>
        <SIconArrow>
          <SArrowImage source={IC_OUTLINED_BACKWARD} />
        </SIconArrow>
      </SecondSection>
    </SContainer>
  );
});
const SContainer = styled.TouchableOpacity`
  flex-direction: row;
  padding-top: 16px;
  padding-left: 16px;
  padding-right: 16px;
`;

const STextItem = styled.Text`
  font-family: ${Fonts.Regular};
  
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #22313f;
`;
const SIconArrow = styled.View`
  width: 16px;
  height: 16px;
  align-items: center;
  justify-content: center;
  transform: rotate(180deg);
`;
const SecondSection = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom-width: 1px;
  border-bottom-color: #ebebeb;
`;

const SArrowImage = styled.Image`
  width: 16px;
  height: 16px;
`;
