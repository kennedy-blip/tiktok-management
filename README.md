# TikTokGrow

A static creator-planning workspace built with Python 3.11, Jinja2, HTML, CSS and vanilla JavaScript. The migration removes the React/Vite build pipeline while retaining onboarding, the creator dashboard, content planning, trend tracking, hook templates and a practical growth guide.

## Build

```bash
python -m pip install -r requirements.txt
python build.py
```

The generated site is written to `dist/`. Preview with `python -m http.server 8000 --directory dist`.

## Render

Build command: `python -m pip install -r requirements.txt && python build.py`

Publish directory: `dist`

The included `render.yaml` declares these settings for a Render Static Site.

## Data and integration limits

Username, content plans and tracked trends are stored in browser local storage. The onboarding flow does not authenticate with TikTok or retrieve profile data. Dashboard metrics are sample values, not live analytics. Trend entries are user-managed; no live trend feed, publishing automation or TikTok API integration is claimed. This is an independent project and is not affiliated with TikTok.
