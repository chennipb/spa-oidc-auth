# SPA with OIDC Authentication

This is a simple Single Page Application that uses OpenID Connect (OIDC) to authenticate users via Google and display minimal user info.

## Features

- Google Login via OIDC
- Displays user name and email
- Pure HTML, CSS, and JS

## Setup Instructions

1. Clone this repo `git clone https://github.com/your-username/spa-oidc-auth.git`
2. Replace the `client_id` in `app.js` with your Google OAuth Client ID
3. Run with Live Server or `http-server`

## Google OAuth Setup

- Go to https://console.cloud.google.com/
- Create a new project
- Enable "People API"
- Configure OAuth consent screen
- Create OAuth credentials (Web app)
- Set redirect URI to: `http://localhost:5500`

## Run Locally

Use VS Code Live Server or:

```bash
npm install -g http-server
http-server .
