import {LayoutChangeEvent} from 'react-native';
import { useCallback } from "react";
import { SharedValue, useSharedValue } from "react-native-reanimated";

interface ILayout {
  x: number;
  y: number;
  w: number;
  h: number;
  pageX: number;
  pageY: number;
}

type IValue = [
  SharedValue<ILayout|null>,
  (e: LayoutChangeEvent) => void
]

export const useMeasureLayout = (): IValue => {
  const layout = useSharedValue<ILayout|null>(null)

  const measure = useCallback((e: LayoutChangeEvent) => {
    (e as any).currentTarget.measure(
      (x: number, y: number, w: number, h: number, pageX: any, pageY: number) => {
        layout.value = {x, y, w, h, pageX, pageY};
      },
    );
  }, [])

  return [layout, measure]
};
