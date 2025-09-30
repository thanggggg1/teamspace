import { memo } from "react";
import {styled} from "@true/core";
import { View } from "react-native";
import { globalStyles } from "@inside/utils/globalStyle";
import { Fonts } from "@true/core";

interface AccessItemProps {
  icon: any;
  title: string;
  onPress:()=>void;
}

export const AccessItem = memo(function(props: AccessItemProps) {
  const { icon, title,onPress} = props;
  return (
    <SContainer onPress={onPress}>
      <SIcon>
        <SImage source={icon} />
      </SIcon>
      <View style={globalStyles.mt4}>
        <STextItem>{title}</STextItem>
      </View>
    </SContainer>
  );
});
const SContainer = styled.TouchableOpacity`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
`;
const SIcon = styled.View`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: #f5f5f5;
  align-items: center;
  justify-content: center;
`;
const STextItem = styled.Text`
  font-family: ${Fonts.Regular};
  
  font-weight: 400;
  font-size: 12px;
  line-height: 16px;
  color: #242424;
`;
const SImage = styled.Image`
  tint-color: #242424;
`;
