import { useEffect, useRef } from 'react';
import type * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { renderPdfPageToCanvas } from '../lib/pdfEngine';
import type { PlacedSignature } from '../lib/pdfExport';
import type { Translations } from '../lib/i18n';

interface PageThumbnailsProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  numPages: number;
  selectedPage: number;
  placements: PlacedSignature[];
  t: Translations;
  onSelectPage: (pageNumber: number) => void;
}

function PageThumbnailCard({
  pdfDoc,
  pageNumber,
  isSelected,
  signatureCount,
  t,
  onSelect,
}: {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  isSelected: boolean;
  signatureCount: number;
  t: Translations;
  onSelect: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;

    void renderPdfPageToCanvas(pdfDoc, pageNumber, canvas, 220).catch(() => {
      // Ignore canceled/unmounted render errors
    });

    return () => {
      cancelled = true;
      void cancelled;
    };
  }, [pdfDoc, pageNumber]);

  return (
    <button
      type="button"
      className={`page-card ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
    >
      <div className="page-thumb-wrap">
        <canvas ref={canvasRef} />
      </div>
      <div className="page-card-footer">
        <strong>
          {t.pagesStep.pageLabel} {pageNumber}
        </strong>
        {signatureCount > 0 ? (
          <span className="pill">
            {signatureCount} {t.pagesStep.signaturesOnPage}
          </span>
        ) : (
          <span>{t.pagesStep.selectToContinue} →</span>
        )}
      </div>
    </button>
  );
}

export function PageThumbnails({
  pdfDoc,
  numPages,
  selectedPage,
  placements,
  t,
  onSelectPage,
}: PageThumbnailsProps) {
  const pages = Array.from({ length: numPages }, (_, i) => i + 1);

  return (
    <div>
      <div className="section-header">
        <div>
          <h2>{t.pagesStep.title}</h2>
          <p>{t.pagesStep.subtitle}</p>
        </div>
      </div>

      <div className="pages-grid">
        {pages.map((pageNumber) => {
          const count = placements.filter((p) => p.pageNumber === pageNumber).length;
          return (
            <PageThumbnailCard
              key={pageNumber}
              pdfDoc={pdfDoc}
              pageNumber={pageNumber}
              isSelected={pageNumber === selectedPage}
              signatureCount={count}
              t={t}
              onSelect={() => onSelectPage(pageNumber)}
            />
          );
        })}
      </div>
    </div>
  );
}
