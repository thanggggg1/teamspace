import {Moment} from "moment";

export interface ICreatePoll {
    id?: string;
    name: string;
    channel_id?: number;
    multi: boolean;
    has_etime: boolean;
    has_stime: boolean;
    with_other?: boolean;
    etime: number;
    stime: number;
    allow_update: boolean;
    allow_added: boolean;
    has_limit: boolean;
    limited_answers: number;
}
export const initParamCreatePoll: ICreatePoll = {
    name: '',
    multi: false,
    has_etime: false,
    has_stime: false,
    etime: 0,
    stime: 0,
    allow_update: false,
    allow_added: false,
    has_limit: false,
    limited_answers: 3,
};
