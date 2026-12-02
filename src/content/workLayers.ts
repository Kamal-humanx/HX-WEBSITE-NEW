/* Generated from Figma 5740:93418 by scratchpad/build-layers.js — each project thumbnail as its own
   layers (x/y/w/h in % of the card, d = depth: 0 background, higher = nearer, floats more). */
/* raw: serve the file as it is, not through the image optimizer (whose allowance ran out on the live site) */
export type WorkLayer = { src: string; x: number; y: number; w: number; h: number; d: number; raw?: boolean };
export type WorkCardLayers = { bg: string | null; overlay: string | null; layers: WorkLayer[] };
export const WORK_LAYERS: Record<string, WorkCardLayers> = {
  /* BIAL has no grid thumbnail in Figma (only the featured card 5740:95311, 1848 × 780). Its grid card
     is the featured card's right-hand 912 × 640 window — x 936–1848, y 70–710 — where the phone and the
     two cards sit: the same layers and purple, positions in % of that window. */
  "bial": {
    "bg": "linear-gradient(123deg, #1f1236 6%, #59339c 111%)",
    "overlay": null,
    "layers": [
      { "src": "/images/work/bial-plane.webp", "x": -59.978, "y": -1.094, "w": 159.978, "h": 103.807, "d": 0.6 },
      { "src": "/images/work/bial-phone.webp", "x": 22.094, "y": -0.625, "w": 57.621, "h": 117.19, "d": 1.6 },
      { "src": "/images/work/bial-flight.webp", "x": 3.399, "y": 50, "w": 42.566, "h": 22.493, "d": 2.2 },
      { "src": "/images/work/bial-care.webp", "x": 58.224, "y": 24.375, "w": 35.143, "h": 22.697, "d": 2.4 }
    ]
  },
  "aadhaar": {
    "bg": null,
    "overlay": null,
    /* Dec 2026 thumbnail (Figma 6561:37008, 912 × 640) as its layers, so it leans toward the pointer on
       hover like the other live projects: ground and stripes, the laptop, the phone */
    "layers": [
      { "src": "/images/work/layers/aadhaar/ground.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0, "raw": true },
      { "src": "/images/work/layers/aadhaar/laptop.webp", "x": 16.557, "y": 16.406, "w": 83.443, "h": 83.594, "d": 1, "raw": true },
      { "src": "/images/work/layers/aadhaar/phone.webp", "x": 15.022, "y": 22.188, "w": 21.217, "h": 60.781, "d": 2.2, "raw": true }
    ]
  },
  "momverse": {
    "bg": null,
    "overlay": "linear-gradient(to bottom, rgba(0,0,0,0) 47.2%, rgba(0,0,0,0.74) 100%)",
    "layers": [
      {
        "src": "/images/work/layers/momverse/99280.webp",
        "x": 0.329,
        "y": 0,
        "w": 99.671,
        "h": 100,
        "d": 0
      },
      {
        "src": "/images/work/layers/momverse/99284.webp",
        "x": 11.623,
        "y": 12.266,
        "w": 81.414,
        "h": 87.734,
        "d": 1.8
      }
    ]
  },
  "amazon-now": {
    "bg": null,
    "overlay": null,
    "layers": [
      {
        "src": "/images/work/layers/amazon-now/99508.webp",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "d": 0
      },
      {
        "src": "/images/work/layers/amazon-now/99537.webp",
        "x": 50.768,
        "y": 56.406,
        "w": 42.05,
        "h": 25.313,
        "d": 2
      },
      {
        "src": "/images/work/layers/amazon-now/99519.webp",
        "x": 10.746,
        "y": 30.156,
        "w": 34.539,
        "h": 30.781,
        "d": 2.6
      }
    ]
  },
  "juice-ai": {
    "bg": null,
    "overlay": null,
    /* thumbnail supplied Nov 2026 (Figma "Juice_1", 914 × 638: the video editor), one image filling the card */
    "layers": [
      {
        "src": "/images/work/juice-ai-editor.webp",
        "x": 0,
        "y": 0,
        "w": 100.219,
        "h": 100,
        "d": 0
      }
    ]
  },
  "quickplay": {
    "bg": "linear-gradient(to bottom, #e26d39 0%, #000 100%)",
    "overlay": null,
    "layers": [
      {
        "src": "/images/work/layers/quickplay/100483.webp",
        "x": 14.737,
        "y": 0,
        "w": 85.252,
        "h": 100,
        "d": 1
      },
      {
        "src": "/images/work/layers/quickplay/100855.webp",
        "x": 9.539,
        "y": 35.938,
        "w": 57.456,
        "h": 64.063,
        "d": 2.2
      }
    ]
  },
  "sbi-life": {
    "bg": null,
    "overlay": null,
    "layers": [
      {
        "src": "/images/work/layers/sbi-life/101958.webp",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "d": 0
      },
      {
        "src": "/images/work/layers/sbi-life/118290.webp",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "d": 0
      },
      {
        "src": "/images/work/layers/sbi-life/101961.webp",
        "x": 0,
        "y": 26.453,
        "w": 20.175,
        "h": 73.516,
        "d": 1
      },
      {
        "src": "/images/work/layers/sbi-life/101964.webp",
        "x": 45.307,
        "y": 26.453,
        "w": 25.548,
        "h": 73.516,
        "d": 1
      },
      {
        "src": "/images/work/layers/sbi-life/101966.webp",
        "x": 4.616,
        "y": 2.422,
        "w": 55.263,
        "h": 97.578,
        "d": 2.2
      }
    ]
  },
  "aokah": {
    "bg": null,
    "overlay": null,
    "layers": [
      {
        "src": "/images/work/layers/aokah/95382.webp",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "d": 0
      },
      {
        "src": "/images/work/layers/aokah/95383.webp",
        "x": 0,
        "y": 2.5,
        "w": 55.873,
        "h": 92.969,
        "d": 0.5
      },
      {
        "src": "/images/work/layers/aokah/95387.webp",
        "x": 20.637,
        "y": 19.844,
        "w": 79.363,
        "h": 80.156,
        "d": 1
      },
      {
        "src": "/images/work/layers/aokah/95937.webp",
        "x": 0,
        "y": 35.828,
        "w": 45.335,
        "h": 64.141,
        "d": 2.4
      },
      {
        "src": "/images/work/layers/aokah/95953.webp",
        "x": 61.822,
        "y": 5.969,
        "w": 27.662,
        "h": 28.438,
        "d": 2.6
      }
    ]
  },
  "hurun": {
    "bg": null,
    "overlay": null,
    "layers": [
      {
        "src": "/images/work/layers/hurun/95960.webp",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "d": 0
      },
      {
        "src": "/images/work/layers/hurun/95961.webp",
        "x": 14.912,
        "y": 5.094,
        "w": 85.088,
        "h": 91.25,
        "d": 0.5
      },
      {
        "src": "/images/work/layers/hurun/96000.webp",
        "x": 0,
        "y": 10.219,
        "w": 50,
        "h": 75.469,
        "d": 1
      },
      {
        "src": "/images/work/layers/hurun/96001.webp",
        "x": 0,
        "y": 11.875,
        "w": 49.178,
        "h": 72.109,
        "d": 1
      },
      {
        "src": "/images/work/layers/hurun/96182.webp",
        "x": 33.224,
        "y": 12.609,
        "w": 35.526,
        "h": 87.422,
        "d": 2.2
      }
    ]
  },
  "ask": {
    "bg": null,
    "overlay": null,
    "layers": [
      {
        "src": "/images/work/layers/ask/96672.webp",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "d": 0
      },
      {
        "src": "/images/work/layers/ask/96677.webp",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "d": 0.6
      },
      {
        "src": "/images/work/layers/ask/96689.webp",
        "x": 0,
        "y": 4.859,
        "w": 55.592,
        "h": 95.156,
        "d": 2
      }
    ]
  },
  "minitv": {
    "bg": "linear-gradient(127deg, #cc338b -1.2%, #6b1b49 43.8%, #000 94.5%)",
    "overlay": null,
    "layers": [
      {
        "src": "/images/work/layers/minitv/96711.webp",
        "x": 0,
        "y": 3.906,
        "w": 33.882,
        "h": 96.094,
        "d": 1
      },
      {
        "src": "/images/work/layers/minitv/98186.webp",
        "x": 35.395,
        "y": 63.672,
        "w": 25.548,
        "h": 28.281,
        "d": 2.4
      },
      {
        "src": "/images/work/layers/minitv/98211.webp",
        "x": 18.289,
        "y": 8.563,
        "w": 36.568,
        "h": 33.047,
        "d": 2.6
      },
      {
        "src": "/images/work/layers/minitv/99228.webp",
        "x": 52.412,
        "y": 38.906,
        "w": 41.064,
        "h": 24.688,
        "d": 1.8
      }
    ]
  },
  "setu": {
    "bg": null,
    "overlay": null,
    "layers": [
      {
        "src": "/images/work/layers/setu/bg.webp",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "d": 0
      },
      {
        "src": "/images/work/layers/setu/99768.webp",
        "x": 6.469,
        "y": 8.125,
        "w": 10.965,
        "h": 12.891,
        "d": 0.6
      },
      {
        "src": "/images/work/layers/setu/99779.webp",
        "x": 6.14,
        "y": 44.844,
        "w": 29.934,
        "h": 29.141,
        "d": 2.2
      },
      {
        "src": "/images/work/layers/setu/99761.webp",
        "x": 58.596,
        "y": 13.438,
        "w": 23.849,
        "h": 25.625,
        "d": 2.6
      },
      {
        "src": "/images/work/layers/setu/99831.webp",
        "x": 68.092,
        "y": 58.438,
        "w": 30.263,
        "h": 35.547,
        "d": 2.4
      }
    ]
  },
  "godrej": {
    "bg": null,
    "overlay": null,
    "layers": [
      {
        "src": "/images/work/layers/godrej/101163.webp",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "d": 0
      },
      {
        "src": "/images/work/layers/godrej/101164.webp",
        "x": 0,
        "y": 21.719,
        "w": 94.901,
        "h": 78.281,
        "d": 1.6
      },
      {
        "src": "/images/work/layers/godrej/101951.webp",
        "x": 50.932,
        "y": 13.438,
        "w": 44.682,
        "h": 29.844,
        "d": 1
      }
    ]
  },
  /* Coming Soon thumbnail (supplied Nov 2026; Figma Project Listing page, 912 × 640) as one image filling the card */
  "fabelle": {
    "bg": null,
    "overlay": null,
    "layers": [{ "src": "/images/work/w-fabelle-2026.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0 }]
  },
  /* Coming Soon thumbnail (supplied Nov 2026; Figma Project Listing page, 912 × 640) as one image filling the card */
  "sho-up": {
    "bg": null,
    "overlay": null,
    "layers": [{ "src": "/images/work/w-sho-up-2026.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0 }]
  },
  /* Coming Soon thumbnail (supplied Nov 2026; Figma Project Listing page, 912 × 640) as one image filling the card */
  "amazon-fresh": {
    "bg": null,
    "overlay": null,
    "layers": [{ "src": "/images/work/w-amazon-fresh-2026.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0 }]
  },
  /* Coming Soon thumbnail (supplied Nov 2026; Figma Project Listing page, 912 × 640) as one image filling the card */
  "hamleys": {
    "bg": null,
    "overlay": null,
    "layers": [{ "src": "/images/work/w-hamleys-2026.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0 }]
  },
  /* Coming Soon thumbnail (supplied Nov 2026; Figma Project Listing page, 912 × 640) as one image filling the card */
  "seclore": {
    "bg": null,
    "overlay": null,
    "layers": [{ "src": "/images/work/w-seclore-2026.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0 }]
  },
  /* Coming Soon thumbnails (Dec 2026; Figma section 6561:37166, 912 × 640), each one image filling the card */
  "oml": {
    "bg": null,
    "overlay": null,
    /* live: its pieces apart, so it leans toward the pointer like the other live projects */
    "layers": [
      { "src": "/images/work/layers/oml/ground.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0, "raw": true },
      { "src": "/images/work/layers/oml/chart.webp", "x": 0, "y": 73.906, "w": 30.921, "h": 26.094, "d": 1.4, "raw": true },
      { "src": "/images/work/layers/oml/profile.webp", "x": 54.057, "y": 13.75, "w": 45.943, "h": 15.625, "d": 1.4, "raw": true },
      { "src": "/images/work/layers/oml/donut.webp", "x": 82.895, "y": 80, "w": 14.254, "h": 17.969, "d": 1.8, "raw": true },
      { "src": "/images/work/layers/oml/card.webp", "x": 4.934, "y": 27.031, "w": 95.066, "h": 49.922, "d": 2.2, "raw": true }
    ]
  },
  "drivex": {
    "bg": null,
    "overlay": null,
    /* live: its pieces apart, so it leans toward the pointer like the other live projects */
    "layers": [
      { "src": "/images/work/layers/drivex/ground.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0, "raw": true },
      { "src": "/images/work/layers/drivex/assured.webp", "x": 19.518, "y": 33.906, "w": 15.735, "h": 6.797, "d": 1.8, "raw": true },
      { "src": "/images/work/layers/drivex/finder.webp", "x": 9.046, "y": 67.031, "w": 29.167, "h": 22.188, "d": 2.2, "raw": true },
      { "src": "/images/work/layers/drivex/inspection.webp", "x": 68.037, "y": 40.625, "w": 25.329, "h": 22.188, "d": 2.4, "raw": true }
    ]
  },
  "ed-a-mamma": {
    "bg": null,
    "overlay": null,
    "layers": [{ "src": "/images/work/w-ed-a-mamma-2026.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0, "raw": true }]
  },
  "sbi-mutual-funds": {
    "bg": null,
    "overlay": null,
    "layers": [{ "src": "/images/work/w-sbi-mutual-funds-2026.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0, "raw": true }]
  },
  "npci": {
    "bg": null,
    "overlay": null,
    "layers": [{ "src": "/images/work/w-npci-2026.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0, "raw": true }]
  },
  "aditya-birla-capital": {
    "bg": null,
    "overlay": null,
    "layers": [{ "src": "/images/work/w-aditya-birla-capital-2026.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0, "raw": true }]
  },
  "uno-bank": {
    "bg": null,
    "overlay": null,
    /* live: its pieces apart, so it leans toward the pointer like the other live projects */
    "layers": [
      { "src": "/images/work/layers/uno-bank/ground.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0, "raw": true },
      { "src": "/images/work/layers/uno-bank/logo.webp", "x": 4.386, "y": 43.281, "w": 30.811, "h": 13.438, "d": 1, "raw": true },
      { "src": "/images/work/layers/uno-bank/window.webp", "x": 43.037, "y": 22.969, "w": 56.963, "h": 77.031, "d": 2.2, "raw": true }
    ]
  },
  "csbc": {
    "bg": null,
    "overlay": null,
    /* live: its pieces apart, so it leans toward the pointer like the other live projects */
    "layers": [
      { "src": "/images/work/layers/csbc/ground.webp", "x": 0, "y": 0, "w": 100, "h": 100, "d": 0, "raw": true },
      { "src": "/images/work/layers/csbc/poster.webp", "x": 69.189, "y": 40.859, "w": 17.325, "h": 34.141, "d": 1.4, "raw": true },
      { "src": "/images/work/layers/csbc/carton.webp", "x": 35.362, "y": 49.297, "w": 36.184, "h": 42.031, "d": 2.2, "raw": true }
    ]
  }
};
