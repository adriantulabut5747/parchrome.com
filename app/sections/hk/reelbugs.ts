// The 60 reelbugs of Sea of Sorrow and where to cast for each. Read in the Silksong Completionist list (MIT) on Dec 25, 2026.
export const REELBUGS: Record<'line' | 'lava' | 'life', readonly (readonly [name: string, where: string])[]> = {
  line: [
    ['Spindlefin', 'The Twin Isles or the Pillars'], ['Slig', 'West side of Pharloom Bay, or outside the Salty Shell'], ['Squibble', 'Inside Scourer’s Fort, or the west side of Pharloom Bay'], ['Flinnlin', 'Outside Saltbreak Manor, or Scourer’s Fort'],
    ['Sea Criggle', 'Clambite Cove, or by the town in Pharloom Bay'], ['Salt Urchin', 'Clambite Cove, or outside the Salty Shell'], ['Cuegong', 'The shore of Saltbreak Manor, or the Pillars'], ['Shell Hermit', 'West end of Sharpshoal Reef'], ['Pod Hermit', 'Middle or east end of Sharpshoal Reef'],
    ['Cone Hermit', 'East end of Sharpshoal Reef'], ['Red Grendis', 'The Pillars or Clambite Cove'], ['Sorsha', 'Drowned Depths, western kelp pools'], ['Lydra', 'Drowned Depths, by the way in or in the lower pools'], ['Laoma', 'Drowned Depths, kelp pools on either side'], ['Sea Gel', 'Drowned Depths, upper pools'],
    ['Grand Sea Gel', 'Drowned Depths, the deepest pool'], ['Lady’s Veil', 'Drowned Depths, the deepest pool'], ['Mosspuggle', 'Moss Grotto or Wormways'], ['Pendralin', 'Moss Grotto, or the low pools of Weavenest Atla'], ['Chask', 'Wormways or Moss Grotto. In The Marrow with the Lava Lure'], ['Greyleaf', 'Greymoor, upper pools'],
    ['Raggle', 'Greymoor, lower pools'], ['Squarb', 'Greymoor, Craw Lake'], ['Ooglig', 'Wisp Thicket'], ['Pondpollo', 'Lower Shellwood, or its room in Memorium'], ['Splinterswim', 'Shellwood, or its room in Memorium'], ['Mandara', 'Shellwood, upper pools'], ['Servitor Lis', 'Weavenest Atla or Weavenest Murglin'],
    ['Gildspindle', 'High Halls, the towers'], ['Engel', 'High Halls, upper pools'], ['Crust Urchin', 'The Slab'], ['Okara-kara', 'Mount Fay, lower pools'], ['Mneminite', 'Mount Fay, higher pools'], ['Mnemonodite', 'Mount Fay, the high pool under Brightvein. More often inside Brightvein in Act 3'], ['Scutter', 'Wisp Thicket or The Slab'],
    ['Mucklip', 'Sinner’s Road, lower pools'], ['Squittle', 'Bilewater, infested pools'], ['Morg', 'Sinner’s Road or Bilewater'], ['Scradlug', 'Bilewater, where Slubberlugs jump out of the water'], ['Golsac', 'Upper Bilewater, or the dirty pools of Putrified Ducts'], ['Spit Squittle', 'Putrified Ducts, infested water'],
    ['Gorrag', 'Putrified Ducts, dirty pools high up'], ['Whitewing', 'The pale lake, or on the way down to Pharloom Bay'], ['Fleur', 'The pale lake in Putrified Ducts'], ['Floonid', 'The pale lake, or the clear pools of Bilewater'], ['Greenleaf', 'The Verdania room in Memorium'], ['Salornia', 'Sprintmaster Swift’s cave in the Far Fields. You need Silk Soar'],
  ],
  lava: [
    ['Marrowmunda', 'The Marrow, western lava pools'], ['Borne', 'The Marrow, eastern lava pools'], ['Chuttle', 'Weavenest Atla, or by the forge in Deep Docks'], ['Gem Chuttle', 'Deep Docks, the lowest lava'], ['Lavaslig', 'Deep Docks, by the forge or lower'], ['Skurklin', 'Far Fields, middle or east'],
    ['Smelg', 'Underworks, smelting pools'], ['Shardfin', 'Underworks smelting pools, or lava in the Far Fields'],
  ],
  life: [
    ['Plasmified Squibble', 'Outside Saltbreak Manor, or the coast of Gamorga'], ['Watertokk', 'Gamorga, the middle of the shore'], ['Plasmella', 'Gamorga, east shore'], ['Plasmified Gel', 'Drowned Depths, upper pools'], ['Plasmamor', 'Drowned Depths, lower pools or the deepest one'],
  ],
};
/** Every place to cast: its name, the closest bench (or a point on the sea map), and which words above mean it. */
export type Water = readonly [name: string, at: string | { sheet: string; x: number; y: number }, where: RegExp, tip?: string];
const sea = (x: number, y: number) => ({ sheet: 'ss-sea', x, y });
export const WATERS: readonly (readonly [side: string, list: readonly Water[]])[] = [
  ['Sea of Sorrow', [
    ['Saltbreak Manor', 'ss-bench-manor', /Saltbreak Manor/], ['Pharloom Bay', 'ss-bench-bay', /side of Pharloom Bay|town in Pharloom Bay/], ['The Salty Shell', 'ss-bench-tavern', /Salty Shell/], ['Scourer’s Fort', 'ss-bench-fort', /Scourer’s Fort/],
    ['The Pillars', sea(0.839, 0.84), /Pillars/], ['Twin Isles', sea(0.614, 0.86), /Twin Isles/], ['Clambite Cove', sea(0.183, 0.84), /Clambite/], ['Sharpshoal Reef', sea(0.779, 0.72), /Sharpshoal/],
    ['Drowned Depths', 'ss-bench-depths', /Drowned Depths/], ['Gamorga', 'ss-bench-gamorga', /Gamorga/],
  ]],
  ['Pharloom', [
    ['Moss Grotto', 'ss-bench-ruined-chapel', /Moss Grotto/], ['Wormways', 'ss-bench-wormways-lab', /Wormways/], ['Weavenest Atla', 'ss-bench-atla', /Weavenest Atla/], ['The Marrow', 'ss-bench-marrow-bells', /The Marrow/], ['Deep Docks', 'ss-bench-forge', /Deep Docks/], ['Far Fields', 'ss-bench-sprintmaster', /Far Fields/, 'The marker is Swift’s cave, for the Salornia. The lava lies further left.'],
    ['Greymoor', 'ss-bench-halfway', /Greymoor/], ['Wisp Thicket', 'ss-bench-wisp', /Wisp Thicket/], ['Shellwood', 'ss-bench-shellwood-low', /Shellwood/], ['Sinner’s Road', 'ss-bench-sinner', /Sinner’s Road/], ['Bilewater', 'ss-bench-bile-bellway', /Bilewater/], ['Putrified Ducts and the pale lake', 'ss-bench-fleatopia', /Putrified Ducts|pale lake/],
    ['The Slab', 'ss-bench-slab-bellway', /The Slab/], ['Mount Fay', 'ss-bench-fay-warm', /Mount Fay/], ['Underworks', 'ss-tube-underworks', /Underworks/], ['High Halls', 'ss-bench-halls-ventrica', /High Halls/], ['Memorium', 'ss-tube-memorium', /Memorium/],
  ]],
];
