import React, { memo } from "react";
import { ScreenWrapper } from "@true/ui";
import { CustomHeader } from "@inside/components/CustomHeader";
import { Fonts, styled } from "@true/core";
import { useSetting } from "@inside/store/settings";
import { FlexCenter } from "@inside/utils/helper";
import { IC_FILLED_TARGET, IC_FILLED_WELCOME } from "@true/asset";

export const VisionScreen = memo(function VisionScreen() {
  const sysInfo = useSetting()?.sysinfo;
  return (
    <ScreenWrapper isGrey>
      <CustomHeader title={"Visions & missions"} isSearch={false} isBack isDivider />
      <SContainer>
        <STitleSection>
          <SLogo source={{ uri: sysInfo?.logo }} />
          <SCompanyName>{sysInfo?.name}</SCompanyName>
        </STitleSection>
        <FlexCenter>
          <SIcon source={IC_FILLED_TARGET} />
          <STextGrey>Our vision</STextGrey>
        </FlexCenter>
        <SWhiteBox>
          <STextNormal>{sysInfo?.vision}</STextNormal>
        </SWhiteBox>
        <FlexCenter>
          <SIcon source={IC_FILLED_WELCOME} />
          <STextGrey>Our missions</STextGrey>
        </FlexCenter>
        <SWhiteBox>
          <STextNormal>{sysInfo?.mission}</STextNormal>
        </SWhiteBox>
      </SContainer>
    </ScreenWrapper>
  );
});
const SContainer = styled.View`
  padding: 0 16px;
`;
const SLogo = styled.Image`
  width: 48px;
  height: 48px;
`;
const SCompanyName = styled.Text`
  color: ${p => p.theme.neutral1};
  font-family: ${Fonts.Regular};
  font-size: 24px;
  font-weight: 600;
  line-height: 32px; /* 133.333% */
`;
const STitleSection = styled(FlexCenter)`
margin: 24px 0;
`
const SIcon = styled.Image`
  width: 20px;
  height: 20px;
  tint-color: ${p => p.theme.neutral2};
`;
const STextGrey = styled.Text`
  color: ${p => p.theme.neutral2};
  font-family: ${Fonts.Regular};
  font-size: 14px;
  
  font-weight: 500;
  line-height: 20px; /* 142.857% */
  margin-left: 8px;
`
const STextNormal = styled.Text`
  color: ${p => p.theme.neutral1};
  font-family: ${Fonts.Regular};
  font-size: 16px;
  
  font-weight: 400;
  line-height: 24px; /* 150% */
`
const SWhiteBox = styled.View`
  display: flex;
  padding: 16px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  border-radius: 8px;
  border: 1px solid ${p=>p.theme.neutral5};
  background-color:#FFF;
  margin-top: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`
