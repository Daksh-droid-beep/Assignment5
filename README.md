# Assignment 5: React Custom Hook - Product Fetcher

This is my submission for React Assignment 5. I created a custom React hook called `useFetch` that gets products data from an API and displays it in a product grid.

## How it works

1. **Custom Hook (`useFetch.js`)**:
   - I created a hook that takes a `url` parameter.
   - It sets up three state variables: `data` for the API products, `loading` to track if it is currently fetching, and `error` to save any error message if the fetch fails.
   - Inside a `useEffect`, it calls a `fetch` request using `async/await` to get the data and set the state.
   - It returns the states and a `refetch` function so the user can manually reload the products.

2. **Components**:
   - `Home.jsx`: The main page that calls `useFetch` to get products and manages the search input state. It filters products using a basic `.filter()` method on every render.
   - `SearchBar.jsx`: A simple search input field with an option to clear the text.
   - `ProductGrid.jsx`: Receives the products array and maps them to show product cards.
   - `ProductCard.jsx`: Displays details of a single product (image, title, description, category, and price). It does basic cleanup on the image URLs to fix any Escuela JS API formatting issues.
   - `LoadingSpinner.jsx`: Displays a loading spinner when data is fetching.
   - `ErrorMessage.jsx`: Displays a message and a "Try Again" button if there's a network error.

## Running the Project

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

## Styling

I wrote vanilla CSS files for each component under `src/styles/` to style the app simply. I used simple CSS grids and flexbox to make it responsive.
