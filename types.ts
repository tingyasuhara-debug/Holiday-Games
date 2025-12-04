export interface User {
  name: string;
  avatarUrl: string | null;
}

export type OrnamentType = 'preset' | 'avatar' | 'custom';

export interface OrnamentData {
  id: string;
  type: OrnamentType;
  src: string; // URL or Emoji char
  scale?: number;
}

export interface PlacedOrnament extends OrnamentData {
  x: number;
  y: number;
  rotation: number;
}

export interface DragItemPayload {
  type: OrnamentType;
  src: string;
}
