import RNFetchBlob from "rn-fetch-blob";
import { Platform } from "react-native";
import FileViewer from "react-native-file-viewer";

export async function showFile(fileUrl: string) {
  // @ts-ignore
  const ext = fileUrl.split(/[#?]/)[0].split('.').pop().trim();

  const res = await RNFetchBlob.config({
    fileCache: true,
    appendExt: ext,
  }).fetch('GET', fileUrl);

  const downloadFile =
    Platform.OS === 'android' ? 'file://' + res.path() : '' + res.path();
  await FileViewer.open(downloadFile, {
    showOpenWithDialog: true,
    onDismiss: () => RNFetchBlob.fs.unlink(res.path()),
  });
}
