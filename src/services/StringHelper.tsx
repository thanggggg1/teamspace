// @ts-ignore
import * as emoji from 'node-emoji';
import {instances} from '@/global';
import {getUser} from '@true/core';

/**
 * Base.VN Reactnative framework
 * API Utils
 */

class StringHelper {
  static emojiCodes: {[id: string]: string} = {
    ':D': 'grinning',
    ':)))': 'smiley',
    ':))': 'smile',
    ':)': 'blush',
    ':-)': 'blush',
    '=)))': 'smiley',
    '=))': 'smile',
    ':v': 'laughing',
    ':3': 'relieved',
    ';)': 'wink',
    ';-)': 'wink',
    ';P': 'stuck_out_tongue_winking_eye',
    '>:P': 'stuck_out_tongue_closed_eyes',
    ':*': 'kissing_smiling_eyes',
    ':-*': 'kissing_smiling_eyes',
    ':P': 'stuck_out_tongue',
    ':-P': 'stuck_out_tongue',
    ':-o': 'open_mouth',
    ':|': 'grimacing',
    ':[]': 'grimacing',
    ':-|]': 'grimacing',
    ':-[]': 'grimacing',
    ':-/': 'confused',
    '-_-': 'expressionless',
    ':(': 'pensive',
    ":'(": 'cry',
    T_T: 'sob',
    '>_<': 'rage',
    'B-)': 'sunglasses',
    XoX: 'dizzy_face',
    '3-(': 'imp',
    '3-)': 'smiling-imp',
    '<3': 'heart',
    '(Y)': 'thumbsup',
    '(y)': 'thumbsup',
  };

  static toEmojiCode = (string: string) => {
    let output = string;
    Object.keys(StringHelper.emojiCodes).forEach(code => {
      if (output === code) {
        output = ':' + StringHelper.emojiCodes[code] + ':';
      }
      output = output
        .split(' ' + code)
        .join(' :' + StringHelper.emojiCodes[code] + ':');
      output = output
        .split(code + ' ')
        .join(':' + StringHelper.emojiCodes[code] + ': ');
      output = output
        .split(code + '\n')
        .join(':' + StringHelper.emojiCodes[code] + ':\n');
      output = output
        .split('\n' + code)
        .join('\n:' + StringHelper.emojiCodes[code] + ':');
    });
    return output;
  };

  static toUnicodeEmoji = (
    string: string,
    on_missing = null,
    format = null,
  ) => {
    return emoji.emojify(string, on_missing, format);
  };

  /**
   * Remove all html tags
   */
  static stripTags = (body: string) => body.replace(/(<([^>]+)>)/gi, '');

  /**
   * Decode string
   */
  static decode = (str: string) => {
    str = str.replace(/&amp;/g, '&');
    return str.replace(/&#(\d+);/g, function (match, dec) {
      return String.fromCharCode(dec);
    });
  };

  static ext = (url: string) => {
    try {
      return (url = url.substr(1 + url.lastIndexOf('/')).split('?')[0])
        .split('#')[0]
        .substr(url.lastIndexOf('.'));
    } catch (e) {
      return '';
    }
  };

  static rawMentionToMeaningful = (str: string) => {
    // const state: RootState = instances.store.getState();

    return str.replace(/{{@(\w+)}}/g, (str: string, str2: string) => {
      const user = getUser(str2);
      if (user) return '@' + user.name;

      return '@' + str2;
    });
  };
}

export {StringHelper};
