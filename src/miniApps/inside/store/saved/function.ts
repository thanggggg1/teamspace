import {Core, Fetch, ToastService} from '@true/core';
import {batch} from 'react-redux';
import {ISaved} from '@inside/store/saved/type';
import {
  getSavedByQuery,
  setSavedQuery,
  syncSaved,
} from '@inside/store/saved/index';

export const requestSavedItems = async () => {
  const {data} = await Fetch.postWithToken<{
    saved: ISaved[];
  }>(`@${Core.systemPath}/inside/ajax/api/profile/get?tail=saved`);
  batch(() => {
    if (data.saved) {
      syncSaved(data.saved);
      setSavedQuery(prev => ({
        ...prev,
        ['all']: data.saved.map(item => item.id.toString()),
      }));
    }
  });
};

export const requestToggleSaved = async (hid: string) => {
  const saveIds = getSavedByQuery('all');
  let params = {
    hid,
    status: saveIds.includes(hid) ? 0 : 1,
  };
  const {data} = await Fetch.postWithToken<{
    obj: ISaved;
    saved: number;
  }>(`@${Core.systemPath}/inside/ajax/api/pref/save`, params);
  batch(() => {
    if (data.saved) {
      if (params.status === 1) {
        syncSaved([data.obj]);
        setSavedQuery(prev => ({
          ...prev,
          ['all']: [...prev['all'], data.obj.hid.toString()],
        }));
      } else {
        setSavedQuery(prev => ({
          ...prev,
          ['all']: prev['all'].filter(item => item !== data.obj.hid.toString()),
        }));
      }
      ToastService.show(
        params.status === 1 ? 'Saved successfully' : 'Unsaved successfully',
      );
    }
  });
  return data.saved;
};
