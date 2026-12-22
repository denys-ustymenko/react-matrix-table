# Matrix Table - React + TypeScript + Vite

This project implements a frontend using **React**, **TypeScript**, and **Vite**. The goal is to build a performant and well-structured interface for working with tabular data, with a focus on clean architecture and UX. The application allows you to:

- Generate a matrix of size R×C (`R` – rows, `C` – columns)
- Interact with cells (decrement/increment values, find nearest (by value) `X` cells)
- Display row sums and 60th percentile per column
- Build a row heatmap when hovering over sums
- Remove and add rows dynamically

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
   - Click on a cell actions → change its value by `+1`, row sums and percentiles are recalculated
   - Hover on a cell → highlight `X` nearest values in the matrix
   - Hover on a row sum → replace values with percentages + show heatmap (based on max value in the row)

4. **Row Editing**
   - Add a new row at the bottom of the table
   - Remove any row
   - All values (sums, percentiles) update automatically

## 🛠️ Technical requirements

- Use **TypeScript** + **React** + **React Context**
- **Do not use**: Redux, Redux Toolkit, styled-components, UI libraries, css-in-js, etc.
