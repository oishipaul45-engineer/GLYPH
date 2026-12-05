import { runGlyph } from "../../../engine/index";
import { runGraphics } from "../../../engine/graphics/index";

self.onmessage = (event: MessageEvent) => {
  try {
    const { source, programming } = event.data;

    if (typeof source !== "string" || source.length > 100000) {
      throw new Error("Your artwork source is too large.");
    }

    const drawing = programming
      ? runGlyph(source).output.join("\n")
      : source;

    const scene = runGraphics(drawing);

    self.postMessage({ success: true, scene });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error instanceof Error
        ? error.message
        : String(error)
    });
  }
};
