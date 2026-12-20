# JamPad

*Find your players. Lock in the set.*

An after-hours, dark-studio musician-to-band gig & audition platform built with Django, Tailwind CSS, and PostgreSQL. Musicians browse open chairs by instrument and genre, send audition notes, and track application status; band admins post gig openings, review applicants, and manage their roster from one quiet workspace.

---

## Features

- **Live Stage Preview Landing (`/`):** Displays active open gigs directly from the database before sign-in.
- **Role-Based Flows:** Dedicated experiences for **Musicians** (search, filter by genre/instrument, apply via modal sheet, track & withdraw applications) and **Band Admins** (post/edit/pause/delete listings, review incoming auditions, accept or reject applicants).
- **Dark-Studio UI System:** Matte Graphite (`#0C0D10`) and Elevated Charcoal (`#14161A`) surfaces, Studio Amber (`#F5A524`) primary accents, centered Smoked Liquid Glass floating navigation dock, tactile pill selectors, native `<dialog>` modals, and WCAG-verified ink hierarchy (documented in [`DESIGN.md`](DESIGN.md)).
- **Profile Management:** Inline profile editing with instrument/genre selectors, custom tags, and public profile dossiers.
- **Password Reset Flow:** Tokenized email reset workflow with dark-studio transactional email template.

---

## Tech Stack

- **Backend:** Django 4.2 (Python), Django REST Framework
- **Database:** PostgreSQL (Supabase in production) / SQLite (local development)
- **Frontend:** Tailwind CSS v3 + custom JamPad Studio design tokens (`static/css/input.css`)
- **Hosting & Static Assets:** Render + Gunicorn + WhiteNoise

---

## Team Members

| Name | Role | Email |
|------|------|-------|
| Zydric Abel | Lead Developer | zydric.abel@cit.edu |
| Zander Aligato | Backend Developer | zander.aligato@cit.edu |
| Treasure Louise Abadinas | Frontend Developer | treasurelouise.abadinas@cit.edu |

---

## Local Development Setup

### 1. Clone and Create a Virtual Environment

```bash
git clone git@github.com:zydric/jampad.git
cd jampad

python3 -m venv venv
source venv/bin/activate        # macOS / Linux
# venv\Scripts\activate         # Windows
```

### 2. Install Python & Frontend Dependencies

```bash
pip install -r requirements.txt
npm install
```

### 3. Configure Environment & Database

Copy `.env.example` to `.env` and set `DATABASE_URL` if using PostgreSQL (otherwise Django defaults to local `db.sqlite3`):

```bash
python manage.py migrate
python manage.py seed_listings   # Optional: seed sample bands, gigs, and a musician account
```

### 4. Build Tailwind CSS & Run the Server

```bash
npm run build:css
python manage.py runserver
# Visit http://127.0.0.1:8000/
```

---

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for branching conventions, commit standards, and workflow guidelines.

## License

Originally developed as academic coursework (CSIT327) and overhauled into **JamPad**.
