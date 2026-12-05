import { motion, useReducedMotion } from "motion/react";

const symbols = [
  "G.", "{}", "</>", "✳",
  "01", "=>", "()", "+"
];

export default function GlyphSculpture() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="glyph-art">
      <div className="glyph-art-header">
        <span>GLYPH / VISUAL SYSTEM</span>
        <span>001</span>
      </div>

      <div className="glyph-art-grid">
        {symbols.map((symbol, i) => (
          <motion.div
            key={symbol}
            className={`glyph-art-cell cell-${i}`}
            initial={reducedMotion ? false : {
              opacity: 0,
              scale: 0.85
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 0.5,
              delay: i * 0.07
            }}
          >
            <span className="cell-index">
              0{i + 1}
            </span>

            <motion.span
              className="cell-symbol"
              whileHover={reducedMotion ? {} : {
                rotate: i % 2 === 0 ? 8 : -8,
                scale: 1.12
              }}
            >
              {symbol}
            </motion.span>
          </motion.div>
        ))}
      </div>

      <div className="glyph-art-footer">
        <span>FORM. LOGIC. LANGUAGE.</span>
        <span>FIG. 01</span>
      </div>
    </div>
  );
}
