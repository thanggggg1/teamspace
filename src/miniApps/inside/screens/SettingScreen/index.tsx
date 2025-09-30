import { ScreenWrapper } from "@true/ui";
import React, { memo } from "react";
import { Fonts, styled } from "@true/core";
import { ScrollView } from "react-native";
import { IC_FILLED_HUB, Icons } from "@true/asset";
import {
  navigateToBoardLetterSetting,
  navigateToCoreValueSetting,
  navigateToEditCompanyScreen,
  navigateToPermissionSetting,
  navigateToSettingChannelScreen
} from "@inside/utils";
import { CustomHeader } from "@inside/components/CustomHeader";
import { ItemSetting } from "@inside/screens/SettingScreen/ItemSetting";
import { FlexCenter } from "@inside/utils/helper";

export const SettingScreen = memo(function SettingScreen() {

  return (
    <ScreenWrapper isGrey={true}>
      <SContainer>
        <CustomHeader title={"Settings"} isSearch={false} isBack />
        <ScrollView bounces={false}>
          <SWhiteBackground>
            <FlexCenter style={{ paddingHorizontal: 16, paddingVertical: 16 }}>
              <SImage source={IC_FILLED_HUB} />
              <STextSection>Channel</STextSection>
            </FlexCenter>
            <ItemSetting
              title={"Company"}
              onPress={navigateToEditCompanyScreen}
            />
            <ItemSetting
              title={"Channels"}
              onPress={navigateToSettingChannelScreen}
            />
          </SWhiteBackground>
          <SWhiteBackground>
            <FlexCenter style={{ paddingHorizontal: 16, paddingVertical: 16 }}>
              <SImage source={Icons.Filled.SHIELD_CHECK} />
              <STextSection>Permissions</STextSection>
            </FlexCenter>
            <ItemSetting
              title={"Channel permissions"}
              onPress={navigateToPermissionSetting}
            />
            <ItemSetting
              title={"CEO letters"}
              onPress={navigateToBoardLetterSetting}
            />
            <ItemSetting
              title={"Core values"}
              onPress={navigateToCoreValueSetting}
            />
          </SWhiteBackground>
        </ScrollView>
      </SContainer>
    </ScreenWrapper>
  );
});
const SContainer = styled.View`
  flex: 1;
`;

const SWhiteBackground = styled.View`
  background-color: white;
  margin-bottom: 8px;
`;
const STextSection = styled.Text`
  font-family: ${Fonts.Regular};

  font-weight: 700;
  font-size: 16px;
  line-height: 24px;
  color: #22313f;
  margin-left: 12px;
`;
const SImage = styled.Image`
  width: 24px;
  height: 24px;
`;
