import {useEffect} from 'react';
import {getNotiLinkStack, setNotiLinkStack, UserId} from '@/components/Socket';
import {getUser, getUserByQuery, openURL, useMe} from '@true/core';

export const useNotiPress = () => {
  const me = useMe();

  useEffect(() => {
    if (!me?.id) return;
    /* -- open Message Screen if there Noti URL -- */
    const link = getNotiLinkStack();
    if (link) {
      openURL(link).then(() => {
        setNotiLinkStack('');
      });
    }

    // const a = subscribeNotiLinkStack(state => {
    //   if (state) {
    //     openURL(state).then(() => {
    //       setNotiLinkStack('');
    //     });
    //   }
    // });
    //
    // return () => {
    //   a();
    // };
  }, [me?.id]);

  useEffect(() => {
    if (!me?.id) return;
    /* -- set users in async store for notification --*/
    UserId.setUsers(
      getUserByQuery('allIds').map(id => {
        const user = getUser(id);
        return {
          username: user?.username || '',
          name: user?.name || '',
          avatar: user?.gavatar,
        };
      }),
    );
  }, []);
};
