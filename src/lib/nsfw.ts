import api from "./axios";

export const loadNsfwModel = async () => {
  return true;
};

export const checkImageNSFW = async (imgElement: HTMLImageElement | HTMLCanvasElement): Promise<boolean> => {
  if (typeof window === "undefined") return false;
  const src = imgElement instanceof HTMLImageElement ? imgElement.src : undefined;
  if (!src) return false;

  try {
    const res = await api.post("/download/check-nsfw", { url: src });
    return !!res.data?.isNSFW;
  } catch {
    return false;
  }
};
