# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Players of the games Parchrome covers (Clash of Clans, Clash Royale, Genshin Impact, Valorant, Call of Duty: Mobile, Minecraft, Tekken), mostly on phones, often between matches. Each game section has its own landing page ("Lobby").

Clash Royale lobby, confirmed Dec 21 2026: two visitors served equally. A ladder climber (Path of Legends / trophy road) who wants a winning deck copied into the game fast, and a returning or casual player checking what is strong right now.

## Product Purpose

A free, fan-made hub of base layouts, decks, live stats, tools and guides per game. Success is a visitor finding the thing they came for (a deck, a layout, a timer, a tool) and using it in the game, then coming back.

## Positioning

Numbers come from the games' own data, refreshed on a schedule (Clash Royale, every three hours: the Path of Legends top 1,000, via scripts/cr-meta.mjs into cr-decks.json, cr-cards.json, cr-top.json). Each section has a guide character from its game who talks to the visitor.

## Operating Context

Phone first (layout switches at 970/971 px). Copy buttons open the game directly (Clash Royale deck links). Shared shell: sidebar, desktop top bar, phone bottom bar, More sheet, search, footer.

## Capabilities and Constraints

- React Router app prerendered to static HTML; data files are static JSON under public/.
- Real numbers only: every stat comes from the data files; a file that fails to load says so. No invented stats.
- Clash Royale live pages: Decks, Cards, Leaderboard, Deck Builder. Soon: River Race, Upgrade Calculator, Decks for You (from app/data/game-nav.json).
- New sections that need facts outside the data files (reset clocks, FAQ) are approved per section by Adrian.

## Brand Commitments

- Name: Parchrome (formerly Parcore). Fan site, not affiliated with any publisher; the footer carries the fan-content notices.
- Clash Royale guide: Goldie, the Golden Knight (must stay). Other guides: the Villager (Clash of Clans), Klee (Genshin Impact).
- Adrian rates the Clash of Clans and Genshin Impact lobbies as the quality bar for every lobby.

## Evidence on Hand

- Clash Royale art: public/images/clash-royale/ (knight/ faces + full cutout, lobby/ throne, court, crowns, banner-battle, banner-chess, nav/ menu icons, cards/ 188 card pictures).
- Data: public/cr-decks.json, cr-cards.json, cr-top.json.
- No Clash Royale articles exist yet; no testimonials or user counts to cite.

## Product Principles

1. Get the visitor to the in-game action (copy, open, track) in as few taps as possible.
2. Show the real data doing its job rather than describing it.
3. Each section feels made for its game, through its guide and its art, while sharing one site shell.
4. Phone and PC are two designs, both finished.
