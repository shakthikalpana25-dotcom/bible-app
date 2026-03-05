# Bible App

## Current State
The BibleCharactersPage displays 100 Bible characters (Old and New Testament) in a grid of chibi cards. Each character has: id, name, description (one sentence), testament (Old/New), and a renderChibi function. The card shows the chibi illustration, name, description, and an OT/NT badge. There is a search bar and testament filter tabs. There is no "role" field currently.

## Requested Changes (Diff)

### Add
- A `role` field to every character in the BIBLE_CHARACTERS array (e.g., "Disciple", "King", "Prophet", "Patriarch", "Apostle", "Matriarch", "Judge", "Priest", "Martyr", "Tax Collector", "Carpenter", "High Priest", etc.)
- Display the role as a small, prominent label/badge on each character card, positioned below the character name and above the description (format: role title, e.g. "Disciple" or "Prophet")
- The role label should be visually distinct from both the name and description -- e.g., a small pill/badge in a warm gold/sepia tone matching the old money aesthetic
- A role filter section: below the testament tabs, add a horizontal scrollable row of role filter pills (All, Disciple, Prophet, King, Apostle, Patriarch, Matriarch, Judge, Priest, etc.) so users can filter by role

### Modify
- The CharacterCard component to render the new role badge between name and description
- The filter logic to incorporate role filtering (combined with existing search + testament tab)
- The BibleCharactersPage header subtitle to mention roles

### Remove
- Nothing removed

## Implementation Plan
1. Add `role: string` to the BibleCharacter type interface
2. Add a role value to all 100 characters in BIBLE_CHARACTERS array (accurate, Bible-based roles)
3. Add role badge rendering inside CharacterCard below the name, above the description
4. Extract unique roles from BIBLE_CHARACTERS for filter pills
5. Add role filter state and filter pills row in the page (horizontal scroll, pill-shaped buttons)
6. Update filter logic to include role filter
7. Style role badge in warm gold/parchment tone consistent with old money aesthetic
