# Forma Maths

[Open the app](https://chad555lon.github.io/MATH-APP/)

An independent maths practice PWA with 39 introductory lessons across four tracks. The broad scope draws on the published [Foundations II](https://www.mathacademy.com/courses/mathematical-foundations-ii) and [Foundations III](https://www.mathacademy.com/courses/mathematical-foundations-iii) outlines. Examples and practice generators are original.

In Safari, use Share → Add to Home Screen. Open the installed app online once to cache its files. Each installation keeps its own progress. In Settings use Export, transfer the JSON file and Import on the target device. Import replaces existing progress after confirmation. Keep backups separate from this public repository.

## Development

Serve this directory locally with `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. No build is required. Update the cache version in sw.js when changing cached assets. Append new topics to topics.js to preserve existing progress IDs.

Run `node verify.cjs` with Playwright and Microsoft Edge installed for a local browser smoke test. The test writes three viewport screenshots.
