import React, {memo, useCallback, useMemo} from 'react';
import {Colors, File, Fonts, styled, styledValue} from '@true/core';
import {Keyboard, Linking} from 'react-native';
import {Moment} from 'moment';
import {ChatMessagePosition, RawAttachmentFile} from '@/global';
import {StyledWrapper} from '@/components/Message/Types/StyledWrapper';
import {UIText} from '@true/ui';

const FILE_EXTENSION_MATCH = /\.([a-z0-9]+)$/i;

interface AttachmentProps {
  attachment: RawAttachmentFile;
  messageTime: Moment;
  pos?: ChatMessagePosition;
  isPinned?: boolean;
  isFirst?: boolean;
  isMe?: boolean;
  isInModal?: boolean;
}

const Attachment = memo(function Attachment({
  attachment,
  messageTime,
  pos,
  isPinned,
  isFirst,
  isMe,
  isInModal,
}: AttachmentProps) {
  const onPressDownload = useCallback(() => {
    if (
      attachment.tfile.src &&
      /\.(doc|docx|xls|xlsx)$/i.test(attachment.tfile.src)
    ) {
      Linking.openURL(
        `https://view.officeapps.live.com/op/embed.aspx?src=${attachment.tfile.src}`,
      ).then();
    } else {
      File.download({
        url: attachment.tfile.src,
        filename: attachment.tfile.name,
      }).then();
    }
    Keyboard.dismiss();
  }, [attachment]);

  const filename = attachment.tfile?.name || attachment?.name || '';

  const extension = useMemo(() => {
    const extensionTest = filename.match(FILE_EXTENSION_MATCH);
    if (!extensionTest || !extensionTest[1]) return null;
    return extensionTest[1];
  }, [filename]);

  return (
    <StyledWrapper
      noPadding={true}
      isMe={isMe}
      pos={pos}
      pinned={isPinned}
      isFirst={isFirst}
      isInModal={isInModal}>
      <STextView>
        <SText pos={isMe ? ChatMessagePosition.RIGHT : pos}>
          Shared a file
        </SText>
      </STextView>
      <StyledAttachmentTouchableInside onPress={onPressDownload}>
        <SFileImage source={File.getImageFile({ext: attachment.tfile.ext})} />
        <AttachmentContent>
          <StyledAttachmentTitle numberOfLines={1}>
            {filename}
          </StyledAttachmentTitle>
          {/*<StyledAttachmentTime>*/}
          {/*  {[*/}
          {/*    extension?.toUpperCase(),*/}
          {/*    attachment.tfile.size ? attachment.tfile.size + ' KB' : undefined,*/}
          {/*    messageTime.format('HH:mm'),*/}
          {/*  ]*/}
          {/*    .filter(Boolean)*/}
          {/*    .join(' · ')}*/}
          {/*</StyledAttachmentTime>*/}
        </AttachmentContent>
      </StyledAttachmentTouchableInside>
    </StyledWrapper>
  );
});

export default Attachment;

const AttachmentContent = styled.View``;

const StyledAttachmentTitle = styled(UIText.CaptionMedium500)`
  color: ${styledValue.neutral1};
  flex: 1;
  margin-right: 12px;
`;

const StyledAttachmentTime = styled.Text`
  font-size: 12px;
  color: ${styledValue.neutral3};
  line-height: 20px;
`;

const StyledAttachmentTouchableInside = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  background-color: ${styledValue.neutral7};
  padding: 8px 12px;
`;

const FileImage = () => (
  <_FileImageWrapper>
    <_FileImage source={require('../../assets/file.png')} />
  </_FileImageWrapper>
);

const _FileImageWrapper = styled.View`
  width: 40px;
  height: 40px;
  background-color: ${styledValue.neutral1}32;
  border-radius: 20px;
  align-items: center;
  justify-content: center;
`;
const _FileImage = styled.Image``;

const STextView = styled.View`
  padding: 8px 12px;
`;

const SText = styled(UIText.BodyMedium400)<{pos?: ChatMessagePosition}>`
  color: ${p =>
    p.pos == ChatMessagePosition.LEFT ? p.theme.neutral1 : Colors.white};
`;

const STouchableOpacity = styled.TouchableOpacity`
  flex-direction: row;
`;

const SFileImage = styled.Image`
  height: 16px;
  width: 16px;
  margin-right: 4px;
`;
