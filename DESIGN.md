---
name: Parchrome
description: Fan-made game hub; dark raised-key lobbies, one per game, recorded from the Minecraft lobby build.
colors:
  ground: "#0a0a0b"
  box: "#141518"
  box-hover: "#202128"
  well: "#121317"
  slot: "#1b1c21"
  raise: "#2a2c35"
  raise-hover: "#32343e"
  edge: "#060708"
  red: "#c23b3b"
  red-hover: "#d04545"
  red-edge: "#320b0d"
  red-text: "#e86a6a"
  ink: "#ffffff"
  ink-title: "#f2f3f5"
  ink-key: "#e6e7ea"
  ink-body: "#c9ccd2"
  ink-muted: "#8b9099"
typography:
  display:
    fontFamily: "'Orbitron Title', sans-serif"
    fontSize: "calc(clamp(33px, 3.6vw, 60px) + 2px)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "0.01em"
  headline:
    fontFamily: "'Orbitron Title', sans-serif"
    fontSize: "var(--fs-title-orb)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.5px"
  title:
    fontFamily: "'Orbitron Title', sans-serif"
    fontSize: "clamp(18px, 1.7vw, 24px)"
    fontWeight: 900
    lineHeight: 1.1
  body:
    fontFamily: "'Sora', sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "'Sora', sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "'Orbitron', sans-serif"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.16em"
  key:
    fontFamily: "'Sora', sans-serif"
    fontSize: "12.5px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.07em"
rounded:
  cell: "4px"
  key: "6px"
  well: "8px"
  box: "10px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  section: "80px"
  section-phone: "56px"
components:
  key:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink-key}"
    typography: "{typography.key}"
    rounded: "{rounded.key}"
    padding: "0 16px"
    height: "42px"
  key-hover:
    backgroundColor: "{colors.raise-hover}"
    textColor: "{colors.ink}"
  key-red:
    backgroundColor: "{colors.red}"
    textColor: "{colors.ink}"
    typography: "{typography.key}"
    rounded: "{rounded.key}"
    padding: "0 16px"
    height: "42px"
  key-red-hover:
    backgroundColor: "{colors.red-hover}"
  box:
    backgroundColor: "{colors.box}"
    rounded: "{rounded.box}"
    padding: "16px"
  well:
    backgroundColor: "{colors.well}"
    rounded: "{rounded.well}"
    padding: "6px"
  tab:
    textColor: "{colors.ink-muted}"
    typography: "{typography.key}"
    rounded: "{rounded.key}"
    padding: "0 14px"
    height: "34px"
  tab-active:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
---

# Design System: Parchrome

## Overview

**Creative North Star: "The Game Lobby Keyboard"**

