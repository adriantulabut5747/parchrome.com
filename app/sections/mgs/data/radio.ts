// Snake Eater Delta's secret radio numbers. Each row: easy (Very Easy and Easy), normal, hard, extreme; '' = none known there.
// Healing, cancel and fire support: GamingBolt and Game8 agree on every number here, and Gameranx's photos of the radio show all 32 healing numbers. Doors: RaiderKing and GamesHorizon.
export type Four = readonly [easy: string, normal: string, hard: string, extreme: string];
export type Kind = 'heal' | 'cancel' | 'fire' | 'door';
export interface Freq { kind: Kind; name: string; by?: string; at: Four }
const f = (kind: Kind, rows: [string, string, string, string, string, string?][]): Freq[] => rows.map(([name, a, b, c, d, by]) => ({ kind, name, by, at: [a, b, c, d] }));

export const RADIO: Freq[] = [
  ...f('heal', [
    ["Don't Be Afraid", '149.53', '141.85', '144.63', '149.39', 'Rika Muranaka'],
    ["Jumpin' Johnny", '144.06', '144.86', '147.96', '148.78', 'Chunk Raspberry'],
    ['Pillow Talk', '142.94', '148.96', '144.25', '140.16', 'Starry K.'],
    ['Rock Me Baby', '140.52', '146.65', '143.83', '148.66', '66 Boys'],
    ['Sailor', '147.59', '143.32', '143.97', '142.42', 'Starry K.'],
    ['Salty Catfish', '140.01', '145.83', '146.07', '141.42', '66 Boys'],
    ['Sea Breeze', '141.24', '142.09', '145.72', '145.18', 'Sergei Mantis'],
    ['Surfing Guitar', '147.08', '148.39', '141.59', '146.45', '66 Boys'],
  ]),
  ...f('cancel', [
    ['Dolinovodno', '', '', '146.20', '142.65'],
    ['Bolshaya Past South', '143.03', '147.11', '146.91', '144.52'],
    ['Ponizovje West', '', '140.61', '145.42', ''],
    ['Ponizovje Warehouse: Exterior', '149.75', '', '', ''],
    ['Ponizovje Warehouse', '149.63', '141.45', '142.48', '143.72'],
    ['Graniny Gorki Lab 1F and 2F', '149.90', '', '', '145.07'],
    ['Graniny Gorki Lab B1 East', '', '', '144.87', '145.31'],
    ['Svyatogornyj West', '148.87', '142.79', '145.59', '144.28'],
    ['Svyatogornyj East', '146.59', '148.04', '142.03', '147.79'],
    ['Krasnogorje Mountain Base', '', '', '140.94', '148.54'],
    ['Krasnogorje Mountainside', '145.94', '146.67', '', ''],
    ['Krasnogorje Mountaintop', '140.15', '141.98', '140.58', '148.26'],
    ['Groznyj Grad Southwest', '143.16', '', '147.54', ''],
    ['Groznyj Grad Northwest', '147.49', '', '', '140.47'],
    ['Groznyj Grad Northeast', '', '141.53', '', '141.17'],
    ['Groznyj Grad Southeast', '', '144.40', '146.08', ''],
    ['Weapons Lab: East Wing', '143.94', '144.61', '147.65', '144.14'],
  ]),
  ...f('fire', [
    ['Bolshaya Past South', '140.73', '141.62', '147.23', '146.14'],
    ['Bolshaya Past Base', '', '', '148.63', '148.17'],
    ['Ponizovje West', '145.28', '142.12', '140.36', '143.20'],
    ['Ponizovje Warehouse: Exterior', '143.89', '147.32', '144.19', '148.98'],
    ['Ponizovje Warehouse', '144.03', '148.56', '142.91', '140.22'],
    ['Graniny Gorki Lab: Exterior', '143.61', '146.74', '149.84', '147.82'],
    ['Svyatogornyj West', '144.93', '141.31', '141.79', ''],
    ['Svyatogornyj East', '147.04', '149.29', '142.86', '145.80'],
    ['Krasnogorje Mountain Base', '143.98', '145.68', '149.52', '141.03'],
    ['Krasnogorje Mountainside', '144.39', '147.90', '149.12', '146.46'],
    ['Krasnogorje Mountaintop', '143.56', '140.09', '142.29', '145.99'],
    ['Zaozyorje East', '149.06', '146.33', '148.31', '146.82'],
  ]),
  ...f('door', [
    ['Torture Room: your cell', '144.75', '144.75', '144.75', '144.75', 'The Sorrow shows you this one'],
    ['East Wing 1F: east door', '148.13', '148.13', '141.41', '141.06'],
    ['East Wing 1F: west door', '145.86', '145.86', '146.95', '142.81'],
    ['East Wing 2F: north door', '147.86', '147.86', '147.86', '149.48'],
    ['East Wing 2F: south door', '143.45', '143.45', '140.30', '142.57'],
  ]),
];
