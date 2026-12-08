import type { ModuleId } from "./types";

// Work-Ready Stack: short, decision-first lessons a student finishes before an employer sees them.
// No quizzes. Each step is a real situation; every choice shows what would happen next.

export interface Choice {
  label: string;
  best?: boolean;
  outcome: string;
}

export interface Step {
  situation: string;
  prompt: string;
  choices: Choice[];
  takeaway: string;
}

export interface ReadyModule {
  id: ModuleId;
  title: string;
  minutes: number;
  why: string;
  steps: Step[];
}

export const MODULES: ReadyModule[] = [
  {
    id: "permit",
    title: "Work permits & your rights",
    minutes: 6,
    why: "In California, anyone under 18 needs a work permit from their school before the first shift.",
    steps: [
      {
        situation: "You got an offer from a clinic. Your start date is in two weeks and you're 16.",
        prompt: "What do you do first?",
        choices: [
          { label: "Ask the school's work permit office for the Statement of Intent form", best: true, outcome: "Right move. Your employer fills in part of it, a parent signs, and the school issues the permit. FinStack IQ tracks each step for you." },
          { label: "Just show up on day one. They'll sort it out", outcome: "Your employer can't legally put you on the schedule without a permit, so your start date slips and you lose a week of pay." },
          { label: "Ask the employer to pay you in cash until the permit comes", outcome: "Off-the-books pay means no record of your hours and no protection if something goes wrong. Say no politely." },
        ],
        takeaway: "Permit first, then the first shift. Start the paperwork the day you accept.",
      },
      {
        situation: "It's October. Your supervisor asks if you can work 6 hours this Wednesday after school.",
        prompt: "What do you say?",
        choices: [
          { label: "Sure, I want the extra money", outcome: "On a school day, 16 and 17 year olds in California are generally limited to 4 hours. Saying yes puts you and your employer out of compliance." },
          { label: "I can do 4 hours on a school day. Could I pick up the rest on Saturday?", best: true, outcome: "That keeps you within the limits and still gets you the hours. Supervisors respect people who know the rules." },
          { label: "Say yes, then call in sick", outcome: "That damages trust and doesn't solve the real problem." },
        ],
        takeaway: "School days: up to 4 hours. School weeks: up to 28. Summer: up to 8 a day and 48 a week. Check your permit for your exact limits.",
      },
      {
        situation: "Your first paycheck is $60 short. You worked 30 hours at $22.",
        prompt: "What's the best next step?",
        choices: [
          { label: "Let it go. It's awkward to bring up", outcome: "You earned that money. Small errors that go unreported tend to repeat." },
          { label: "Compare your timesheet to the pay stub, then email your supervisor with the numbers", best: true, outcome: "Clear, calm and backed by records. Your verified hours in FinStack IQ make this an easy fix." },
          { label: "Post about it on social media", outcome: "That can cost you the job and a reference, and still doesn't get you paid." },
        ],
        takeaway: "Keep your own record of hours. Your verified timesheets are your proof.",
      },
    ],
  },
  {
    id: "paycheck",
    title: "Your first paycheck",
    minutes: 7,
    why: "Gross pay isn't what lands in your account. Know where every dollar goes before payday.",
    steps: [
      {
        situation: "Your offer says $22/hour. You'll work 30 hours a week, paid every two weeks.",
        prompt: "Roughly what will your first paycheck be?",
        choices: [
          { label: "$1,320, the full amount", outcome: "That's your gross pay. Social Security, Medicare, State Disability Insurance and possibly income tax come out first." },
          { label: "About $1,100 to $1,200 after deductions", best: true, outcome: "Close. Payroll taxes take about 9%, and some federal income tax may be withheld. Open the paycheck calculator to see the breakdown." },
          { label: "About $700. Taxes take half", outcome: "Too low. At this income, most of what's withheld is payroll tax and you may get some income tax back when you file." },
        ],
        takeaway: "Net pay = gross pay minus withholding. Plan your budget on net, not gross.",
      },
      {
        situation: "On day one, HR hands you a W-4 form.",
        prompt: "What is it for?",
        choices: [
          { label: "It tells your employer how much federal income tax to withhold", best: true, outcome: "Yes. Fill it out honestly. If you expect to earn very little this year, ask a trusted adult about the exemption line." },
          { label: "It's a background check", outcome: "No. The W-4 is only about tax withholding." },
          { label: "It's optional, skip it", outcome: "Without one, your employer withholds as if you're single with no adjustments, which may be more than you need." },
        ],
        takeaway: "W-4 controls withholding. Your W-2 arrives in January and shows what you earned and what was withheld.",
      },
      {
        situation: "In January you get a W-2. Federal tax was withheld from your summer checks.",
        prompt: "What should you do?",
        choices: [
          { label: "Nothing. It's gone", outcome: "If you earned under the standard deduction, you can usually get federal income tax withholding back by filing a return." },
          { label: "File a tax return, free tools exist for this", best: true, outcome: "Many students get a refund. Ask your school about free tax help (VITA) sites in SF and Oakland." },
          { label: "Throw away the W-2", outcome: "Keep it. You need it to file and to prove your income later." },
        ],
        takeaway: "Withheld doesn't always mean lost. Filing can get it back.",
      },
    ],
  },
  {
    id: "banking",
    title: "Banking & direct deposit",
    minutes: 5,
    why: "Most employers pay by direct deposit. You need an account that doesn't eat your pay in fees.",
    steps: [
      {
        situation: "You need somewhere for your paycheck to go. You're 16.",
        prompt: "Which account makes the most sense?",
        choices: [
          { label: "A youth checking account at a credit union or bank, opened with a parent", best: true, outcome: "Low or no fees, a debit card, and direct deposit. Many credit unions have accounts built for teens." },
          { label: "A check-cashing store every payday", outcome: "Check cashing fees can take 1 to 5% of every check. Over a summer that's real money gone." },
          { label: "Have it deposited to a friend's account", outcome: "Your money, their control. Never route your pay through someone else." },
        ],
        takeaway: "Your paycheck deserves an account in your name with low fees.",
      },
      {
        situation: "Your account has a $5 monthly fee unless you keep $300 in it.",
        prompt: "What's your move?",
        choices: [
          { label: "Ignore it. $5 is small", outcome: "$60 a year for nothing. That's almost three hours of work." },
          { label: "Keep $300 parked as a buffer or switch to a no-fee account", best: true, outcome: "Either way the fee disappears and you keep your money working for you." },
          { label: "Close the account", outcome: "Then you're back to check cashing fees. Fix the fee, keep the account." },
        ],
        takeaway: "Read the fee schedule. Small monthly fees add up.",
      },
    ],
  },
  {
    id: "scams",
    title: "Spot job & payment scams",
    minutes: 6,
    why: "Teens looking for work are a top target for fake job offers and payment scams.",
    steps: [
      {
        situation: "A DM offers you a remote 'brand ambassador' job: $40/hour, no interview, start today.",
        prompt: "What do you notice?",
        choices: [
          { label: "Pay that's too high, no interview and urgency. That's three red flags", best: true, outcome: "Exactly. Real employers interview, and FinStack IQ only lists roles from verified employers." },
          { label: "Sounds great, reply with my address and bank info", outcome: "That's how identity theft starts. Never share bank info before a verified offer." },
          { label: "Ask them to send a contract first", outcome: "Better, but scammers send fake contracts too. Check if the employer is verified." },
        ],
        takeaway: "Too good to be true + rush + no interview = walk away.",
      },
      {
        situation: "A 'new employer' mails you a $900 check and asks you to send $500 back for 'equipment.'",
        prompt: "What do you do?",
        choices: [
          { label: "Deposit it and send the $500 once it shows in my account", outcome: "The check bounces days later and you owe the bank the full $900. Classic fake-check scam." },
          { label: "Don't deposit. Report it and tell a trusted adult", best: true, outcome: "Right. No real employer pays you so you can pay them back." },
          { label: "Deposit it but keep all the money", outcome: "The check is fake. You'll still owe the bank." },
        ],
        takeaway: "Any job that has you send money back is a scam.",
      },
    ],
  },
  {
    id: "workplace",
    title: "Show up like a pro",
    minutes: 6,
    why: "Supervisors care most about reliability, communication and asking good questions.",
    steps: [
      {
        situation: "BART is delayed. You'll be 20 minutes late for your shift.",
        prompt: "What do you do?",
        choices: [
          { label: "Message your supervisor now with your new arrival time", best: true, outcome: "Early, clear communication turns a problem into a non-issue." },
          { label: "Slip in quietly and hope nobody notices", outcome: "They notice. Silence reads as not caring." },
          { label: "Skip the shift since you're late anyway", outcome: "A no-show is much worse than being late. It can end an internship." },
        ],
        takeaway: "Late happens. Silent doesn't have to.",
      },
      {
        situation: "You've been given a task you don't understand. Everyone looks busy.",
        prompt: "What's the best move?",
        choices: [
          { label: "Guess and hope it's right", outcome: "Redoing work costs everyone more time than a quick question." },
          { label: "Write down what you understand, then ask one specific question", best: true, outcome: "That shows you tried first and respects their time." },
          { label: "Wait until someone checks on you", outcome: "Waiting looks like you're not engaged." },
        ],
        takeaway: "Try, then ask a specific question.",
      },
      {
        situation: "At your midpoint check-in, your supervisor says your reports need more detail.",
        prompt: "How do you respond?",
        choices: [
          { label: "Explain why you did it your way", outcome: "Defending yourself first makes it harder for people to give you feedback." },
          { label: "Thank them, ask for an example of a strong report, and try again", best: true, outcome: "That's what gets you a great final evaluation and a strong reference." },
          { label: "Say okay and change nothing", outcome: "The final evaluation will say the same thing." },
        ],
        takeaway: "Feedback is a shortcut. Ask for an example.",
      },
    ],
  },
  {
    id: "budget",
    title: "Plan your earnings",
    minutes: 6,
    why: "A summer internship can pay $3,000 or more. Decide where it goes before it's gone.",
    steps: [
      {
        situation: "Your first check lands: $1,180. Friends are planning a weekend trip.",
        prompt: "What's your plan?",
        choices: [
          { label: "Spend it. There'll be more checks", outcome: "There will, but only a few more. Summer pay ends in August." },
          { label: "Split it: save first, set a fun budget, cover what you owe", best: true, outcome: "Pay yourself first. A simple split keeps both your goals and your weekend." },
          { label: "Save every dollar, skip everything", outcome: "Strong discipline, but budgets that allow zero fun tend to break. Give yourself a little." },
        ],
        takeaway: "Pay yourself first, then spend on purpose.",
      },
      {
        situation: "You want a $900 laptop for senior year and you'll net about $4,000 this summer.",
        prompt: "How do you get there?",
        choices: [
          { label: "Buy now with a 'pay later' plan", outcome: "Pay-later plans can add fees and make it easy to over-commit. You'd still be paying in October." },
          { label: "Set aside $225 from each of four paychecks", best: true, outcome: "Laptop in cash by the end of July, with no debt and money left over." },
          { label: "Wait and see what's left in August", outcome: "What's left in August is often close to nothing." },
        ],
        takeaway: "Turn a goal into a per-paycheck number.",
      },
    ],
  },
];

export const moduleDef = (id: ModuleId) => MODULES.find((m) => m.id === id)!;
export const MODULE_IDS = MODULES.map((m) => m.id);
