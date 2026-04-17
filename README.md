# BrightPath Math Academy

A polished MVP for a math tutoring business focused on K-5 learners.

## What this first version includes

- A branded landing page for the tutoring business
- Parent/student account creation
- Secure sign-in with hashed passwords
- Session-based access to a private dashboard
- SQLite-backed user storage

## Future roadmap

- SAT math offering
- Additional tutors
- Online scheduling
- National expansion

## Run it

```bash
cd /Users/20263900/Documents/Codex/2026-04-17-can-you-build-me-an-app
node server.js
```

Then open `http://127.0.0.1:3000`.

## Enable the AI assistant

Create a local env file before starting the server:

```bash
cat > .env.local <<'EOF'
OPENAI_API_KEY=your-key-here
OPENAI_MODEL=gpt-4.1
WHATSAPP_NUMBER=15551234567
EOF

node server.js
```

That enables the live AI assistant and turns on WhatsApp contact links.

## Move It To Another Computer

The project is now set up so secrets stay local:

- `.env.local` contains your real local secrets and should stay private
- `.env.example` shows what values a new computer needs
- local SQLite database files inside `data/` are ignored so you do not accidentally upload private test data

### On your Windows PC

1. Copy or clone the project folder.
2. Create a `.env.local` file in the project root.
3. Use `.env.example` as the template.
4. Add your real `OPENAI_API_KEY`.
5. Add your real `WHATSAPP_NUMBER` if you want WhatsApp contact enabled.
6. Run:

```bash
node server.js
```

### If you want to use GitHub

This folder is ready for that workflow, but this Mac still needs Apple Command Line Tools before `git init`, commits, and pushes will work locally.
