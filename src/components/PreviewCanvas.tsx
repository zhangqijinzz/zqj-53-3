import React, { useMemo } from 'react';
import { X, ZoomIn, AlertCircle } from 'lucide-react';
import { usePaletteStore, SceneType } from '@/store/usePaletteStore';
import { hexToRgb } from '@/utils/colorUtils';
import {
  simulateRgb,
  VisionType,
  VISION_ORDER,
  VISION_LABELS,
  isColorDiffMinimal,
} from '@/utils/colorBlindEngine';
import PosterScene from './scenes/PosterScene';
import CardScene from './scenes/CardScene';
import ChartScene from './scenes/ChartScene';

const css = (hex: string, vision: VisionType, alpha = 1) => {
  const rgb = simulateRgb(hexToRgb(hex), vision);
  return `rgba(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)}, ${alpha})`;
};

const SCENE_LABELS: Record<SceneType, { name: string; short: string }> = {
  poster: { name: '海报场景', short: 'POSTER' },
  card: { name: '卡片场景', short: 'CARD' },
  chart: { name: '图表场景', short: 'CHART' },
};

const PreviewCanvas: React.FC = () => {
  const { colors, currentVision, zoomScene, zoomVision, setZoomScene, setZoomVision } =
    usePaletteStore();

  const bg = css(colors.background, currentVision, 1);
  const txt = css(colors.text, currentVision, 1);
  const txt3 = css(colors.text, currentVision, 0.35);

  const renderScene = (scene: SceneType, vision: VisionType, thumbnail = false) => {
    const props = { colors, vision, thumbnail };
    switch (scene) {
      case 'poster':
        return <PosterScene {...props} />;
      case 'card':
        return <CardScene {...props} />;
      case 'chart':
        return <ChartScene {...props} />;
    }
  };

  const handleSceneClick = (scene: SceneType) => {
    setZoomScene(scene);
  };

  const handleCloseZoom = () => {
    setZoomScene(null);
  };

  const handleThumbnailClick = (vision: VisionType) => {
    setZoomVision(vision);
  };

  const minimalDiffVisions = useMemo(() => {
    const result: VisionType[] = [];
    for (const v of VISION_ORDER) {
      if (isColorDiffMinimal(colors, v)) {
        result.push(v);
      }
    }
    return result;
  }, [colors]);

  if (zoomScene) {
    const zoomBg = css(colors.background, zoomVision, 1);
    const zoomTxt = css(colors.text, zoomVision, 0.35);

    return (
      <div
        className="rounded-2xl overflow-hidden border border-canvas-200 shadow-soft"
        style={{ backgroundColor: zoomBg }}
      >
        <div className="relative p-4 border-b" style={{ borderColor: zoomTxt }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-accent-50 text-accent-700 border border-accent-200">
                <ZoomIn size={16} />
              </span>
              <div>
                <h3 className="font-display font-semibold text-base text-stone-800">
                  单场景放大 · {SCENE_LABELS[zoomScene].name}
                </h3>
                <p className="text-[11px] text-stone-500">
                  {VISION_LABELS[zoomVision].name} · {VISION_LABELS[zoomVision].prevalence}
                </p>
              </div>
            </div>
            <button
              onClick={handleCloseZoom}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-canvas-100 text-stone-600 hover:bg-canvas-200 border border-canvas-200 hover:-translate-y-0.5 hover:shadow-soft transition-all"
            >
              <X size={14} />
              退出放大
            </button>
          </div>
        </div>

        <div className="relative min-h-[360px] p-5">
          {VISION_ORDER.map((v) => (
            <div
              key={v}
              className="absolute inset-0 p-5 transition-opacity duration-150"
              style={{
                opacity: zoomVision === v ? 1 : 0,
                pointerEvents: zoomVision === v ? 'auto' : 'none',
              }}
              aria-hidden={zoomVision !== v}
            >
              <div className="w-full h-full">{renderScene(zoomScene, v, false)}</div>
            </div>
          ))}
        </div>

        <div className="px-5 py-3 border-t" style={{ borderColor: zoomTxt, backgroundColor: 'rgba(0,0,0,0.02)' }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-stone-500">
              色觉模拟 · 点击切换
            </span>
            {minimalDiffVisions.length > 0 && minimalDiffVisions.some((v) => v !== 'normal') && (
              <span className="flex items-center gap-1 text-[10px] text-amber-600 font-medium">
                <AlertCircle size={12} />
                部分色觉下色差极小，缩略图可能难以区分
              </span>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {VISION_ORDER.map((v) => {
              const label = VISION_LABELS[v];
              const active = zoomVision === v;
              const isMinimal = v !== 'normal' && isColorDiffMinimal(colors, v);
              return (
                <button
                  key={v}
                  onClick={() => handleThumbnailClick(v)}
                  className={`relative flex-shrink-0 group transition-all duration-150 ${
                    active
                      ? 'ring-2 ring-accent-500 ring-offset-2 -translate-y-1'
                      : 'hover:-translate-y-0.5'
                  }`}
                  title={`${label.name} · ${label.desc}${isMinimal ? ' · 色差极小' : ''}`}
                >
                  <div
                    className="w-24 h-16 rounded-lg overflow-hidden border"
                    style={{ borderColor: active ? 'transparent' : 'rgba(0,0,0,0.1)' }}
                  >
                    {renderScene(zoomScene, v, true)}
                  </div>
                  <div className="mt-1 text-center">
                    <span
                      className={`text-[10px] font-semibold ${
                        active ? 'text-accent-700' : 'text-stone-600'
                      }`}
                    >
                      {label.short}
                    </span>
                  </div>
                  {isMinimal && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 text-white flex items-center justify-center text-[9px] font-bold shadow-sm">
                      !
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="px-5 py-2 text-[10px] font-mono flex items-center justify-between"
          style={{ backgroundColor: zoomTxt, color: css(colors.text, zoomVision, 1) }}
        >
          <span>ZOOM MODE · {String(zoomVision).toUpperCase()}</span>
          <span className="opacity-70">
            bg: {colors.background} · text: {colors.text} · p: {colors.primary} · s: {colors.secondary}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl overflow-hidden border border-canvas-200 shadow-soft"
      style={{ backgroundColor: bg, color: txt }}
    >
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 p-5 min-h-[420px]">
        <div
          className="md:col-span-2 rounded-xl overflow-hidden relative cursor-pointer group"
          onClick={() => handleSceneClick('poster')}
        >
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
            <span
              className="text-[10px] font-mono px-2 py-1 rounded-md"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff' }}
            >
              POSTER
            </span>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-white opacity-50" />
              <div className="w-2 h-2 rounded-full bg-white opacity-30" />
            </div>
          </div>
          <div
            className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 z-20"
          >
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/90 text-stone-700 text-xs font-semibold shadow-lg">
              <ZoomIn size={14} />
              点击放大
            </div>
          </div>
          {renderScene('poster', currentVision, false)}
        </div>

        <div className="md:col-span-3 grid grid-rows-2 gap-4">
          <div
            className="rounded-xl p-4 relative cursor-pointer group overflow-hidden"
            style={{ backgroundColor: bg, border: `1px solid ${txt3}` }}
            onClick={() => handleSceneClick('card')}
          >
            <div
              className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 z-10"
            >
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/90 text-stone-700 text-xs font-semibold shadow-lg">
                <ZoomIn size={14} />
                点击放大
              </div>
            </div>
            {renderScene('card', currentVision, false)}
          </div>

          <div
            className="rounded-xl p-4 relative cursor-pointer group overflow-hidden"
            style={{ backgroundColor: bg, border: `1px solid ${txt3}` }}
            onClick={() => handleSceneClick('chart')}
          >
            <div
              className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 z-10"
            >
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/90 text-stone-700 text-xs font-semibold shadow-lg">
                <ZoomIn size={14} />
                点击放大
              </div>
            </div>
            {renderScene('chart', currentVision, false)}
          </div>
        </div>
      </div>
      <div
        className="px-5 py-2 text-[10px] font-mono flex items-center justify-between"
        style={{ backgroundColor: txt3, color: txt }}
      >
        <span>MODE: {String(currentVision).toUpperCase()}</span>
        <span className="opacity-70">
          bg: {colors.background} · text: {colors.text} · p: {colors.primary} · s: {colors.secondary}
        </span>
      </div>
    </div>
  );
};

export default PreviewCanvas;
