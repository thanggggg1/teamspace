import {styled} from '@true/core';
import {memo} from 'react';
import {IC_OUTLINED_FORWARD} from '@true/asset';
import {UIText} from '@true/ui';

interface ItemMenuProps {
  icon: any;
  title: string;
  onPress: () => void;
}

export const ItemMenu = memo(function (props: ItemMenuProps) {
  const {icon, title, onPress} = props;
  return (
    <SContainer onPress={onPress}>
      <SImage source={icon} />
      <SecondSection>
        <STextItem>{title}</STextItem>
        <SArrowImage source={IC_OUTLINED_FORWARD} />
      </SecondSection>
    </SContainer>
  );
});
const SContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items: flex-start;
  padding: 12px 16px 0 16px;
`;

const STextItem = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral1};
`;

const SecondSection = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  padding-bottom: 12px;
  border-bottom-width: 1px;
  border-bottom-color: ${p => p.theme.neutral6};
  justify-content: space-between;
`;
const SImage = styled.Image`
  width: 20px;
  height: 20px;
  margin-right: 12px;
`;
const SArrowImage = styled.Image`
  width: 20px;
  height: 20px;
`;
