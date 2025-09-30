import {Core, Fetch} from '@true/core';
import {batch} from 'react-redux';
import {
  EPermissionChannels,
  IAppuser,
  ISetting,
  ISystemInfo,
} from '@inside/store/settings/type';
import {syncSetting} from '@inside/store/settings/index';
import {setSavedQuery, syncSaved} from '@inside/store/saved';

export const requestSettingApp = async () => {
  const {data} = await Fetch.postWithToken<{
    appuser: IAppuser;
    dark_mode: number;
    sysinfo: ISystemInfo;
  }>(`@${Core.systemPath}/inside/ajax/api/setting/info`);

  batch(() => {
    if (data.sysinfo) {
      const setting: ISetting = {
        appuser: data.appuser,
        darkmode: data.dark_mode,
        sysinfo: data.sysinfo,
      };
      syncSetting(setting);
      if (data.appuser.saved) {
        syncSaved(data.appuser.saved);
        setSavedQuery(prev => ({
          ...prev,
          ['all']: data.appuser.saved.map(item => item.hid.toString()),
        }));
      }
    }
  });
  return data.sysinfo;
};

export interface IEditCompany {
  name?: string;
  title?: string;
  logo?: string;
  image?: string;
  address?: string;
  vision?: string;
  founded?: number;
  mv_sticky?: string;
}

export const initEditCompany: IEditCompany = {
  title: '',
  logo: '',
  image: '',
  address: '',
  vision: '',
};
export const requestEditCompanyInfo = async (param: IEditCompany) => {
  const {data} = await Fetch.postWithToken<{
    appuser: IAppuser;
    dark_mode: number;
    sysinfo: ISystemInfo;
  }>(`@${Core.systemPath}/inside/ajax/api/company/edit`, param);

  batch(() => {
    if (data.sysinfo) {
      const setting: ISetting = {
        appuser: data.appuser,
        darkmode: data.dark_mode,
        sysinfo: data.sysinfo,
      };
      syncSetting(setting);
    }
  });
  return data.sysinfo;
};

export interface IEditPermissionChannel {
  create_channel: EPermissionChannels;
  create_channel_extra?: string;
  create_company_channel: EPermissionChannels;
  create_company_channel_extra?: string;
}

export const initEditPermissionChannel: IEditPermissionChannel = {
  create_channel: EPermissionChannels.ADMIN,
  create_company_channel: EPermissionChannels.ADMIN,
};
export const requestEditPermissionChannel = async (
  param: IEditPermissionChannel,
) => {
  const {data} = await Fetch.postWithToken<{
    appuser: IAppuser;
    dark_mode: number;
    sysinfo: ISystemInfo;
  }>(`@${Core.systemPath}/inside/ajax/api/setting/permissions`, param);

  batch(() => {
    if (data.sysinfo) {
      const setting: ISetting = {
        appuser: data.appuser,
        darkmode: data.dark_mode,
        sysinfo: data.sysinfo,
      };
      syncSetting(setting);
    }
  });
  return data.sysinfo;
};
export interface IEditPermissionLetter {
  create_letter: EPermissionChannels;
  create_letter_extra?: string;
}

export const initEditLetterSetting: IEditPermissionLetter = {
  create_letter: EPermissionChannels.ADMIN,
};
export const requestEditPermissionLetter = async (
  param: IEditPermissionLetter,
) => {
  const {data} = await Fetch.postWithToken<{
    appuser: IAppuser;
    dark_mode: number;
    sysinfo: ISystemInfo;
  }>(`@${Core.systemPath}/inside/ajax/api/setting/permissions/letters`, param);

  batch(() => {
    if (data.sysinfo) {
      const setting: ISetting = {
        appuser: data.appuser,
        darkmode: data.dark_mode,
        sysinfo: data.sysinfo,
      };
      syncSetting(setting);
    }
  });
  return data.sysinfo;
};

export interface IEditPermissionCoreValue {
  create_core_value: EPermissionChannels;
  create_core_value_extra?: string;
}

export const initEditPermissionCoreValue: IEditPermissionCoreValue = {
  create_core_value: EPermissionChannels.ADMIN,
};
export const requestEditPermissionCoreValue = async (
  param: IEditPermissionCoreValue,
) => {
  const {data} = await Fetch.postWithToken<{
    appuser: IAppuser;
    dark_mode: number;
    sysinfo: ISystemInfo;
  }>(`@${Core.systemPath}/inside/ajax/api/setting/permissions/values`, param);

  batch(() => {
    if (data.sysinfo) {
      const setting: ISetting = {
        appuser: data.appuser,
        darkmode: data.dark_mode,
        sysinfo: data.sysinfo,
      };
      syncSetting(setting);
    }
  });
  return data.sysinfo;
};
