# FirstContact

A healthcare workflow prototype. Use synthetic data only. Clinical safety, policy coverage and payment security have not been independently validated.

## Start the Express backend

Install Node.js and a local MongoDB instance. From PowerShell run

```powershell
git clone https://github.com/AYUSHPALLAV1/FIRSTCONTACT--COMPLETE-MEDICAL-SOLUTION.git
cd FIRSTCONTACT--COMPLETE-MEDICAL-SOLUTION
npm install
Copy-Item .env.example .env
```

Set MONGO_URI to your development database, set a unique JWT_SECRET and use PORT=5000. Never commit .env. Start MongoDB, then run `node server.js`. Check `Invoke-RestMethod http://127.0.0.1:5000/api/health` from a second terminal.

Open http://127.0.0.1:5000/ to register a synthetic patient, sign in and retrieve the authenticated profile. The static site uses the same server as the API. Only the public and assets folders are served. The development server waits for MongoDB before listening.

## Optional AI modules

Use Node 22. From the repository root run

```powershell
npm install --no-save multer@2 pdf-parse@1.1.1 @google/generative-ai@0.24.1
$env:ENABLE_AI_ROUTES = "1"
node server.js
```

Without a key, the two AI-only endpoints return HTTP 503 after authentication. To run a local check, use a disposable MongoDB database, leave GEMINI_API_KEY unset, then run `node scripts/check-auth.cjs` in a second terminal. The check creates a synthetic account.

Only enable GEMINI_API_KEY for authorized, synthetic demonstrations. Text from submitted documents may be sent to the provider. This is a prototype. Do not use real medical records or expose the development server on the internet.
