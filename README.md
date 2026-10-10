<div align="center">

<h1>Neurify</h1>

<p><b>Learn. Track. Master.</b></p>

<p><i>An AI-powered learning platform that turns a topic into a complete, structured course in seconds</i></p>

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Drizzle_ORM-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)
![Groq](https://img.shields.io/badge/AI-Groq-F55036?style=for-the-badge)

**Describe what you want to learn. Neurify designs the syllabus, writes every lesson, creates a cover image,<br>and tracks your progress chapter by chapter.**

[Features](#features) · [How It Works](#how-it-works) · [Architecture](#architecture) · [Getting Started](#getting-started) · [API](#api-reference) · [Roadmap](#roadmap)

</div>

---

## Overview

**Neurify** is a full-stack AI learning platform built with the Next.js App Router. Instead of browsing for courses, you describe one: a name, a short description, the number of chapters, a difficulty level and some categories. Neurify does the rest.

1. **Design.** A large language model on **Groq** drafts the full course outline: title, description, level, chapters, durations and the topics inside each chapter.
2. **Illustrate.** The model also writes an image prompt, which is sent to an image-generation API to create a unique banner for the course.
3. **Write.** When you are happy with the outline, Neurify generates lesson content for **every chapter in parallel** and stores it as rich HTML.
4. **Learn.** Enroll in the course, read chapter by chapter in a focused reader, and mark chapters complete. Your progress is saved to your account.

Authentication, user profiles and route protection are handled by **Clerk**. All data lives in **PostgreSQL**, accessed through **Drizzle ORM**.

## Features

| Feature | How it works |
|---|---|
| **AI course designer** | A short form (name, description, chapters, difficulty, categories) is sent to Groq's `openai/gpt-oss-120b` model, which returns a structured JSON course layout. |
| **AI-generated banners** | The model writes a banner prompt for each course, which is turned into a cover image by an SDXL image-generation API. |
| **Parallel lesson generation** | Content for every chapter is requested at the same time with `Promise.all`, so a multi-chapter course is written in roughly the time of one chapter. |
| **Visual course outline** | Before generating content, you review the course on a timeline view showing each chapter, its duration and its numbered topics. |
| **One-click enrollment** | Enroll in any generated course. Duplicate enrollments are detected and prevented on the server. |
| **Focused course reader** | A dark, distraction-free reader with a collapsible chapter sidebar and rich HTML lessons for each topic. |
| **Progress tracking** | "Mark as Completed" saves the chapter to your enrollment record. Completed chapters stay marked across sessions. |
| **Secure authentication** | Clerk provides sign-in, sign-up and a full profile page. A middleware proxy protects every route except the landing and auth pages. |
| **Automatic user sync** | On first login, the signed-in Clerk user is saved to the database, and the existing record is reused on later visits. |
| **Personal workspace** | A dashboard with a sidebar, a "Continue Learning" list of enrolled courses, and all the courses you have created. |

## How It Works

### User journey

```mermaid
flowchart TD
    A([Landing page]) --> B["Sign in with Clerk"]
    B --> C["Workspace dashboard"]
    C -->|Create Course| D["Fill in course form"]
    D --> E["AI generates outline<br/>and banner image"]
    E --> F["Review chapter timeline"]
    F -->|Generate Content| G["AI writes every chapter"]
    G --> H["Enroll in course"]
    H --> I["Course reader"]
    I -->|Mark as Completed| J["Progress saved"]
    J --> I
    C -->|Continue Learning| I
```

### Creating a course, step by step

```mermaid
sequenceDiagram
    actor U as Learner
    participant UI as Next.js client
    participant API as API routes
    participant LLM as Groq LLM
    participant IMG as Image API
    participant DB as PostgreSQL

    U->>UI: Submit course form
    UI->>API: POST /api/generate-course
    API->>LLM: Prompt + form details
    LLM-->>API: Course layout JSON
    API->>IMG: Banner image prompt
    IMG-->>API: Generated image
    API->>DB: Insert course (layout + image)
    API-->>UI: New course id
    UI->>U: Show chapter timeline

    U->>UI: Click "Generate Content"
    UI->>API: POST /api/generate-course-content
    par One request per chapter
        API->>LLM: Chapter 1 topics
        API->>LLM: Chapter 2 topics
        API->>LLM: Chapter N topics
    end
    LLM-->>API: HTML lessons as JSON
    API->>DB: Save course content
    API-->>UI: Content ready
```

## Architecture

```mermaid
flowchart TB
    Client["<b>Browser</b><br/>React 19 + Tailwind CSS<br/>Landing · Workspace<br/>Course builder · Reader"]
    Proxy{{"proxy.js<br/>route protection"}}
    Clerk["Clerk<br/>authentication"]
    Server["<b>Next.js API routes</b><br/>/api/user<br/>/api/course<br/>/api/enroll-course<br/>/api/generate-course<br/>/api/generate-course-content"]
    Groq["Groq LLM<br/>gpt-oss-120b"]
    Image["Image generation API<br/>SDXL"]
    DB[("PostgreSQL<br/>via Drizzle ORM")]

    Client -->|axios requests| Proxy
    Proxy <-.->|session check| Clerk
    Proxy --> Server
    Server -->|outlines and lessons| Groq
    Server -->|banner images| Image
    Server -->|users, courses, progress| DB
```

**Key design decisions**

- **Server-side AI calls.** Every call to Groq and the image API happens inside Next.js API routes, so API keys never reach the browser.
- **Two-phase generation.** The outline is generated first and reviewed before the much larger lesson content is written. This keeps the first response fast and saves tokens on courses the user abandons.
- **Parallel content generation.** Each chapter is an independent LLM request, fired concurrently and gathered with `Promise.all`.
- **Global state via React Context.** The signed-in user's details and the selected chapter are shared through two lightweight contexts instead of being passed down through props.

## Database Design

```mermaid
erDiagram
    users ||--o{ courses : "creates"
    courses ||--o{ enroll_courses : "has"

    users {
        integer id PK
        varchar name
        varchar email UK
        varchar subscriptionId
    }
    courses {
        integer id PK
        text cid "public course id (UUID)"
        text userEmail FK
        text title
        text description
        integer chapters
        boolean includeVideo
        text difficulty
        text categories
        varchar imageURL
        jsonb courseJson "AI-generated outline"
        json courseContent "AI-generated lessons"
        text createdAt
    }
    enroll_courses {
        serial id PK
        text course_id FK
        text user_email
        json completedChapters "array of chapter indexes"
    }
```

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 4, Radix UI, Lucide icons |
| Authentication | Clerk (`@clerk/nextjs`) |
| Database | PostgreSQL with Drizzle ORM and `drizzle-kit` migrations |
| AI: text | Groq SDK, model `openai/gpt-oss-120b` |
| AI: images | AIGuruLab image API (SDXL) |
| HTTP client | Axios |

## Project Structure

```
Neurify/
├── app/
│   ├── page.js                      # Public landing page
│   ├── layout.js                    # Root layout: ClerkProvider + app context
│   ├── (auth)/
│   │   ├── sign-in/                 # Clerk sign-in page
│   │   └── sign-up/                 # Clerk sign-up page
│   ├── workspace/
│   │   ├── page.jsx                 # Dashboard: welcome, enrolled and created courses
│   │   ├── components/              # Sidebar, header, course cards, create-course modal
│   │   ├── course-edit/[course_id]/ # Review the AI outline and generate content
│   │   ├── view-course/[course_id]/ # Course overview for enrolled learners
│   │   └── profile/                 # Clerk user profile
│   ├── course/
│   │   ├── [course_id]/             # Course reader
│   │   └── _components/             # Chapter sidebar and chapter content
│   └── api/
│       ├── user/                    # Sync Clerk user to the database
│       ├── generate-course/         # AI outline + banner image
│       ├── generate-course-content/ # AI lessons for every chapter
│       ├── course/                  # Fetch one course or all of a user's courses
│       └── enroll-course/           # Enroll, list enrollments, save progress
├── config/
│   ├── db.jsx                       # Drizzle + PostgreSQL connection
│   ├── schema.js                    # users table
│   └── courseSchema.js              # courses and enroll_courses tables
├── context/                         # React contexts: user details, selected chapter
├── provider.jsx                     # Syncs the user and provides app-wide context
├── proxy.js                         # Clerk middleware protecting private routes
├── drizzle.config.js                # Drizzle Kit configuration
└── package.json
```

## Getting Started

### Prerequisites

- **Node.js 20+** and npm
- A **PostgreSQL** database (local, or hosted on a service such as Neon or Supabase)
- A **Clerk** application: [clerk.com](https://clerk.com)
- A **Groq** API key: [console.groq.com](https://console.groq.com)
- An **AIGuruLab** API key for banner images: [aigurulab.tech](https://aigurulab.tech)

### 1. Clone and install

```bash
git clone https://github.com/Ashwin-Laad/Neurify-Learn.-Track.-Master..git neurify
cd neurify
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/neurify

# Clerk authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# AI services
GROQ_API_KEY=gsk_...
IMAGE_API_KEY=your-aigurulab-key
```

> `drizzle-kit` reads variables through `dotenv`, which loads `.env` by default. Either name the file `.env`, or copy `DATABASE_URL` into a `.env` file as well.

### 3. Create the database tables

```bash
npx drizzle-kit push
```

This creates the `users`, `courses` and `enroll_courses` tables from the schema in `config/`.

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), sign up, and click **Create Course** in your workspace.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run the linter |

## API Reference

All routes except the landing page and auth pages require a signed-in Clerk session.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/user` | Save the signed-in user to the database, or return the existing record. |
| `POST` | `/api/generate-course` | Generate a course outline and banner image from the form data, then save the course. |
| `POST` | `/api/generate-course-content` | Generate HTML lessons for every chapter in parallel and save them to the course. |
| `GET` | `/api/course` | List all courses created by the current user. |
| `GET` | `/api/course?course_id=<cid>` | Get a single course by its public id. |
| `POST` | `/api/enroll-course` | Enroll the current user in a course (duplicates are ignored). |
| `GET` | `/api/enroll-course` | List the current user's enrolled courses. |
| `GET` | `/api/enroll-course?course_id=<cid>` | Get one enrolled course along with its progress. |
| `PUT` | `/api/enroll-course` | Save the list of completed chapters for a course. |

## Deployment

Neurify deploys to **Vercel** with no extra configuration:

1. Push the repository to GitHub and import it into Vercel.
2. Add every variable from `.env.local` in **Project Settings → Environment Variables**.
3. Add your Vercel domain to the allowed origins in the Clerk dashboard.

## Contributing

Contributions, issues and suggestions are welcome.

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push and open a Pull Request

## Author

**Ashwin Laad**: [@Ashwin-Laad](https://github.com/Ashwin-Laad)



---

<sub>Built to explore full-stack development with Next.js, generative AI and modern authentication.</sub>
