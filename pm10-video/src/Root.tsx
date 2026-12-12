import React from 'react';
import {Composition, Still} from 'remotion';
import {PM10Video, CharacterSheet, TOTAL_FRAMES} from './Video';
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PM10" component={PM10Video} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} />
    <Still id="CharacterSheet" component={CharacterSheet} width={1920} height={1080} />
  </>
);
