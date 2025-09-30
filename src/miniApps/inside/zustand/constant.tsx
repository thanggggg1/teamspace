import create from 'zustand';
import shallow from 'zustand/shallow';
import {Album} from '@react-native-camera-roll/camera-roll';

export enum InputToolbarMode {
  ImageBox = 1,
  ToolBox,
  StickerBox,
}

interface ConstantState {
  notifyUrlRedirectTemp: {
    url: string;
    userId: string;
  }; // phan nay luu lai cai url dung de dieu huong phan notify khi ma switch account, nho la phai clear sau khi redirect de tranh lan sau bi loi
  profileUserId: string; // phan nay dung de handle action sheet for profile
  favs: string[];
  imageCameraRollVisible: boolean;
  titleHeader: Album | undefined;
  isAlbumHeader: boolean;
  inputToolbarMode?: InputToolbarMode;
  playingRecordId: string;
}

const constantStore = create<ConstantState>(() => ({
  notifyUrlRedirectTemp: {
    url: '',
    userId: '',
  },
  profileUserId: '',
  favs: [],
  imageCameraRollVisible: false,
  titleHeader: undefined,
  isAlbumHeader: false,
  inputToolbarMode: undefined,
  playingRecordId: '',
}));

export const useToolBarMode = () => {
  return constantStore(state => state.inputToolbarMode, shallow);
};

export const setToolBarMode = (mode?: InputToolbarMode) => {
  return constantStore.setState({inputToolbarMode: mode});
};

export const useActiveFullImageCameraRoll = () => {
  return constantStore(state => state.imageCameraRollVisible, shallow);
};

export const setActiveFullImageCameraRoll = (val: boolean) => {
  constantStore.setState({imageCameraRollVisible: val});
  return;
};

export const useTitleHeader = () => {
  return constantStore(state => state.titleHeader, shallow);
};

export const setTitleHeader = (val: Album) => {
  constantStore.setState({titleHeader: val});
  return;
};

export const useIsAlbumTitle = () => {
  return constantStore(state => state.isAlbumHeader, shallow);
};

export const setIsAlbumTitle = () => {
  constantStore.setState({
    isAlbumHeader: !constantStore.getState().isAlbumHeader,
  });
};

// export const useNotifyUrlRedirectTemp = () => {
//     return constantStore(state => state.data)
// }

// export const setNotifyUrlRedirectTemp = ({url, userId}: { url: string, userId: string }) => {
//     constantStore.setState({data: {url, userId}})
// }
//
//
// export const useActiveProfileId = () => {
//     return constantStore(state => state.activeMessageId)
// }
// export const setActiveProfileId = (messageId: string) => {
//     constantStore.setState({activeMessageId: messageId})
// };

export const useChannelFavs = () => {
  return constantStore(state => state.favs || []);
};

export const useChannelFav = (channelId: string) => {
  return constantStore(state => (state.favs || []).indexOf(channelId) > -1);
};

export const setChannelFullFavs = (favs: string[]) => {
  constantStore.setState({favs: favs});
};

export const usePlayingRecordId = () => {
  return constantStore(state => state.playingRecordId);
};

export const setPlayingRecordId = (recordId: string) => {
  constantStore.setState({playingRecordId: recordId});
};
