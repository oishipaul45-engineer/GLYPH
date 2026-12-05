import { runGlyph } from "../../../engine/index.js";

self.onmessage = (event: MessageEvent) => {
  try {
    const payload = typeof event.data === "string"
      ? { source: event.data, inputs: [] }
      : event.data;

    const result = runGlyph(
      payload.source,
      payload.inputs ?? []
    );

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
