# KrishiInsight

KrishiInsight is a farm planning web application that helps users record basic farm details and review them through a dashboard. It brings together location, soil, season, water availability, and nearby weather information in one place.

> **Project status:** This project is under development. Crop recommendations are not currently available. Dashboard charts summarize submitted farm entries and do not represent verified regional soil conditions.

## Features

- Responsive pages for phone and desktop screens
- English and Hindi language options
- Farm details form for location, soil type, soil pH, planting season, and water availability
- Nearby weather information from Open-Meteo when an internet connection is available
- Express backend with SQLite storage for submitted farm details
- Dashboard charts based on the records submitted to the app
- Results page for reviewing submitted farm details

## Built with

- HTML, CSS, and JavaScript
- Node.js and Express
- SQLite with `better-sqlite3`
- Open-Meteo weather data

## Run locally

You need Node.js installed.

1. Open a terminal in the project folder.
2. Go to the backend folder:

   ```powershell
   cd backend
   ```

3. Install the backend packages:

   ```powershell
   npm install
   ```

4. Start the server:

   ```powershell
   node server.js
   ```

5. Keep the terminal open and visit [http://localhost:3000](http://localhost:3000) in your browser.

## Data and limitations

Farm submissions are stored in a local SQLite database on the computer running the backend. The database file is not included in this repository.

Weather data needs an internet connection and may describe a nearby area rather than the exact conditions on an individual farm. Dashboard charts show submitted records only. They should not be interpreted as regional agricultural research or a soil diagnosis.

Crop recommendations are not available yet. KrishiInsight is intended to support planning and does not guarantee crop performance or replace advice from a local agricultural expert.

## Future improvements

- Build and verify a crop recommendation method using reliable agricultural sources
- Improve weather and location support
- Add secure user accounts and hosted data storage
- Deploy the application so it can be accessed online

## License

No license has been selected yet. Ask the project owner before reusing or distributing this code.
