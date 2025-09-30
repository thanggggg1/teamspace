import React, {memo} from 'react';
import {DrawerContentScrollView} from '@react-navigation/drawer';
import {styled} from '@true/core';
import {IMG_INSIDE_LOGO} from '@inside/assets';
import {ERowLeftType, UIRow, UIText} from '@true/ui';
import {Icons} from '@true/asset';
import {FlexSpaceBetween} from '@inside/utils/helper';
import {useInsideChannelsByQuery} from '@inside/store/channels';
import {ChannelRow} from '@inside/components/CustomDrawer/ChannelRow';
import {useNewsByQuery} from '@inside/store/news';
import {NewRow} from '@inside/components/CustomDrawer/NewRow';
import {TouchableOpacity, View} from 'react-native';
import {
  navigateToAnnouncementScreen,
  navigateToBoardLetterScreen,
  navigateToChannelScreen,
  navigateToEventScreen,
  navigateToUpdateTypesScreen,
} from '@inside/utils';

export const CustomDrawer = memo(function CustomDrawer(props: any) {
  const listChannels = useInsideChannelsByQuery('all');
  const listNews = useNewsByQuery('all');
  return (
    <SContainer {...props}>
      <SHeader>
        <SImage source={IMG_INSIDE_LOGO} />
        <UIText.HeaderXLarge>Inside</UIText.HeaderXLarge>
        <SDescription>Team discussion</SDescription>
      </SHeader>
      <SectionWrapper>
        <Section>
          <STitle>Update types</STitle>
          <ContentSection>
            <TouchableOpacity onPress={navigateToEventScreen}>
              <UIRow
                leftCompProps={{
                  type: ERowLeftType.ICON,
                  source: Icons.Filled.CALENDAR_DAY,
                }}
                title={'Events'}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={navigateToAnnouncementScreen}>
              <UIRow
                leftCompProps={{
                  type: ERowLeftType.ICON,
                  source: Icons.Filled.SPEAKER_WAVE,
                }}
                title={'Announcements'}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={navigateToBoardLetterScreen}>
              <UIRow
                leftCompProps={{
                  type: ERowLeftType.ICON,
                  source: Icons.Filled.STAR,
                }}
                title={'CEO letters'}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={navigateToUpdateTypesScreen}>
              <UIRow
                leftCompProps={{
                  type: ERowLeftType.ICON,
                  source: Icons.Filled.SQUARE_2X2,
                }}
                title={'All types'}
              />
            </TouchableOpacity>
          </ContentSection>
        </Section>
        <Section>
          <FlexSpaceBetween
            style={{
              paddingRight: 16,
            }}>
            <STitle>Company channels</STitle>
            <TouchableOpacity onPress={navigateToChannelScreen}>
              <SGreyText>See all</SGreyText>
            </TouchableOpacity>
          </FlexSpaceBetween>
          <ContentSection>
            {listChannels.slice(0, 3).map(channelId => (
              <ChannelRow id={channelId} key={channelId} />
            ))}
          </ContentSection>
        </Section>
        <Section>
          <FlexSpaceBetween
            style={{
              paddingRight: 16,
            }}>
            <STitle>Company news</STitle>
            <SGreyText>See all</SGreyText>
          </FlexSpaceBetween>
          <ContentSection>
            {listNews.slice(0, 3).map(newId => (
              <NewRow id={newId} key={newId} />
            ))}
            {Array.from({length: 5}).map((_, index) => (
              <View key={index} />
            ))}
          </ContentSection>
        </Section>
      </SectionWrapper>
    </SContainer>
  );
});
const SContainer = styled(DrawerContentScrollView)`
  background: ${p => p.theme.neutral8};
  overflow: hidden;
  flex: 1;
`;
const SHeader = styled.View`
  padding: 0 16px 12px 16px;
  align-items: flex-start;
  gap: 4px;
`;
const SectionWrapper = styled.View`
  background-color: white;
`;
const SImage = styled.Image`
  width: 56px;
  height: 56px;
`;
const SDescription = styled.Text`
  color: ${p => p.theme.neutral2};
`;
const Section = styled.View`
  padding: 20px 0;
  background-color: white;
  border-bottom-width: 1px;
  border-bottom-color: ${p => p.theme.neutral5};
`;
const ContentSection = styled.View`
  gap: 24px;
  margin-top: 20px;
`;
const STitle = styled(UIText.HeaderMedium)`
  padding-left: 16px;
`;
const SGreyText = styled(UIText.CaptionMedium500)`
  color: ${p => p.theme.neutral2};
`;
