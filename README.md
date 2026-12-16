# Lostly: University Lost & Found

A bilingual (English / 中文) lost and found website. HTML, CSS and vanilla JavaScript, no installation needed.

## How to run

**Option 1:** unzip the folder and double-click `index.html`. It opens in your browser (Chrome or Edge recommended).

**Option 2:** run a local server from inside this folder:

```bash
python -m http.server 8000      # macOS/Linux: python3 -m http.server 8000
```

Then open http://localhost:8000

Note: browsers keep localStorage separately for each address, so pick one option and use it for the whole demo.

## Demo admin login

Open **Admin** in the navigation.

- Username: `admin`
- Password: `lostly2026`

This is demonstration-only. The check runs in the browser and is not secure authentication.

## Suggested 2-minute demo

1. Show the homepage, search for `watch`, try the category and Lost/Found filters.
2. Click **Report Lost**, fill in the form, add a photo, publish.
3. Refresh the page: the listing and photo are still there.
4. Open the listing and mark it **Returned**, then open **Completed**.
5. Open another listing and click **Report this listing**.
6. Sign in to **Admin** → **Needs review** to dismiss or delete it.
7. Click **中文** to switch languages.

## Reset the demo data

In the browser console (F12) run `localStorage.clear()` and refresh. The sample listings come back.

## Files

| File | Contents |
|---|---|
| `index.html` | Page structure |
| `style.css` | Design and responsive layout |
| `script.js` | Logic, storage, translations, sample data, admin |
| `assets/` | Logo |
| `screenshots/` | Screenshots of the finished site (used in the report) |
| `Lostly_Web_Development_Project_Report.pdf` | Academic report |

## Limitations

Data is stored only in the current browser (localStorage). There is no backend, cloud database, real authentication or synchronization between devices. Sample listings and their contact details are fictional.
