import {memo, useMemo} from 'react';
import {useUpdates} from '@inside/store/updates';
import {PostImage} from '@inside/components/PostThumbnail/PostImage';
import {SharedValue, useSharedValue} from 'react-native-reanimated';
import Metrics from '@inside/assets/Metrics';
import {styled, useUser} from '@true/core';
import {StyleSheet, View} from 'react-native';
import {Avatar, UIText} from '@true/ui';
import {FlexCenter} from '@inside/utils/helper';

const AvatarWithImage = memo(
  ({
    image,
    userId,
    imageWidth,
    isScale,
    moreNumber,
  }: {
    image?: string;
    userId: string | number;
    imageWidth?: SharedValue<number>;
    isScale?: boolean;
    moreNumber?: number;
  }) => {
    const user = useUser(userId);
    return (
      <View>
        <SPostImage image={image} imageWidth={imageWidth} />
        <SInfoWrapper isScale={isScale} style={StyleSheet.absoluteFillObject}>
          <Avatar userKey={userId} size={56} />
          <STitle>{user?.name || ''}</STitle>
          {/*<SRole>{user?.role || ''}</SRole>*/}
        </SInfoWrapper>
        {moreNumber ? (
          <SOverlayBg style={StyleSheet.absoluteFillObject}>
            <STitle>{`+${moreNumber}`}</STitle>
          </SOverlayBg>
        ) : null}
      </View>
    );
  },
);

interface Props {
  id: number;
}

export const WelcomeImage = memo(({id}: Props) => {
  const data = useUpdates(id);
  const imageWidth = useSharedValue(Metrics.screen.width / 2);

  const usernameIds: string[] = useMemo(
    () => data?.payload?.users || [],
    [data?.payload?.users],
  );

  const numberUsers = useMemo(() => usernameIds.length, [usernameIds]);

  switch (numberUsers) {
    case 0:
      return null;
    case 1:
      return <AvatarWithImage image={data?.image} userId={usernameIds[0]} />;
    case 2:
      return (
        <>
          <AvatarWithImage image={data?.image} userId={usernameIds[0]} />
          <AvatarWithImage image={data?.image} userId={usernameIds[0]} />
        </>
      );

    case 3:
      return (
        <>
          <AvatarWithImage image={data?.image} userId={usernameIds[0]} />
          <FlexCenter>
            <AvatarWithImage
              image={data?.image}
              userId={usernameIds[1]}
              imageWidth={imageWidth}
              isScale
            />
            <AvatarWithImage
              image={data?.image}
              userId={usernameIds[2]}
              imageWidth={imageWidth}
              isScale
            />
          </FlexCenter>
        </>
      );

    default:
      return (
        <>
          <AvatarWithImage image={data?.image} userId={usernameIds[0]} />
          <FlexCenter>
            <AvatarWithImage
              image={data?.image}
              userId={usernameIds[1]}
              imageWidth={imageWidth}
              isScale
            />
            <AvatarWithImage
              image={data?.image}
              userId={usernameIds[2]}
              imageWidth={imageWidth}
              moreNumber={numberUsers - 3}
              isScale
            />
          </FlexCenter>
        </>
      );
  }
});

const SPostImage = styled(PostImage)`
  border: 1px solid ${p => p.theme.neutral1};
  margin-top: 0;
`;

const SInfoWrapper = styled.View<{isScale?: boolean}>`
  align-items: center;
  justify-content: center;
  transform: scale(${p => (p.isScale ? 0.5 : 1)});
`;

const STitle = styled(UIText.BodyLarge500)`
  color: ${p => p.theme.white};
  margin-top: 4px;
`;

const SRole = styled(UIText.BodyLarge400)`
  color: ${p => p.theme.white};
`;

const SOverlayBg = styled.View`
  background-color: rgba(0, 0, 0, 0.2);
  align-items: center;
  justify-content: center;
`;
