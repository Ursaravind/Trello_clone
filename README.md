# Trello Clone

A simple Trello board clone built with HTML, CSS, and JavaScript, utilizing the Trello API to manage lists, cards, and checklists,checkItems in real-time.

## Overview

This project replicates core Trello functionality, allowing users to:

- Create, rename, and delete lists and cards.
- Add and manage checklists within cards.
- Sync with a Trello board via API calls.
- Features a responsive design with smooth animations and a modern UI.

The app is designed for static hosting, making it easy to deploy and use with a Trello account.

## Features

- **Responsive Design**: Works on mobile, tablet, and desktop with adaptive layouts.
- **Real-Time Sync**: Manual refresh button to update with Trello board changes.
- **Interactive UI**: Hover effects, modals, and gradient backgrounds.
- **Trello Integration**: Uses Trello API for board, list, card, and checklist management.

## Prerequisites

- A Trello account to obtain an API key and token.
- A modern web browser (Chrome, Firefox, etc.).
- Basic text editor (e.g., VS Code) for local setup.

## Setup

### Local Development

1. Clone the repository:

   ```bash
   git clone https://github.com/Ursaravind/Trello_clone.git
   cd your-repo
   ```
2. Install a simple server (optional for local testing):

   ```bash
   npm install -g serve
   ```
3. Serve the project:

   ```bash
   npx serve src
   ```
4. Open `http://localhost:3000` in your browser.

### Configuration

- Update `src/config.js` with your Trello credentials:

  ```javascript
  export const BOARD_ID = "your-board-id";
  export const API_KEY = "your-api-key";
  export const TOKEN = "your-token";
  ```
  - Get these from Trello Developer Portal.

## Usage

- Navigate the UI to create lists and cards.
- Click a card to open a modal for checklist management.
- Use the "Refresh" button to sync with Trello changes.
- Test responsiveness by resizing the browser or using device mode.

## Deployment

### Recommended Platform: Netlify

1. Push your code to a GitHub repository.
2. Sign up at netlify.com.
3. Connect your GitHub repo and deploy:
   - **Base directory**: Leave blank.
   - **Build command**: Leave blank.
   - **Publish directory**: `src`.
4. Access your live site at the provided URL (e.g., `https://your-site-name.netlify.app`).

### Security Note

For production, move `config.js` credentials to Netlify environment variables:

- Go to **Site configuration** &gt; **Environment variables** in Netlify.
- Add `TRELLO_BOARD_ID`, `TRELLO_API_KEY`, and `TRELLO_TOKEN`.
- Update JS files to use `process.env` instead of `config.js` imports.

## Technologies Used

- **HTML**: Structure of the Trello board interface.
- **CSS**: Styling with gradients, animations, and responsiveness.
- **JavaScript**: Logic for API calls and UI interactions.
- **Trello API**: Backend integration for board management.