// Reusable paragraph styles for selected verse ranges.
// Both "from" and "to" are inclusive.
export const verseRangeStyles = {
  jonah: {
    2: [{ from: 2, to: 9, style: "poetry-verses" }]
  },
  obadiah: {
    1: [{ from: 1, to: 21, style: "poetry-verses" }]
  },
  nahum: {
    1: [{ from: 2, to: 15, style: "poetry-verses" }],
    2: [{ from: 1, to: 13, style: "poetry-verses" }],
    3: [{ from: 1, to: 19, style: "poetry-verses" }]
  },
  ecclesiastes: {
    1: [
      { from: 2, to: 11, style: "poetry-verses" },
      { from: 14, to: 15, style: "poetry-verses" },
      { from: 18, to: 18, style: "poetry-verses" }
    ],
    2: [{ from: 2, to: 2, style: "poetry-verses" }],
    3: [{ from: 1, to: 8, style: "poetry-verses" }]
  },
  "song-of-solomon": {
    1: [{ from: 2, to: 999, style: "poetry-verses" }],
    2: [{ from: 1, to: 999, style: "poetry-verses" }],
    3: [{ from: 1, to: 999, style: "poetry-verses" }],
    4: [{ from: 1, to: 999, style: "poetry-verses" }],
    5: [{ from: 1, to: 999, style: "poetry-verses" }],
    6: [{ from: 1, to: 999, style: "poetry-verses" }],
    7: [{ from: 1, to: 999, style: "poetry-verses" }],
    8: [{ from: 1, to: 999, style: "poetry-verses" }]
  }
};
