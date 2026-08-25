export interface PreparedImage {
  file: File;
  previewUrl: string;
  aspectRatio: number;
}

const MAX_EDGE = 2000;
const QUALITY = 0.86;

/**
 * Prepares a photo for upload in the browser: reads its true aspect ratio and
 * downscales anything larger than MAX_EDGE. Wedding guests shoot 6–12MB frames
 * on hall wifi, and a 2000px JPEG is indistinguishable in the gallery while
 * uploading many times faster.
 *
 * Anything the browser can't decode (HEIC on some devices) falls back to the
 * original file so the guest never hits a dead end.
 */
export async function prepareImage(file: File): Promise<PreparedImage> {
  const previewUrl = URL.createObjectURL(file);

  try {
    const bitmap = await createImageBitmap(file);
    const { width, height } = bitmap;
    const aspectRatio = width / height;

    const scale = Math.min(1, MAX_EDGE / Math.max(width, height));
    if (scale === 1 && file.size < 2 * 1024 * 1024) {
      bitmap.close();
      return { file, previewUrl, aspectRatio };
    }

    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);

    const context = canvas.getContext("2d");
    if (!context) {
      bitmap.close();
      return { file, previewUrl, aspectRatio };
    }

    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", QUALITY),
    );

    // Keep the resize whenever we actually shrank the dimensions. Only a pure
    // re-encode has to justify itself on file size.
    const shrank = scale < 1;
    if (!blob || (!shrank && blob.size >= file.size)) {
      return { file, previewUrl, aspectRatio };
    }

    const name = file.name.replace(/\.[^.]+$/, "") || "photo";
    return {
      file: new File([blob], `${name}.jpg`, { type: "image/jpeg" }),
      previewUrl,
      aspectRatio,
    };
  } catch {
    return { file, previewUrl, aspectRatio: 0.75 };
  }
}

