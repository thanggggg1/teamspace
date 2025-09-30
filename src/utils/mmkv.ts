import { MMKV } from "react-native-mmkv";
import { Core } from "@true/core";

export const AuthStorage = new MMKV({
  id: 'AuthStorage'
})

export const setMMKVKey = () => {
  AuthStorage.set("clientKey", Core.clientKey);
  AuthStorage.set("accessToken", Core.accessToken);
  AuthStorage.set("systemPath", Core.systemPath);
}

export const getMMKVKey = () => {
  return {
    clientKey: AuthStorage.getString('clientKey'),
    accessToken: AuthStorage.getString('accessToken'),
    systemPath: AuthStorage.getString('systemPath'),
  }
}
