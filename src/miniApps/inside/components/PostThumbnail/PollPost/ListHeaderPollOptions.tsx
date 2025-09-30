import {memo, useMemo} from 'react';
import {useUpdates} from '@inside/store/updates';
import {Fonts, styled} from '@true/core';
import moment from 'moment';
import {FlexCenter} from '@inside/utils/helper';
import {globalStyles} from '@inside/utils/globalStyle';
import {IC_OUTLINED_CHECK} from '@true/asset';

interface Props {
  id: number;
  votesNumber: number;
  youVoted: boolean;
}

export const ListHeaderPollOptions = memo(
  ({id, votesNumber, youVoted}: Props) => {
    const data = useUpdates(id);
    const dataPoll = useMemo(() => data?.attachment, [data?.attachment]);

    const deadlineTime = useMemo(() => {
      return moment(dataPoll?.config?.etime * 1000 || 0).format(
        'HH:mm - DD/MM/YYYY',
      );
    }, [dataPoll.config.etime]);

    return (
      <SWrapper>
        {dataPoll?.config?.has_etime ? (
          <FlexCenter style={globalStyles.mb8}>
            <SDivider />
            <STextDeadline>{`Voting deadline: ${deadlineTime}`}</STextDeadline>
            <SDivider />
          </FlexCenter>
        ) : null}
        <FlexCenter>
          <SLeft>
            <SText>{votesNumber || 0} votes</SText>
          </SLeft>
          <SRight>
            <SCircle youVoted={youVoted}>
              <STickIcon source={IC_OUTLINED_CHECK} />
            </SCircle>
            <SText highlight={youVoted}>
              {youVoted ? 'Voted' : 'No voted yet'}
            </SText>
          </SRight>
        </FlexCenter>
      </SWrapper>
    );
  },
);

const SWrapper = styled.View`
  margin: 8px 0;
`;

const STextDeadline = styled.Text`
  color: ${p => p.theme.neutral1};
  font-size: 14px;
  line-height: 20px;
  font-family: ${Fonts.Medium};
  margin: 0 8px;
`;

const SDivider = styled.View`
  flex: 1;
  height: 1px;
  background-color: ${p => p.theme.neutral5};
`;

const SText = styled.Text<{highlight?: boolean}>`
  font-size: 12px;
  line-height: 16px;
  font-family: ${Fonts.Regular};
  color: ${p => (p.highlight ? p.theme.green1 : p.theme.neutral2)};
`;

const SLeft = styled.View`
  flex: 1;
`;

const SRight = styled.View`
  flex: 1;
  flex-direction: row;
  justify-content: flex-end;
`;

const SCircle = styled.View<{youVoted: boolean}>`
  width: 16px;
  height: 16px;
  background-color: ${p => (p.youVoted ? p.theme.green1 : p.theme.white)};
  border-width: 1px;
  border-color: ${p => (p.youVoted ? 'transparent' : p.theme.neutral3)};
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  margin-right: 4px;
`;
const STickIcon = styled.Image`
  width: 10px;
  height: 10px;
  tint-color: ${p => p.theme.white};
`;
