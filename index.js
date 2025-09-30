/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import {Core} from '@true/core';
import {
  DEFAULT_SYS_URL,
  IS_MASTER,
  SECRET_AUTH_KEY,
  DEFAULT_SOCKET_URL,
  RECAPTCHA_V2_SITE_KEY,
  RECAPTCHA_V3_SITE_KEY,
  URL_SCHEME,
} from '@env';
import {UI} from '@true/ui';
const moment = require('moment');
const esLocale = require('moment/locale/en-in');
moment.locale('vi', esLocale);

Core.setup({
  isMasterApp: IS_MASTER,
  secretAuthKey: SECRET_AUTH_KEY,
  sysUrl: DEFAULT_SYS_URL,
  socketUrl: DEFAULT_SOCKET_URL,
  recaptchaV2SiteKey: RECAPTCHA_V2_SITE_KEY,
  recaptchaV3SiteKey: RECAPTCHA_V3_SITE_KEY,
  urlScheme: URL_SCHEME,
});

UI.headerHeight = 62;

AppRegistry.registerComponent(appName, () => App);
