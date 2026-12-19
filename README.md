# TechNova 2027 – College Tech Fest Website

**Live website:** https://technova2027.vercel.app/
**Repository:** https://github.com/AnanyaShukla29/TechNova2027

TechNova 2027 is a multi-page, responsive website for a three-day college technical fest, *TechNova 2027* (12–14 March 2027), set at Graphic Era (Deemed to be University), Dehradun. In one place, students can read about the fest, browse competitions and speakers, check the day-wise timetable, find the venue, read the rules, and register.

It is a **frontend-only** student project built with HTML, CSS and plain JavaScript. It has **no backend, no database and no framework**, and it needs no build step.

> **Note:** TechNova 2027 is a concept event made for a college web-development project. It is not an official university event. Event details, speakers and coordinator contacts are placeholders for demonstration, and the registration form does not send data anywhere.

---

## Contents

1. [Features](#features)
2. [Pages](#pages)
3. [Tech stack](#tech-stack)
4. [Folder structure](#folder-structure)
5. [Running the project](#running-the-project)
6. [Deployment (Vercel)](#deployment-vercel)
7. [How the code is organised](#how-the-code-is-organised)
8. [Registration form and validation](#registration-form-and-validation)
9. [Data storage](#data-storage)
10. [Customising the website](#customising-the-website)
11. [Accessibility and responsiveness](#accessibility-and-responsiveness)
12. [Testing](#testing)
13. [Known limitations](#known-limitations)
14. [Credits](#credits)
15. [Author](#author)

---

## Features

- **11 linked pages** that share one navigation bar and footer
- **Responsive layout** for phones, tablets and desktops
- **Dark and light themes**; the choice is remembered on the next visit
- **Live countdowns** to the start of the fest and to the registration deadline
- **Event filters** by category: Tech, Robotics, Creative, Fun and Workshops
- **Day-wise timetable** in tabs for Day 1, Day 2 and Day 3; during the fest, the session happening now is highlighted
- **Speaker cards** that flip on hover (or on tap on mobile)
- **Photo gallery** with a full-screen lightbox, including keyboard arrows, Esc and swipe on touch screens
- **Searchable FAQ** with an accordion
- **Registration form** with live validation, a progress bar, team size by event and a confirmation ticket with a registration ID
- **Contact form** with field validation
- **Add to Calendar**: downloads a `.ics` file for Google Calendar, Outlook or Apple Calendar
- **Share button** that uses the device's share sheet, or copies the link where sharing isn't available
- **Copy-to-clipboard** for coordinator contact details
- **Google Maps** embed and a "Get directions" link on the Venue page
- Scroll-reveal animations, animated counters, a typing effect, a particle background, a scroll progress bar and a back-to-top button

## Pages

| Page | File | What it contains |
|---|---|---|
| Home | `index.html` | Event name, theme, short summary, countdown, highlights and call to register |
| About | `about.html` | Purpose of the fest, objectives and the road to the event |
| Events | `events.html` | Competitions and workshops with category filters |
| Speakers | `speakers.html` | Keynote speakers, panelists and guests (flip cards) |
| Timetable | `schedule.html` | Day-wise schedule of sessions and timings |
| Venue | `venue.html` | Venue, dates, map, directions and travel information |
| Gallery | `gallery.html` | Photos from previous editions with captions and a lightbox |
| Guidelines | `guidelines.html` | Participation rules and code of conduct |
| FAQ | `faq.html` | Searchable frequently asked questions |
| Register | `register.html` | Registration form with validation and a confirmation ticket |
| Contact | `contact.html` | Event coordinators, contact details and a message form |

## Tech stack

| Area | Used |
|---|---|
| Structure | HTML5 (semantic tags) |
| Styling | CSS3: custom properties (variables), Flexbox, Grid, media queries, animations |
| Behaviour | Vanilla JavaScript (ES6+), with no libraries or frameworks |
| Icons | Font Awesome 6.5.1, with a local copy in `vendor/fontawesome/` |
| Fonts | Google Fonts: Poppins and Space Grotesk |
| Map | Google Maps embed (iframe) |
| Browser APIs | `localStorage`, IntersectionObserver, Canvas 2D, Clipboard API, Web Share API, Blob/Object URL, URLSearchParams |
| Tools | VS Code, Git, GitHub |
| Hosting | Vercel (static hosting) |

## Folder structure

```
TechNova2027/
├── index.html          # Home
├── about.html          # About
├── events.html         # Events & competitions
├── speakers.html       # Speakers & guests
├── schedule.html       # Timetable
├── venue.html          # Venue & dates
├── gallery.html        # Gallery
├── guidelines.html     # Guidelines
├── faq.html            # FAQ
├── register.html       # Registration form
├── contact.html        # Coordinators & contact form
├── css/
│   └── style.css       # One shared stylesheet for all pages
├── js/
│   └── main.js         # One shared script for all pages
├── images/             # 13 gallery and event photos (.jpg)
├── vendor/
│   └── fontawesome/    # Local copy of Font Awesome (CSS + web fonts)
└── README.md
```

## Running the project

You don't need to install anything.

**Option 1: open the file**

1. Download or clone the repository:
   ```bash
   git clone https://github.com/AnanyaShukla29/TechNova2027.git
   ```
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox or Safari).

**Option 2: use a local server** (optional; closer to how the live site behaves)

- In VS Code, install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**, or
- From the project folder, run:
  ```bash
  python -m http.server 8000
  ```
  Then open http://localhost:8000.

An internet connection is needed for Google Fonts, the map and the icons on the four pages that still load them from a CDN. Everything else works offline.

## Deployment (Vercel)

The website is hosted on **Vercel** as a static site: **https://technova2027.vercel.app/**

How it was deployed:

1. Push the code to the GitHub repository `AnanyaShukla29/TechNova2027`.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Keep the default settings: Framework Preset **Other**, with no build command and no output directory, because the HTML files are in the root folder.
4. Click **Deploy**.

Vercel redeploys the site automatically every time new commits are pushed to the `main` branch.

## How the code is organised

**One stylesheet, one script.** Every page links the same `css/style.css` and `js/main.js`, so the whole site looks and behaves the same way.

**Shared header and footer.** The navigation bar and footer are not copied into each HTML file. `main.js` builds them from one list:

```js
const PAGES = [
  { href: 'index.html', label: 'Home', icon: 'fa-house' },
  { href: 'about.html', label: 'About', icon: 'fa-circle-info' },
  // ...
];
```

Adding a page to this list adds it to the menu on every page.

**One place for event details.** Dates, venue, organiser and email are stored in a single object at the top of `main.js`:

```js
const EVENT = {
  name: 'TechNova 2027',
  start: new Date('2027-03-12T09:00:00+05:30'),
  end: new Date('2027-03-14T21:00:00+05:30'),
  regClose: new Date('2027-03-01T23:59:00+05:30'),
  // venue, org, club, email ...
};
```

The countdowns, the "days left" labels, the calendar file and the registration ticket all read from this object.

**Small modules.** `main.js` is split into self-contained blocks: theme, navbar, reveal, counters, countdowns, typing, particles, tabs, filters, FAQ, gallery, registration, contact form and so on. Each block first checks whether its element exists on the current page and stops if it doesn't, so one script works safely on all 11 pages.

**Theming.** All colours are CSS variables in `:root`. The light theme overrides them under `[data-theme="light"]`. A one-line script in each page's `<head>` applies the saved theme before the page is drawn, so the page never flashes in the wrong theme.

## Registration form and validation

All checks run in the browser while the user types, and again when the form is submitted.

| Field | Rule |
|---|---|
| Full name | Required, at least 3 characters, letters only (spaces, `.`, `'` and `-` allowed) |
| Email | Required, must be a valid address (e.g. `name@college.edu`) |
| Phone | Required, valid 10-digit Indian mobile number starting with 6–9 |
| Date of birth | Required, participant must be 16–35 years old |
| College | Required |
| Year of study | Required |
| Event | Required (9 events) |
| Team size | Required, allowed sizes depend on the event (see below) |
| Gender | One option must be selected |
| Guidelines | The checkbox must be ticked |

**Team size by event**

| Event | Team size |
|---|---|
| HackNova 36 (Hackathon) | 2–4 |
| CodeWars (Competitive Coding) | Solo |
| RoboWars | 2–5 |
| Ideathon: Shark Tank Edition | 2–4 |
| UI/UX Design Sprint | Solo |
| Mind Matrix Tech Quiz | 2 |
| Gaming Arena | 1–5 |
| Lens & Light Photography | Solo |
| GenAI & LLM Apps Workshop | Solo |

Other behaviour:

- A **progress bar** shows how much of the form is filled in correctly.
- If you arrive from the Events page with a link such as `register.html?event=hackathon`, that event is **selected for you**.
- After the registration deadline (1 March 2027, 11:59 PM), the form is **disabled automatically** and a "registrations closed" note is shown.
- On success, a **confirmation ticket** appears with a registration ID such as `TN27-AB12CD`, along with confetti.
- All user input shown on the ticket is escaped, so text typed into the form can't inject HTML into the page.

## Data storage

There is no server, so data is kept in the visitor's own browser using `localStorage`:

| Key | What is stored |
|---|---|
| `tn-theme` | The chosen theme, `dark` or `light` |
| `tn-registrations` | A list of registrations made on this device (ID, name, email, event, team, college and time) |

To see saved registrations, open the browser's developer tools (F12) and go to **Application → Local Storage**, or run this in the Console:

```js
JSON.parse(localStorage.getItem('tn-registrations'))
```

## Customising the website

| To change… | Edit |
|---|---|
| Event dates, venue, email or registration deadline | The `EVENT` object at the top of `js/main.js` |
| Menu items | The `PAGES` array in `js/main.js` |
| Colours and theme | The CSS variables in `:root` in `css/style.css` |
| Events in the registration form | The `<option>` list in `register.html` and the `TEAM` object in `js/main.js` |
| Gallery photos | Add the image to `images/` and a `<figure class="g-item">` block in `gallery.html` |
| FAQ questions | Copy an existing `.faq-item` block in `faq.html` |

## Accessibility and responsiveness

- Breakpoints at **1280, 1180, 960 and 680 px**; on small screens the menu becomes a hamburger menu.
- Every content image has `alt` text. On the Home page, the decorative particle background and scrolling banner are hidden from screen readers with `aria-hidden`.
- The FAQ questions are real buttons, and gallery photos can be opened with Enter. In the lightbox, the arrow keys move between photos and Esc closes it. Esc also closes the mobile menu and the registration pop-up.
- Users who turn on **"reduce motion"** in their system settings get the site with animations and transitions switched off, and no particle background.
- A print stylesheet removes the navigation, footer and background effects, and prints all three days of the timetable.
- On phones, the timetable turns into stacked cards instead of a wide table.

## Testing

| Test | Result |
|---|---|
| Link and file check: 99 local links, images, stylesheets and scripts across all pages | Pass, none broken |
| Page load in Microsoft Edge: shared header and footer generated on each page | Pass |
| Registration form: team-size options built correctly from the selected event | Pass |
| HTML check: mobile viewport tag on all 11 pages, no duplicate element IDs | Pass |
| Live site: all 11 pages, `style.css`, `main.js` and images return HTTP 200 on Vercel | Pass |
| Live files are identical to the repository code (ignoring line endings) | Pass |

## Known limitations

- Registrations are saved only in the browser where they were made, so organisers can't see them in one place. A backend or a form service would be needed for real registrations, but that is outside this frontend-only project.
- The contact form only checks the fields and shows a confirmation. It does not send an email.
- Four pages (Home, About, Events, Speakers) also load Font Awesome from a CDN, so those icons need an internet connection.

## Credits

- Photos: [Unsplash](https://unsplash.com) (free licence)
- Icons: [Font Awesome](https://fontawesome.com) Free
- Fonts: [Google Fonts](https://fonts.google.com): Poppins and Space Grotesk
- Hosting: [Vercel](https://vercel.com)

## Author

**Ananya Shukla**, B.Tech CSE (First Year), Graphic Era (Deemed to be University), Dehradun
