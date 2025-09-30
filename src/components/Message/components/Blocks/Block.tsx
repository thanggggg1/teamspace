import React, {memo, useCallback, useMemo} from 'react';
import {Dimensions, Keyboard, TextStyle} from 'react-native';
import {
  decodeHtml,
  Fonts,
  styledValue,
  useLinkPress,
  useTheme,
} from '@true/core';
import {ChatMessagePosition, ParsedBlock, ParsedBlockField} from '@/global';
import {HTMLRenderer} from '@true/ui';
import {styled} from '@true/core';
import {StyledWrapper} from '../../Types/StyledWrapper';
import {useMessageContent} from '@/screens/MessageScreen/component/List/messageProvider';
import {ScrollView} from 'react-native-gesture-handler';

interface BlockProps {
  block: ParsedBlock;
  title?: string;
  isPinned?: boolean;
  isReply?: boolean;
  isInModal?: boolean;
  imageTapHandlerWaitFor?: React.Ref<unknown> | React.Ref<unknown>[];
}

const ViewContent = styled.View`
  background-color: ${styledValue.backgroundColor};
  border-radius: 8px;
  margin: 4px 0;
  padding: 4px 8px;
`;

const Block = memo(function Block({
  block,
  title,
  isReply,
  isPinned,
  isInModal,
  imageTapHandlerWaitFor,
}: BlockProps) {
  const theme = useTheme();
  const onLinkPress = useLinkPress();

  const onPress = useCallback(() => {
    if (!block.title_url) return;

    Keyboard.dismiss();
    onLinkPress(block.title_url).then();
  }, [block]);

  const fontStyle: TextStyle = useMemo(() => {
    return {
      fontSize: 12,
      color: theme.neutral2,
      fontWeight: 'normal',
    };
  }, [theme]);

  const tagsStyles = useMemo(() => {
    return {
      i: {
        fontStyle: 'normal',
        fontSize: 12,
      },
      em: {
        color: '#242424',
        fontFamily: Fonts.Normal,
        fontWeight: '500',
        fontSize: 12,
      },
      b: {
        color: '#242424',
        fontFamily: Fonts.Normal,
        fontWeight: '500',
        fontSize: 12,
      },
    };
  }, [theme]);

  const {isImageTaping} = useMessageContent();

  return (
    <>
      {title ? (
        <Container>
          <HTMLRenderer
            htmlContent={title.replace(/{{@(?<name>.*?)}}/g, '@$<name>')}
            containerStyle={fontStyle}
          />
        </Container>
      ) : null}
      {/*<Wrapper disabled={!block.title_url} onPress={onPress}>*/}
      <StyledWrapper
        isReply={isReply}
        pinned={isPinned}
        isFirst={true}
        pos={ChatMessagePosition.LEFT}
        isInModal={true}
        fixedWidth={true}
        noPadding={true}
        renderToHardwareTextureAndroid>
        {/*{title*/}
        {/*    ? <>*/}
        {/*        <HTML source={{html: title}} baseFontStyle={fontStyle} tagsStyles={tagsStyles}/>*/}
        {/*        <Divider style={BaseStyles.mt6}/>*/}
        {/*    </>*/}
        {/*    : null*/}
        {/*}*/}
        {!!block.title || !!block.content ? (
          <STitleView>
            {!!block.title ? <Title>{decodeHtml(block.title)}</Title> : null}
            {!!block.content ? (
              <Content>{decodeHtml(block.content)}</Content>
            ) : null}
          </STitleView>
        ) : null}

        {block.fields.length > 0 && (
          <FieldsWrapper
            horizontal
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps={'always'}
            // onStartShouldSetResponder={() => true}
          >
            {block.fields.map((field, index) => {
              return (
                <FieldWrapper key={index} isFirst={index === 0}>
                  <FieldTitle>{decodeHtml(field.label)}</FieldTitle>
                  <HTMLRenderer
                    htmlContent={field.value}
                    imageProps={{
                      scale: isReply ? 0.76 * 0.5 : 0.76,
                      tapHandlerWaitFor: imageTapHandlerWaitFor,
                      isTapping: isImageTaping,
                    }}
                    isOpenScreen={true}
                    containerStyle={{
                      // @ts-ignore
                      color: isReply ? theme.neutral3 : theme.neutral2,
                      fontSize: isReply ? '80%' : '90%',
                    }}
                  />
                  {/*<FieldContent numberOfLines={3}>*/}
                  {/*  {decodeHtml(field.value)}*/}
                  {/*</FieldContent>*/}
                </FieldWrapper>
              );
            })}
          </FieldsWrapper>
        )}
      </StyledWrapper>
      {/*</Wrapper>*/}
    </>
  );
});

export default Block;

const Container = styled.View`
  width: ${Dimensions.get('window').width * 0.7}px;
  //margin-right: 20px;
`;
const Wrapper = styled.TouchableOpacity`
  // background-color: ${styledValue.neutral8};
  // padding: 8px 12px;
  // border-radius: 12px;
  // margin-top: 4px;
  //width: 90%;
`;

const Title = styled.Text`
  font-size: 13px;
  color: ${styledValue.neutral1};
  font-family: ${Fonts.Bold};
  line-height: 20px;
`;

const Content = styled.Text`
  font-size: 12px;
  color: ${styledValue.neutral2};
`;

const FieldsWrapper = styled(ScrollView).attrs({
  contentContainerStyle: {
    // paddingHorizontal: 12,
    alignItems: 'flex-start',
  },
})`
  flex: 0;
  //margin: 8px -12px 4px;
`;

const STitleView = styled.View`
  padding: 8px 12px 0 12px;
`;

const FieldWrapper = styled.View<{isFirst?: boolean}>`
  background-color: ${styledValue.neutral8};
  margin-top: 8px;
  margin-bottom: 8px;
  margin-left: ${p => (p.isFirst ? 12 : 28)}px;
  //padding: 8px 16px;
  //margin-right: 12px;
  //border-radius: 12px;
  //max-width: 120px;
`;

const FieldTitle = styled.Text`
  font-size: 12px;
  color: ${p => p.theme.neutral1};
  line-height: 16px;
`;

const FieldContent = styled.Text`
  font-size: 13px;
  color: ${styledValue.neutral3};
  line-height: 18px;
`;
