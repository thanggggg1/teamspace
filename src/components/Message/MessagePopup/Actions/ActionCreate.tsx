import React, {memo, ReactElement, useCallback} from 'react';
import {styled} from '@true/core';
import {IMG_BOOKING, IMG_MEETING, IMG_REQUEST, IMG_TIMEOFF, IMG_WEWORK} from "@/assets";
import {InteractionManager, View} from "react-native";
import {ScrollView} from 'react-native-gesture-handler'
import {Fonts, styledValue} from "@true/core";
import {IMessage} from "@/store/messages/types";
const ImgLogoApp = styled.Image`
  width: 24px;
  height: 24px;
  border-radius: 12px;
`;

const BtnAction = styled.TouchableOpacity.attrs(() => ({
    activeOpacity: 0.9
}))`
  height: 32px;
  padding: 0 8px;
  border-radius: 4px;
  background-color: ${styledValue.neutral8};
  flex-direction: row;
  align-items: center;
  margin-right: 12px;
`;

const Title = styled.Text`
  font-size: 14px;
  color: ${styledValue.neutral1};
  padding-left: 4px;
  font-family: ${Fonts.Bold};
`;

const Row = styled(ScrollView)`
  width: 100%;
  margin-top: 12px;
  height: 32px;
  padding-left: 16px;
`;

const ViewEnd = styled.View`
  width: 16px;
  height: 32px;
`;

const Action = ({icon, title, onPress}: {icon: ReactElement, title: string, onPress:() => void}) => {
    return (
        <BtnAction onPress={onPress}>
            {icon}
            <Title>
                {title}
            </Title>
        </BtnAction>
    )
}

export const ActionCreate = memo(({message}: { message: IMessage }) => {

    // const openWework = useCallback(() => {
    //     openCreateTaskScreen({
    //         channelId: message?.channel_id || "",
    //         taskName: message?.displayContent || ""
    //     })
    // }, [message])
    //
    // const openRequest = useCallback(() => {
    //     goBack();
    //     InteractionManager.runAfterInteractions(() => {
    //         openRequestScreen({
    //             channelId: message?.channel_id || "",
    //             requestName: message?.displayContent || ""
    //         })
    //     })
    // }, [message])
    //
    // const openMeeting = useCallback(() => {
    //     goBack();
    //     InteractionManager.runAfterInteractions(() => {
    //         openCreateMeetingScreen({
    //             channelId: message?.channel_id || "",
    //             content: message?.displayContent || "",
    //             username: message?.user?.username || ""
    //         })
    //     })
    // }, [message])
    //
    // const openTimeoff = useCallback(() => {
    //     goBack();
    //     InteractionManager.runAfterInteractions(() => {
    //         openTimeOffGroupScreen({
    //             content: message?.displayContent || "",
    //             channelId: message?.channel_id
    //         })
    //     })
    // }, [message])
    //
    // const openBooking = useCallback(() => {
    //     goBack();
    //     InteractionManager.runAfterInteractions(() => {
    //         openCreateBookingScreen({
    //             content: message?.displayContent || "",
    //             channelId: message?.channel_id
    //         })
    //     })
    // }, [message])

    return null
        // <View style={{width: '100%'}}>
        //     <Row
        //         horizontal={true}
        //         showsVerticalScrollIndicator={false}
        //         showsHorizontalScrollIndicator={false}
        //     >
        //         <Action
        //             icon={<ImgLogoApp source={IMG_TIMEOFF}/>}
        //             title={"+Timeoff"}
        //             onPress={openTimeoff}
        //         />
        //         <Action
        //             icon={<ImgLogoApp source={IMG_WEWORK}/>}
        //             title={"+Task"}
        //             onPress={openWework}
        //         />
        //         <Action
        //             icon={<ImgLogoApp source={IMG_MEETING}/>}
        //             title={"+Meeting"}
        //             onPress={openMeeting}
        //         />
        //         <Action
        //             icon={<ImgLogoApp source={IMG_BOOKING}/>}
        //             title={"+Booking"}
        //             onPress={openBooking}
        //         />
        //         <Action
        //             icon={<ImgLogoApp source={IMG_REQUEST}/>}
        //             title={"+Request"}
        //             onPress={openRequest}
        //         />
        //         <ViewEnd />
        //     </Row>
        // </View>

});
