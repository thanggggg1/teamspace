import {createContext, memo, useContext} from 'react';
import {SharedValue, useSharedValue} from 'react-native-reanimated';

interface IContext {
  scrollOffset: SharedValue<number>;
}

const Context = createContext<IContext | null>(null);

export const AppProvider = memo(function ScrollOffsetContext({
  children,
}: {
  children: any;
}) {
  const scrollOffset = useSharedValue(0);

  return <Context.Provider value={{scrollOffset}}>{children}</Context.Provider>;
});

export const useAppProvider = () => {
  const value = useContext<IContext | null>(Context);
  if (value === null) throw new Error('Wrap AppProvider first');
  return value;
};
