import {Store} from "redux";

export interface IPoll {
    cached_options: RawPollOption[];

    // key format: u6096 (6096 is user_id)
    cached_votes: Record<string, RawPollVote>;
    channel_id: string;
    config: RawPollConfig;
    followers: string[]; // usernames
    id: string;
    last_update: string;
    message_id: string; //0
    metatype: 'poll';
    name: string;
    since: string;
    user_id: string;
}

export interface RawAttachmentFile {
    id: string
    user_id: string
    name: string
    type?: string
    metatype: 'file' | 'base' | 'screenshot' | 'base-video' | 'location' | 'poll' | 'video';
    topic_id: string
    tfile: ITfile
}

export interface ITfile {
    uuid: string
    name: string
    type: any
    ext: string
    dimension: [number, number]
    size: number
    is_image: number
    since: number
    user_id: number
    original: number
    secured: number
    preview: string
    src: string
    thumb: string
}

export interface RawAttachmentPoll {
    channel_id: string;
    id: string;
    link: string;
    metatype: 'poll';
    name: string;
    poll: IPoll;
    system_id: string;
    type: 'channelpoll';
}
export interface RawAttachmentLocation {
    lat: string;
    lng: string;
    metatype: 'location';
    name: string;
}

export interface RawPollOption {
    content: string;
    id: string;
    metatype: 'text';
    name: string;
    since: number | string;
    user_id: string;
}

export interface RawPollVote {
    note: string;
    since: number | string;
    user_id: string;
    votes: string[]; // vote ids
}

export interface RawPollConfig {
    allow_added: 0 | 1;
    allow_update: 0 | 1;
    etime: number;
    has_etime: 0 | 1;
    has_limit: 0 | 1;
    has_stime: 0 | 1;
    limited_answers: number;
    multi: 0 | 1;
    stime: 0 | 1;
    with_other: 0 | 1;
}
export enum ChatMessagePosition {
    LEFT = 'left',
    RIGHT = 'right',
}
export interface RawAttachmentBaseVideo {
    embed: string;
    id: string;
    image: string;
    metatype: 'base-video';
    name: string;
    url: string;
}
export interface RawBlock {
    block: string; // JSON base64 string
    block_id: string; // random text
    metatype: 'block';
}
export interface RawAttachmentLink {
    footer: string;
    footer_url: string;
    image: string;
    metatype: 'link' | 'video';
    text: string;
    title: string;
    url: string;
}
export interface ParsedBlockField {
    label: string;
    value: string;
    compact: 0 | 1;
}
export interface ParsedBlock {
    attributes: null;
    content: string;
    fields: ParsedBlockField[];
    icon: string; // hex color
    icon_type: 'color';
    special_type: '';
    title: string;
    title_url: null | string;
    type: 'block';
    verbatim: 0 | 1;
}
export const instances = {
    store: (null as any) as Store<RootState>,
    persistor: (null as any) as any,
};
