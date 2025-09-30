import React, { memo } from "react";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import Metrics from "@inside/assets/Metrics";
import { View } from "react-native";

export const SkeletonAnnouncement = memo(function SkeletonAnnouncement(){
  return (
    <View style={{
      flex:1
    }}>
      <SkeletonPlaceholder borderRadius={4}>
        <SkeletonPlaceholder.Item
          padding={6}
          flexDirection="row"
          marginBottom={24}
          alignItems="flex-start">
          <SkeletonPlaceholder.Item
            width={Metrics.screen.width * 0.4}
            height={100}
            borderRadius={8}
          />
          <SkeletonPlaceholder.Item marginLeft={8}>
            <SkeletonPlaceholder.Item
              width={Metrics.screen.width * 0.6}
              height={20}
            />
            <SkeletonPlaceholder.Item
              width={Metrics.screen.width * 0.4}
              height={20}
              marginTop={4}
            />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
    </View>
  )
})
