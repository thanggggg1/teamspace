export const getCountFilter = (params: {[id: string]: any}) => {
  // const arr = Object.
  let count = 0;
  for (let key in params) {
    if (key !== 'q' && params[key]) count++;
  }
  return count;
};
