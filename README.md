# React Custom Hook - API Data Fetcher

## 1. Project Overview
This project is a React application built as part of the React Custom Hooks Assignment. The primary objective is to create a reusable custom hook called `useFetch` that simplifies fetching resources from any API endpoint. To demonstrate its capabilities, the application fetches and displays product information from the default Escuela JS Products API in an interactive, responsive, and visually modern e-commerce dashboard interface.

---

## 2. Features
- **Dynamic API Fetching**: Automatically fetches data on component mount or whenever the URL parameter changes.
- **Robust State Management**: Tracks `data`, `loading`, and `error` states cleanly.
- **Controlled Product Filtering**: A real-time Search Bar allows users to filter products instantly by title.
- **Refresh & Retry Operations**: Includes a "Refresh Data" dashboard action and a "Retry" button on error cards to trigger manual refetch requests.
- **Skeleton Loader Grid**: Renders a pulsing shimmer card placeholder grid before the data is successfully loaded.
- **SVG Loading Spinner**: Displays an animated SVG loading spinner with helper text ("Fetching Products...") during query executions.
- **Empty State Indicator**: Displays a clean "No products found" vector card if search results yield no matches.
- **Hover Zoom Animations**: Subtle hover scale and shadow transitions on product cards for enhanced user engagement.
- **Scroll Reveal animations**: Fade-in transitions as components mount to create a smooth entry feel.

---

## 3. Custom Hook Explanation
The custom hook `useFetch(url)` is implemented in `src/hooks/useFetch.js`. It abstracts the standard native `fetch` API logic into a reusable structure:

### State Management
- `data`: Stores the successfully parsed JSON payload. It defaults to `null`.
- `loading`: A boolean indicating if a fetch request is actively in progress. It defaults to `true`.
- `error`: Stores the error message if the fetch fails. It defaults to `null`.

### Memoization and Stability
- **`useCallback`**: The core fetch routine (`fetchData`) is wrapped in `useCallback`. This guarantees that its function reference remains stable across renders and prevents infinite loop side-effects.
- **Stale Closures**: A `useRef` tracks the active URL dynamically, ensuring that the manual `refetch` function always calls the latest URL parameter.
- **`AbortController` Cleanup**: Inside `useEffect`, an `AbortController` instance is registered. If the component unmounts or the URL changes while a fetch is pending, the request is aborted immediately, preventing memory leaks and state updates on unmounted components.

---

## 4. Folder Structure
The project adheres to a clean, component-focused directory layout:
```text
src/
│
├── hooks/
│   └── useFetch.js          # Memoized custom fetching hook
│
├── components/
│   ├── ProductCard.jsx      # Render individual item cards
│   ├── ProductGrid.jsx      # Handle list layouts, skeletons, and empty state
│   ├── LoadingSpinner.jsx   # Custom SVG spinner
│   ├── ErrorMessage.jsx     # Beautiful warning card with retry hook
│   └── SearchBar.jsx        # Instant controlled input search
│
├── pages/
│   └── Home.jsx             # Coordinator page managing states and logic
│
├── styles/
│   ├── App.css              # Dashboard, buttons, spinners, and animations styles
│   ├── ProductCard.css      # Card dimensions, badges, and hover expansions
│   ├── ProductGrid.css      # Responsive column grid and skeleton shimmers
│   └── SearchBar.css        # Interactive search bar input styling
│
├── App.jsx                  # Imports and mounts Home.jsx
├── index.css                # Global body resets
└── main.jsx                 # Client bootstrapping entry point
```

---

## 5. Installation & Run Steps

Follow these steps to run the project locally:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18 or above recommended).

### 1. Install Dependencies
Run the install command in the project root:
```bash
npm install
```

### 2. Launch Development Server
To start the Vite development server:
```bash
npm run dev
```
By default, the application will run at [http://localhost:5173](http://localhost:5173).

### 3. Build for Production
To bundle the assets and generate the optimized static build:
```bash
npm run build
```
This compiles the application into a `dist/` directory.

---

## 6. Technologies Used
- **React (v18)**: Component-based UI rendering.
- **Vite**: Ultra-fast build tool and local development server.
- **Modern Vanilla CSS**: Premium layouts utilizing custom variables, CSS grids, backdrop filters, flexbox, and keyframe animations.
- **Escuela JS API**: Fetching product catalog datasets.

---

## 7. Challenges Faced
- **API Image Format Discrepancies**: The Escuela JS API occasionally wraps image URLs inside stringified arrays (e.g. `["https://url.com"]`). To resolve this, a robust cleanup regex and JSON parsing fallback was implemented in `ProductCard.jsx` to clean up brackets and quotes.
- **Preventing Memory Leaks**: Making state updates after a component unmounts throws console warnings. By mapping an `AbortController` and checking `signal.aborted` inside the fetch block, we successfully isolated state updates to mounted instances.
- **Infinite Render Loop Prevention**: Since the hook executes inside `useEffect`, placing the fetch function in the dependency array can cause infinite loop execution if not memoized. Wrapping `fetchData` in `useCallback` solved this.

---

## 8. Enhancement Decisions
- **Skeleton Shimmers**: Instead of showing a blank grid while loading, we created custom greyed divs containing a shifting linear-gradient animation to look like a premium e-commerce layout.
- **Real-Time Filtering**: The search query filters products instantly using a memoized `useMemo` computation to avoid heavy recalculations during typing.
- **Interactive SVG Icons**: SVGs were preferred over font icon packages to reduce load sizes and allow smooth CSS transitions.

---

## 9. Deployment Instructions

This application is ready to deploy on any static hosting provider:

### Netlify Deployment

#### Option 1: Drag-and-Drop (Manual)
1. Run `npm run build` locally.
2. Log into the [Netlify App Dashboard](https://app.netlify.com/).
3. Drag the generated `dist/` folder and drop it into the Netlify deploys area.

#### Option 2: Git-Linked CI/CD
1. Commit and push the project files to a GitHub/GitLab repository.
2. Link the repository inside your Netlify account.
3. Configure the build parameters:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. Click "Deploy site".

### Vercel Deployment

#### Option 1: Vercel CLI
1. Install the Vercel CLI globally: `npm install -g vercel`.
2. Run the command in the project root: `vercel`.
3. Follow the CLI prompt steps to log in and select default configuration settings.
4. Deploy to production using: `vercel --prod`.

#### Option 2: Vercel Git Integration
1. Push your repository to GitHub.
2. Import the project from the Vercel Dashboard.
3. Vercel automatically detects Vite framework settings. Leave the build commands default and click **Deploy**.
