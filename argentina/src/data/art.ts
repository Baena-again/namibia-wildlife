const files = import.meta.glob<string>(["../assets/animals/*.webp", "../assets/places/*.{svg,webp}"], { eager: true, import: "default" });

/** Illustration URL by animal or place id. */
export const art: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), url]),
);
