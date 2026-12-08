# FinStack IQ (demo)

FinStack IQ connects 11th and 12th graders (16+) in San Francisco and Oakland to paid internships with local employers, gets them work-ready with decision-based money and workplace lessons, and verifies the experience they earn. This repo is the platform demo for the FinStack IQ Plus internship program: a Summer 2027 pilot for 100 students, then fall and spring internships for 200 students.

This is a **demo build**. Everything runs in the browser with seeded mock data: no real accounts, payments, employers or credentials. Employers, roles, pay and dates are illustrative.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

## Routes

| Route | What it is |
| --- | --- |
| `/` | Landing: students, employers, schools; 2027 program at a glance |
| `/students`, `/employers`, `/schools`, `/program` | Audience and program pages |
| `/apply` | Student application: eligibility (16+, grade 11–12, SF/Oakland), school, optional class code, interests, term |
| `/student` | Student dashboard: next step, applications, offer acceptance, work permit tracker, weekly timesheets, earnings, savings goal, evaluations, credentials |
| `/internships`, `/internships/[id]` | Paid roles with filters, explainable matching, paycheck estimate, required Work-Ready modules, apply |
| `/ready`, `/ready/[module]` | Work-Ready Stack: six decision-based modules (no quizzes). Finishing all six issues a Work-Ready Certificate |
| `/paycheck` | Paycheck calculator (gross to net, CA payroll deductions, savings plan) |
| `/employer` | Employer dashboard: applicant pipeline, timesheet approval, mid-point and final evaluations |
| `/teacher` | Free teacher dashboard: class codes, roster readiness, permits, placements (demo class `BAY27A`) |
| `/district` | District partner view with sample outcome data |
| `/verify` | Credential verification by code (sample: `FSIQ-7KQ2-M9XA`) |
| `/demo` | Demo tour: loads a student halfway through the Summer 2027 pilot |

## The core loop

Apply → finish required Work-Ready modules → apply to roles → employer moves you to interview and offer (play the employer at `/employer`) → accept → work permit steps → submit weekly hours (capped at the term's limit for minors) → supervisor approves → final evaluation → verified internship credential → anyone can check it at `/verify`.

## Code

- `src/lib/data.ts`: cohorts, employers, internships, schools.
- `src/lib/ready.ts`: Work-Ready modules (situations, choices, outcomes).
- `src/lib/store.ts`: Zustand store persisted to `localStorage` (`finstackiq:v2`). Swap the persist storage for an API to run a real pilot.
- `src/lib/seed.ts`: mock candidates, class roster, district numbers, demo save, sample credentials.
- `src/lib/payroll.ts`: simplified paycheck estimate (Social Security, Medicare, CA SDI, federal withholding estimate). A teaching tool, not tax advice.
