# 2023008161 - Campus Notifications System

## Overview

Campus Notifications System is a React-based web application that displays notifications fetched from the Affordmed Notification API.

The application provides:

* All Notifications View
* Priority Notifications View
* Notification Sorting based on Priority
* Express Proxy Server for API Communication

## Technologies Used

* React JS
* Material UI
* Axios
* Express JS
* Node JS

## Project Structure

```text
2023008161/
campus-notifications/
│
├── backend/
│   └── auth.js
│
├── frontend/
│
├── node_modules/
│
├── server/
│   └── server.js
│
├── services/
│   ├── notificationService.js
│   └── priorityQueue.js
│
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Features

### All Notifications

Displays all notifications received from the API.

### Priority Notifications

Displays notifications sorted by priority:

* Placement = 3
* Result = 2
* Event = 1

Notifications are sorted by:

1. Priority
2. Latest Timestamp

## Installation

### Frontend

```bash
npm install
npm start
```

### Server

```bash
npm install
node server.js
```

## Architecture

React Frontend

↓

Express Proxy Server

↓

Affordmed Notifications API

## Author

**Ambati Ganga Siva Sai Pranav**
**Roll No: 2023008161**
