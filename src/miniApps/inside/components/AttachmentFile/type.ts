export interface IAttachmentFile {
  id: string;
  fid: string;
  type: string;
  name: string;
  size: number;
  image: number;
  user_id: number;
  since: number;
  is_templated: number;
  origin: number;
  dimension: number[];
  url: string;
  src: string;
  download: string;
}
