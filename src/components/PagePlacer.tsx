import { useEffect, useRef, useState } from 'react';
import type * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import {
  ArrowLeft,
  Maximize2,
  PlusCircle,
  Scissors,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { renderPdfPageToCanvas } from '../lib/pdfEngine';
import type { PlacedSignature } from '../lib/pdfExport';
import type { Translations } from '../lib/i18n';
import type { CutoutSignature } from '../types';

interface PagePlacerProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  numPages: number;
  selectedPage: number;
  activeSignature: CutoutSignature | null;
  placements: PlacedSignature[];
  t: Translations;
  onAddPlacement: (placement: PlacedSignature) => void;
  onUpdatePlacement: (id: string, patch: Partial<PlacedSignature>) => void;
  onDeletePlacement: (id: string) => void;
  onChangePage: () => void;
  onChangeSignature: () => void;
}

const BASE_FIT_WIDTH = 880;

export function PagePlacer({
  pdfDoc,
  numPages,
  selectedPage,
  activeSignature,
  placements,
  t,
  onAddPlacement,
  onUpdatePlacement,
  onDeletePlacement,
  onChangePage,
  onChangeSignature,
}: PagePlacerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoom] = useState<number>(1.25);
  const [pageSize, setPageSize] = useState<{ width: number; height: number }>({
    width: BASE_FIT_WIDTH * 1.25,
    height: Math.round(BASE_FIT_WIDTH * 1.25 * 1.414),
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const pagePlacements = placements.filter((p) => p.pageNumber === selectedPage);
  const selectedPlacement =
    pagePlacements.find((p) => p.id === selectedId) ?? pagePlacements[pagePlacements.length - 1] ?? null;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;

    const targetWidth = Math.round(BASE_FIT_WIDTH * zoom);
    void renderPdfPageToCanvas(pdfDoc, selectedPage, canvas, targetWidth)
      .then((meta) => {
        if (!cancelled) {
          setPageSize({ width: meta.width, height: meta.height });
        }
      })
      .catch(() => {
        // Ignore canceled renders
      });

    return () => {
      cancelled = true;
    };
  }, [pdfDoc, selectedPage, zoom]);

  // Arrow key nudging for precise pixel placement
  useEffect(() => {
    if (!selectedPlacement) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      const step = e.shiftKey ? 0.01 : 0.002;
      let dx = 0;
      let dy = 0;
      if (e.key === 'ArrowLeft') dx = -step;
      else if (e.key === 'ArrowRight') dx = step;
      else if (e.key === 'ArrowUp') dy = -step;
      else if (e.key === 'ArrowDown') dy = step;
      else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        onDeletePlacement(selectedPlacement.id);
        return;
      } else {
        return;
      }

      e.preventDefault();
      const nextX = Math.max(
        0,
        Math.min(1 - selectedPlacement.widthPct, selectedPlacement.xPct + dx),
      );
      const nextY = Math.max(
        0,
        Math.min(1 - selectedPlacement.heightPct, selectedPlacement.yPct + dy),
      );
      onUpdatePlacement(selectedPlacement.id, { xPct: nextX, yPct: nextY });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPlacement, onUpdatePlacement, onDeletePlacement]);

  function placeSignatureAt(centerXPct: number, centerYPct: number) {
    if (!activeSignature || pageSize.width === 0 || pageSize.height === 0) return;
    const widthPct = 0.24;
    const aspect = activeSignature.height / Math.max(1, activeSignature.width);
    const heightPct = (widthPct * pageSize.width * aspect) / pageSize.height;

    const xPct = Math.max(0, Math.min(1 - widthPct, centerXPct - widthPct / 2));
    const yPct = Math.max(0, Math.min(1 - heightPct, centerYPct - heightPct / 2));

    const id = `sig-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    onAddPlacement({
      id,
      pageNumber: selectedPage,
      xPct,
      yPct,
      widthPct,
      heightPct,
      pngBytes: activeSignature.pngBytes,
      previewUrl: activeSignature.dataUrl,
      label: activeSignature.name,
    });
    setSelectedId(id);
  }

  function handleStageClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!activeSignature || pagePlacements.length > 0) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    placeSignatureAt(xPct, yPct);
  }

  function startDrag(e: React.MouseEvent, item: PlacedSignature) {
    e.stopPropagation();
    e.preventDefault();
    setSelectedId(item.id);
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = item.xPct;
    const origY = item.yPct;

    const onMove = (ev: MouseEvent) => {
      const dxPct = (ev.clientX - startX) / rect.width;
      const dyPct = (ev.clientY - startY) / rect.height;
      onUpdatePlacement(item.id, {
        xPct: Math.max(0, Math.min(1 - item.widthPct, origX + dxPct)),
        yPct: Math.max(0, Math.min(1 - item.heightPct, origY + dyPct)),
      });
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  function startResize(e: React.MouseEvent, item: PlacedSignature) {
    e.stopPropagation();
    e.preventDefault();
    setSelectedId(item.id);
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const startX = e.clientX;
    const origWidthPct = item.widthPct;
    const aspectRatio = item.heightPct / Math.max(0.0001, item.widthPct);

    const onMove = (ev: MouseEvent) => {
      const dxPct = (ev.clientX - startX) / rect.width;
      const maxWidthByRight = 1 - item.xPct;
      const maxWidthByBottom = (1 - item.yPct) / aspectRatio;
      const maxW = Math.min(0.8, maxWidthByRight, maxWidthByBottom);
      const nextWidthPct = Math.max(0.04, Math.min(maxW, origWidthPct + dxPct));
      onUpdatePlacement(item.id, {
        widthPct: nextWidthPct,
        heightPct: nextWidthPct * aspectRatio,
      });
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  function handleSliderWidthChange(nextPct: number) {
    if (!selectedPlacement) return;
    const aspectRatio =
      selectedPlacement.heightPct / Math.max(0.0001, selectedPlacement.widthPct);
    const widthPct = Math.max(0.04, Math.min(1 - selectedPlacement.xPct, nextPct));
    const heightPct = Math.min(1 - selectedPlacement.yPct, widthPct * aspectRatio);
    onUpdatePlacement(selectedPlacement.id, { widthPct, heightPct });
  }

  const awaitingFirstClick = Boolean(activeSignature && pagePlacements.length === 0);

  return (
    <div>
      <div className="section-header" style={{ marginBottom: 12 }}>
        <div>
          <h2>
            {t.placeStep.title} — Page {selectedPage} / {numPages}
          </h2>
          <p>{t.placeStep.subtitle}</p>
        </div>
      </div>

      <div className="placer-toolbar">
        <div className="toolbar-group">
          <button type="button" className="btn" onClick={onChangePage}>
            <ArrowLeft size={15} />
            {t.placeStep.changePage}
          </button>
          <button type="button" className="btn" onClick={onChangeSignature}>
            <Scissors size={15} />
            {t.placeStep.changeSignature}
          </button>
          {activeSignature && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => placeSignatureAt(0.5, 0.72)}
            >
              <PlusCircle size={15} />
              {t.placeStep.addAnother}
            </button>
          )}
        </div>

        <div className="toolbar-group">
          <button
            type="button"
            className="btn"
            onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.2).toFixed(2))))}
            title={t.placeStep.zoomOut}
          >
            <ZoomOut size={15} />
          </button>
          <span style={{ fontSize: 13, minWidth: 52, textAlign: 'center' }}>
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            className="btn"
            onClick={() => setZoom((z) => Math.min(2.8, Number((z + 0.2).toFixed(2))))}
            title={t.placeStep.zoomIn}
          >
            <ZoomIn size={15} />
          </button>
          <button type="button" className="btn" onClick={() => setZoom(1.25)}>
            <Maximize2 size={14} />
            {t.placeStep.zoomFit}
          </button>
        </div>

        {selectedPlacement && (
          <div className="toolbar-group">
            <label style={{ fontSize: 12.5, color: '#94a3b8' }}>
              {t.placeStep.sizeLabel} ({Math.round(selectedPlacement.widthPct * 100)}%)
            </label>
            <input
              type="range"
              min={5}
              max={65}
              value={Math.round(selectedPlacement.widthPct * 100)}
              onChange={(e) => handleSliderWidthChange(Number(e.target.value) / 100)}
              style={{ width: 120 }}
            />
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onDeletePlacement(selectedPlacement.id)}
            >
              <Trash2 size={14} />
              {t.placeStep.deleteSelected}
            </button>
          </div>
        )}
      </div>

      {awaitingFirstClick && (
        <div
          className="banner"
          style={{
            background: 'rgba(59, 130, 246, 0.14)',
            border: '1px solid rgba(59, 130, 246, 0.35)',
            borderRadius: 10,
            marginBottom: 12,
            color: '#bfdbfe',
          }}
        >
          <span>{t.placeStep.clickToPlaceHint}</span>
        </div>
      )}

      <div className="canvas-viewport">
        <div
          ref={stageRef}
          className={`page-stage ${awaitingFirstClick ? 'click-to-place' : ''}`}
          style={{ width: pageSize.width, height: pageSize.height }}
          onClick={handleStageClick}
        >
          <canvas ref={canvasRef} />

          {pagePlacements.map((item) => {
            const isSel = selectedPlacement?.id === item.id;
            return (
              <div
                key={item.id}
                className={`placed-sig ${isSel ? 'selected' : ''}`}
                style={{
                  left: `${item.xPct * 100}%`,
                  top: `${item.yPct * 100}%`,
                  width: `${item.widthPct * 100}%`,
                  height: `${item.heightPct * 100}%`,
                }}
                onMouseDown={(e) => startDrag(e, item)}
              >
                <img src={item.previewUrl} alt={item.label} draggable={false} />
                {isSel && (
                  <div
                    className="resize-handle"
                    onMouseDown={(e) => startResize(e, item)}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="hint-bar">
        <span>{t.placeStep.nudgeHint}</span>
        {selectedPlacement && (
          <span>
            X: {Math.round(selectedPlacement.xPct * 100)}% · Y:{' '}
            {Math.round(selectedPlacement.yPct * 100)}%
          </span>
        )}
      </div>
    </div>
  );
}
