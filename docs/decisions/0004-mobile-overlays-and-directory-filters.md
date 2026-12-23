# ADR 0004: Mobile overlays and compact directory filters

- Status: Accepted
- Date: 2026-07-27
- Decision owner: Project owner

## Context

Doctrine Atlas uses three mobile overlays: doctrine search, the denomination
directory, and the doctrine index. They expose long study and research paths
from a compact header.

The controls worked visually at a 390-pixel viewport, but icon-only buttons
lost their visible text on small screens, several targets were smaller than
recommended touch dimensions, and open layers did not manage background
scrolling or keyboard focus. The directory's three long filter rows also
occupied too much of the mobile viewport.

## Decision

- Give icon-only mobile actions explicit accessible names.
- Use a 44-pixel minimum touch dimension for primary mobile controls.
- Treat search, the directory, and the mobile doctrine index as focus-contained
  layers while open.
- Lock document scrolling while any layer is open, restore focus to the
  invoking control when it closes, and keep Escape as a consistent exit.
- Collapse denomination filters behind a mobile-only summary control while
  leaving them expanded on larger screens.
- Keep the mobile search and filter controls sticky inside the scrolling
  directory.

## Why

- The icon controls remain understandable to screen-reader and voice-control
  users even when their visual labels are hidden.
- Larger targets reduce missed taps without changing the desktop information
  density.
- Focus containment and restoration keep keyboard users oriented and prevent
  interaction with obscured content.
- Collapsed, sticky filters preserve more room for denomination results while
  keeping the current filter count visible.

## Alternatives considered

### Keep all filter rows permanently visible

Rejected on small screens because the controls can consume most of the useful
viewport before readers reach any profiles.

### Use separate mobile pages for search and the directory

Rejected for this edition because the existing overlays already preserve study
context and can meet the interaction requirements without introducing routing
or browser-history complexity.
