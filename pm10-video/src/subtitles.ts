import narration from './narration.json';
// @ts-ignore plain JS module shared with scripts/srt.mjs
import {buildCues, VOICE_START, FPS} from './subtitle-core.mjs';

export type Cue = {start: number; end: number; text: string};
export const CUES: Cue[] = buildCues(narration);
export {VOICE_START, FPS};
