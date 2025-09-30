import { MMKV } from "react-native-mmkv";

const storage = new MMKV({
  id: 'USER_STORAGE'
})

const getItems =  <T extends object>(object: T, keyName: string) => {
  let _object = object;

  if (!Object.keys(_object).length) {
    const usersJson = storage.getString(keyName);
    _object = usersJson ? JSON.parse(usersJson) : {};
  }

  return _object;
};
const setItems = <T>(value: T[], keyName: keyof T, keyDB: string) => {
  if (!value.length) return;

  let userMap: Record<string, T> = {};

  for (let user of value) {
    userMap = {
      ...userMap,
      [user[keyName]?.toString() || 'undefined']: user,
    };
  }

  return storage.set(keyDB, JSON.stringify(userMap));
};

class _Username {
  private KEY_NAME = 'user-id';
  private KEY_USER = 'users-list';
  private KEY_CHANNEL = 'channels-list';
  private KEY_ID = 'user_key_id';
  private _name = '';
  private _id = '';
  private _users: Record<string, {name: string; avatar?: string}> = {};
  private _channels: Record<string, {name: string; id: string}> = {};

  private storage

  constructor() {
    this.storage = new MMKV({
      id: 'USER_STORAGE'
    })
  }

  getName() {
    if (!this._name) {
      this._name = storage.getString(this.KEY_NAME) || ''
    }

    return this._name;
  }
  setName(value: string) {
    this.storage.set(this.KEY_NAME, value.toString());
  }

  getId() {
    if (!this._id) {
      this._id = storage.getString(this.KEY_ID) || ''
    }

    return this._id;
  }
  setId(value: string) {
    this.storage.set(this.KEY_ID, value.toString());
  }

  getUsers() {
    return getItems(this._users, this.KEY_USER);
  }

  setUsers(value: {username: string; name: string; avatar?: string}[]) {
    return setItems(value, 'username', this.KEY_USER);
  }

  getChannels() {
    return getItems(this._channels, this.KEY_CHANNEL);
  }

  setChannels(value: {name: string; id: string}[]) {
    return setItems(value, 'id', this.KEY_CHANNEL);
  }
}

export const UserId = new _Username();
