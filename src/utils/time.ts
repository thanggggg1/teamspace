import moment from 'moment';

export const getTimeText = (value: number) => {
  const time = moment(value, 'X');
  const now = moment();
  if (now.diff(time, 'hours') < 24) return time.format('HH:mm');
  if (now.diff(time, 'days') < 7) return time.format('dddd');
  return time.format('MMM Do');
};
