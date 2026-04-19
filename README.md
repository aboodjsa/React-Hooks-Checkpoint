#  React Router Movie App

##  Project Overview

This project is a movie application built using **React**, **React Hooks**, and **React Router DOM**.

It allows users to:

* View a list of movies
* Filter movies by title and rating
* Add new movies
* Navigate to a movie details page
* Watch movie trailers

---

## Features

* Display default movies
* Add new movies dynamically
* Filter movies by title
* Filter movies by minimum rating
* Click on a movie card to open its details page
* Watch embedded movie trailers
* Navigate back to the home page

---

##  Movie Object Structure

Each movie contains:

* id
* title
* description
* posterURL
* rating
* trailer (YouTube embed link)

---

##  Components

### MovieCard

Displays:

* Poster
* Title
* Description
* Rating

### MovieList

Displays all movies using `.map()`

### Filter

Filters movies by:

* Title
* Rating

### MovieDescription

Shows:

* Full description
* Trailer video
* Back button

---

##  Technologies Used

* React
* React Hooks (useState)
* React Router DOM
* JavaScript
* CSS

---

## Routing

* `/` → Home page
* `/movie/:id` → Movie details page

---

##  How to Run

```bash
git clone https://github.com/aboodjsa/React-Router-Checkpoint.git
cd React-Router-Checkpoint
npm install
npm install react-router-dom
npm start
```

App runs on:

```
http://localhost:3000
```

---

## Learning Goals

* Using React Hooks
* Working with props
* Building reusable components
* Implementing routing
* Creating multi-page React apps

---

##  Author

Abood Jamal — React Router Checkpoint
