import React, { RefObject } from "react";
import { MyBottomSheet, MyTextInput, useAnimatedSnapPoints } from "@true/ui";
import { memoForwardRef, styled } from "@true/core";
import { ActivityIndicator } from "react-native";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";

export const AddPollSheet = memoForwardRef(function AddPollOptions({
                                                                     value,
                                                                     onChangeText,
                                                                     onPress,
                                                                     loading
                                                                   }: {
  onChangeText: (value: string) => void;
  value: string;
  onPress: () => void;
  loading: boolean;
}, ref: RefObject<BottomSheetModal>) {

  const { animatedSnapPoints, onViewLayout } = useAnimatedSnapPoints();

  return (
    <MyBottomSheet ref={ref} snapPoints={animatedSnapPoints}>
      <BottomSheetView onLayout={onViewLayout("headers")}>
        <SContainer>
          <MyTextInput
            required
            keyName={""}
            title={"Option name"}
            value={value}
            onTextChange={(keyName, _value) => {
              onChangeText(_value);
            }}
            placeholder={"Option name"}
          />
          <SButton onPress={onPress}>
            {loading ? <ActivityIndicator /> : <Title>Add options</Title>}
          </SButton>
        </SContainer>
      </BottomSheetView>
    </MyBottomSheet>
  );
});
const SContainer = styled.View`
  background-color: #fff;
  flex: 1;
  padding: 0 16px;
`;
const SButton = styled.TouchableOpacity<{ height?: number; bgColor?: string }>`
  width: 100%;
  height: ${p => p.height || 44}px;
  border-radius: 4px;
  align-items: center;
  justify-content: center;
  background-color: ${p => p.bgColor || p.theme.primaryColor};
  margin-top: 12px;
`;
const Title = styled.Text`
  font-size: 16px;
  color: #fff;
`;
