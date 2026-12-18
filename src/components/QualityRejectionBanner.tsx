"use client";

import { AlertTriangle, Camera, RefreshCw, Sun, Focus, Maximize2, X } from "lucide-react";

export interface QualityRejectionInfo {
  issues: string[];
  suggestion: string;
  previewUrl?: string;
  fileName?: string;
}

interface QualityRejectionBannerProps {
  rejection: QualityRejectionInfo;
  onRetry: () => void;
  onDismiss: () => void;
}

export default function QualityRejectionBanner({
  rejection,
  onRetry,
  onDismiss,
}: QualityRejectionBannerProps) {
  return (
    <div
      role="alert"
      className="mt-2.5 rounded-xl border-2 border-destructive/40 bg-destructive/5 dark:bg-destructive/10 p-4 shadow-sm animate-in fade-in slide-in-from-top-1 duration-200"
    >
      <div className="flex items-start gap-3.5">
        {rejection.previewUrl ? (
          <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-destructive/30 shrink-0 bg-muted">
            <img
              src={rejection.previewUrl}
              alt="Rejected upload preview"
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-destructive/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-white drop-shadow" />
            </div>
          </div>
        ) : (
          <div className="w-10 h-10 rounded-xl bg-destructive/15 text-destructive flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-destructive flex items-center gap-1.5">
                Image Not Clear Enough — Please Re-upload
              </h4>
              {rejection.fileName && (
                <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                  Rejected file: {rejection.fileName}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onDismiss}
              className="p-1 text-muted-foreground hover:text-foreground rounded-md transition-colors"
              aria-label="Dismiss alert"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ul className="mt-2 space-y-1">
            {rejection.issues.map((issue, idx) => (
              <li key={idx} className="text-xs font-medium text-foreground/90 flex items-start gap-1.5">
                <span className="text-destructive font-bold">•</span>
                <span>{issue}</span>
              </li>
            ))}
          </ul>

          <div className="mt-2.5 rounded-lg bg-background/80 dark:bg-card/80 border border-border px-3 py-2 text-xs text-muted-foreground">
            <strong className="text-foreground">How to fix:</strong> {rejection.suggestion}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Sun className="w-3 h-3 text-amber-500" /> Avoid flash glare</span>
            <span className="inline-flex items-center gap-1"><Focus className="w-3 h-3 text-blue-500" /> Tap to focus</span>
            <span className="inline-flex items-center gap-1"><Maximize2 className="w-3 h-3 text-emerald-500" /> Show all 4 corners</span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90 text-xs font-semibold shadow-xs transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              Retake / Choose Clearer File
            </button>
            <button
              type="button"
              onClick={onDismiss}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-muted text-xs font-medium text-foreground transition-colors"
            >
              <RefreshCw className="w-3 h-3" /> Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

