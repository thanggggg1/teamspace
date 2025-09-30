import React, {memo, useCallback, useState} from 'react';
import {DynamicHeader} from '@true/ui';
import {
  translate,
  styledValue,
  useNavigationParams,
  Fonts,
  styled,
} from '@true/core';
import {FilesPage} from './ChannelFiles/FilesPage';
import {ImagesPage} from './ChannelFiles/ImagesPage';

const ViewRow = styled.View`
  height: 44px;
  width: 100%;
  flex-direction: row;
  align-items: center;
`;

const Btn = styled.TouchableOpacity`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

const ViewCenter = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

const BtnText = styled.Text<{active: boolean}>`
  font-size: 16px;
  color: ${p => (p.active ? styledValue.primaryColor : styledValue.neutral3)};
  font-family: ${p => (p.active ? Fonts.Bold : Fonts.Regular)};
`;

const Divider = styled.View<{active: boolean}>`
  height: ${p => (p.active ? 2 : 1)}px;
  width: 100%;
  background-color: ${p =>
    p.active ? styledValue.primaryColor : styledValue.neutral8};
`;

const Container = styled.View`
  flex: 1;
  background-color: ${p => p.theme.backgroundColor};
`;
export interface ChannelFileScreenProps {
  channelId: string;
}

export const ChannelFileScreen = memo(function ChannelFiles() {
  const {channelId} = useNavigationParams<ChannelFileScreenProps>();
  const [tabActive, setTabActive] = useState<'image' | 'file'>('image');

  return (
    <Container>
      <DynamicHeader title={translate('Shared files')} hideSeparator={true} />
      <ViewRow>
        <Btn onPress={() => setTabActive('image')}>
          <ViewCenter>
            <BtnText active={tabActive === 'image'}>
              {translate('Media')}
            </BtnText>
          </ViewCenter>
          <Divider active={tabActive === 'image'} />
        </Btn>
        <Btn onPress={() => setTabActive('file')}>
          <ViewCenter>
            <BtnText active={tabActive === 'file'}>
              {translate('Document')}
            </BtnText>
          </ViewCenter>
          <Divider active={tabActive === 'file'} />
        </Btn>
      </ViewRow>
      {/*<Search />*/}
      {tabActive === 'file' ? (
        <FilesPage channelId={channelId} />
      ) : (
        <ImagesPage channelId={channelId} />
      )}
    </Container>
  );
});

// const Search = () => {
//   const {setSearchText} = ChannelFilesContext.use();
//
//   return (
//     <DynamicSearchBar2
//       placeholder={translate('__', {
//         vi: 'Nhập từ khóa tìm tệp...',
//         en: 'Enter keyword to search...',
//       })}
//       onChangeText={setSearchText}
//     />
//   );
// };
