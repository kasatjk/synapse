export type SubjectId = 'biology' | 'geography';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  quote: string;
  accentColor: string;
  accentColorDim: string;
}

export interface WorkMeta {
  slug: string;
  name: string;
  subject: string;
  description: string;
  createdAtISO: string;
}
