// The .json files in /paddles/ are packed at deploy time (docs/PACKS.md). Pages pass straight through.
import { packedJson } from '../_lib/packed';

export const onRequest = packedJson('paddles-json');
