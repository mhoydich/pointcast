// The .json files in /federation/at/ are packed at deploy time (docs/PACKS.md). Pages pass straight through.
import { packedJson } from '../../_lib/packed';

export const onRequest = packedJson('federation-json');
