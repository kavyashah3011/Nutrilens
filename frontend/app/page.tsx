import fs from 'fs/promises';
import path from 'path';
import HeroExperience from '../components/HeroExperience';

async function getFrameList() {
  const framesDir = path.join(process.cwd(), 'frames');
  try {
    const files = await fs.readdir(framesDir);
    return files
      .filter((file) => /(webp|jpe?g|png)$/i.test(file))
      .sort((a, b) => {
        const aNumber = parseInt(a.replace(/\D/g, ''), 10) || 0;
        const bNumber = parseInt(b.replace(/\D/g, ''), 10) || 0;
        return aNumber - bNumber;
      })
      .map((file) => `/api/frames/${encodeURIComponent(file)}`);
  } catch (error) {
    console.warn('Frame folder read failed:', error);
    return [];
  }
}

export default async function Page() {
  const frameList = await getFrameList();

  if (frameList.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050608] text-white/50 text-sm tracking-widest uppercase text-center px-6 leading-loose">
        Cinematic Frame Sequence Not Found <br /> Please ensure the /frames directory contains image files.
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050608] text-white">
      <HeroExperience frameList={frameList} />
    </main>
  );
}
