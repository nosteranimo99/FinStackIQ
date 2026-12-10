# FinStack IQ

Ready-to-teach, AI-powered personal finance for high school.

Personal finance is becoming a graduation requirement in 30 states. In California it starts with the Class of 2031, and schools begin offering the AB 2927 course in 2027–28. Most teachers assigned to the course have no finance training. FinStack IQ gives them a course they can teach tomorrow, where students learn by making real money decisions and seeing the consequences.

This repository is the **preview build** shown on introductory calls with teachers ahead of the free beta, which opens for teacher testing in early January 2027. Feedback gathering begins in January, once teachers are testing with their students.

- Users: high school students and their teachers.
- Customers: school districts, starting in California.
- Price: teachers start free; districts pay $25 per student for a yearly license that unlocks the full platform.

## What is in the preview

| Route | What it shows |
| --- | --- |
| `/` | The preview page: the mandate, how a lesson runs, the 13 subjects, who it is for, pricing, proof, roadmap. The example scenario from finstackiq.com is playable in the hero. |
| `/teacher` | Teacher workspace. **Dashboard** for the sample class (Period 3 · Personal Finance, six students, matching the sample on finstackiq.com): needs attention, scenarios done, average decision score, active today, per-student detail with topics to work on, recent decisions, a suggested next step and "Note a nudge". **Course**: the 13 lessons with assign toggles. **Classes**: create a class and get a code. **Beta**: what is free and what the district license adds. |
| `/teacher/lessons/[id]` | A ready-to-teach lesson plan: objective, the key idea in plain words, the 45-minute flow, discussion prompts, exit ticket, answer key, the standard it covers. `/preview` under it plays the lesson without saving anything. |
| `/student` | Join a class with a code (the sample class is `FSIQ11`), see what is assigned, decision score, topics covered. |
| `/student/play/[id]` | The scenario player: decide, see the consequence, answer the coach's follow-up question, reflect. |
| `/district` | The customer view for a sample district: free teachers becoming a pipeline, licensed seats, a $25-per-student calculator, 13-of-13 coverage, the mandate timeline, and a license request form. |
| `/tour` | A six-stop guided tour, plus "Load preview data", which puts you in the sample class as a student seven lessons in. |

## Unified dashboard (`/dashboard`)

One FinStack IQ dashboard for teachers and students, in the Dr. Dapper design system (light theme, Bricolage Grotesque, Public Sans, IBM Plex Mono). A "View as" switcher moves between **Teacher** and **Student**; **Principal** and **District** are shown as coming soon.

| Route | What it is |
| --- | --- |
| `/dashboard/teacher` | Today: the day's lesson with the 60-minute segment bar, Start lesson (opens practice for students), this week, class progress by module, students who need you. |
| `/dashboard/teacher/calendar` | Course calendar ported from Dr. Dapper, Banking and Budgeting only: 13 school days, Nov 19 to Dec 14, holidays blocked, "Skip date" shifts the rest of the course. Get Hired is a separate bonus feature, not on the calendar. |
| `/dashboard/teacher/lessons/[id]` | Lesson prep: 3-minute prep video with captions and transcript, what students will learn, talking points, class questions, materials and sources, team task, and a collapsible answer key. |
| `/dashboard/teacher/course`, `/progress`, `/assessments`, `/resources`, `/get-hired` | Course map, class progress bars and roster, pre/post tests, all prep videos and free resources, and the Get Hired bonus class with the internship dashboard (School view). |
| `/dashboard/student` | Today, My Stack (Banking and Budgeting open, the other 11 of 13 modules locked), lessons with student videos and knowledge checks, Money Tools (Stack First paycheck split), Me (badges). Get Hired (lessons, mock interview, internship job board) is linked from Today. |

Content comes from the FinStack IQ slice export: `src/lib/dash/slice.json` (Banking, Budgeting and Get Hired lessons, tests, sources, demo roster) and the videos in `public/media`. The internship dashboard is the uploaded HTML, served from `public/get-hired/index.html` and embedded in an iframe. Dashboard progress is saved in this browser under `finstackiq:dashboard:v1`.

## The course

Thirteen lessons, one per subject in California Education Code 51284.5. Every lesson is the same 45-minute shape: warm-up → the decision → the consequence and the coach → discussion → reflection and exit ticket.

1. Banking · The fee you didn't see
2. Budgeting · First apartment math
3. Employment and income · The paycheck that shrank
4. Credit · The minimum payment
5. Loans · The $40,000 question
6. Insurance · Fender bender
7. Taxes · W-4 day
8. Investing and building wealth · $50 a month at 17
9. Consumer protection · The $35-an-hour DM
10. Paying for college and career training · Four paths after 12th grade
11. Money psychology · The payday feeling
12. Charitable giving · The team fundraiser
13. Other relevant topics (renting, buying, digital finance, predatory lending) · The $300 "easy money" loan

Each choice has a consequence written with real numbers, a line from the coach and a decision score (Risky under 50, Solid 50–79, Strong 80+). The coach then asks one follow-up question with three ways to answer. Content lives in `src/lib/course.ts`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Zustand. No backend: everything is stored in the browser under the key `finstackiq:v1`.

## What is real and what is sample

Real: the lessons and their numbers, the lesson flow, the dashboard logic (statuses and scores), the pricing and the timeline.

Sample: every student, teacher, school and district name, the outcome figures on the district view, and the coach's replies, which follow a script in this preview. The beta coach is AI-powered.

## Design

Three colors only: deep purple for surfaces, teal for action and signal, off-white for type. Everything else is a tint, shade or opacity of one of those. Type is Playfair Display for display and Outfit for the interface. Tokens and utilities are in `src/app/globals.css`.

## Roadmap

- Now: high-level preview on introductory calls with teachers.
- Early January 2027: free FinStack IQ beta opens for teacher testing. Feedback collection begins once teachers are testing.
- Spring 2027: district licenses at $25 per student per year.
- Before the 2027–28 school year: Money Muvz, the interactive game, is developed and introduced in California.
- 2027–28: California high schools begin offering the course.
- Summer 2027 and beyond: FinStack IQ Plus, a paid internship program for juniors and seniors in San Francisco and Oakland (summer pilot of 100 students, then fall and spring internships for 200).
