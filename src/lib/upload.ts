import { getBrowserClient } from "@/lib/supabase/client";
import type { MediaFolder } from "./media";

export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

/**
 * Büyük fotoğrafları tarayıcıda küçültür ve WebP'ye çevirir; böylece yükleme hızlanır,
 * depolama ve bant genişliği tasarrufu sağlanır. GIF (animasyon) ve AVIF olduğu gibi bırakılır.
 */
async function optimize(file: File, maxSide: number): Promise<Blob> {
  if (file.type === "image/gif" || file.type === "image/avif") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size <= 700 * 1024) {
      bitmap.close();
      return file;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.86));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}

const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

/**
 * Görseli media/<klasör>/<kullanıcı-id>/ altına yükler. Yol kuralı, Storage RLS
 * politikalarıyla sunucu tarafında da zorunlu tutulur.
 */
export async function uploadImage(
  file: File,
  folder: MediaFolder,
  userId: string,
  maxSide = 2000,
): Promise<{ url: string } | { error: string }> {
  const supabase = getBrowserClient();
  if (!supabase) return { error: "Görsel yükleme, veritabanı bağlandığında etkinleşecek." };
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) return { error: "Yalnızca JPG, PNG, WebP, AVIF ya da GIF yükleyebilirsiniz." };
  if (file.size > 20 * 1024 * 1024) return { error: "Görsel çok büyük (en fazla 20 MB seçilebilir)." };

  const blob = await optimize(file, maxSide);
  if (blob.size > MAX_UPLOAD_BYTES) return { error: "Görsel, küçültüldükten sonra da 5 MB sınırını aşıyor." };

  const type = blob.type || file.type;
  const name = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}.${EXT[type] ?? "img"}`;
  const path = `${folder}/${userId}/${name}`;
  const { error } = await supabase.storage.from("media").upload(path, blob, {
    contentType: type,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) return { error: "Görsel yüklenemedi. Lütfen tekrar deneyin." };
  return { url: supabase.storage.from("media").getPublicUrl(path).data.publicUrl };
}
