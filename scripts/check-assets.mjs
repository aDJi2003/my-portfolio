// Guard against shipping the placeholder CV. Run manually before a release:
//   npm run check:assets
// Deliberately NOT wired into `npm run build` so a deploy is never blocked
// unexpectedly.
import { readFile } from "node:fs/promises";

const CV = "public/cv/cv-adji-dharmawan-indrianto.pdf";
const MARKER = "PLACEHOLDER CV";

let failed = false;

try {
  const pdf = await readFile(CV, "latin1");
  if (pdf.includes(MARKER)) {
    console.error(
      `FAIL  ${CV} is still the placeholder.
` +
        "      Overwrite it with the real CV (same filename), or clear " +
        "personalInfo.cvUrl in app/data/portfolio.ts to hide the buttons.",
    );
    failed = true;
  } else {
    console.log(`ok    ${CV} looks like a real CV`);
  }
} catch {
  console.error(
    `FAIL  ${CV} is missing while personalInfo.cvUrl still points at it.`,
  );
  failed = true;
}

process.exit(failed ? 1 : 0);
