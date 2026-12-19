import { supabase } from '@/integrations/supabase/client';

const MAX_PHOTO_SIDE = 1600;

// Fotos de celular chegam com vários MB; reduzir antes do envio evita que a gravação da OS leve quase um minuto.
async function shrinkPhoto(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size <= 600 * 1024) { bitmap.close(); return file; }
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext('2d');
    if (!context) { bitmap.close(); return file; }
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], 'foto.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

export async function uploadOrderPhotos(organizationId: string, orderId: string, files: File[]) {
  if (files.length > 6 || files.some(file => !/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 10 * 1024 * 1024 || file.size === 0)) throw new Error('Selecione até seis fotos JPG, PNG ou WebP de até 10 MB cada.');
  const results = await Promise.allSettled(files.map(async original => {
    const file = await shrinkPhoto(original);
    const path = `${organizationId}/${orderId}/${crypto.randomUUID()}`;
    const { error } = await supabase.storage.from('order-photos').upload(path, file, { contentType: file.type });
    if (error) throw new Error(error.message);
    const saved = await supabase.from('order_photos').insert({ organization_id: organizationId, order_id: orderId, storage_path: path });
    if (saved.error) {
      await supabase.storage.from('order-photos').remove([path]);
      throw new Error(saved.error.message);
    }
    return URL.createObjectURL(file);
  }));
  const failed = results.find((result): result is PromiseRejectedResult => result.status === 'rejected');
  if (failed) throw failed.reason instanceof Error ? failed.reason : new Error('Falha no envio');
  return results.flatMap(result => result.status === 'fulfilled' ? [result.value] : []);
}

export async function loadOrderPhotos(orderId: string) {
  const { data, error } = await supabase.from('order_photos').select('storage_path').eq('order_id', orderId).order('created_at');
  if (error) throw new Error(error.message);
  return Promise.all((data ?? []).map(async photo => {
    // Download through RLS each time instead of issuing shareable bearer links.
    const file = await supabase.storage.from('order-photos').download(photo.storage_path);
    if (file.error) throw new Error(file.error.message);
    return URL.createObjectURL(file.data);
  }));
}