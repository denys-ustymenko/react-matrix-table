# Matrix Table: React + TypeScript + Vite

The goal is to build a performant and
well-structured interface for working with tabular data, with a focus on clean architecture and UX.

## 📋 Features

1. **Matrix Generation**
    - `R` – number of rows (1–100)
    - `C` – number of columns (1–100)
    - `X` – number of nearest cells to highlight (min 1)

2. **Table**
    - Each cell contains a random three-digit number (100–999)
    - Additional column for row sums
    - Additional row for 60th percentile values per column

3. **Interactivity**
    - Cell `-` / `+` buttons → change the value by `1` (within 100–999); sums, percentiles and highlights are
  recalculated
    - Hover on a cell → highlight the `X` nearest values
    - Click / tap on a cell → pin it (one at a time); hovering other cells previews their nearest values, then the
      pinned highlight returns
    - Hover on a row sum → replace values with percentages + show row heatmap (relative to the row's max value)
    - Click / tap on a row sum → pin percentages and heatmap view (several rows can be pinned)
    - Click / tap outside → unpin

4. **Row Editing**
    - Add a new row at the bottom of the table
    - Remove any row
    - All values (sums, percentiles) update automatically
