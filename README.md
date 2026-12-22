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

The health endpoint confirms that Express is responding. It does not validate the database or the model. The current server mounts authentication. The consultation and insurance modules are separate and need route wiring and additional dependencies before use. Their AI handlers require a server-side GEMINI_API_KEY. Do not send private records or insurance documents.

## Development boundary

Run on an isolated development machine. The legacy server serves files from the repository root. Review static file exposure, CORS and authentication before considering deployment. Do not expose this development setup to the internet.
