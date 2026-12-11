# Interview AI

Interview AI helps candidates prepare for a specific role. Upload a PDF resume, add a job description and optional career narrative, and get a tailored interview plan with role-fit insights. You can revisit saved plans and generate a downloadable, ATS-friendly resume tailored to the role.

## Features

- Account registration, login, and logout
- PDF resume upload (up to 3 MB)
- AI-generated match score and skill-gap analysis
- Technical and behavioral interview questions with intent and sample answers
- A day-by-day preparation roadmap
- Saved interview plans for each account
- Downloadable, role-tailored PDF resumes

## How it works

The user uploads a resume and role details through the React application. The backend validates the request, extracts text from the PDF, sends the candidate and job information to Google GenAI, and stores the generated report in MongoDB.

1. **Create an account or sign in** to start a private interview preparation workspace.
2. **Enter the target role** by adding the job description and optional career narrative.
3. **Upload a resume** in PDF format, up to 3 MB.
4. **Generate a report** with a role match score, skill gaps, technical questions, behavioral questions, and a day-by-day plan.
5. **Review and save reports** under the signed-in account.
6. **Download a tailored resume** generated as a polished, ATS-friendly PDF.

### Application screenshots

| Login | Registration |
| --- | --- |
| ![Interview AI login screen](./Frontend/public/login.png) | ![Interview AI registration screen](./Frontend/public/register.png) |

| Report builder and saved plans | Interview preparation report |
| --- | --- |
| ![Interview AI report builder](./Frontend/public/home.png) | ![Interview AI interview report](./Frontend/public/interview-report.png) |

## Technology

| Area | Stack |
| --- | --- |
| Frontend | React, Vite, React Router, Sass |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| AI | Google GenAI |
| PDF processing | `pdf-parse`, Puppeteer |
| Authentication | JSON Web Tokens in cookies, bcrypt |

## Project structure

```text
.
├── Backend/
│   ├── src/
│   │   ├── config/          # Database connection
│   │   ├── controllers/     # Authentication and interview handlers
│   │   ├── middlewares/     # Authentication and PDF upload
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # Express API routes
│   │   └── services/        # AI generation
│   └── .env.sample
└── Frontend/
    └── src/
        ├── features/
        │   ├── auth/
        │   └── interview/
        └── ...
```

## Requirements

- Node.js `20.19+` or `22.12+`
- npm
- A MongoDB instance (local or hosted)
- A Google GenAI API key

## Run locally

### 1. Configure the backend

From the repository root, install the backend dependencies and create a local environment file:

```powershell
cd Backend
npm install
Copy-Item .env.sample .env
```

Fill in the values in `Backend/.env`:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/interview-ai
JWT_SECRET=replace-with-a-long-random-secret
GOOGLE_GENAI_API_KEY=your-google-genai-api-key
```

Start the API:

```powershell
npm start
```

The backend listens on port `5000` by default. It connects to MongoDB using `MONGO_URI`.

### 2. Configure and run the frontend

Open another terminal from the repository root:

```powershell
cd Frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (by default, <http://localhost:5173>).

The frontend currently sends API requests to `http://localhost:5000`, and the backend allows the Vite development origin `http://localhost:5173`. If you change either address or port, update the frontend API clients and the backend CORS origin to match.

## API overview

All endpoints are served from `http://localhost:5000`. Protected endpoints require the authentication cookie created when a user registers or logs in.

| Method | Path | Description | Access |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Create an account | Public |
| `POST` | `/api/auth/login` | Sign in | Public |
| `GET` | `/api/auth/logout` | Sign out and clear the session cookie | Public |
| `GET` | `/api/auth/get-me` | Get the current user | Authenticated |
| `POST` | `/api/interview` | Generate a report; send `resume` as a PDF multipart file with `jobDescription` and optional `selfDescription` | Authenticated |
| `GET` | `/api/interview` | List the current user's reports | Authenticated |
| `GET` | `/api/interview/report/:interviewId` | Get one report | Authenticated |
| `POST` | `/api/interview/resume/pdf/:interviewReportId` | Generate and download a tailored resume PDF | Authenticated |

## Available scripts

Run these commands from the corresponding project directory:

| Directory | Command | Description |
| --- | --- | --- |
| `Backend` | `npm start` | Start the API with Nodemon |
| `Frontend` | `npm run dev` | Start the Vite development server |
| `Frontend` | `npm run build` | Create a production frontend build |
| `Frontend` | `npm run preview` | Preview the production build locally |
| `Frontend` | `npm run lint` | Run ESLint |

## Privacy and configuration

Resume PDFs are processed by the backend to extract their text. The extracted resume text and the provided job description and career narrative are sent to Google GenAI to generate interview content. Interview reports, including the extracted resume text, are stored in MongoDB.

Keep API keys and other secrets in `Backend/.env`; do not commit them. The backend `.gitignore` excludes `.env`.
