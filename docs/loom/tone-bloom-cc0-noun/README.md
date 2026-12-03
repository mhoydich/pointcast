# Office Noun portrait for Tone Bloom

The Classic desk, the Spatial canvas fallback and their gallery cards show Noun 0. The share poster includes the same complete portrait. The original background, green body, yingyang accessory, gnome head and watermelon glasses come from the official 32 × 32 seed. [Noun 0](https://nouns.wtf/noun/0) · [CC0](https://nouns.wtf/brand) · [Trait provenance](https://pointcast.xyz/images/noggle-reserve/provenance.json)

## Apply to a copy of the Field Edition

From this repository, give the installer the release owner's current Field Edition directory and a new output directory.

```sh
node docs/loom/tone-bloom-cc0-noun/apply.mjs /path/to/public/field /tmp/office-noun-overlay
```

Copy the three generated files into a local preview of that same Field Edition. Their paths relative to `field/` are `index.html`, `v2/index.html` and `og/office-noun.png`. The installer checks that it recognizes both room renderers before writing the overlay. It can run before or after the TB-02 lighting and WebGL2 portrait patch in [#1990](https://github.com/mhoydich/pointcast/pull/1990).

## Verify

```sh
node --test tests/tone-bloom-cc0-noun.test.mjs
```

The test compares all 1,024 tile pixels against the official seed rendered by PointCast. In Chromium at 390 × 844 with touch emulation, 2× display density and reduced motion, every pixel of the 192 × 192 portrait matched the seed enlarged six times. This held in Classic, Spatial fallback and Spatial fallback with TB-01 and TB-02 applied. The Spatial portrait frame cleared all five station circles by 9.24 CSS pixels. All five Classic instruments responded to taps, and the 1 key played the first station in each edition. Physical iPhone verification is pending. [Phone previews](phone-preview.webp)

The 1200 × 630 share image is bundled. To regenerate it in this repository with Pillow and DejaVu fonts, run `python3 docs/loom/tone-bloom-cc0-noun/render-poster.py`.
