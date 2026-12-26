const files = import.meta.glob<string>("../assets/animals/*.webp", { eager: true, import: "default" });

/** Cut-out illustration URL by animal id. */
export const art: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(".webp", ""), url]),
);
