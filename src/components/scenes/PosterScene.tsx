import React from 'react';
import { hexToRgb } from '@/utils/colorUtils';
import { simulateRgb, VisionType } from '@/utils/colorBlindEngine';

interface PosterSceneProps {
  colors: { background: string; text: string; primary: string; secondary: string };
  vision: VisionType;
  thumbnail?: boolean;
}

const css = (hex: string, vision: VisionType, alpha = 1) => {
  const rgb = simulateRgb(hexToRgb(hex), vision);
  return `rgba(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)}, ${alpha})`;
};

const PosterScene: React.FC<PosterSceneProps> = ({ colors, vision, thumbnail = false }) => {
  const pri = css(colors.primary, vision, 1);
  const sec = css(colors.secondary, vision, 1);
  const white = css('#FFFFFF', vision, 1);

  return (
    <div
      className={`relative w-full h-full rounded-xl overflow-hidden ${thumbnail ? '' : ''}`}
      style={{ backgroundColor: pri }}
    >
      {!thumbnail && (
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <span
            className="text-[10px] font-mono px-2 py-1 rounded-md"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: white }}
          >
            POSTER
          </span>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-white opacity-50" />
            <div className="w-2 h-2 rounded-full bg-white opacity-30" />
          </div>
        </div>
      )}
      <div
        className={`flex flex-col justify-end w-full h-full ${thumbnail ? 'p-2' : 'p-5'}`}
        style={{ color: white }}
      >
        {!thumbnail && (
          <>
            <div className="mb-2 h-2 w-16 rounded-full" style={{ backgroundColor: sec }} />
            <h3 className="font-display font-bold text-3xl leading-tight mb-2">
              色彩让设计
              <br />
              被每一个人看见
            </h3>
            <p className="text-sm opacity-90 max-w-[85%]">
              好的设计让信息清晰传递，无障碍设计让信息被所有人理解。
            </p>
            <div className="mt-5 flex gap-2">
              <div
                className="px-3 py-2 rounded-lg text-sm font-semibold"
                style={{ backgroundColor: white, color: pri }}
              >
                立即体验
              </div>
              <div
                className="px-3 py-2 rounded-lg text-sm font-semibold border"
                style={{ borderColor: 'rgba(255,255,255,0.4)', color: white }}
              >
                了解更多
              </div>
            </div>
          </>
        )}
        {thumbnail && (
          <>
            <div className="mb-1 h-1 w-8 rounded-full" style={{ backgroundColor: sec }} />
            <div className="h-2 w-full rounded-sm bg-white/80 mb-0.5" />
            <div className="h-2 w-3/4 rounded-sm bg-white/60" />
            <div className="mt-1.5 flex gap-1">
              <div className="h-2 w-6 rounded-sm bg-white" />
              <div className="h-2 w-6 rounded-sm border border-white/40" />
            </div>
          </>
        )}
      </div>
      <div
        className={`absolute -top-10 -right-10 rounded-full opacity-30 blur-2xl ${thumbnail ? 'w-16 h-16' : 'w-36 h-36'}`}
        style={{ backgroundColor: sec }}
      />
    </div>
  );
};

export default PosterScene;
