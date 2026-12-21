import exhibits from "@/data/exhibits.json";

export type Exhibit = (typeof exhibits)[number];
export const getExhibits = (): Exhibit[] => exhibits;
export const getExhibit = (id: string) => exhibits.find((e) => e.id === id);
