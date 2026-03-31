import { Composition } from 'remotion';
import { VideoComposition } from './VideoComposition';
import { TIMELINE, FPS } from './utils/timeline';

export const RemotionRoot = () => {
  return (
    <Composition
      id="CyTECAnnouncement"
      component={VideoComposition}
      durationInFrames={TIMELINE.TOTAL_DURATION}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
