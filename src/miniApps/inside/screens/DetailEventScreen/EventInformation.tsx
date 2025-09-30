import {styled, useTheme, useUser} from '@true/core';
import React, {memo, useMemo} from 'react';
import {Avatar, UIText} from '@true/ui';
import {globalStyles} from '@inside/utils/globalStyle';
import {Icons, IC_FILLED_HUB} from '@true/asset';
import {useEvents} from '@inside/store/events';
import {getInsideChannels} from '@inside/store/channels';
import {TabScrollView} from 'react-native-collapsable-tabview';
import {View} from 'react-native';

interface EventInformationProps {
  id: number;
}

export const EventInformation = memo(function (props: EventInformationProps) {
  const {id} = props;
  const data = useEvents(id);
  const user = useUser((data?.user_id || '') as any);
  const channelName = useMemo(() => {
    return getInsideChannels((data?.channel_id || '') as any)?.name;
  }, []);

  const theme = useTheme();

  return (
    <TabScrollView>
      <View style={{height: 8, backgroundColor: theme.neutral8}} />
      <SContainer>
        <UIText.HeaderMedium style={globalStyles.mb12}>
          Event information
        </UIText.HeaderMedium>
        <RowInformation>
          <Avatar userKey={user?.id || ''} size={20} />
          <STextNormal style={globalStyles.ml4}>
            Created by <STextBold>{user?.name}</STextBold> at 30 days ago
          </STextNormal>
        </RowInformation>
        <RowInformation>
          <SIcon>
            <SImage source={Icons.Filled.USERS} />
          </SIcon>
          <STextNormal style={globalStyles.ml4}>
            {data?.attendees?.length} people joined
          </STextNormal>
        </RowInformation>
        <RowInformation>
          <SIcon>
            <SImage source={Icons.Filled.GLOBAL} />
          </SIcon>
          <STextNormal style={globalStyles.ml4}>
            This is a {data?.privacy === 0 ? 'public' : 'private'} event
          </STextNormal>
        </RowInformation>
        <RowInformation>
          <SIcon>
            <SImage source={IC_FILLED_HUB} />
          </SIcon>
          <STextNormal
            style={globalStyles.ml4}>{`Channel: ${channelName}`}</STextNormal>
        </RowInformation>
      </SContainer>
    </TabScrollView>
  );
});
const SContainer = styled.View`
  padding: 8px 16px;
  background-color: white;
`;
const STextNormal = styled(UIText.BodyMedium400)`
  flex: 1;
  margin-left: 12px;
`;
const STextBold = styled(STextNormal)`
  color: ${p => p.theme.primaryColor};
`;
const RowInformation = styled.View`
  flex-direction: row;
  align-items: center;
  margin: 8px 0;
  gap: 12px;
`;
const SIcon = styled.View`
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
`;
const SImage = styled.Image`
  width: 20px;
  height: 20px;
`;
