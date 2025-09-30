import React, {memo} from 'react';
import {Dimensions, View} from 'react-native';
import {Colors, FileType, Fonts, styled, useAsyncFn} from '@true/core';
import {FilePreviewItem} from './FilePreviewItem';
import {BottomSheetFooter, BottomSheetScrollView} from '@gorhom/bottom-sheet';
import {AnimatedBottomSpace, UIButton} from '@true/ui';
import {useInputBottomSheet} from '../../provider';
import {SBottomFooterView} from './CameraBottomSheet';

const width = Dimensions.get('window').width;
const Size = width / 3 - 8;

const WrapItem = styled.View`
  margin: auto;
  flex-direction: row;
  flex-wrap: wrap;
  width: 100%;
  padding-left: 6px;
`;

const ViewAdd = styled.TouchableOpacity<{size?: number}>`
  width: ${p => p.size || Size}px;
  height: ${p => p.size || Size}px;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  background-color: ${p => p.theme.neutral8};
  margin-right: 4px;
`;

const TextAdd = styled.Text`
  font-size: 13px;
  padding-top: 6px;
  color: ${p => p.theme.neutral1};
`;

const IconCamera = styled.Image`
  width: 24px;
  height: 24px;
  tint-color: ${p => p.theme.neutral1};
`;

export const FilesPreview = memo(function FilesPreview({
  files,
  onAddFile,
  onPressFile,
  onUpload,
}: {
  files: FileType[];
  onAddFile?: () => void;
  onPressFile?: (file: FileType) => void;
  onUpload: () => Promise<void>;
}) {
  const {animatedBottomFooter} = useInputBottomSheet();

  const [{loading}, _upLoad] = useAsyncFn(onUpload);

  return (
    <>
      <Wrapper>
        {files.length > 0 ? (
          <BottomSheetScrollView>
            <WrapItem>
              <ViewAdd onPress={onAddFile}>
                <IconCamera source={require('../../assets/file.png')} />
                <TextAdd>Files</TextAdd>
              </ViewAdd>
              {files.map(file => (
                <FilePreviewItem
                  key={file.uri}
                  file={file}
                  onPressFile={onPressFile}
                />
              ))}
            </WrapItem>
          </BottomSheetScrollView>
        ) : null}
      </Wrapper>
      <BottomSheetFooter animatedFooterPosition={animatedBottomFooter}>
        <SBottomFooterView>
          <SUIButton
            title={'Send (' + files.length + ')'}
            onPress={_upLoad}
            loading={loading}
            hideContentWhileLoading={true}
            loadingColor={Colors.white}
          />
          <View style={{height: 16}} />
          <AnimatedBottomSpace />
        </SBottomFooterView>
      </BottomSheetFooter>
    </>
  );
});

const Wrapper = styled.View`
  flex: 1;
  background-color: ${p => p.theme.backgroundColor};
`;

const SView = styled.View`
  align-items: center;
  height: 0;
  justify-content: flex-end;
`;

const SUIButton = styled(UIButton).attrs(p => ({
  textStyle: {
    color: Colors.white,
    fontSize: 16,
    lineHeight: 22,
    fontFamily: Fonts.Medium,
  },
}))`
  background-color: ${p => p.theme.primaryColor};
  padding: 12px 16px;
  border-radius: 8px;
  width: 70%;
  align-items: center;
  justify-content: center;
  //overflow: scroll;
  height: 48px;
`;
