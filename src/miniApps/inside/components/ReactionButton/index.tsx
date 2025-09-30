import { memo, useCallback } from "react";
import { TouchableOpacity } from "react-native";
import {styled} from "@true/core";
import { EReaction } from "@inside/utils/Reaction";
import Animated, { useSharedValue, useWorkletCallback } from "react-native-reanimated";

interface ReactionButtonProps {
  keyName: EReaction;
  image: any;
  onPress: (keyName: EReaction) => void;
  onChangePosition: (value: number) => void;
  type: EReaction;
}

export const ReactionButton = memo(function(props: ReactionButtonProps) {
  const { image, onPress, keyName, onChangePosition, type } = props;
  const leftPosition = useSharedValue(0);

  const onChangeEmotion = useCallback(() => {
    onPress(keyName);
    onChangePosition(leftPosition.value);
  }, [keyName]);

  const measureLoadingBar = useWorkletCallback(({ nativeEvent }: any) => {
    leftPosition.value = nativeEvent.layout.x;
  }, []);

  return (
    <Animated.View onLayout={measureLoadingBar}>
      <TouchableOpacity
        onPress={onChangeEmotion}
        style={{ alignItems: "center" }}>
        <SDotActive isActive={type === keyName} />
        <SIconReaction source={image} />
      </TouchableOpacity>
    </Animated.View>
  );
});
const SIconReaction = styled.Image`
  width: 32px;
  height: 32px;
  margin-top: 2px;
  margin-right: 6px;
  margin-left: 6px;
`;

const SDotActive = styled.View<{ isActive: boolean }>`
  width: 4px;
  height: 4px;
  border-radius: 2px;
  background-color: ${p => (p.isActive ? "#2a91d6" : "black")};
`;
