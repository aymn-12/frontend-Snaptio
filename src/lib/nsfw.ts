let model: any = null;

export const loadNsfwModel = async () => {
  if (typeof window === "undefined") return null;
  if (model) return model;
  
  try {
    // Dynamically import tfjs and nsfwjs ONLY when needed
    // This prevents blocking the main thread and keeps the initial bundle small
    const tf = await import("@tensorflow/tfjs");
    const nsfwjs = await import("nsfwjs");
    
    await tf.ready();
    model = await nsfwjs.load();
    return model;
  } catch (err: any) {
    console.error("Failed to load NSFW model:", err);
    throw new Error("Failed to load model: " + err.message);
  }
};

export const checkImageNSFW = async (imgElement: HTMLImageElement | HTMLCanvasElement): Promise<boolean> => {
  if (typeof window === "undefined") return false;
  const loadedModel = await loadNsfwModel();
  if (!loadedModel) return false;

  try {
    const predictions = await loadedModel.classify(imgElement);
    
    // predictions are sorted by probability
    let isNsfw = false;
    for (const p of predictions) {
      // Aggressive thresholds
      if (p.className === 'Porn' && p.probability > 0.1) isNsfw = true;
      if (p.className === 'Hentai' && p.probability > 0.1) isNsfw = true;
      if (p.className === 'Sexy' && p.probability > 0.3) isNsfw = true;
    }
    
    if (isNsfw) {
      console.warn("NSFW content detected:", predictions);
    } else {
      console.log("Safe content:", predictions);
    }
    
    return isNsfw;
  } catch (err: any) {
    console.error("Error classifying image:", err);
    throw new Error("Classify error: " + err.message);
  }
};
