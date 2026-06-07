# Campus Notifications System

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

campus-notifications/
├── frontend/
├── proxy-server/
├── backend/
└── README.md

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

npm install
npm start

### Server

npm install
node server.js

## Architecture

React Frontend
↓
Express Proxy Server
↓
Affordmed Notifications API

## Author

Ambati Ganga Siva Sai Pranav
Roll No: 2023008161
