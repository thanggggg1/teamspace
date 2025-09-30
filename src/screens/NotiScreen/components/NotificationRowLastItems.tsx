import { INotification, INotificationLast } from "@/store/notifications/types";
import React, { memo, useEffect, useMemo, useState } from "react";
import unescape from "lodash/unescape";
import moment from "moment";
import { styled } from "@true/core";
import { Icon } from "@true/ui";
import { UIHtml } from "./UIHtml";

const Wrapper = styled.View`
  max-width: 100%;
  margin-top: 4px;
`;

const ItemWrapper = styled.View`
  flex-direction: row;
  align-items: center;
  width: 100%;
`;

const ItemCaret = styled(Icon)`
  color: ${props => props.theme.neutral3};
`;

const Title = styled(UIHtml).attrs(({theme}) => ({
  textProps:{
    style: {
      height: 20,
      flex: 1
    }
  },
  baseFontStyle: {
    fontSize: 13,
    color: theme.neutral2,
    lineHeight: 20,
  },
  ignoredTags: [],
}))``;

const TimeText = styled.Text`
  font-size: 10px;
  color: ${props => props.theme.neutral2};
  padding-left: 8px;
`;

const _NotificationRowLast = ({last}: {last: INotificationLast}) => {
  const title = useMemo(() => {
    return unescape(last.title);
  }, [last.title]);

  const timeText = useMemo(() => {
    return moment(last.last_update).format('HH:mm');
  }, [last.last_update]);

  return (
    <ItemWrapper>
      <ItemCaret name={'chevron_right'} />
      <Title
        source={{html: `<numberofline1>${title}</numberofline1>`}}
      />
      <TimeText>{timeText}</TimeText>
    </ItemWrapper>
  );
};

const NotificationRowLast = memo(_NotificationRowLast);

type Props = {
  notification: INotification;
};

const _NotificationRowLastItems = ({notification}: Props) => {
  const [items, setItems] = useState<INotificationLast[]>([]);

  useEffect(() => {
    const immediate = setImmediate(() => {
      if (!notification.lasts) return;
      const lasts: INotificationLast[] = JSON.parse(notification.lasts);
      setItems(lasts);
    });

    return () => {
      clearImmediate(immediate);
    };
  }, [notification.data]);

  return (
    <Wrapper>
      {items.map((item: INotificationLast, index) => {
        return <NotificationRowLast key={'last-' + index} last={item} />;
      })}
    </Wrapper>
  );
};

const NotificationRowLastItems = memo(_NotificationRowLastItems);

export default NotificationRowLastItems;
