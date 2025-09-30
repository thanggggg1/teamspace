import he from 'he';

export const unescapeString = (content: string | undefined) => {
  return typeof content === 'string'
    ? he.unescape(content) || ''
    : content || '';
};

export const vietnameseToRawLatin = (str: string, toLowerCase = true) => {
  if (toLowerCase) {
    str = str.toLowerCase();
  }
  str = str.replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, 'a');
  str = str.replace(/[ÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴ]/g, 'A');
  str = str.replace(/[èéẹẻẽêềếệểễ]/g, 'e');
  str = str.replace(/[ÈÉẸẺẼÊỀẾỆỂỄ]/g, 'E');
  str = str.replace(/[ìíịỉĩ]/g, 'i');
  str = str.replace(/[ÌÍỊỈĨ]/g, 'I');
  str = str.replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, 'o');
  str = str.replace(/[ÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠ]/g, 'O');
  str = str.replace(/[ùúụủũưừứựửữ]/g, 'u');
  str = str.replace(/[ÙÚỤỦŨƯỪỨỰỬỮ]/g, 'U');
  str = str.replace(/[ỳýỵỷỹ]/g, 'y');
  str = str.replace(/[ỲÝYỶỸ]/g, 'Y');
  str = str.replace(/đ/g, 'd');
  str = str.replace(/Đ/g, 'D');
  str = str.replace(/[!@%^*()+=<>?\/,.:;'"&#\[]~\$_`-{}|\\]/g, ' ');
  str = str.replace(/ + /g, ' ');
  str = str.trim();

  return str;
};
