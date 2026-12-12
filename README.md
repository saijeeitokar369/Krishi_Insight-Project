# 🌾 KrishiInsight

### Practical farm information for clearer planning

KrishiInsight is a farm planning web application where farmers can enter details about their farm and review those submissions on a dashboard. It brings farm location, soil details, planting season, water availability, and nearby weather information together in one place.

> **Project status:** KrishiInsight is a working prototype under development. Farm entries can be recorded and reviewed. Crop recommendations are not available yet, and dashboard charts describe submitted entries only.

## What you can do

- Enter a village, town, or district
- Add soil type and soil pH when known
- Select a planting season and describe water availability
- View nearby weather information when an internet connection is available
- Submit farm details and review saved entries on the dashboard
- View charts summarizing the submitted farm records
- Use the interface in English or Hindi
- Open the responsive interface on a phone or computer

## How it works

1. Enter the farm information you know.
2. Submit the form.
3. KrishiInsight saves the submission in a local SQLite database.
4. Review submitted records and summary charts on the dashboard.

The charts describe only the entries made in this app. They do not show verified soil conditions for an entire region.

## Technology

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **Storage:** SQLite with `better-sqlite3`
- **Weather:** Open-Meteo

## Run on your computer

Install Node.js first. Then open a terminal in the `KrishiInsight` project folder and run:

```powershell
cd backend
npm.cmd install
node server.js
```

Keep the terminal open while using the app. In your browser, visit:

[http://localhost:3000](http://localhost:3000)

## Project folders

```text
KrishiInsight/
├── analytics/       # Future data analysis work
├── backend/         # Express server and SQLite setup
├── docs/            # Design and page planning notes
└── frontend/        # Website pages, styles, and JavaScript
```

## Current limitations

- Crop recommendations have not been implemented.
- Weather information requires an internet connection and may describe a nearby area rather than the exact conditions on a farm.
- The SQLite database is stored locally on the computer running the backend. It is not included in this GitHub repository.
- Dashboard charts summarize submitted records; they are not agricultural research or a soil diagnosis.
- KrishiInsight supports farm planning. It cannot guarantee crop performance or replace guidance from a local agricultural expert.

## Roadmap

- Develop a crop suggestion method supported by reliable agricultural sources
- Improve location and weather information
- Add secure accounts and hosted data storage
- Deploy the application for online access

## License

No license has been added yet. Please contact the project owner before reusing or distributing this project.
