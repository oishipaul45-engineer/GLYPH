import { runGlyph } from "../../../engine/index.js";

self.onmessage = (event: MessageEvent<string>) => {
  try {
    const result = runGlyph(event.data);

    self.postMessage({
      success: true,
      result
    });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error instanceof Error
        ? error.message
        : String(error)
    });
  }
};
