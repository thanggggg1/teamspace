import { styled } from "@true/core";
import React, { memo, useCallback, useMemo } from "react";
import { FlexCenter, IBase64, STextDivider } from "@inside/utils/helper";
import { useAnnouncements } from "@inside/store/announcements";
import { Buffer } from "buffer";
import { getInsideChannels } from "@inside/store/channels";
import { UIText } from "@true/ui";
import { navigateToDetailPostScreen } from "@inside/utils";
import { Pressable } from "react-native";
import moment from "moment";
import { globalStyles } from "@inside/utils/globalStyle";
import { Icons } from "@true/asset";

interface AnnouncementThumbnailProps {
  id: number | undefined;
}

export const AnnouncementThumbnail = memo(function(
  props: AnnouncementThumbnailProps
) {
  const { id } = props;
  const data = useAnnouncements(id);
  const channel = getInsideChannels(data?.channel_id || 0);
  const coverImage = useMemo(() => {
    const str = Buffer.from(data?.image || "", "base64").toString("utf-8");
    if (str) {
      const _image: IBase64 = JSON.parse(str);

      if (_image && _image.image) {
        return _image;
      }
    }
    return null;
  }, [data?.image]);
  const onNavigateToDetail = useCallback(() => {
    navigateToDetailPostScreen({
      id: id || 0,
    });
  }, [id]);

  return (
    <SContainer onPress={onNavigateToDetail}>
      <SImageView>
        <SImage source={{ uri: coverImage?.image || "" }} resizeMode={"cover"} />
      </SImageView>
      <SInfoView>
        <UIText.HeaderSmall numberOfLines={2}>{data?.name}</UIText.HeaderSmall>
        <SRowCenter style={globalStyles.mt4}>
          <SIcon source={Icons.Filled.GLOBAL} />
          <STextGrey numberOfLines={1}>{channel?.name}</STextGrey>
        </SRowCenter>
        <SRowCenter>
          <SIcon source={Icons.Filled.USER} />
          <STextGrey numberOfLines={1}>{channel?.name}</STextGrey>
        </SRowCenter>
        <SRowCenter>
          <SIcon source={Icons.Filled.CLOCK} />
          <STextGrey numberOfLines={1}>
            {moment(
              // @ts-ignore*/}
              data?.since * 1000
            ).format("HH:mm DD/MM/YYYY")}
          </STextGrey>
          {data?.seens && data?.seens?.length > 0 ? (
            <>
              <STextDivider> | </STextDivider>
              <STextGreen>{`Seen by ${data?.seens?.length}`} </STextGreen>
            </>
          ) : null}
        </SRowCenter>
      </SInfoView>
    </SContainer>
  );
});
const SContainer = styled(Pressable)`
  flex-direction: row;
  padding: 16px;
  background-color: white;
  border-bottom-width: 1px;
  border-bottom-color: ${p => p.theme.neutral6};
`;
const SInfoView = styled.View`
  flex: 3;
`;
const SImageView = styled.View`
  display: flex;
  flex: 2;
  margin-right: 12px;
  background-color: ${p => p.theme.neutral7};
  border-radius: 8px;
`;
const SImage = styled.Image`
  height: 100%;
  width: 100%;
  max-height: 100px;
  border-radius: 8px;
`;
const STextGrey = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;
const STextGreen = styled(STextGrey)`
  color: #05944f;
`;
const SRowCenter = styled(FlexCenter)`
  margin-bottom: 8px;
`;
const SIcon = styled.Image`
  width: 16px;
  height: 16px;
  tint-color: ${p => p.theme.neutral2};
  margin-right: 4px;
`;
