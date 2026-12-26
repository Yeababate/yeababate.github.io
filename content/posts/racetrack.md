{
  "title": "Racetrack",
  "role": "Team project · Real-time web app",
  "description": "A real-time race control and information system built with Node.js, Express, and Socket.IO. I contributed to the front desk, next-race and flag displays, backend validation, and post-race podium and history views.",
  "summary": "A real-time race control and display system built with Node.js, Express, and Socket.IO for managing sessions, safety flags, and live lap timing.",
  "weight": 2,
  "technologies": [
    "Node.js",
    "Express",
    "Socket.IO",
    "JavaScript",
    "HTML / CSS"
  ],
  "source": "https://github.com/Yeababate/racetrack",
  "category": "02 / REAL-TIME WEB · TEAM PROJECT",
  "tags": [
    "JavaScript",
    "Node.js",
    "Socket.IO"
  ],
  "preview": "images/projects/racetrack.webp",
  "preview_alt": "Racetrack interfaces showing the front desk, race control, lap-line tracker, live leaderboard, next race display, and race countdown.",
  "preview_width": 1600,
  "preview_height": 878
}

## My contribution

I worked across both the employee and spectator interfaces of this team project. My contributions included building the Front Desk workflow for managing upcoming race sessions, registering drivers, and assigning car numbers with client and backend validation and access-key authentication.

I also built the Next Race display, worked on Race Control and chequered flag styling for TV and mobile screens, coordinated real-time Socket.IO updates between interfaces, and added the Podium and Race History views for completed races.

## What it does

- Configures upcoming race sessions and driver-to-car assignments at the Front Desk (`/front-desk`).
- Controls race safety modes (Safe, Hazard, Danger, and Finish) from Race Control (`/race-control`) and records lap crossings from the Lap-line Tracker (`/lap-line-tracker`).
- Streams live standings, countdown timers, full-screen safety flags, and upcoming lineups to public displays (`/leader-board`, `/race-countdown`, `/race-flags`, `/next-race`).
- Keeps completed-race standings available on Podium (`/podium`) and Race History (`/race-history`) displays.

## Under the hood

Node.js and Express serve the interface routes and static assets, while Socket.IO namespaces push state changes, countdown updates, and lap events to connected browsers in real time without polling. Employee interfaces authenticate with environment-configured access keys before connecting, and race state is saved atomically to disk so active sessions and results survive server restarts.
