import {SharedValue} from 'react-native-reanimated';
import {ViewStyle} from 'react-native';

export interface IFlashItem<F> {
  item: F;
  index: number;
  rawIndex: number;
}

export interface UIFormProps<T> {
  title?: string | SharedValue<string>;
  keyName: string;
  value?: T;
  onChangeValue?: (keyName: string, value: T) => void;
  style?: ViewStyle;
  required?: true;
  hideRightIconWhileTyping?: boolean;
  params?: SharedValue<any>;
}

export interface UIUserPickerProps extends UIFormProps<string[] | string> {
  type: 'user' | 'group';
  defaultUsers?: string[];
  multiple?: boolean;
  isTopUserRow?: boolean;
  isNotIncludeMe?: boolean;
  noBottomSpace?: boolean;
}

export interface IListItem extends IFlashItem<string> {
  type: 'user' | 'group';
  onPress?: (id: string) => void;
  selectedIds: SharedValue<string[]>;
  multiple?: boolean;
  isHeaderItem?: boolean;
}
