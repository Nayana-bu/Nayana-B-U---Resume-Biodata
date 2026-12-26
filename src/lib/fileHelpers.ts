/**
 * Reads an uploaded image or PDF file as a Data URL.
 * Automatically resizes large raster images so they fit reliably in browser localStorage.
 */
export function readUploadedFile(
  file: File,
  maxDimension = 960
): Promise<{ dataUrl: string; fileName: string; fileType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Failed to read selected file.'));

    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Unexpected file data.'));
        return;
      }

      // PDFs and SVGs are stored as-is
      if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') {
        resolve({
          dataUrl: result,
          fileName: file.name,
          fileType: file.type || 'application/octet-stream',
        });
        return;
      }

      const img = new Image();
      img.onerror = () => {
        resolve({ dataUrl: result, fileName: file.name, fileType: file.type });
      };
      img.onload = () => {
        let { width, height } = img;
        if (width <= maxDimension && height <= maxDimension && result.length < 350_000) {
          resolve({ dataUrl: result, fileName: file.name, fileType: file.type });
          return;
        }

        const scale = Math.min(1, maxDimension / Math.max(width, height));
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ dataUrl: result, fileName: file.name, fileType: file.type });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.84);
        resolve({
          dataUrl: compressed,
          fileName: file.name,
          fileType: 'image/jpeg',
        });
      };
      img.src = result;
    };

    reader.readAsDataURL(file);
  });
}
