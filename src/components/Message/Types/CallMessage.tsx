import {styled} from '@true/core';
import React, {memo, useCallback, useMemo, useState} from 'react';
import i18n from '@/i18n';
import _ from 'lodash';
import {openVideoCallScreen} from "@/utils/navigation";
import {styledValue} from "@/Services/styledValue";
import {Fonts} from "@/themes/Fonts";
import {IconGrey2} from "@/components/Globals";
import {IC_VIDEO_FILL} from "@/assets";
import {LayoutChangeEvent} from "react-native";
import {Moment} from "moment";

const Wrapper = styled.View`
  background-color: ${styledValue.neutral8};
  padding: 8px;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
`;

const CallBack = styled.Text`
  font-size: ${(14)}px;
  line-height: ${(20)}px;
  padding: ${(5)}px ${(15)}px;
  color: ${styledValue.primaryColor}
  font-family: ${Fonts.Bold};
`;

const ViewRow = styled.View`
  width: 100%;
  flex-direction: row;
`;

const Title = styled.Text`
  font-size: ${(14)}px;
  color: ${styledValue.neutral1};
  font-family: ${Fonts.Bold};
  margin-top: ${(2)}px;
`;

const SubTitle = styled.Text`
  font-size: ${(12)}px;
  color: ${styledValue.neutral2};
  padding-top: ${(4)}px;
`;

const ViewContent = styled.View`
  padding-left: ${(8)}px;
`;

const BtnJoin = styled.TouchableOpacity<{width: number}>`
  width: ${p => (p.width || 100)}px;
  background-color: ${styledValue.backgroundColor};
  border-radius: 8px;
  margin-top: ${(12)}px;
  height: ${(32)}px;
  align-items: center;
  justify-content: center;
`;

const CallMessage = memo(function CallMessage({messageTime, channelId}:{messageTime:Moment, channelId: string}) {
    const [btnWidth, setBtnWidth] = useState(0);

    const date = useMemo(() => {
        return messageTime.format('HH:mm DD/MM/YYYY');
    }, [messageTime]);

    const onPress = useMemo(() => {
        return _.debounce(
            () => {
                openVideoCallScreen({channelId: channelId})
            },
            1000,
            {
                leading: true,
                trailing: false,
            },
        );
    }, [channelId]);

    const onLayout = useCallback((layout: LayoutChangeEvent) => {
        setBtnWidth(layout.nativeEvent.layout.width)
    }, [])

    return (
        <Wrapper>
            <ViewRow onLayout={onLayout}>
                <IconGrey2 source={IC_VIDEO_FILL}/>
                <ViewContent>
                    <Title>
                        Start a conversation
                    </Title>
                    <SubTitle>
                        {date}
                    </SubTitle>
                </ViewContent>
            </ViewRow>
            <BtnJoin onPress={onPress} width={btnWidth}>
                <CallBack>{i18n.t('recall')}</CallBack>
            </BtnJoin>
        </Wrapper>
    );
});

export default CallMessage;
