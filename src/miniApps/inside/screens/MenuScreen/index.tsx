import {ScreenWrapper, UIText} from '@true/ui';
import {memo, useCallback, useMemo} from 'react';
import {styled, useMe} from '@true/core';
import {HeaderMenu} from '@inside/screens/MenuScreen/HeaderMenu';
import {ScrollView} from 'react-native';
import {globalStyles} from '@inside/utils/globalStyle';
import {ItemMenu} from '@inside/screens/MenuScreen/ItemMenu';
import {Icons} from '@true/asset';
import {
  navigateToBoardLetterScreen,
  navigateToCoreValueScreen,
  navigateToProfileScreen,
  navigateToVisionScreen,
} from '@inside/utils';
import {EUserRole, FlexSpaceBetween} from '@inside/utils/helper';
import {useSetting} from '@inside/store/settings';

export const MenuScreen = memo(function () {
  const me = useMe();
  const setting = useSetting();
  const onNavigateToProfile = useCallback(() => {
    navigateToProfileScreen({username: me?.username || '', user_id: me?.id});
  }, []);

  const isAdmin = useMemo(() => {
    return me?.role && Number(me?.role) === EUserRole.ADMIN;
  }, []);

  return (
    <ScreenWrapper isGrey={true}>
      <SContainer>
        <HeaderMenu />
        <SContentContainer>
          <ScrollView bounces={false}>
            <STextSection>Company</STextSection>
            <SWhiteBackground>
              <ItemMenu
                icon={Icons.Outlined.BUILDING_OFFICE_2}
                title={'Visions & missions'}
                onPress={navigateToVisionScreen}
              />
              <ItemMenu
                icon={Icons.Outlined.SPARKLES}
                title={'Core values'}
                onPress={navigateToCoreValueScreen}
              />
              <ItemMenu
                icon={Icons.Outlined.CEO_LETTER}
                title={'CEO Letter'}
                onPress={navigateToBoardLetterScreen}
              />
              <ItemMenu
                icon={Icons.Outlined.USERS}
                title={'Members'}
                onPress={() => {
                  console.log('not API yet');
                }}
              />
            </SWhiteBackground>
            <STextSection>Personal</STextSection>
            <SWhiteBackground>
              <ItemMenu
                icon={Icons.Outlined.SAVE}
                title={'Saved items'}
                onPress={onNavigateToProfile}
              />
              <ItemMenu
                icon={Icons.Outlined.CLOCK}
                title={'Scheduled items'}
                onPress={onNavigateToProfile}
              />
              <ItemMenu
                icon={Icons.Outlined.CHECK_CIRCLE}
                title={'Approvals'}
                onPress={onNavigateToProfile}
              />
            </SWhiteBackground>
          </ScrollView>
        </SContentContainer>
      </SContainer>
    </ScreenWrapper>
  );
});

const SContainer = styled.View`
  flex: 1;
`;
const SContentContainer = styled.View`
  background-color: ${p => p.theme.neutral8};
  flex: 1;
  padding: 0 16px;
`;

const SWhiteBackground = styled.View`
  border-radius: 8px;
  border: 1px solid ${p => p.theme.neutral6};
  background: #fff;
  margin-top: 8px;
`;

const STextSection = styled(UIText.CaptionMedium600)`
  color: ${p => p.theme.neutral2};
  margin-top: 20px;
`;
