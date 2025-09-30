declare module '@env' {
  export const SECRET_AUTH_KEY: string;
  export const ACCESS_GROUP: string;
  export const PROVIDER_NAME: string;
  export const IS_MASTER: 'true' | 'false';
  export const DEFAULT_SHARE_URL: string;
  export const DEFAULT_SOCKET_URL: string;
  export const URL_SCHEME: string;
  export const DEFAULT_SYS_URL: string;
  export const RECAPTCHA_V2_SITE_KEY: string;
  export const RECAPTCHA_V3_SITE_KEY: string;
}

declare type RootState = ReturnType<
  typeof import('@true/core')['store']['getState']
> &
  import('@true/core').ReturnRootState<
    typeof import('./src/store')['reducers']
  >;

declare module 'react-redux' {
  export * from 'react-redux/index';
  export type DefaultRootState = RootState;
  export function useSelector<TState = DefaultRootState, TSelected = unknown>(
    selector: (state: TState) => TSelected,
    equalityFn?: (left: TSelected, right: TSelected) => boolean,
  ): TSelected;
}

declare interface String {
  replaceBetween: (start: number, end: number, content: string) => string;
  replaceAsync(
    searchValue: string | RegExp,
    replaceValue: string,
  ): Promise<string>;
  replaceAsync(
    searchValue: string | RegExp,
    replacer: (substring: string, ...args: any[]) => Promise<string> | string,
  ): Promise<string>;
}

declare interface Array<T> {
  changeIndex: (oldIndex: number, newIndex: number) => T[];
  insert: (item: T, index?: number) => T[];
  sum: () => number;
}
