import {memo} from 'react';
import {UIButton} from '@true/ui';
import {Colors, Fonts, goBack, useTheme} from '@true/core';
import Modal from 'react-native-modal';
import styled from 'styled-components/native';
import {StyleSheet} from 'react-native';
import { Icons } from "@true/asset";

interface DiscardDialogProps {
  title: string;
  content: string;
  visible: boolean;
  onClose: () => void;
}
export const DiscardDialog = memo(function ({
  title,
  content,
  visible,
  onClose,
}: DiscardDialogProps) {
  const theme = useTheme();
  return (
    <Modal
      isVisible={visible}
      onDismiss={onClose}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      avoidKeyboard={true}
      presentationStyle={'overFullScreen'}
      onSwipeComplete={onClose}
      backdropTransitionOutTiming={0}
      hideModalContentWhileAnimating={true}
      useNativeDriver={true}
      statusBarTranslucent={true}
      animationIn={'zoomIn'}
      animationOut={'zoomOut'}>
      <SWrapper>
        <HeaderWrapper>
          <SCloseButton disabled={true} />
          <STitleHeader>{title}</STitleHeader>
          <SCloseButton source={Icons.Outlined.X_MARK} onPress={onClose} />
        </HeaderWrapper>
        {content ? <SContent>{content}</SContent> : null}
        <SBottomButton>
          <SButton
            onPress={onClose}
            title={'Cancel'}
            colorBorder={theme.primaryColor}
            backgroundColor={theme.white}
            textStyle={styles.textStyleCancel}
          />
          <SButton
            onPress={goBack}
            title={'Confirm'}
            colorBorder={theme.primaryColor}
            backgroundColor={theme.primaryColor}
            textStyle={styles.textStyleConfirm}
          />
        </SBottomButton>
      </SWrapper>
    </Modal>
  );
});

const SWrapper = styled.View`
  border-radius: 8px;
  background-color: #fff;
  overflow: hidden;
  padding: 12px 16px;
  justify-content: center;
  align-items: center;
  width: 90%;
  align-self: center;
`;

const HeaderWrapper = styled.View`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 12px;
`;

const SCloseButton = styled(UIButton).attrs(p => ({
  imageSize: 24,
  imageStyle: {
    tintColor: p.theme.neutral01,
  },
}))`
  width: 24px;
  height: 24px;
`;

const STitleHeader = styled.Text`
  font-size: 18px;
  line-height: 24px;
  font-family: ${Fonts.Medium};
  color: ${p => p.theme.neutral1};
`;

const SContent = styled.Text`
  font-size: 14px;
  line-height: 20px;
  color: ${p => p.theme.neutral01};
  font-family: ${Fonts.Regular};
  text-align: center;
`;

const SBottomButton = styled.View`
  margin-top: 24px;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-end;
  width: 100%;
`;

const SButton = styled(UIButton)<{
  colorBorder: string;
  backgroundColor: string;
}>`
  border-width: 1px;
  border-radius: 8px;
  border-color: ${p => p.colorBorder};
  width: 46%;
  justify-content: center;
  align-items: center;
  background-color: ${p => p.backgroundColor};
`;

const styles = StyleSheet.create({
  textStyleCancel: {
    fontFamily: Fonts.Medium,
    fontSize: 16,
    lineHeight: 24,
    paddingVertical: 8,
    color: '#4D4DD4',
  },
  textStyleConfirm: {
    fontFamily: Fonts.Medium,
    fontSize: 16,
    lineHeight: 24,
    paddingVertical: 8,
    color: Colors.white,
  },
});
