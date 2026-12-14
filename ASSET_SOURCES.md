# Project image sources

## Nutri-flow

`public/images/nutriflow-segmentation.webp` and
`public/images/nutriflow-mobile.webp` are existing application screenshots from
Kian's Nutri-flow capstone archive, selected on 2026-09-05.

- The segmentation image is the web client's food-region visualization
  (`image19.png` in the thesis image exports).
- The mobile image is the Flutter client's meal-photo upload screen
  (`image21.png` in the same exports).
- Both images were visually checked for account details, contact information,
  private paths, and other personal identifiers before inclusion.
- The PNG originals were converted to lossless WebP without resizing, cropping,
  compositing, or changing the interface or model output. The page may crop the
  displayed frame responsively with CSS.
- These are archived application views, not claims about a currently available
  public demo or model accuracy. The linked source repository provides project
  context: <https://github.com/kianbqh/Nutri-flow>.

The project map uses a hand-drawn SVG plate to illustrate the four predictions
visible in the archived screenshot. Its geometry is illustrative. The comparison
uses the corresponding FoodSeg103 training image (ID 1390). In the upper-right
region, the web client reports ginger while the dataset mask marks lettuce.
No dataset files or additional inference outputs are bundled with the map.

The screenshot presentation and project interface are covered by
`CONTENT_LICENSE.md`. Underlying third-party material remains subject to its
original rights; these images are not included in the code's MIT license.

## Starfall Circuit

The two 1304 × 744 screenshots in `assets/source` show Kian's Overdrive
update to [Starfall Circuit](https://play.sunnxz.dev/).

- `starfall-circuit.png` is the game's December 13, 2026 production title
  capture, archived as `dawn-public.png` with build `index-eCfIXE98.js`.
  The anonymous pilot counter shows its default placeholder.
- `starfall-gameplay.png` was captured on December 14 in Chromium from the
  matching offline release, `Starfall-Circuit.html`. It shows wave two
  with 1.4 seconds of Overdrive remaining. The run used keyboard and mouse
  inputs with networking disabled and no debug flags.

The matching WebP files in `public/images` preserve the full frames.
`scripts/prepare-images.mjs` encodes both at quality 84.

## Pacific sky

The flying whale and the traveler are imaginary. The four paintings used for the
hero were created with OpenAI ImageGen. See the [art notes](assets/whale-art.md)
for the original prompts and composition references.

## La Jolla

The day and night views are original AI-generated illustrations for the site.
The [source notes and generation prompts](assets/coast-art.md) document the
landscape and mobile compositions. PNG sources are in `assets/source`.

## ECE 285

`public/images/ddpm-offset.png` is the original comparison figure from the
[course project](https://github.com/kianbqh/ece285-objective-testing/blob/main/docs/readme/ddpm-offset.png)
by Kian and his teammate. The figure reports one seed of an MNIST experiment
with an intentionally biased DDPM target. The results concern that specific
setup. The image was copied unchanged and is separate from the site code license.

## Paper illustrations

The decorative covers for Jet pT reconstruction and PSDiffusion were created
with the built-in image generation tool for this site. They are conceptual
illustrations. The original papers are linked from the project text.
See [art notes](assets/coast-art.md) for prompts.
