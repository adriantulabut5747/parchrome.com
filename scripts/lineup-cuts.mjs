// Lineups timed by hand, for videos whose creator gave no timestamps or only one per map: agent -> video -> map ->
// [title, start, end, ability key, side, site] rows, as in lineups.json. Read off the clips' own labels, a few seconds either way.
// A map that was rebuilt after the video only gets the parts that stayed the same.
export const CUTS = {
  breach: {
    'N2yv7LlkXRI': { // Lotus A was rebuilt later
      lotus: [['B attack', 251, 294, '', 'A', 'B'], ['B post-plant', 294, 393, '', 'A', 'B'], ['C attack', 393, 465, '', 'A', 'C'], ['C post-plant', 465, 566, '', 'A', 'C'],
        ['B defense', 776, 863, '', 'D', 'B'], ['B retake', 863, 981, '', 'D', 'B'], ['C defense', 981, 1076, '', 'D', 'C'], ['C retake', 1076, 1138, '', 'D', 'C']],
    },
  },
  skye: {
    'Zq8b0OSbpj8': {
      abyss: [['A Main', 143, 147, 'E', '', 'A'], ['B Main', 147, 153, 'E', '', 'B']],
      ascent: [['B Main', 153, 157, 'E', '', 'B'], ['A Main', 157, 163, 'E', '', 'A']],
      bind: [['B Long and Showers', 163, 171, 'E', '', ''], ['A Short', 171, 177, 'E', '', 'A']],
      haven: [['A Long', 195, 201, 'E', '', 'A'], ['Mid Doors', 201, 205, 'E', '', 'M']],
      lotus: [['C Long', 205, 211, 'E', '', 'C'], ['C Long 2', 211, 217, 'E', '', 'C'], ['B Main', 217, 222, 'E', '', 'B']],
      split: [['B Main', 229, 235, 'E', '', 'B'], ['A Ramps and A Main', 235, 243, 'E', '', 'A']],
      sunset: [['B Main', 243, 249, 'E', '', 'B'], ['A Main', 249, 253, 'E', '', 'A']],
    },
  },
  tejo: {
    'w8zL8aJSes0': {
      abyss: [['A Main', 32, 43, 'Q', 'A', 'A'], ['A Right', 43, 53, 'Q', 'A', 'A'], ['A Left', 53, 63, 'Q', 'A', 'A'], ['A Default', 63, 73, 'Q', 'A', 'A'], ['A Bridge', 73, 88, 'Q', 'A', 'A'],
        ['B Backsite', 98, 113, 'Q', 'A', 'B'], ['B Backsite 2', 113, 123, 'Q', 'A', 'B'], ['B Right', 123, 133, 'Q', 'A', 'B'], ['B Default', 133, 146, 'Q', 'A', 'B']],
      bind: [['A Showers', 146, 158, 'Q', 'A', 'A'], ['A Backsite', 158, 168, 'Q', 'A', 'A'], ['A Pocket', 168, 178, 'Q', 'A', 'A'], ['A Default', 178, 193, 'Q', 'A', 'A'],
        ['B Hookah', 193, 203, 'Q', 'A', 'B'], ['B Backsite', 203, 213, 'Q', 'A', 'B'], ['B Long', 213, 228, 'Q', 'A', 'B'], ['B Default', 228, 240, 'Q', 'A', 'B']],
      fracture: [['A Main', 240, 253, 'Q', 'A', 'A'], ['A Tower', 253, 263, 'Q', 'A', 'A'], ['A CT', 263, 273, 'Q', 'A', 'A'], ['A Default', 273, 283, 'Q', 'A', 'A'],
        ['B Main', 283, 293, 'Q', 'A', 'B'], ['B Arcade', 293, 303, 'Q', 'A', 'B'], ['B Generator', 303, 313, 'Q', 'A', 'B'], ['B Default', 313, 329, 'Q', 'A', 'B']],
      haven: [['A Default', 342, 353, 'Q', 'A', 'A'], ['C Platform', 373, 383, 'Q', 'A', 'C'], ['C Right', 383, 393, 'Q', 'A', 'C'], ['C Default', 393, 405, 'Q', 'A', 'C']],
      lotus: [['B Default', 437, 444, 'Q', 'A', 'B'], ['B Default 2', 444, 453, 'Q', 'A', 'B'], ['C Mound', 453, 468, 'Q', 'A', 'C'], ['C Default', 493, 513, 'Q', 'A', 'C']], // A was rebuilt later
      pearl: [['A Backsite', 513, 528, 'Q', 'A', 'A'], ['A Default', 528, 543, 'Q', 'A', 'A'], ['B Default', 543, 553, 'Q', 'A', 'B'], ['B Default 2', 553, 563, 'Q', 'A', 'B'], ['B Default 3', 563, 573, 'Q', 'A', 'B']],
      split: [['A Backsite', 588, 598, 'Q', 'A', 'A'], ['A Default', 598, 613, 'Q', 'A', 'A'], ['Mid Vents', 618, 634, 'Q', 'A', 'M'], ['B Pillar', 638, 653, 'Q', 'A', 'B'], ['B Default', 653, 668, 'Q', 'A', 'B']],
    },
    'yU4Dzs9Ze2A': { // two missiles that break a Cypher setup
      abyss: [['A Site missiles', 151, 161, 'E', 'A', 'A'], ['B Site missiles', 161, 171, 'E', 'A', 'B']],
      ascent: [['A Site missiles', 171, 183, 'E', 'A', 'A'], ['B Site missiles', 183, 193, 'E', 'A', 'B']],
      bind: [['A Site missiles', 131, 141, 'E', 'A', 'A'], ['B Site missiles', 141, 151, 'E', 'A', 'B']],
      icebox: [['A Site missiles', 193, 203, 'E', 'A', 'A'], ['B Site missiles', 203, 213, 'E', 'A', 'B']],
    },
    'um7oDxGt8ac': {
      haven: [['Deny A Main push from Backsite', 4, 13, 'Q', 'D', 'A'], ['Deny A Short push from Backsite', 13, 23, 'Q', 'D', 'A'], ['Aggressive A Long push', 23, 33, 'Q', 'D', 'A'], ['Deny A Main push from Heaven', 33, 43, 'Q', 'D', 'A'],
        ['Clear A Flowers', 43, 58, 'Q', 'A', 'A'], ['Deny defuse on A from A Main', 58, 68, 'Q', 'A', 'A'], ['Clear A Short cubby', 68, 78, 'Q', 'A', 'A'], ['Deny A Heaven peek from A Short', 78, 88, 'Q', 'A', 'A'],
        ['Deny B push from A Link', 93, 103, 'Q', 'D', 'B'], ['Deny B push from Backsite', 103, 118, 'Q', 'D', 'B'], ['Deny B push from C Link', 118, 128, 'Q', 'D', 'B'],
        ['Deny defuse on B from Mid Window', 128, 138, 'Q', 'A', 'B'], ['Deny defuse on B from Mid Courtyard', 138, 153, 'Q', 'A', 'B'], ['Deny defuse on B from Cubby', 153, 163, 'Q', 'A', 'B'],
        ['Deny Mid Doors push from Garage Window', 168, 178, 'Q', 'D', 'M'], ['Clear Mid Doors', 178, 188, 'Q', 'D', 'M'], ['Aggressive Mid Window push', 188, 198, 'Q', 'D', 'M'],
        ['Deny Garage Doors push', 198, 208, 'Q', 'A', 'M'], ['Deny Garage Window peek', 208, 218, 'Q', 'A', 'M'],
        ['Deny C Long push from Cubby', 218, 233, 'Q', 'D', 'C'], ['Deny C Long push, delayed', 233, 243, 'Q', 'D', 'C'], ['Deny C Long push from Backsite', 243, 263, 'Q', 'D', 'C'], ['Deny Garage push from Logs', 263, 273, 'Q', 'D', 'C'], ['Deny Garage push from Backsite', 273, 293, 'Q', 'D', 'C'],
        ['Deny defuse on C from C Long', 293, 303, 'Q', 'A', 'C'], ['Deny defuse on C from Cubby', 303, 318, 'Q', 'A', 'C'], ['Deny defuse on C from close', 318, 328, 'Q', 'A', 'C'], ['Clear C Cubby', 328, 339, 'Q', 'A', 'C']],
    },
    'wEyADCsNwMU': { corrode: [['B Default', 0, 16, 'Q', 'A', 'B']] },
    'Df2Jmq30UNU': { // where to put the ult
      abyss: [['B Site ult', 17, 58, 'X', 'D', 'B']],
      ascent: [['A Main ult', 97, 142, 'X', 'D', 'A'], ['B Main ult', 142, 153, 'X', 'D', 'B']],
      bind: [['A Showers ult', 173, 193, 'X', 'D', 'A']],
      breeze: [['A Main ult', 207, 252, 'X', 'D', 'A']],
      corrode: [['A Yard ult', 254, 278, 'X', 'D', 'A'], ['B Main ult', 292, 323, 'X', 'D', 'B']],
      haven: [['A Long ult', 323, 362, 'X', 'D', 'A'], ['A Sewer ult', 362, 377, 'X', 'D', 'A'], ['C Long ult', 377, 407, 'X', 'D', 'C']],
      lotus: [['A Tree ult', 407, 427, 'X', 'D', 'A']],
      pearl: [['B Main ult', 443, 467, 'X', 'D', 'B']],
      split: [['B Main ult', 468, 484, 'X', 'D', 'B'], ['Vents ult', 484, 494, 'X', 'D', 'M']],
      sunset: [['A Elbow ult', 494, 509, 'X', 'D', 'A'], ['B Main ult', 509, 548, 'X', 'D', 'B']],
    },
  },
};