Every lobby is a dark console of physical parts: boxes that sit on the ground, wells pressed into them, and keys that stand up out of both. Depth is carried by inset light and shade, never by colour fields. Red is the one action colour across the site; each game then lends its own native pieces where the subject is the game itself (on Minecraft: pixel item sprites, real world screenshots, Mojang's own news art).

The Clash of Clans and Genshin Impact lobbies are the quality bar; the Minecraft lobby follows their section rhythm, title type and key vocabulary. Phone and PC are two finished layouts, not one stretched.

**Key Characteristics:**
- Near-black ground, three surface tones (box, well, raise) separated by a 2px near-black edge.
- One action colour (red); a game's own colours stay inside its pictures.
- Orbitron Title for titles, Sora for everything read, Orbitron for small uppercase labels.
- Game GUI assets drawn at whole-pixel scale, never smoothed.

## Colors

A cold graphite neutral scale with a single brick-red action colour; game accents appear only inside game-native pieces.

### Primary
- **Brick Key Red** (red): the main action key (Browse tools, Open, Play), the hero's second title line, the world rank badge. Hover lifts to red-hover; the key's edge is red-edge.
- **Signal Red Text** (red-text): red on text-size elements and every focus outline (2px).

### Tertiary

### Neutral
- **Lobby Ground** (ground): page background; the hero art fades into it.
- **Box Graphite** (box): every content box. **Well Graphite** (well): sunken trays (the news row, fact chips). **Slot** (slot): a cell inside a well. **Raised Key Grey** (raise): neutral keys, the picked tab and list row.
- **Edge Black** (edge): the 2px border on boxes, keys and wells.
- **Ink scale**: ink (#fff) for values and names, ink-title for section titles, ink-key for key labels, ink-body for descriptions, ink-muted for secondary lines and labels.

### Named Rules

**The One Action Colour Rule.** Red is the action. A screen has one red key per decision; secondary actions are raised grey keys.

## Typography

**Display Font:** Orbitron Title (sans-serif fallback)
**Body Font:** Sora (sans-serif fallback)
**Label Font:** Orbitron

**Character:** a wide, squared display face shouting in uppercase over a calm, round geometric text face.

### Hierarchy
- **Display** (900, clamp 35-62px, 0.92): hero title only, uppercase, two lines; the second line (`<em>`) is red. Phone: clamp(36px, 10vw, 50px).
- **Headline** (900, --fs-title-orb: 32-40px desktop, 24px phone, 1.05): section titles, uppercase, ending in a full stop. The `<em>` word stays white in section titles.
- **Title** (900, clamp 18-24px): the picked item's name inside a feature box (the world caption). Inline names in Sora 800 at 15.5-17px.
- **Body** (400, 15px/1.65, max ~420px): hero line and section subtitles (15px, 13px phone). Descriptions in cards at 13.5px/1.45.
- **Label** (Orbitron 700, 9.5-11px, 0.14-0.18em, uppercase): panel heads, drop states, counters, the "Live" tag.
- **Key** (Sora 700, 12.5px, 0.07em, uppercase): button and tab labels.

### Named Rules
**The Two Voices Rule.** Orbitron speaks in titles and tiny labels only; anything a visitor reads as a sentence is Sora.

## Layout

Content sits in the shared `.mch-frame` column between the site sidebars and top bar. Sections are separated by 80px (56px phone), each with a head row (title + subtitle left, an "All ..." key right, 28px below). Inner rhythm runs 4 / 8 / 12 / 16 / 24px.

The site switches to the phone layout at 970px (media query). Between 971px and wide desktop, layouts respond to the page's own width through a container query on the lobby root (named `mlpage`), because the two desktop sidebars take about 300px: at 1100px the hero's world window narrows; at 819px it falls under the title and the worlds list becomes a scroll-snapped thumbnail strip. Phone: the hero art is a short band on top, keys stretch to equal widths with 44px minimum height, the live strip scrolls sideways under an edge fade.

## Elevation & Depth

Depth is tactile and built from insets: a 1px inner highlight on top, a darker inner band at the bottom, and a short soft drop below. Boxes and keys come up; wells go down. Large outer shadows appear only on floating panels over hero art.

### Shadow Vocabulary
- **Box** (`--lb-shadow`): every content box.
- **Key** (`--lb-btn`), **Key pressed** (`--lb-btn-down`), **Red key** (`--lb-btn-red`): raised keys and their pressed state.
- **Well** (`--lb-ring-well`): sunken trays; 2px edge ring plus a 4px top shade.
- **Float** (`--lb-shadow, 0 30px 60px -30px #000`): panels over the hero art (the live strip).

### Named Rules
**The Press Rule.** Keys and clickable cells rise 1px on hover; keys sink 1px on press with the shadow flattening. Other hover motion is limited to 3px arrow nudges.

## Shapes

Soft-square. Boxes 10px, wells 8px, keys and rows 6px, cells and thumbnails 4px. Every surface carries a 2px edge-black border or ring.

## Components

### Buttons (keys)
- **Shape:** 6px radius, 2px edge border, 42px tall (44px on phone), Sora 700 uppercase label with an optional 15-16px stroke icon.
- **Primary:** red key, white label.
- **Neutral:** raised grey key.
- **Hover / Focus:** background lightens, 1px lift; press sinks 1px; focus is a 2px red-text outline offset 2px.

### Tabs
- **Style:** a well tray (4px padding) holding transparent keys in muted ink; the picked tab becomes a raised grey key in white.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** box graphite; trays inside are wells, cells inside wells are slot grey.
- **Shadow Strategy:** Box shadow (see Elevation).
- **Border:** 2px edge black.
- **Internal Padding:** 16px (12px phone); lists 6px.

### List rows
- **Style:** 6px-radius rows on a box; hover adds a 3% white wash; the picked row becomes a raised key and its number turns red-text.

### Live strip
- **Style:** a box carrying one line of live values (white bold value, muted label, thin dividers), a "Live" label with a green square, and a neutral key at the end.

### Tool index (Minecraft and Clash of Clans)
- The tools set as an index, two to a row: item icon, the name in Orbitron Title caps, one short line, an arrow; a hairline between rows, a red sweep from the left on hover.

## Do's and Don'ts

### Do:
- **Do** build every surface from box, well and raised key with the 2px edge.
- **Do** keep one red key per decision and focus outlines in red-text.
- **Do** render game GUI textures and item sprites with `image-rendering: pixelated` at whole-unit scale.
- **Do** use the lobby container query, not the window width, for layouts between 971px and wide desktop.
- **Do** give every animation a `prefers-reduced-motion` off switch.

### Don't:
- **Don't** set sentences in Orbitron.
- **Don't** put a red key next to another red key for a different action.
