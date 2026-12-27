/** Real photographs from iNaturalist observations, licensed CC BY 4.0. Credits travel with each picture. */
export interface Photo { n: number; cap: string; by: string; lic: string; url: string; place: string; src: string }

const files = import.meta.glob<string>("../assets/photos/*.webp", { eager: true, import: "default", query: "?url" });
const lists = import.meta.glob<Record<string, Omit<Photo, "src">[]>>("./photos/*.json", { eager: true, import: "default" });

/** Animal id → its photos, in order. An animal without pictures is simply not here. */
export const photos: Record<string, Photo[]> = {};
for (const list of Object.values(lists))
  for (const [id, items] of Object.entries(list)) {
    const mine = items
      .map((p) => ({ ...p, src: files[`../assets/photos/${id}-${p.n}.webp`] }))
      .filter((p) => p.src)
      .sort((a, b) => a.n - b.n);
    if (mine.length) photos[id] = mine;
  }

export const allPhotos: Photo[] = Object.values(photos).flat();
