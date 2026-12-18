export interface ClientQualityCheckResult {
  ok: boolean;
  score: number;
  issues: string[];
  suggestion: string;
  previewUrl?: string;
  metrics?: {
    width: number;
    height: number;
    brightness: number;
    contrast: number;
    sharpness: number;
    clippedRatio: number;
  };
}

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const MIN_LONG_EDGE = 450;
const MIN_SHORT_EDGE = 280;

/**
 * Instant client-side visual quality inspector for applicant document uploads.
 * Detects low resolution, blur (block-peak Laplacian variance), extreme darkness,
 * washed-out glare/overexposure, blank frames, and corrupted files before upload.
 */
export async function inspectFileQualityClient(file: File): Promise<ClientQualityCheckResult> {
  if (!file) {
    return {
      ok: false,
      score: 0,
      issues: ['No file selected.'],
      suggestion: 'Please select or capture a clear photo or PDF of your document.',
    };
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      ok: false,
      score: 0,
      issues: ['Unsupported file type. Please upload a JPG, PNG, WEBP photo or a PDF file.'],
      suggestion: 'Take a photo directly with your camera or choose a standard JPG, PNG, or PDF file.',
    };
  }

  if (file.size > MAX_BYTES) {
    return {
      ok: false,
      score: 0,
      issues: ['File is larger than the 10 MB limit.'],
      suggestion: 'Please compress the PDF or take a standard photo under 10 MB.',
    };
  }

  // Basic PDF header check
  if (file.type === 'application/pdf') {
    if (file.size < 300) {
      return {
        ok: false,
        score: 0,
        issues: ['This PDF file appears empty or corrupted.'],
        suggestion: 'Please re-save your PDF or upload clear photos of the document pages.',
      };
    }
    try {
      const header = await file.slice(0, 5).text();
      if (!header.startsWith('%PDF-')) {
        return {
          ok: false,
          score: 0,
          issues: ['This file does not appear to be a valid PDF document.'],
          suggestion: 'Please select a valid PDF file or upload a clear photo instead.',
        };
      }
    } catch {
      // Allow server check to validate
    }
    return {
      ok: true,
      score: 90,
      issues: [],
      suggestion: 'PDF structure looks valid.',
    };
  }

  // Image quality inspection via offscreen Canvas
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImage(objectUrl);
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;

    const issues: string[] = [];
    const tips: string[] = [];

    const longEdge = Math.max(width, height);
    const shortEdge = Math.min(width, height);
    if (longEdge < MIN_LONG_EDGE || shortEdge < MIN_SHORT_EDGE) {
      issues.push(`Image resolution is too small (${width}×${height}px) for text to be readable.`);
      tips.push('Move closer to the document and take a full-resolution camera photo instead of a thumbnail.');
    }

    // Downscale to max 640px on longest side for fast, scale-consistent sharpness/glare metrics
    const maxDim = 640;
    const scale = Math.min(1, maxDim / Math.max(width, height));
    const cw = Math.max(32, Math.round(width * scale));
    const ch = Math.max(32, Math.round(height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
      return { ok: true, score: 85, issues: [], suggestion: 'Ready for server verification.' };
    }

    ctx.drawImage(img, 0, 0, cw, ch);
    const { data } = ctx.getImageData(0, 0, cw, ch);
    const totalPixels = cw * ch;

    const gray = new Float32Array(totalPixels);
    let sumLuma = 0;
    let clippedCount = 0;
    let darkCount = 0;

    for (let i = 0, p = 0; i < data.length; i += 4, p++) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      gray[p] = luma;
      sumLuma += luma;
      if (r >= 252 && g >= 252 && b >= 252) clippedCount++;
      if (luma <= 25) darkCount++;
    }

    const brightness = sumLuma / totalPixels;
    const clippedRatio = clippedCount / totalPixels;
    const darkRatio = darkCount / totalPixels;

    let varSum = 0;
    for (let p = 0; p < totalPixels; p++) {
      const d = gray[p] - brightness;
      varSum += d * d;
    }
    const contrast = Math.sqrt(varSum / totalPixels);

    // Block-peak Laplacian variance (8x8 grid) so plain desk backgrounds around a crisp ID pass,
    // while genuinely blurry/out-of-focus photos fail cleanly.
    const grid = 8;
    const bw = Math.floor(cw / grid);
    const bh = Math.floor(ch / grid);
    const blockVariances: number[] = [];
    let glareWashoutBlocks = 0;

    for (let gy = 0; gy < grid; gy++) {
      for (let gx = 0; gx < grid; gx++) {
        const x0 = Math.max(1, gx * bw);
        const y0 = Math.max(1, gy * bh);
        const x1 = Math.min(cw - 2, (gx + 1) * bw);
        const y1 = Math.min(ch - 2, (gy + 1) * bh);

        let lapSum = 0;
        let lapSqSum = 0;
        let count = 0;
        let blockClipped = 0;

        for (let y = y0; y < y1; y++) {
          const row = y * cw;
          for (let x = x0; x < x1; x++) {
            const idx = row + x;
            const center = gray[idx];
            if (center >= 251) blockClipped++;
            const lap = 4 * center - gray[idx - 1] - gray[idx + 1] - gray[idx - cw] - gray[idx + cw];
            lapSum += lap;
            lapSqSum += lap * lap;
            count++;
          }
        }

        if (count > 0) {
          const mean = lapSum / count;
          const lapVar = lapSqSum / count - mean * mean;
          blockVariances.push(lapVar);
          // Inner tiles (excluding outer border) that are >92% clipped white with almost zero detail
          const isInner = gx >= 1 && gx <= grid - 2 && gy >= 1 && gy <= grid - 2;
          if (isInner && blockClipped / count > 0.92 && lapVar < 12) {
            glareWashoutBlocks++;
          }
        }
      }
    }

    blockVariances.sort((a, b) => a - b);
    const p85Index = Math.min(blockVariances.length - 1, Math.floor(blockVariances.length * 0.85));
    const sharpness = blockVariances[p85Index] ?? 0;

    // 1. Severe darkness
    if (brightness < 42 || darkRatio > 0.78) {
      issues.push('The photo is too dark to read clearly.');
      tips.push('Move to a brighter area or turn on a room light (avoid direct flash glare).');
    }

    // 2. Severe glare / overexposure / washed-out frame
    if (
      (brightness > 238 && contrast < 26) ||
      (clippedRatio > 0.65 && contrast < 30) ||
      (glareWashoutBlocks >= 14 && contrast < 32)
    ) {
      issues.push('Heavy glare or overexposure is washing out the document details.');
      tips.push('Turn off your camera flash, angle the document slightly away from overhead lights, and retake.');
    }

    // 3. Extremely low contrast (blank, covered lens, single-color frame)
    if (contrast < 14 && issues.length === 0) {
      issues.push('The image appears blank, washed out, or has almost no readable text.');
      tips.push('Make sure the entire document is flat, well-lit, and fills most of the camera frame.');
    }

    // 4. Out-of-focus / motion blur
    if (sharpness < 38) {
      issues.push('The image appears blurry or out of focus.');
      tips.push('Hold your phone steady, tap the document on your screen to focus, and retake the photo.');
    }

    const ok = issues.length === 0;
    const score = ok
      ? Math.min(98, Math.round(70 + Math.min(28, sharpness / 15)))
      : Math.max(10, Math.round(45 - issues.length * 15));

    const previewUrl = ok ? undefined : canvas.toDataURL('image/jpeg', 0.7);

    return {
      ok,
      score,
      issues,
      suggestion:
        tips[0] ||
        (ok
          ? 'Photo looks sharp and clear.'
          : 'Please adjust lighting and camera focus, then retake a clear photo of the full document.'),
      previewUrl,
      metrics: {
        width,
        height,
        brightness: Math.round(brightness),
        contrast: Math.round(contrast),
        sharpness: Math.round(sharpness),
        clippedRatio: Number(clippedRatio.toFixed(2)),
      },
    };
  } catch {
    return {
      ok: false,
      score: 0,
      issues: ['Unable to read this image file. It may be corrupted or in an unsupported format.'],
      suggestion: 'Please retake the photo with your camera or upload a standard JPG/PNG image.',
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

