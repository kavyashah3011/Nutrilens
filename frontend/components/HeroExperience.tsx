'use client';

import FrameCanvas from './FrameCanvas';

interface HeroExperienceProps {
  frameList: string[];
}

export default function HeroExperience({ frameList }: HeroExperienceProps) {
  return (
    <div className="relative w-full h-[2000vh] bg-black">
      {/* ── Layer 1: Cinematic Frames ── */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <FrameCanvas frameList={frameList} />
      </div>
    </div>
  );
}
