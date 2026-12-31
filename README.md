# Project 25 — Security System Administrator (SSA)

**Interactive Residential Security System Simulation**

A desktop-first security monitoring dashboard demonstrating residential alarm-system behaviour, zone monitoring, system states, entry and exit delays, audible alerts, and event logging.

## Live Demonstration

**[Launch the SSA Security Dashboard](https://butiza-hub.github.io/ssa-root-7.7/)**

## Screenshots

### 1. Disarmed Dashboard

![SSA Disarmed Dashboard](images/screenshots/ssa-disarmed.png)

The disarmed dashboard displays all ten security zones, system controls, the security scanner, and the event log.

### 2. Armed Away

![SSA Armed Away Dashboard](images/screenshots/ssa-armed-away.png)

Armed Away mode activates monitoring across the security zones.

### 3. Armed Home

![SSA Armed Home Dashboard](images/screenshots/ssa-armed-home.png)

Armed Home mode allows selected zones to remain inactive while the rest of the system is monitored.

### 4. Active Alarm

![SSA Active Alarm](images/screenshots/ssa-alarm-active.png)

## Overview

The **Security System Administrator (SSA)** is a front-end simulation of a residential security system. It models key alarm-system operations through an interactive dashboard, including arming and disarming, exit and entry delays, zone monitoring, alarm activation, system indicators, audible alerts, and event logging.

Developed as part of **Project 25**, this project demonstrates practical front-end development, modular JavaScript organisation, application-state management, and interactive user-interface design.

## Key Features

- **Arm / Disarm Controls** — activate or deactivate the security system.
- **Armed Away Mode** — monitors all ten security zones.
- **Armed Home Mode** — allows selected interior zones to remain inactive.
- **Exit Delay** — provides a countdown before the system becomes fully armed.
- **Entry Delay** — provides a countdown when an entry zone is triggered.
- **Ten Security Zones** — individual monitoring areas with visual status indicators.
- **Alarm Activation** — displays an alarm state when a monitored zone is triggered.
- **Audible Alerts** — browser-generated sounds provide feedback during alarm events.
- **System Log** — records system activity, with the newest events displayed first.
- **Browser Storage** — retains event-log history using localStorage.
- **Help Interface** — provides guidance on operating the system.

## Security Zones

The dashboard monitors ten residential areas:

| Zone | Monitored Area |
|---|---|
| 1 | Kitchen |
| 2 | Front Door |
| 3 | Garage Door |
| 4 | Living Room |
| 5 | Bedroom |
| 6 | Bathroom |
| 7 | Back Door |
| 8 | Patio |
| 9 | Office |
| 10 | Storage |

## System Behaviour

SSA is designed to simulate the operational behaviour of a residential alarm system.

### Disarmed

The security system is inactive. Zones are displayed without active alarm monitoring.

### Armed Away

All ten zones are monitored. An activated zone can initiate the configured entry-delay and alarm sequence.

### Armed Home

Selected interior zones are excluded from monitoring, allowing occupants to remain inside while perimeter and other designated zones stay active.

### Entry and Exit Delays

- **Exit delay:** provides time to leave the premises after arming.
- **Entry delay:** provides time to disarm the system after triggering a designated entry zone.

The configured exit delay is 10 seconds, and the entry delay is 8 seconds.

### Alarm and Audible Feedback

When a monitored zone is triggered under armed conditions, the dashboard responds with visual alarm indicators, event-log entries, and audible browser-generated alerts.

## System Log and Browser Storage

The event log records important system activity, including:

- System armed and disarmed events.
- Home and Away arming modes.
- Entry and exit delay events.
- Zone-triggered events.
- Confirmed alarm events.

The application uses browser `localStorage` to retain event-log history. The stored history is limited to the latest 50 entries.

## Platform Scope — Desktop-Optimized Dashboard

SSA is intentionally designed as a **desktop-first monitoring dashboard**.

Its layout includes a ten-zone grid, a persistent event log, system indicators, and monitoring panels. The interface is optimised for:

- Laptops
- Desktop monitors
- Large displays
- Control-room-style environments

Basic responsiveness is present, but full mobile optimisation was not prioritised in this version. This was a deliberate design decision to preserve dashboard clarity, zone visibility, log readability, and consistent system-state presentation.

A future version could introduce a dedicated mobile layout if required by the product scope.

## Technologies Used

**Front-End**
- HTML5
- CSS3
- Vanilla JavaScript (ES6)

**Browser Features**
- DOM manipulation and event handling
- `localStorage` for event-log persistence
- Browser-generated audible feedback

**Testing**
- Mocha
- Node.js Assert

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- Browser Developer Tools

## Running SSA Locally

Clone the repository:

```bash
git clone https://github.com/Butiza-hub/ssa-root-7.7.git
```

Navigate into the project directory:

```bash
cd ssa-root-7.7
```

Open the project in Visual Studio Code:

```bash
code .
```

Launch the application using a local development server, such as the Visual Studio Code Live Server extension.

The app needs no package installation or build process. Installation is only needed to run the tests.

## Automated Testing

SSA includes a basic automated testing setup using **Mocha** and Node.js's built-in **Assert** module.

The tests cover:

- System armed and disarmed states.
- Alarm-triggering conditions.
- Zone breach logic.
- Input validation and error handling.

Install the development dependencies:

```bash
npm install
```

Run the test suite:

```bash
npm test
```

The current test suite contains six tests covering the core SSA helper functions.

**Latest test result:** 6 passing.

## Project Scope and Disclaimer

SSA is an independent portfolio project demonstrating a simulated residential security system.

It is not a commercially deployed alarm system and is not connected to real security hardware, monitoring services, emergency services, or external alarm infrastructure.

All zones, alarm events, system states, and monitoring behaviour are simulated within the browser.

## Future Development

Possible future enhancements include:

- Back-end integration and database storage.
- User authentication and access management.
- Remote monitoring capabilities.
- Real security hardware integration.
- Configurable zone settings.
- Extended reporting and event-history management.
- Further mobile interface optimisation.

These are potential future improvements and are not implemented in the current version.

## Project Purpose

Project 25 was developed to demonstrate practical front-end development skills through the design and implementation of an interactive security-monitoring interface.

The project demonstrates experience with:

- Semantic HTML structure.
- CSS layouts and responsive design.
- JavaScript application logic.
- DOM manipulation and event handling.
- Application-state management.
- Modular JavaScript architecture.
- Browser storage using `localStorage`.
- Timed system operations.
- Interactive dashboard design.
- Visual and audible user feedback.
- Git version control and GitHub Pages deployment.

## Author

**Daniel B. Dipeere**

Designed and developed as an independent portfolio project.

**Live Project:**  
https://butiza-hub.github.io/ssa-root-7.7/

**GitHub Repository:**  
https://github.com/Butiza-hub/ssa-root-7.7/

---

*Project 25 — Security System Administrator (SSA)*