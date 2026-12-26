const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);

/**
 * Decodes user-selected avatar using universally compatible URL.createObjectURL + HTMLImageElement
 * and downscales center-cropped to 512x512 offscreen canvas so mobile WebViews never hit memory limits.
 */
export function loadAndDownscaleAvatar(file: File): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    if (!ALLOWED_MIME.has(file.type)) {
      reject(new Error('Please select a JPG, PNG, or WebP photo.'));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const size = 512;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('Canvas unavailable'));
          return;
        }

        const minSide = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
        const sx = ((img.naturalWidth || img.width) - minSide) / 2;
        const sy = ((img.naturalHeight || img.height) - minSide) / 2;

        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        URL.revokeObjectURL(objectUrl);
        resolve(canvas);
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode that image on this device. Try a standard JPG or PNG photo.'));
    };

    img.src = objectUrl;
  });
}
