import React, {memo, useCallback, useEffect, useState} from 'react';
import {ChatMessagePosition} from '@/global';
import {styledValue, Fonts, useZustand, styled} from '@true/core';
import {IC_PAUSE, IC_PLAY} from '@/assets';
import Sound from 'react-native-sound';
import RNFetchBlob from 'rn-fetch-blob';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import {ActivityIndicator} from 'react-native';
import {Waveforms} from '@/components/Waveforms';
import {convertMillisecondsToMinutes} from '@/utils';

export const [usePlayingRecordId, , setPlayingRecordId] = useZustand('');

// Enable playback in silence mode
Sound.setCategory('Playback');

const Container = styled.View<{pos: ChatMessagePosition}>`
  width: 200px;
  height: 40px;
  background-color: ${props =>
    props.pos === ChatMessagePosition.LEFT
      ? props.theme.neutral7
      : styledValue.primaryColor};
  flex-direction: row;
  align-items: center;
  border-radius: 12px;
`;

const BtnPlay = styled.TouchableOpacity`
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  padding-left: 4px;
`;

const IconPlay = styled.Image<{pos: ChatMessagePosition}>`
  width: 24px;
  height: 24px;
  tint-color: ${p =>
    p.pos === ChatMessagePosition.LEFT ? styledValue.neutral1 : '#fff'};
`;

const Duration = styled.Text<{pos: ChatMessagePosition}>`
  font-size: 14px;
  color: ${p =>
    p.pos === ChatMessagePosition.LEFT ? styledValue.neutral1 : '#fff'}
  font-family: ${Fonts.Bold};
  padding-right: 6px;
`;

interface Props {
  position: ChatMessagePosition;
  url: string;
  id: string;
}

export const AttachmentAudio = memo((props: Props) => {
  const {position, url} = props;
  const [isPlay, setPlay] = useState(false);
  const [audioRecorderPlayer] = useState(new AudioRecorderPlayer());
  const [loading, setLoading] = useState(false);
  const [duration, setDuration] = useState({
    duration: 0,
    currentDuration: 0,
  });
  const isPlayingRecordId = usePlayingRecordId();

  useEffect(() => {
    if (isPlayingRecordId && isPlayingRecordId !== url) {
      setDuration(_old => ({
        ..._old,
        currentDuration: 0,
      }));
      audioRecorderPlayer.stopPlayer();
      setPlay(false);
      return () => {
        audioRecorderPlayer.removePlayBackListener();
      };
    }
    audioRecorderPlayer.addPlayBackListener(async e => {
      setDuration({
        duration: e.duration,
        currentDuration: e.currentPosition,
      });
      if (e.duration - e.currentPosition < 500) {
        await audioRecorderPlayer.stopPlayer();
        setPlay(false);
        setDuration({
          duration: e.duration,
          currentDuration: 0,
        });
      }
    });
    return () => {
      audioRecorderPlayer.removePlayBackListener();
    };
  }, [isPlayingRecordId, url]);

  const onPlay = useCallback(async () => {
    setPlayingRecordId(url);

    if (isPlay) {
      await audioRecorderPlayer.pausePlayer();
      setPlay(false);
      return;
    }
    setPlay(true);
    if (duration.currentDuration) {
      await audioRecorderPlayer.resumePlayer();
      return;
    }
    try {
      setLoading(true);
      const path = `${RNFetchBlob.fs.dirs.DocumentDir}/audio.mp3`;
      await RNFetchBlob.config({
        fileCache: true,
        path: path,
        overwrite: true,
      }).fetch('GET', url);
      await audioRecorderPlayer.startPlayer('file://' + path);
      await audioRecorderPlayer.setVolume(1.0);
      setLoading(false);
    } catch (e) {
      console.log(`cannot play the sound file`, e);
      setLoading(false);
      setPlay(false);
    }
  }, [isPlay, url, duration]);

  return (
    <Container pos={position}>
      <BtnPlay onPress={onPlay}>
        {loading ? (
          <ActivityIndicator color={'#fff'} />
        ) : (
          <IconPlay pos={position} source={isPlay ? IC_PAUSE : IC_PLAY} />
        )}
      </BtnPlay>
      <Waveforms
        isWhite={position === ChatMessagePosition.RIGHT}
        progress={duration.currentDuration / duration.duration}
      />
      <Duration pos={position}>
        {convertMillisecondsToMinutes(
          duration.duration - duration.currentDuration,
        ) ||
          convertMillisecondsToMinutes(duration.duration) ||
          '--:--'}
      </Duration>
    </Container>
  );
});
