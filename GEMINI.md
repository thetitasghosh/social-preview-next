# Gemini Developer Instructions

This document lists the strict guidelines and development rules for working on the Social Preview Pro codebase.

## Strict Rules
1. **No Build Commands**: Do not run `npm run build` under any circumstances until the user explicitly permits it.
2. **No Emojis**: Do not add or keep emojis on any file, page, asset, preset, or React component. All text content must be plain text.
3. **Modular Component Structure**: When building new features, they must always be modular. Use the `src/components/` folder with separate subfolders for UI, controls, and previews. Avoid placing multiple unrelated functions or elements in a single file. Import and export components cleanly.

## Project Structure
- `src/app/page.js`: Serves as the high-level state container.
- `src/components/ui/`: Reusable basic UI components (Toggles, Inputs).
- `src/components/controls/`: Controls located in the sidebar for modifying profiles, preset messages, individual platform texts, clamping limits, and engagement stats.
- `src/components/previews/`: Live social media preview cards that render the platform-specific output.
