import { StyleSheet } from "react-native";
import { styled } from "@true/core";

export const globalStyles = StyleSheet.create({
  mt4: {
    marginTop: 4,
  },
  ml8: {
    marginLeft: 8,
  },
  mb4: {
    marginBottom: 4,
  },
  mr4: {
    marginRight: 4,
  },
  ml4: {
    marginLeft: 4,
  },
  mt16: {
    marginTop: 16,
  },
  mr8: {
    marginRight: 8,
  },
  mt8: {
    marginTop: 8,
  },
  ml_4: {
    marginLeft: -4,
  },
  mb8: {
    marginBottom: 8,
  },
  mt12: {
    marginTop: 12,
  },
  ml12: {
    marginLeft: 12,
  },
  mb12: {
    marginBottom: 12,
  },
});

export const FlexBox = styled.View`
  flex-direction: row;
  align-items: center;
`;
