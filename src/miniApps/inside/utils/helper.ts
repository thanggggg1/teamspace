import {Core, Fetch} from '@true/core';
import {ImageDTO} from '@inside/components/CameraRollPicker/useGallery';
import {styled} from '@true/core';

export interface IBase64 {
  type: string;
  color: string;
  opacity: number;
  percent: string;
  image: string;
  texts: string[];
}
export enum ReactionEnum {
  LIKE = 'like',
  LOVE = 'love',
  HAHA = 'haha',
  WOW = 'wow',
  SAD = 'sad',
  CARE = 'care',
  ANGRY = 'angry',
}

export enum EUserRole {
  ADMIN = 13,
  USER = 1,
}

export const wait = (timeout: number) => {
  return new Promise(resolve => setTimeout(resolve, timeout));
};

export const uploadImage = async (image: ImageDTO) => {
  const _file = {
    type: 'image',
    name: image.fileName,
    uri: image.url,
  };
  const {data} = await Fetch.postWithToken<{
    image: string;
  }>(`@${Core.systemPath}/api/ajax/api/file/upload?method=file`, {
    file: _file,
  });
  return data.image;
};
export const STextDivider = styled.Text`
  color: #ebebeb;
`;
export const SLineDivider = styled.View`
  background-color: ${({theme}) => theme.neutral5};
  width: 1px;
  height: 8px;
  margin-right: 8px;
`;
export const FlexCenter = styled.View<{gap?: number}>`
  flex-direction: row;
  align-items: center;
  gap: ${({gap}) => gap || 0}px;
`;
export const FlexSpaceBetween = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export async function sleep(seconds: number) {
  let _timeout: any = undefined;

  await new Promise(resolve => {
    _timeout = setTimeout(() => {
      resolve(true);
    }, seconds * 1000);
  });
  _timeout && clearTimeout(_timeout);
  return;
}
