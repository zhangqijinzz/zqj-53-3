import React, { useMemo } from 'react';
import { hexToRgb } from '@/utils/colorUtils';
import { simulateRgb, VisionType } from '@/utils/colorBlindEngine';

interface ChartSceneProps {
  colors: { background: string; text: string; primary: string; secondary: string };
  vision: VisionType;
  thumbnail?: boolean;
}

const css = (hex: string, vision: VisionType, alpha = 1) => {
  const rgb = simulateRgb(hexToRgb(hex), vision);
  return `rgba(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)}, ${alpha})`;
};

const ChartScene: React.FC<ChartSceneProps> = ({ colors, vision, thumbnail = false }) => {
  const bg = css(colors.background, vision, 1);
  const txt = css(colors.text, vision, 1);
  const pri = css(colors.primary, vision, 1);
  const sec = css(colors.secondary, vision, 1);
  const sec2 = css(colors.secondary, vision, 0.1);
  const txt2 = css(colors.text, vision, 0.6);
  const txt3 = css(colors.text, vision, 0.35);

  const chartBars = useMemo(() => {
    return [
      { val: 68, color: pri },
      { val: 82, color: sec },
      { val: 54, color: pri },
      { val: 91, color: sec },
      { val: 45, color: pri },
      { val: 73, color: sec },
      { val: 60, color: pri },
    ];
  }, [pri, sec]);

  return (
    <div
      className={`rounded-xl w-full h-full ${thumbnail ? 'p-1.5' : 'p-4'}`}
      style={{ backgroundColor: bg, border: `1px solid ${txt3}` }}
    >
      {!thumbnail ? (
        <>
          <div className="flex items-center justify-between mb-4">
            <div>
              <span
                className="text-[10px] font-mono px-2 py-1 rounded-md"
                style={{ backgroundColor: sec2, color: sec }}
              >
                CHART
              </span>
              <h4 className="font-display font-semibold text-base mt-2" style={{ color: txt }}>
                月度设计迭代指标
              </h4>
            </div>
            <div className="flex items-center gap-3 text-[10px]" style={{ color: txt2 }}>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: pri }} />
                主色
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: sec }} />
                辅色
              </span>
            </div>
          </div>
          <div className="flex items-end gap-3 h-24">
            {chartBars.map((b, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{ height: `${b.val}%`, backgroundColor: b.color }}
                />
                <span className="text-[9px] font-mono" style={{ color: txt3 }}>
                  {['1月', '2月', '3月', '4月', '5月', '6月', '7月'][i]}
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col h-full">
          <div className="h-1 w-8 rounded-sm mb-1" style={{ backgroundColor: sec2 }} />
          <div className="flex-1 flex items-end gap-0.5">
            {chartBars.map((b, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm"
                style={{ height: `${b.val}%`, backgroundColor: b.color }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartScene;
