import React, {memo, useCallback, useMemo} from 'react';
import {Buffer} from 'buffer';
import {
  IC_BACK,
  IMG_MEETING,
  IMG_REQUEST,
  IMG_TIMEOFF,
  IMG_WEWORK,
} from '@/assets';
import {Row} from '@/components';
import {Icon} from '@/components/Globals';
import {Fonts, styledValue, translate, useLinkPress, useUser} from '@true/core';
import {styled} from '@true/core';
import {unescapeString} from '@/utils/string';
import {StyledWrapper} from '@/components/Message/Types/StyledWrapper';

const Wrapper = styled.View`
  padding: 8px 12px;
  border-radius: 12px;
  background-color: ${styledValue.neutral8};
  width: 85%;
`;

const ViewContent = styled.View`
  background-color: ${styledValue.backgroundColor};
  border-radius: 8px;
  margin: 4px 0;
  padding: 4px 8px;
`;

const StyledName = styled.Text`
  margin-right: 5px;
  font-size: 12px;
  color: ${styledValue.neutral2};
  line-height: 20px;
`;

const StyledRequestName = styled.Text`
  margin-right: 5px;
  font-size: 14px;
  color: ${styledValue.neutral1};
  line-height: 20px;
  font-family: ${Fonts.Bold};
`;

const StyledGroup = styled.Text`
  margin-right: 5px;
  font-size: 12px;
  color: ${styledValue.neutral2};
  line-height: 20px;
`;

const Grey1 = styled.Text`
  font-family: ${Fonts.Bold};
  color: ${styledValue.neutral1};
`;

const ImgAppIcon = styled.Image`
  width: 24px;
  height: 24px;
`;

const BtnViewDetail = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  align-self: flex-end;
  margin-top: 8px;
  margin-bottom: 8px;
`;

const TextViewDetail = styled.Text`
  font-size: 12px;
  color: #007aff;
`;

export const Task = memo(function Task({
  content,
  isPinned,
  isFirst,
  isReply,
  isInModal,
}: {
  content: string;
  isPinned?: boolean;
  isFirst?: boolean;
  isReply?: boolean;
  isInModal?: boolean;
}) {
  const onLinkPress = useLinkPress();
  const decodedContent = useMemo(() => {
    try {
      const result = JSON.parse(
        Buffer.from(content || '', 'base64').toString('utf-8'),
      );
      return result;
    } catch (e) {
      return {};
    }
  }, [content]);

  const onPress = useCallback(() => {
    onLinkPress(decodedContent?.url || '').then();
  }, [onLinkPress, decodedContent]);

  const iconApp = useMemo(() => {
    if (decodedContent?.app === 'wework') {
      return IMG_WEWORK;
    }
    if (decodedContent?.app === 'metting') {
      return IMG_MEETING;
    }
    if (decodedContent?.app === 'request') {
      return IMG_REQUEST;
    }
    if (decodedContent?.app === 'timeoff') {
      return IMG_TIMEOFF;
    }
    return undefined;
  }, [decodedContent]);

  const assign = useUser(decodedContent?.assign_to);
  if (!decodedContent) {
    return null;
  }

  return (
    <StyledWrapper
      pinned={isPinned}
      isFirst={isFirst}
      isReply={isReply}
      isInModal={isInModal}>
      <Row
        style={{
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <StyledName numberOfLines={1}>{translate('Created a task')}</StyledName>
        {iconApp ? <ImgAppIcon source={iconApp} /> : null}
      </Row>
      <ViewContent>
        <StyledRequestName numberOfLines={2}>
          {unescapeString(decodedContent?.name || '')}
        </StyledRequestName>
        <StyledGroup>
          {translate('Project')}:{' '}
          <Grey1>{unescapeString(decodedContent?.project_name || '')}</Grey1>
        </StyledGroup>
        {decodedContent?.tasklist ? (
          <StyledGroup>
            {translate('Tasklist')}:{' '}
            <Grey1>{decodedContent?.tasklist || ''}</Grey1>
          </StyledGroup>
        ) : null}
        <StyledGroup>
          {translate('Assigned to')}: <Grey1>{assign?.name || ''}</Grey1>
        </StyledGroup>

        <BtnViewDetail onPress={onPress}>
          <TextViewDetail>{translate('View detail')}</TextViewDetail>
          <Icon
            source={IC_BACK}
            style={{transform: [{rotate: '180deg'}]}}
            size={12}
            color={'#007AFF'}
          />
        </BtnViewDetail>
      </ViewContent>
    </StyledWrapper>
  );
});
