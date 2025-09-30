import {Core, Fetch} from '@true/core';
import {batch} from 'react-redux';
import {ICreateLetter, ILetter} from '@inside/store/letters/type';
import {setLettersQuery, syncLetters} from '@inside/store/letters/index';

export const requestLetters = async () => {
  const {data} = await Fetch.postWithToken<{
    letters: ILetter[];
  }>(`@${Core.systemPath}/inside/ajax/api/company/letter/gets`);

  batch(() => {
    if (data.letters.length) {
      syncLetters(data.letters);
      setLettersQuery(prev => ({
        ...prev,
        ['all']: data.letters.map(item => item.id.toString()),
      }));
    }
  });
  return data.letters;
};
export const requestLetterId = async (params: {letter_id: string | number}) => {
  const {data} = await Fetch.postWithToken<{
    letter: ILetter;
  }>(
    `@${Core.systemPath}/inside/ajax/api/company/letter/get?letter_id=${params.letter_id}`,
  );

  batch(() => {
    if (data.letter) {
      syncLetters([data.letter]);
    }
  });
  return data.letter;
};
export const requestCreateLetter = async (params: ICreateLetter) => {
  const {data} = await Fetch.postWithToken(
    `@${Core.systemPath}/inside/ajax/api/company/letter/create`,
    params,
  );
  // batch(() => {
  //   // syncLetters([data.event]);
  //   set(prev => ({
  //     ...prev,
  //     ['all']: [data.event.id, ...prev.all],
  //   }));
  // });
};

export const requestEditLetter = async (params: ICreateLetter) => {
  const {data} = await Fetch.postWithToken(
    `@${Core.systemPath}/inside/ajax/api/company/letter/edit`,
    params,
  );
  // batch(() => {
  //   if (data.event) {
  //     syncEvents([data.event]);
  //   }
  // });
};
