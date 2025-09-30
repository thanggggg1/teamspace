import { Fonts, useUser } from "@true/core";
import { memo, useCallback } from "react";
import {styled} from "@true/core";
import { globalStyles } from "@inside/utils/globalStyle";
import { Icons } from "@true/asset";
import { useInsideChannels } from "@inside/store/channels";
import moment from "moment";
import { Avatar } from "@true/ui";
import { formatPlainText, navigateToDetailPostScreen } from "@inside/utils";
import { useTopics } from "@inside/store/topics";
import SeeMore from "@inside/components/Text/SeeMore";

interface TopicThumbnailProps {
  id: number;
}

export const TopicThumbnail = memo(function(props: TopicThumbnailProps) {
  const { id } = props;
  const data = useTopics(id);
  const user = useUser(data?.user_id);
  const channel = useInsideChannels(data?.channel_id);

  const onNavigateToDetail = useCallback(() => {
    navigateToDetailPostScreen({
      id: id,
    });
  }, []);

  return (
    <SContainer onPress={onNavigateToDetail}>
      <SRow style={{ minHeight: 40, alignItems: "flex-start", marginBottom: 8 }}>
        <Avatar size={40} userKey={data?.user_id || "0"} />
        <STextView style={globalStyles.ml8}>
          <STitle numberOfLines={2}>{data?.name}</STitle>
        </STextView>
      </SRow>
      <SeeMore
        id={"topic" + id.toString()}
        numberOfLines={2}
        style={{ fontSize: 12, lineHeight: 16, color: "#242424" }}
        linkStyle={{ fontSize: 12, lineHeight: 16 }}>
        {formatPlainText(data?.content || "")}
      </SeeMore>
      <SInfoRow>
        <STextGrey>Created by: </STextGrey>
        <STextOwner>{user?.name}</STextOwner>
      </SInfoRow>
      <SInfoRow>
        <SIcon>
          <SImageIcon source={Icons.Outlined.CALENDAR} />
        </SIcon>
        <STextGrey>{`${
          // @ts-ignore
          moment(data?.since * 1000).format("HH:mm DD/MM/YYYY")
        }  |  Seen by ${data?.seens.length}`}</STextGrey>
      </SInfoRow>
    </SContainer>
  );
});
const SContainer = styled.TouchableOpacity`
  background-color: white;
  padding: 16px 16px 20px 16px;
  border-bottom-width: 1px;
  border-bottom-color: #ebebeb;
  margin-top: 8px;
`;

const STextView = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  flex: 1;
`;
const STitle = styled.Text`
  font-family: ${Fonts.Regular};
  
  font-weight: 700;
  font-size: 16px;
  line-height: 24px;
  color: #242424;
`;
const SRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  max-height: 48px;
`;
const SImageView = styled.View`
  width: 25%;
  align-items: center;
  justify-content: center;
  background-color: #2a91d6;
`;
const SInfoRow = styled(SRow)`
  margin-top: 8px;
`;
const STextGrey = styled.Text`
  font-family: ${Fonts.Regular};
  
  font-weight: 400;
  font-size: 12px;
  line-height: 16px;
  color: #666666;
`;
const STextOwner = styled(STextGrey)`
  color: #267cde;
  font-weight: 500;
`;
const SIcon = styled.View`
  width: 16px;
  height: 16px;
  align-items: center;
  justify-content: center;
  margin-right: 4px;
`;
const SImageIcon = styled.Image`
  width: 16px;
  height: 16px;
`;
