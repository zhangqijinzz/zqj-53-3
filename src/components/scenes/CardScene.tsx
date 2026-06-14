import React from 'react';
import { hexToRgb } from '@/utils/colorUtils';
import { simulateRgb, VisionType } from '@/utils/colorBlindEngine';

interface CardSceneProps {
  colors: { background: string; text: string; primary: string; secondary: string };
  vision: VisionType;
  thumbnail?: boolean;
}

const css = (hex: string, vision: VisionType, alpha = 1) => {
  const rgb = simulateRgb(hexToRgb(hex), vision);
  return `rgba(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)}, ${alpha})`;
};

const CardScene: React.FC<CardSceneProps> = ({ colors, vision, thumbnail = false }) => {
  const bg = css(colors.background, vision, 1);
  const txt = css(colors.text, vision, 1);
  const pri = css(colors.primary, vision, 1);
  const sec = css(colors.secondary, vision, 1);
  const pri2 = css(colors.primary, vision, 0.12);
  const sec2 = css(colors.secondary, vision, 0.1);
  const txt2 = css(colors.text, vision, 0.6);
  const txt3 = css(colors.text, vision, 0.35);
  const white = css('#FFFFFF', vision, 1);

  return (
    <div
      className={`rounded-xl w-full h-full relative ${thumbnail ? 'p-1.5' : 'p-4'}`}
      style={{ backgroundColor: bg, border: `1px solid ${txt3}` }}
    >
      {!thumbnail ? (
        <>
          <div className="flex items-center justify-between mb-3">
            <div>
              <span
                className="text-[10px] font-mono px-2 py-1 rounded-md"
                style={{ backgroundColor: pri2, color: pri }}
              >
                CARD
              </span>
              <h4 className="font-display font-semibold text-lg mt-2" style={{ color: txt }}>
                产品设计年度大会
              </h4>
              <p className="text-xs mt-0.5" style={{ color: txt2 }}>
                2026 · 上海国际会议中心 · 10 月 18-20 日
              </p>
            </div>
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-display font-bold"
              style={{ backgroundColor: pri, color: white }}
            >
              D
            </div>
          </div>
          <div
            className="flex items-center justify-between mt-3 pt-3"
            style={{ borderTop: `1px dashed ${txt3}` }}
          >
            <div className="flex gap-1.5">
              <span
                className="text-[10px] font-semibold px-2 py-1 rounded-full"
                style={{ backgroundColor: pri2, color: pri }}
              >
                设计
              </span>
              <span
                className="text-[10px] font-semibold px-2 py-1 rounded-full"
                style={{ backgroundColor: sec2, color: sec }}
              >
                无障碍
              </span>
              <span
                className="text-[10px] font-semibold px-2 py-1 rounded-full"
                style={{ backgroundColor: bg, border: `1px solid ${txt3}`, color: txt2 }}
              >
                ￥399
              </span>
            </div>
            <button
              className="px-3 py-1.5 rounded-lg text-xs font-semibold"
              style={{ backgroundColor: sec, color: white }}
            >
              报名参加 →
            </button>
          </div>
        </>
      ) : (
        <div className="flex flex-col h-full justify-between">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="h-1 w-6 rounded-sm mb-1" style={{ backgroundColor: pri2 }} />
              <div className="h-1.5 w-4/5 rounded-sm mb-0.5" style={{ backgroundColor: txt }} />
              <div className="h-1 w-3/5 rounded-sm" style={{ backgroundColor: txt3 }} />
            </div>
            <div className="w-5 h-5 rounded-md flex-shrink-0" style={{ backgroundColor: pri }} />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              <div className="h-1.5 w-3 rounded-full" style={{ backgroundColor: pri2 }} />
              <div className="h-1.5 w-3 rounded-full" style={{ backgroundColor: sec2 }} />
            </div>
            <div className="h-2 w-6 rounded-sm" style={{ backgroundColor: sec }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CardScene;
