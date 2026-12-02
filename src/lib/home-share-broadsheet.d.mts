export type BroadsheetShareEditionId =
  | '2026-12-morning-broadsheet'
  | '2026-12-night-arcade'
  | '2026-12-segundo-sunset'
  | '2026-12-shortwave-band'
  | '2026-12-drum-house'
  | '2026-12-agent-desk';

export interface BroadsheetShareEdition {
  readonly id: BroadsheetShareEditionId;
  readonly slug: string;
  readonly title: string;
  readonly shareTitle: string;
  readonly description: string;
  readonly number: number;
  readonly alt: string;
  readonly accent: string;
  readonly imagePath: string;
  readonly path: string;
  readonly imageUrl: string;
  readonly url: string;
}

export declare const BROADSHEET_SHARE_CANONICAL: 'https://pointcast.xyz/';
export declare const BROADSHEET_SHARE_WIDTH: 1200;
export declare const BROADSHEET_SHARE_HEIGHT: 630;
export declare const BROADSHEET_SHARE_EDITIONS: readonly BroadsheetShareEdition[];
export declare function findBroadsheetShareEdition(id?: string | null): BroadsheetShareEdition | null;
