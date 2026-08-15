# Bangalore Pincode Explorer

Internship assignment project. A simple web app to search Bangalore pincodes and see area/district/state/delivery info. Also supports searching by area name.

Built with React (Vite) on the frontend and Express + SQLite on the backend.

## What it does

- Search by pincode (has to be exact 6 digits)
- Search by area name (partial match works, e.g. "koram" will find Koramangala)
- Shows area name, district, state and delivery status
- Keeps last 5 searches in localStorage so you don't have to retype
- Loading spinner while waiting for API
- Basic error handling (invalid pincode format, no results found)
- Dark mode toggle
- Copy pincode button on each result card
- Responsive (tested on mobile width too)

## Folder Structure

```
bangalore-pincode-explorer/
  client/          -> React frontend (Vite)
    src/
      components/  -> ResultCard, RecentSearches, Spinner
      App.jsx
      App.css
      main.jsx
      index.css
    index.html
    package.json
    vite.config.js

  server/          -> Express backend
    server.js      -> routes
    db.js          -> db setup + seed data
    package.json
```

## How to run this

You need Node.js installed (I used v18, should work on v16+ too probably).

### 1. Backend setup

```
cd server
npm install
npm run dev
```

This starts the server on `http://localhost:5000`. It uses SQLite so no need to install MySQL or set up any database separately - it just creates a `pincodes.db` file automatically and fills it with sample data the first time you run it.

(If you want to use `node server.js` instead of `npm run dev` that also works, just no auto-restart on file changes)

### 2. Frontend setup

Open a new terminal (keep the backend running in the other one):

```
cd client
npm install
npm run dev
```

This should start on `http://localhost:5173`. Open that in your browser.

The vite config has a proxy set up so `/api` calls from the frontend automatically go to `localhost:5000`, so you don't need to change any URLs.

## API Endpoints

### GET /api/pincode/:pincode

Returns pincode details for an exact match.

Example: `GET /api/pincode/560034`

```json
[
  {
    "id": 34,
    "pincode": "560034",
    "area_name": "Koramangala",
    "district": "Bangalore Urban",
    "state": "Karnataka",
    "delivery_status": "Delivered"
  }
]
```

If pincode is not 6 digits -> 400 error with message "Please enter a valid Bangalore pincode."
If pincode not found in db -> 404 error

### GET /api/area/:name

Returns all pincodes matching the area name (partial, case insensitive).

Example: `GET /api/area/koramangala`

Returns an array of matches, same shape as above. Since some area names repeat with slightly different suffixes (like Koramangala 4th Block), you might get more than one result.

## Notes

- Sample data has around 105 Bangalore pincodes, not the complete official list, just enough to demo the app properly.
- A few pincodes are intentionally marked "Non-Delivery" so you can see that case work too.
- Didn't use Redux or Context API since state is simple enough to keep in App.jsx and pass down as props.
- Didn't use any CSS framework, just plain CSS in App.css.

## Possible improvements (didn't get to these)

- Pagination if area search returns a lot of results
- Debounce on search input for live search instead of clicking a button
- Better mobile spacing in a few places
