# ClinicFinder

A mobile-friendly Next.js clinic directory for Chennai. It includes six local clinic cards, live open/closed status, weekly timings, Google Maps directions, phone links, search, specialty filters, Tamil/English language switching, and dark/light themes.

## Requirements

- Windows, macOS, or Linux
- Node.js 20 or newer
- npm 10 or newer

Check the installed versions:

```bash
node --version
npm --version
```

## Setup on a New Computer

1. Extract or unzip the project folder.
2. Open PowerShell or Command Prompt in the project folder.
3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open http://localhost:3000 in a browser.

If port 3000 is already in use, Next.js may start on another port such as http://localhost:3001.

## Available Commands

```bash
npm run dev      # Start the local development server
npm run build    # Create a production build
npm run start    # Run the production build locally
npm run lint     # Check the source code
```

For a production build:

```bash
npm run build
npm run start
```

## Project Structure

```text
clinic-finder/
├── public/
├── src/
│   ├── app/
│   │   ├── layout.js       # Shared page layout and metadata
│   │   ├── page.js         # Main page, search, filters and language
│   │   └── globals.css     # Responsive and theme styles
│   ├── components/
│   │   └── ClinicCard.js   # Reusable clinic card component
│   └── data/
│       └── clinics.js      # Clinic names, timings and addresses
├── package.json
├── package-lock.json
└── README.md
```

## Updating Clinic Data

Edit `src/data/clinics.js` to change clinic names, doctors, specialties, addresses, phone numbers, Google Maps links, or opening hours.

Each weekday uses JavaScript day numbers:

- `0` - Sunday
- `1` - Monday
- `2` - Tuesday
- `3` - Wednesday
- `4` - Thursday
- `5` - Friday
- `6` - Saturday

Use 24-hour time values, for example `["09:00", "18:30"]`. Use `null` for a closed day.

## ZIP Package

Do not include these folders before zipping:

```text
node_modules/
.next/
out/
```

`node_modules` and `.next` can be recreated automatically with `npm install` and `npm run dev` or `npm run build`.

Keep these files and folders:

- `src/`
- `public/`
- `package.json`
- `package-lock.json`
- `.gitignore`
- `README.md`

Optional: include `.git/` only if you want to preserve Git history. It is not required to run the app.
