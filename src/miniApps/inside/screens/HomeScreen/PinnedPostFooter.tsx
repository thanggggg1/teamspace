import {memo} from 'react';
import {styled} from '@true/core';
import {FlexCenter} from '@inside/utils/helper';
import {SvgXml} from 'react-native-svg';
import {UIButton, UIText, UITextStyle} from '@true/ui';
import {globalStyles} from '@inside/utils/globalStyle';
import FastImage from 'react-native-fast-image';
import {IC_FILLED_TARGET, IC_FILLED_WELCOME} from '@true/asset';
import {navigateToCoreValueScreen} from '@inside/utils';
import {Svgs} from '@inside/assets';
import {useSetting} from '@inside/store/settings';

export const PinnedPostFooter = memo(() => {
  const setting = useSetting();
  const sysInfo = setting?.sysinfo;
  return (
    <SContainer>
      <FlexCenter style={globalStyles.mb12}>
        <SSvgXml xml={Svgs.logo} width={28} height={28} />
        <STitleHeader>{sysInfo?.name}</STitleHeader>
      </FlexCenter>
      <SContent>
        <SView>
          <UIText.HeaderSmall>Our vision</UIText.HeaderSmall>
          <SSubTitle>{sysInfo?.vision}</SSubTitle>
        </SView>
        <SView>
          <UIText.HeaderSmall>Our missions</UIText.HeaderSmall>
          <SSubTitle style={globalStyles.mt8}>{sysInfo?.mission}</SSubTitle>
        </SView>
      </SContent>
    </SContainer>
  );
});

const SContainer = styled.View`
  display: flex;
  width: 266px;
  height: 326px;
  padding: 12px 16px;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  flex-shrink: 0;
  margin-left: 12px;
  border-radius: 8px;
  border: 1px solid ${p => p.theme.neutral5};
  background: #fff;
`;

const SContent = styled.View`
  display: flex;
  padding: 12px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  align-self: stretch;
  border-radius: 8px;
  background: ${p => p.theme.neutral8};
`;

const SSvgXml = styled(SvgXml)`
  margin-right: 8px;
`;

const STitleHeader = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
`;

const SSubTitle = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;
const SView = styled.View`
  gap: 8px;
`;
