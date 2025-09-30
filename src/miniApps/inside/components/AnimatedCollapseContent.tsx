import React, {memo} from "react";
import {LayoutChangeEvent} from "react-native";
import styled from "styled-components/native";
import Animated, {
    SharedValue,
    useAnimatedReaction,
    useAnimatedStyle,
    useSharedValue,
    useWorkletCallback,
    withTiming,
} from "react-native-reanimated";
import LinearGradient from "react-native-linear-gradient";
import {HTMLRenderer} from "@true/ui";
import {Fonts} from "@true/core";
import { hexToRgbA } from "@inside/utils";

interface Props {
  content?: string;
  backgroundColor?: string;
  textColor?: string;
  blurColor?: string;
  maxHeight?: SharedValue<number>;
}

export const AnimatedCollapseContent = memo(
  ({ content, backgroundColor, textColor, blurColor, maxHeight }: Props) => {
    const contentHeight = useSharedValue(0);
    const height = useSharedValue(80);
    const visible = useSharedValue(true);

    const onLayout = useWorkletCallback(
      ({
        nativeEvent: {
          layout: { height: _height },
        },
      }: LayoutChangeEvent) => {
        contentHeight.value = _height;
        visible.value = _height > 80;
      },
      [contentHeight]
    );

    useAnimatedReaction(
      () => ({
        _maxHeight: maxHeight?.value,
        _contentHeight: contentHeight.value,
      }),
      (cur, prev) => {
        if (cur._maxHeight && cur._contentHeight && height.value === 80) {
          height.value = Math.min(cur._maxHeight, cur._contentHeight);
          visible.value = cur._maxHeight < cur._contentHeight;
        }
      }
    );

    const animatedStyle = useAnimatedStyle(() => {
      if (!height.value) {
        return {
          overflow: "scroll",
        };
      }

      return {
        maxHeight: height.value,
        overflow: "scroll",
      };
    });

    const animatedBlurStyle = useAnimatedStyle(() => {
      return {
        opacity: visible.value ? 1 : 0,
        height: visible.value ? 29 : 0,
      };
    });

    const animatedButtonStyle = useAnimatedStyle(() => {
      return {
        maxHeight: visible.value ? 200 : 0,
        overflow: "scroll",
      };
    });

    const onSeeMore = useWorkletCallback(() => {
      visible.value = !visible.value;
      if (maxHeight) {
        if (maxHeight.value > 0) {
          if (contentHeight.value > maxHeight.value) {
            height.value = withTiming(
              contentHeight.value,
              { duration: 500 },
              (finished) => {
                if (finished) {
                  maxHeight.value = contentHeight.value;
                }
              }
            );
          }
        } else {
          height.value = withTiming(
            contentHeight.value,
            { duration: 500 },
            (finished) => {
              if (finished) {
                maxHeight.value = contentHeight.value;
              }
            }
          );
        }
      } else {
        height.value = withTiming(contentHeight.value, { duration: 500 });
      }
    }, []);

    if (!content) {
      return null;
    }

    return (
      <SContentContainer backgroundColor={backgroundColor}>
        <Animated.View style={animatedStyle}>
          <Animated.View onLayout={onLayout}>
            <HTMLRenderer
              htmlContent={content || ""}
              containerStyle={[
                {
                  overflow: "hidden",
                  backgroundColor: "transparent",
                },
              ]}
              defaultTextProps={{
                style: {
                  fontSize: 14,
                  lineHeight: 20,
                  color: textColor || "#333",
                },
              }}
            />
          </Animated.View>
          <Animated.View
            style={[
              animatedBlurStyle,
              {
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
              },
            ]}
          >
            <LinearGradient
              colors={[
                hexToRgbA(blurColor || "#ffffff", 0),
                hexToRgbA(blurColor || "#ffffff", 0.3),
                hexToRgbA(blurColor || "#ffffff", 0.4),
                hexToRgbA(blurColor || "#ffffff", 0.5),
                hexToRgbA(blurColor || "#ffffff", 0.6),
                hexToRgbA(blurColor || "#ffffff", 0.7),
                hexToRgbA(blurColor || "#ffffff", 0.8),
                hexToRgbA(blurColor || "#ffffff", 0.9),
                hexToRgbA(blurColor || "#ffffff", 1),
              ]}
              style={{
                height: "100%",
                width: "100%",
              }}
            />
          </Animated.View>
        </Animated.View>

        <SButton onPress={onSeeMore}>
          <Animated.View style={animatedButtonStyle}>
            <SBlueText>See more</SBlueText>
          </Animated.View>
        </SButton>
      </SContentContainer>
    );
  }
);

const SContentContainer = styled(Animated.View)<{ backgroundColor?: string }>`
  margin-bottom: 16px;
  border-radius: 8px;
  overflow: scroll;
  background-color: ${(props) => props.backgroundColor || "#fff"};
`;

const SButton = styled.TouchableOpacity`
  flex: 1;
  justify-content: center;
  align-items: center;
  overflow: scroll;
`;

const SBlueText = styled.Text`
  font-size: 14px;
  line-height: 24px;
  color: #267cde;
  font-family: ${Fonts.Medium};
`;
