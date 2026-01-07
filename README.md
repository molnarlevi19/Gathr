<a id="readme-top"></a>

# Gathr

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
    </li>
    <li>
      <a href="#prerequisites">Prerequisites</a>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
    </li>
  </ol>
</details>

## About The Project

Gathr is a comprehensive event discovery and management application 
designed to bridge the gap between organizers and attendees:

* **Dynamic Event Discovery:**
    * Filter events by category, date, and location.
* **Ticketing & Registration:**
    * Secure checkout flow with real-time capacity tracking.
    * Buy tickets to different venues and be a part of a fundraiser.
* **Organizer Dashboard:**
    * Full CRUD capabilities for event hosts to manage listings and view attendee counts.

## Prerequisites

* NodeJs / Express
* React
* NPM
* Git
* Docker
* Typescript
* MySQL / Prisma ORM

## Getting Started

1. Clone the repo
   ```sh
    git clone git@gitlab.nixdev.co:skillup-php/gathr.git
    cd gathr
   ```
2. Configure Environment Variables
   ```sh
    cp .env.example .env
   ```
3. Build and Run Containers
   ```sh
    docker-compose up --build
   ```
4. Database Setup (Initial Run)
   ```sh
    # Connect to the 'server' container terminal
    docker exec -it node-backend sh 
    # Execute the migration command inside the app container
    npx prisma migrate dev --name init
   ```
5. Access the Application

| Service                   | Default URL           |
  |:--------------------------|:----------------------|
| **Backend API** (Express) | http://localhost:3000 |
| **Frontend App** (React)  | http://localhost:5173 |

<p align="right">(<a href="#readme-top">back to top</a>)</p>
