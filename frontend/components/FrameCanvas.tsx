'use client';

import { useEffect, useMemo, useRef } from 'react';
import { clamp } from '../utils/math';

interface FrameCanvasProps {
  frameList: string[];
}

const MAX_CACHE_DISTANCE = 24;
const INITIAL_PRELOAD_COUNT = 24;
const PRELOAD_RANGE = 10;

export default function FrameCanvas({ frameList }: FrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const animationRef = useRef<number | null>(null);

  const frameCount = useMemo(() => frameList.length, [frameList]);

  useEffect(() => {
    if (!frameList.length) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    let currentFrame = 0;
    let targetFrame = 0;
    let lastPreloadedFrame = -1;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId: number;
    let isActive = true;
    let currentScale = 1;
    let targetScale = 1;

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const drawFrame = (index: number) => {
      const frame = frameCache.current.get(index);
      if (!frame) return;
      context.clearRect(0, 0, width, height);
      const ratio = Math.max(width / frame.width, height / frame.height);
      const drawWidth = frame.width * ratio;
      const drawHeight = frame.height * ratio;
      const x = (width - drawWidth) / 2;
      const y = (height - drawHeight) / 2;
      context.globalCompositeOperation = 'source-over';
      context.drawImage(frame, x, y, drawWidth, drawHeight);
    };

    const preloadFrame = (index: number) => {
      if (frameCache.current.has(index) || index < 0 || index >= frameCount) return;
      const src = frameList[index];
      const img = new Image();
      img.src = src;
      img.onload = () => {
        frameCache.current.set(index, img);
      };
    };

    const schedulePreload = (frameIndex: number) => {
      for (let offset = -PRELOAD_RANGE; offset <= PRELOAD_RANGE; offset += 1) {
        preloadFrame(clamp(frameIndex + offset, 0, frameCount - 1));
      }
    };

    const releaseFarFrames = (index: number) => {
      frameCache.current.forEach((_, key) => {
        if (Math.abs(key - index) > MAX_CACHE_DISTANCE) {
          frameCache.current.delete(key);
        }
      });
    };

    const animate = () => {
      if (!isActive) return;
      currentFrame += (targetFrame - currentFrame) * 0.035;
      currentScale += (targetScale - currentScale) * 0.02;
      canvas.style.transform = `scale(${currentScale})`;
      const rounded = Math.round(currentFrame);
      drawFrame(rounded);
      if (rounded !== lastPreloadedFrame) {
        schedulePreload(rounded);
        releaseFarFrames(rounded);
        lastPreloadedFrame = rounded;
      }
      rafId = requestAnimationFrame(animate);
      animationRef.current = rafId;
    };

    const updateScrollTarget = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? scrollY / maxScroll : 0;
      targetFrame = clamp(Math.floor(progress * (frameCount - 1)), 0, frameCount - 1);
      targetScale = 1 + (progress * 0.15);
    };

    setCanvasSize();
    updateScrollTarget();

    for (let i = 0; i < Math.min(frameCount, INITIAL_PRELOAD_COUNT); i += 1) {
      preloadFrame(i);
    }
    animate();

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', () => {
      setCanvasSize();
      drawFrame(Math.round(currentFrame));
    }, { passive: true });

    return () => {
      isActive = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollTarget);
    };
  }, [frameCount, frameList]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
    </div>
  );
}
