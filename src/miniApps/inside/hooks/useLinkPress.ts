 import { useSystem } from '@true/core';
// import {useCallback} from 'react';
// import {Linking} from 'react-native';
// import {useCreateNavigate, usePushNavigate} from './useCreateNavigate';
//
// export const useLinkPress = () => {
//   const navigateWebView = useCreateNavigate<{uri: string}>('WebViewScreen');
//   const pushWebView = usePushNavigate<{uri: string}>('WebViewScreen');
//   const path = useSystem()?.path || '';
//
//   const getBaseLink = useCallback((link: string) => {
//     const urlType = getUrlType(link);
//     if (urlType == URLType.SUCCESS && !link.startsWith('success-')) {
//       let app =
//         link.replace(`https://${path}.${Core.sysUrl}/`, '').split('/')?.[0] ||
//         '';
//       return link.replace(
//         `https://${path}.${Core.sysUrl}/${app}`,
//         `success-${app}:/`,
//       );
//     }
//     return link;
//   }, []);
//
//   const openLink = useCallback(async (link: string) => {
//     const urlType = getUrlType(link);
//
//     if (urlType === URLType.SUCCESS) {
//       try {
//         const baseLink = getBaseLink(link);
//         let supported;
//         try {
//           supported = await Linking.canOpenURL(baseLink);
//         } catch (e) {}
//         if (supported) {
//           await Linking.openURL(baseLink);
//         } else {
//           await pushWebView();
//         }
//         return true;
//       } catch (error) {}
//     } else if (urlType === URLType.IN_APP) {
//       try {
//         await navigateWebView();
//         return true;
//       } catch (e) {}
//     } else if (urlType === URLType.OUTSIDE) {
//       try {
//         await Linking.openURL(link);
//         return true;
//       } catch (error) {}
//     }
//   }, []);
//
//   return useCallback(async (...links: string[]) => {
//     for (let link of links) {
//       if (await openLink(link)) return;
//     }
//   }, []);
// };
