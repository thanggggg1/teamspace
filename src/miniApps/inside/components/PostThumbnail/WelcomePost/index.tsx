import {memo, useCallback} from 'react';
import {useUpdates} from '@inside/store/updates';
import {navigateToDetailPostScreen} from '@inside/utils';
import {HTMLRenderer, UITextStyle} from '@true/ui';
import {stripSpecialCharacters, styled} from '@true/core';
import {WelcomeImage} from '@inside/components/PostThumbnail/WelcomePost/WelcomeImage';
import SeeMore from '@inside/components/Text/SeeMore';

interface WelcomePostProps {
  isInFeed: boolean;
  id: number;
  isPin?: boolean;
}

export const WelcomePost = memo(function (props: WelcomePostProps) {
  const {id, isInFeed, isPin} = props;
  const data = useUpdates(id);
  const onNavigateToDetail = useCallback(() => {
    if (isInFeed) {
      navigateToDetailPostScreen({
        id: id,
      });
    }
  }, []);

  return (
    <SContainer disabled={!isInFeed} onPress={onNavigateToDetail}>
      <SContent isPin={isPin}>
        {isInFeed ? (
          <SSeeMore
            id={'welcome' + id.toString()}
            numberOfLines={4}
            style={{...UITextStyle.body_medium_400}}>
            {data?.content || ''}
          </SSeeMore>
        ) : (
          <HTMLRenderer
            htmlContent={data?.content || ''}
            // defaultTextProps={{
            //   style: {
            //     fontSize: 14,
            //     lineHeight: 20,
            //     // color: theme.neutral1,
            //   },
            // }}
          />
        )}
      </SContent>
      <WelcomeImage id={id} />
    </SContainer>
  );
});

const SSeeMore = styled(SeeMore).attrs(p => ({
  linkStyle: {
    ...UITextStyle.body_medium_400,
    color: p.theme.primaryColor,
  },
}))``;

const SContent = styled.View<{isPin?: boolean}>`
  margin-bottom: 8px;
  margin-top: ${p => (p.isPin ? 8 : 12)}px;
  margin-right: ${p => (p.isPin ? 12 : 16)}px;
  margin-left: ${p => (p.isPin ? 12 : 16)}px;
`;

const SContainer = styled.TouchableOpacity``;
const SAvatar = styled.Image`
  width: 60px;
  height: 60px;
  border-radius: 30px;
`;
const SBorderAvatar = styled.View`
  border: 1px solid #fff;
  border-radius: 30px;
  margin: 0 8px;
`;
