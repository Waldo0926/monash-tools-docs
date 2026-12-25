// Chinese has no spaces, so browsers may break a line in the middle of a word.
// zhPieces() splits a sentence into words. Zw.astro puts a <wbr> between them, and together with
// `word-break: keep-all` (class .zw) a line only breaks where a word ends.

const segmenter = new Intl.Segmenter('zh', { granularity: 'word' });
const HAN = /\p{Script=Han}/u;
// Single characters that belong to the word before them. Any other single character goes with the next word.
const SUFFIX = /^[的了吗呢吧里上下中过着们页周章节个份门年月日时点次条句得完好到器费率]$/;

/** Split a string into pieces that must stay on one line. Joining them gives the original string. */
export function zhPieces(text) {
  const out = [];
  let prevIsWord = false;
  let holdNext = false;
  for (const { segment, isWordLike } of segmenter.segment(text)) {
    const last = out[out.length - 1];
    const suffix = SUFFIX.test(segment);
    const canBreak = isWordLike && prevIsWord && !suffix && !holdNext && (HAN.test(segment) || HAN.test(last));
    if (last === undefined || canBreak) out.push(segment);
    else out[out.length - 1] += segment;
    prevIsWord = Boolean(isWordLike);
    holdNext = HAN.test(segment) && [...segment].length === 1 && !suffix;
  }
  // Never leave one or two characters alone on the last line.
  if (out.length > 1 && [...out[out.length - 1]].length < 3) {
    const tail = out.pop();
    out[out.length - 1] += tail;
  }
  return out;
}
