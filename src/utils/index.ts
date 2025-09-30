export const hexToRgbA = (hex: string, opacity: number = 1) => {
  try {
    let c: any;
    if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
      c = hex.substring(1).split('');
      if (c.length == 3) {
        c = [c[0], c[0], c[1], c[1], c[2], c[2]];
      }
      c = '0x' + c.join('');
      return (
        'rgba(' +
        [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(',') +
        `,${opacity})`
      );
    }
    return hex;
  } catch (e) {
    return hex;
  }
};

export function getWaveForms(size = 100, height=40) {
  const waveforms = [];

  for (let i = 0; i < size; i++) {
    waveforms.push(Math.max(10, Math.floor(Math.random() * height)));
  }

  return waveforms;
}

export const convertMillisecondsToMinutes = (ms: number) => {
  const min = Math.floor((ms / 1000 / 60) << 0);
  const sec = Math.floor((ms / 1000) % 60);
  if (min === 0 && sec === 0) {
    return ""
  }
  return `${min < 10 ? '0' + min : min}:${sec < 10 ? '0' + sec : sec}`
}

export const toBoolean = (value: any) => {
  return value === '0' ? false : !!value;
};

export const isImage = (url: string) => {
  return (url.toLowerCase().match(/\.(jpeg|jpg|gif|png)$/) != null);
}

export * from "./reanimated"
