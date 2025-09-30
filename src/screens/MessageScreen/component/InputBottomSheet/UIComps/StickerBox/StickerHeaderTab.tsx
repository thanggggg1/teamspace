import React, {memo, useMemo} from 'react';
import {ImageSourcePropType} from 'react-native';
import {StickerTabEnum} from '../StickerBox/types';
import {Fonts, styled} from '@true/core';

const Container = styled.View`
  width: 100%;
  height: 44px;
  background-color: ${p => p.theme.neutral8};
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  padding: 0 4px;
`;

const BtnTab = styled.TouchableOpacity<{active?: boolean}>`
  width: 28%;
  height: 32px;
  border-radius: 4px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: ${p => (p.active ? p.theme.neutral8 : 'transparent')};
`;

const Icon = styled.Image<{active: boolean}>`
  width: 24px;
  height: 24px;
  tint-color: ${p => (p.active ? p.theme.neutral1 : p.theme.neutral3)};
`;

const TabText = styled.Text<{active: boolean}>`
  font-size: 16px;
  color: ${p => (p.active ? p.theme.backgroundColor : p.theme.neutral3)};
  padding-left: 6px;
  font-family: ${Fonts.Bold};
`;
const StikerTabIcon: {
  [id: string]: ImageSourcePropType;
} = {
  [StickerTabEnum.gif]: require('./assets/ic_gif.png'),
  [StickerTabEnum.emoji]: require('./assets/ic_face.png'),
  [StickerTabEnum.buzz]: require('./assets/ic_buzz.png'),
};

interface Props {
  currentTab: StickerTabEnum;
  onTabChange: (value: StickerTabEnum) => void;
}

export const StickerHeaderTab = memo(function StickerHeaderTab({
  currentTab,
  onTabChange,
}: Props) {
  return (
    <Container>
      {[StickerTabEnum.gif, StickerTabEnum.emoji, StickerTabEnum.buzz].map(
        item => {
          const isActive = useMemo(() => {
            return currentTab === item;
          }, [currentTab]);
          return (
            <BtnTab
              active={isActive}
              onPress={() => {
                onTabChange(item);
              }}>
              <Icon active={isActive} source={StikerTabIcon[item]} />
            </BtnTab>
          );
        },
      )}
    </Container>
  );
});
