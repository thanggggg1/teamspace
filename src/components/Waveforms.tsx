import React, {memo, useEffect, useRef, useState} from 'react';
import styled from "styled-components/native";
import {getWaveForms} from "@/utils";
import {styledValue} from "@true/core";

const Container = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  height: 40px;
`;

const Wave = styled.View<{ h: number, isActive: boolean, isWhite: boolean }>`
  width: 2px;
  height: ${p => p.h}px;
  margin-right: 2px;
  border-radius: 2px;
  opacity: ${p => p.isActive ? 1 : 0.5};
  background-color: ${p => p.isWhite ? '#fff' : styledValue.neutral1};
`;

interface Props {
    progress: number;
    isWhite: boolean;
    number?: number;
    isAuto?: boolean
}

const totalWave = 28;

export const Waveforms = memo(({progress, isWhite = true, number, isAuto}: Props) => {
    const len = useRef(number || totalWave)
    const [waveforms, setWaveForms] = useState(getWaveForms(isAuto ? 1 : len.current, 30))

    useEffect(() => {
        if (number) {
            setWaveForms(getWaveForms(number, 30))
        }
    }, [number])

    useEffect(() => {
        let _interval: any;
        if (!isAuto) {
            return () => {
                _interval && clearInterval(_interval)
            }
        }
        _interval = setInterval(() => {
            setWaveForms(old => {
                const _old = [...old];
                if (_old.length >= len.current) {
                    _old.shift()
                }
                return [..._old, ...getWaveForms(1, 30)]
            })
        }, 500)
        return () => {
            _interval && clearInterval(_interval)
        }
    }, [isAuto])

    return (
        <Container>
            {
                waveforms.map((item, index) => {
                    const isActive = index / totalWave;

                    return (
                        <Wave h={item} isActive={isActive < progress} isWhite={isWhite}/>
                    )
                })
            }
        </Container>
    )
})
