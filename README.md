# Anime Search Application

This is a React TypeScript application for searching and displaying anime information. It allows users to search for anime titles, view details, and navigate through search results.

## Features

- Search for anime titles using a search bar.
- Display a list of anime with details such as title, image, and score.
- Pagination for navigating through search results.
- Loading spinner while fetching data.
- Error boundary to catch and display errors in the UI.

## Technologies Used

- React
- TypeScript
- Vite
- React Router
- CSS

## Project Structure

```
anime-search-app
├── public
│   └── index.html
├── src
│   ├── index.tsx
│   ├── App.tsx
│   ├── pages
│   │   └── Home.tsx
│   ├── components
│   │   ├── SearchBar.tsx
│   │   ├── AnimeList.tsx
│   │   ├── AnimeCard.tsx
│   │   ├── Pagination.tsx
│   │   ├── Loader.tsx
│   │   └── ErrorBoundary.tsx
│   ├── hooks
│   │   └── useDebounce.ts
│   ├── services
│   │   └── api.ts
│   ├── types
│   │   └── index.ts
│   ├── styles
│   │   └── globals.css
│   └── utils
│       └── format.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .eslintrc.json
└── README.md
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd anime-search-app
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Usage

- Use the search bar to enter anime titles.
- Browse through the list of results displayed below the search bar.
- Click on individual anime cards to view more details.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.