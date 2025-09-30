import React, {memo} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Platform} from 'react-native';
import {lazily} from '@true/core';

const {CreateChannelScreen} = lazily(
  () => import('./screens/CreateChannelScreen'),
);
const {CreateGroupChatScreen} = lazily(
  () => import('./screens/CreateGroupChatScreen'),
);
// const {ListMemberToChatScreen} = lazily(
//   () => import('./screens/ListMemberToChatScreen'),
// );
const {CreateConversationScreen} = lazily(() => import('./index'));

const Stack = createNativeStackNavigator();

export const CreateChannelRoute = memo(() => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: Platform.OS == 'ios' ? 'slide_from_bottom' : 'fade',
      }}>
      <Stack.Screen
        name={'CreateConversationScreen'}
        component={CreateConversationScreen}
      />
      <Stack.Screen
        name={'CreateGroupChatScreen'}
        component={CreateGroupChatScreen}
      />
      <Stack.Screen
        name={'CreateChannelScreen'}
        component={CreateChannelScreen}
      />

      {/*<Stack.Screen*/}
      {/*  name={'ListMemberToChatScreen'}*/}
      {/*  component={ListMemberToChatScreen}*/}
      {/*/>*/}
    </Stack.Navigator>
  );
});
