import {useLanguage} from '@true/core';
import moment, {Moment} from 'moment';
import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {Text, TextProps} from 'react-native';

// import 'moment/min/locales';

export const extractTimeString = (time: Moment) => {
  const now = moment();

  if (Math.abs(time.diff(now, 'month')) > 6) {
    return time.format('HH:mm, DD/MM/YYYY');
  }

  if (!time.isSame(now, 'day')) {
    return time.format('HH:mm, DD/MM');
  }

  if (!time.isSame(now, 'hour')) {
    return time.format('HH:mm');
  }

  return time.fromNow(true);
};

export const extractTimeChanel = (time: Moment) => {
  const now = moment();
  const locale = moment().locale();

  if (Math.abs(time.diff(now, 'month')) > 6) {
    return time.format(locale === 'vi' ? 'DD [thg] MM, YYYY' : 'DD/MM/YYYY');
  }

  if (!time.isSame(now, 'day')) {
    return time.format(locale === 'vi' ? 'DD [thg] MM' : 'MMM DD');
  }

  if (!time.isSame(now, 'hour')) {
    return time.format('HH:mm');
  }

  return time.fromNow(true);
};

interface Props extends TextProps {
  time: Moment;
  simple?: boolean;
}

export const RelativeTime = memo(function RelativeTime({
  time,
  simple,
  ...props
}: Props) {
  const lang = useLanguage();

  const diffInDays = useMemo(
    () => Math.abs(time.diff(new Date(), 'day')),
    // @ts-ignore
    [time._i],
  );

  const [timeString, setTimeString] = useState(() =>
    simple ? extractTimeChanel(time) : extractTimeString(time),
  );

  const setTime = useCallback(() => {
    const newTimeString = simple
      ? extractTimeChanel(time)
      : extractTimeString(time);
    setTimeString(newTimeString);
    //@ts-ignore
  }, [time['_i'], lang, simple]);

  useEffect(() => {
    let interval: any = 0;
    setTime();
    if (diffInDays < 2) {
      interval = setInterval(setTime, 10000);
    }
    return () => {
      interval && clearInterval(interval);
    };
    //@ts-ignore
  }, [time['_i'], diffInDays, setTime, lang]);

  return <Text {...props}>{timeString}</Text>;
});
