import {createObjectZustand} from '@true/core';
import {ISetting} from '@inside/store/settings/type';

export const [useSetting, getSetting, syncSetting, resetSetting] =
  createObjectZustand<ISetting>({} as ISetting);
