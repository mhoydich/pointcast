// The .json files in /b/ are packed at deploy time (docs/PACKS.md). Pages pass straight through.
import { packedJson } from '../_lib/packed';

export const onRequest = packedJson('blocks-json');
