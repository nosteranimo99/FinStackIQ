import type { DecisionLabel, Lesson, Topic, TopicId } from "./types";

// The course: one ready-to-teach lesson per AB 2927 subject. Every lesson is the same shape,
// so a teacher who has never taught finance runs the same 45-minute flow every time:
// warm-up → the decision → the consequence → the coach's question → discussion → reflection → exit ticket.

export const TOPICS: Topic[] = [
  { id: "banking", n: 1, name: "Banking", blurb: "Savings, checking and managing fees" },
  { id: "budgeting", n: 2, name: "Budgeting", blurb: "Planning for independent living" },
  { id: "employment", n: 3, name: "Employment and income", blurb: "What affects net income" },
  { id: "credit", n: 4, name: "Credit", blurb: "Credit scores, debt and interest" },
  { id: "loans", n: 5, name: "Loans", blurb: "Loans, including student loans" },
  { id: "insurance", n: 6, name: "Insurance", blurb: "Home, auto, health and life insurance" },
  { id: "taxes", n: 7, name: "Taxes", blurb: "Filing, tax forms and pay stubs" },
  { id: "investing", n: 8, name: "Investing and building wealth", blurb: "Stocks, bonds, funds and tax-advantaged options" },
  { id: "consumer-protection", n: 9, name: "Consumer protection", blurb: "Scams, fraud and identity theft" },
  { id: "college", n: 10, name: "Paying for college and career training", blurb: "Scholarships, community college, apprenticeships" },
  { id: "psychology", n: 11, name: "Money psychology", blurb: "How psychology affects financial well-being" },
  { id: "giving", n: 12, name: "Charitable giving", blurb: "Giving back" },
  { id: "other", n: 13, name: "Other relevant topics", blurb: "Renting, buying a home or car, digital finance and predatory lending" },
];

export const topicById = (id: TopicId) => TOPICS.find((t) => t.id === id)!;

export const labelFor = (score: number): DecisionLabel => (score >= 80 ? "Strong" : score >= 50 ? "Solid" : "Risky");

export const LESSONS: Lesson[] = [
  {
    id: "fee-you-didnt-see",
    topic: "banking",
    title: "The fee you didn't see",
    question: "Which bank account has no monthly fee?",
    minutes: 45,
    objective: "Compare checking accounts by total yearly cost, not by the sign-up bonus.",
    keyIdea:
      "Account fees are small, quiet and monthly. A $12 fee is $144 a year, which is more than most teens earn in a day. No-fee checking exists at most credit unions and many banks; the fee schedule tells you where the money goes.",
    warmUp: "Ask the room: who has a bank account? Who knows what it costs per month? Most don't. That's the point.",
    situation:
      "You just got your first job and need somewhere to put the paycheck. Three options are in front of you: a big-bank checking account with a $12 monthly fee that's waived if you direct-deposit $500 a month, a credit-union teen checking account with no monthly fee and no minimum, and a prepaid debit card from the mall with a $5.95 monthly fee plus $2 every time you add money.",
    choices: [
      {
        id: "big-bank",
        text: "Big-bank checking. Everyone uses it, and the fee gets waived.",
        outcome:
          "Your paychecks are about $380 every two weeks, so some months you clear $500 and some you don't. Over the year the fee hits five times: $60 gone, plus a $35 overdraft the month you forgot the fee was coming.",
        coachNote: "Not a disaster, but the account cost you $95 and you never used anything the free one didn't have.",
        score: 45,
      },
      {
        id: "credit-union",
        text: "Credit-union teen checking. No fee, no minimum.",
        outcome:
          "Twelve months later the account cost you $0. The app is a little plainer, and the nearest branch is two bus stops away, but your money went where you sent it.",
        coachNote: "You paid nothing for the same thing. That's the whole trick with fees.",
        score: 95,
      },
      {
        id: "prepaid",
        text: "The prepaid card. No bank, no paperwork, instant.",
        outcome:
          "Each paycheck you reload the card ($2) and pay the monthly fee ($5.95). Over a year: $71 in monthly fees plus $52 in reload fees, about $123. There's no overdraft risk, but there's also no savings account, no interest, and no credit history.",
        coachNote: "Convenient today, expensive every month. The $123 is about six hours of work.",
        score: 30,
      },
    ],
    coachAsk: "If a $12 fee doesn't sound like much, what would $144 a year have bought you?",
    replies: [
      { text: "Honestly, a pair of shoes.", back: "Right. A fee feels like nothing per month and like real money per year. Multiply by twelve before you sign anything." },
      { text: "I'd rather have the bigger bank's app.", back: "Fair, that's a real preference. Just name the price: you're paying about $144 a year for the app. If that's worth it to you, it's a choice, not a surprise." },
      { text: "I didn't know credit unions did teen accounts.", back: "Most do, and most have no fee and no minimum. The fee schedule is a one-page PDF on every bank's site. Read that page before you read the sign-up bonus." },
    ],
    discussion: [
      "Why do banks waive the fee for direct deposit? Who benefits?",
      "A $35 overdraft fee on a $4 coffee: what is the bank actually charging you for?",
      "What would make you switch accounts? What would stop you?",
    ],
    reflection: "What is one question you would ask before opening any account?",
    exitTicket: "Write the yearly cost of each option. Circle the one you'd pick and explain in one sentence.",
  },
  {
    id: "first-apartment-math",
    topic: "budgeting",
    title: "First apartment math",
    question: "Which rent fits a $2,300 take-home?",
    minutes: 45,
    objective: "Build a first-month budget and test whether a rent decision leaves room for everything else.",
    keyIdea:
      "Rent is the one budget line you can't shrink after you sign. A common guardrail is keeping rent under about 30% of take-home pay. Roommates and staying home longer are money strategies, not failures.",
    warmUp: "Have students guess the rent for a studio in your city, then look it up together. The gap between the guess and the number is the lesson.",
    situation:
      "It's a year after graduation. You're working full-time and taking home $2,300 a month after taxes. Essentials other than rent (food, phone, transit, basics) run about $850. Three places are available: a studio alone for $1,500, a two-bedroom shared with a friend for $950 each, or staying at home and paying your family $600.",
    choices: [
      {
        id: "studio",
        text: "The studio. My own place, finally.",
        outcome:
          "After rent and essentials you're $50 short every month before anything goes wrong. The first car repair goes on a credit card, and three months in you're $900 behind.",
        coachNote: "The place was great. The math was 65% of your income on rent, and nothing survives that.",
        score: 25,
      },
      {
        id: "share",
        text: "Share the two-bedroom.",
        outcome: "Rent is 41% of take-home. After essentials you have $500 a month: enough to build a $1,000 cushion in two months and still go out.",
        coachNote: "Over the guardrail but workable, and the cushion means a surprise isn't a crisis.",
        score: 75,
      },
      {
        id: "home",
        text: "Stay home, pay $600, save hard for a year.",
        outcome:
          "You bank about $850 a month. A year later you have $10,000 and a choice: the studio with a real cushion, or a bigger move. Living at home was the trade for options later.",
        coachNote: "Less freedom now, a lot more later. It's a plan, not a step back.",
        score: 90,
      },
    ],
    coachAsk: "What's your number for 'enough left over' each month after the bills?",
    replies: [
      { text: "Around $200. Just enough to breathe.", back: "That works until the first surprise, which is a when, not an if. Try $200 for life plus a separate line for the surprise fund, even $50." },
      { text: "$500 or more. I want to actually live.", back: "Good. Now work backward: $2,300 minus $850 minus $500 leaves $950 for rent, which tells you which doors are open before you tour anything." },
      { text: "I never thought about a number.", back: "Most people sign first and find out later. Picking the number first turns a feeling into a filter. That's budgeting in one move." },
    ],
    discussion: [
      "Why is 30% a common guardrail? When could it be wrong?",
      "Is staying home at 19 a financial strategy or a setback? Who decides?",
      "What costs show up in the first month of an apartment that nobody budgets for?",
    ],
    reflection: "Which option would you have picked before this lesson? Did it change?",
    exitTicket: "For one option, list rent, essentials and what's left. Write one sentence on whether you could live on it.",
  },
  {
    id: "paycheck-that-shrank",
    topic: "employment",
    title: "The paycheck that shrank",
    question: "You expected $600. The check says $524. What now?",
    minutes: 45,
    objective: "Read a pay stub: gross pay, deductions, net pay, and which numbers you control.",
    keyIdea:
      "Gross pay is what you earned; net pay is what you get. The gap is mostly Social Security (6.2%), Medicare (1.45%), California disability insurance (about 1.2%), and income-tax withholding set by your W-4. Reading the stub beats arguing with a manager.",
    warmUp: "Write $600 on the board. Ask: how much of this ends up in your account? Collect guesses.",
    situation:
      "You worked 30 hours at $20 an hour, so you were expecting $600. The direct deposit is $524. The stub lists 'FICA', 'CA SDI' and 'Fed W/H', none of which you remember agreeing to.",
    choices: [
      {
        id: "confront",
        text: "Message the manager: 'You shorted me $76.'",
        outcome: "Your manager sends back a screenshot of your stub and a link to the W-4 you signed on day one. The $76 was taxes. It's an awkward week.",
        coachNote: "Ask before you accuse. 'Can you walk me through my stub?' gets the same information without the week.",
        score: 40,
      },
      {
        id: "read-stub",
        text: "Open the stub and look up each line.",
        outcome:
          "Social Security took $37.20, Medicare $8.70, CA SDI about $7.20, and federal withholding $23. The last one depends on your W-4, and you'll likely get most of it back at tax time since your yearly total is small.",
        coachNote: "Now you know which part of the $76 is permanent and which part is a refund waiting for you in April.",
        score: 95,
      },
      {
        id: "cash",
        text: "Ask to be paid in cash next time.",
        outcome:
          "The manager says no. Cash under the table would mean no Social Security credit, no disability coverage, and no record of income when you apply for an apartment or financial aid.",
        coachNote: "The deductions are also the paper trail that proves you work. Off the books costs more than it saves.",
        score: 20,
      },
    ],
    coachAsk: "Which of those deductions would you want back, if you could choose?",
    replies: [
      { text: "All of them. It's my money.", back: "Two of them come back as something: Social Security and Medicare are credits toward your own retirement and health coverage. Withholding often comes back as a refund. SDI is insurance for when you can't work." },
      { text: "The federal withholding, since I'll owe almost nothing.", back: "Right. If your total for the year stays under the standard deduction, most of that withholding returns when you file. Filing a return is how you claim it." },
      { text: "I don't know what SDI even is.", back: "State Disability Insurance: a small payroll deduction that pays you part of your wages if an injury or illness keeps you from working. You're paying for coverage you now have." },
    ],
    discussion: [
      "Why does a $20 wage not mean $20 in your pocket? Is that fair?",
      "What's the risk of being paid in cash with no stub?",
      "When should you talk to a manager about pay, and how?",
    ],
    reflection: "What will you check on your next pay stub?",
    exitTicket: "Label the four deductions on a sample stub and write which one you control.",
  },
  {
    id: "minimum-payment",
    topic: "credit",
    title: "The minimum payment",
    question: "Pay the card in full or minimum only?",
    minutes: 45,
    objective: "Compare what a balance costs at the minimum payment versus a real payment.",
    keyIdea:
      "A credit card balance at 27% APR charges about 2.25% a month. A $25 minimum on $900 barely covers the interest, so the balance lasts years. Paying more, sooner, is the only real move; the interest math doesn't negotiate.",
    warmUp: "Ask: if you owe $900 and pay $25 a month, how long until it's gone? Take guesses, then show the math.",
    situation:
      "You put $900 on a credit card for a laptop. The APR is 27%. The statement says the minimum due is $25. You could pay the minimum, pay $150 a month, or pick up extra shifts and clear it in two months.",
    choices: [
      {
        id: "minimum",
        text: "Pay the $25 minimum. It's what the statement asks for.",
        outcome:
          "The first month's interest is about $20, so $25 only moves the balance $5. At this pace the laptop takes about six years to pay off and costs about $960 in interest, more than the laptop.",
        coachNote: "The minimum is designed to keep you paying, not to get you out.",
        score: 15,
      },
      {
        id: "150",
        text: "Pay $150 a month.",
        outcome: "The balance is gone in about six months with roughly $75 in interest. The laptop cost $975 instead of $1,860.",
        coachNote: "Same card, same balance. The only thing that changed was the number you chose.",
        score: 80,
      },
      {
        id: "shifts",
        text: "Extra shifts, pay it off in two months.",
        outcome: "About $30 in interest total. Two tiring months, and the card is at zero with your credit history looking good.",
        coachNote: "Fastest exit, lowest cost. The catch is you have to actually have the shifts.",
        score: 95,
      },
    ],
    coachAsk: "Why do you think the card company puts the minimum, and not the full payoff, in the biggest font?",
    replies: [
      { text: "Because they make money when I pay slowly.", back: "Exactly. Interest is their product. The minimum is the slowest, most expensive way to pay, which is why it's the friendliest-looking number." },
      { text: "So people don't panic and skip paying.", back: "Partly true: a minimum protects your credit score. But treating it as the payment is how a $900 laptop turns into $1,860. Pay the minimum only when it's the only option." },
      { text: "I thought the minimum was the normal payment.", back: "That's the design. The normal payment is whatever clears the balance fastest. Your statement always shows the full amount; find it and aim there." },
    ],
    discussion: [
      "Is a credit card a tool or a trap? What decides which one it is?",
      "What would make someone choose the minimum even when they could pay more?",
      "How does paying on time help you later, with apartments or car loans?",
    ],
    reflection: "What's one rule you'd set for yourself before getting a credit card?",
    exitTicket: "Write the total cost of the laptop at the minimum payment and at $150 a month.",
  },
  {
    id: "forty-thousand-question",
    topic: "loans",
    title: "The $40,000 question",
    question: "Which college path leaves you with what monthly payment?",
    minutes: 45,
    objective: "Translate a college loan into a monthly payment and compare paths by net price.",
    keyIdea:
      "A loan is a monthly payment you sign up for before you know your salary. Compare schools by net price after grants, and turn total debt into a monthly number: roughly $11 a month for every $1,000 borrowed on a 10-year loan.",
    warmUp: "Ask students what they think a 'good' monthly student loan payment is. Then ask what they think a first job pays.",
    situation:
      "You've been accepted to three places. A private university with a net cost of $38,000 a year after scholarships. A CSU campus with a net cost of about $9,000 a year after a Cal Grant. And a community college transfer plan that costs about $2,000 a year for two years, then the CSU price for two more.",
    choices: [
      {
        id: "private",
        text: "The private university. It's the dream school.",
        outcome:
          "Even with help from family and a part-time job, you borrow about $120,000 over four years. At graduation that's roughly $1,350 a month for ten years, due whether your first job pays $45,000 or $85,000.",
        coachNote: "The name on the diploma is real. So is $1,350 a month at 22. Both deserve a seat at the table.",
        score: 25,
      },
      {
        id: "csu",
        text: "The CSU campus with the Cal Grant.",
        outcome: "You borrow about $20,000 over four years, roughly $225 a month after graduation. Same degree field, a fraction of the monthly payment.",
        coachNote: "Grants did the heavy lifting. The FAFSA is where that started.",
        score: 85,
      },
      {
        id: "transfer",
        text: "Community college first, then transfer.",
        outcome:
          "Two years at about $2,000, then two at CSU. Total borrowing around $12,000, about $135 a month after graduation, and the same final diploma as the CSU path.",
        coachNote: "Lowest payment, same destination. The trade is a different first two years.",
        score: 90,
      },
    ],
    coachAsk: "What monthly payment could you actually live with at 23?",
    replies: [
      { text: "Maybe $150, if I'm honest.", back: "Then the plan has a budget: around $13,000 in total loans. That number should be in the room when you open the acceptance letters." },
      { text: "Depends on the job I get.", back: "True, and that's the risk: the payment is fixed before the salary is. Borrow for the job you're likely to get, not the one you hope for." },
      { text: "I'd rather not borrow at all.", back: "Then grants, the Cal Grant, fee waivers and community-college promise programs are your toolkit. Zero debt is possible for a lot of California students; it just needs the paperwork." },
    ],
    discussion: [
      "Why do two schools with the same sticker price have different net prices?",
      "Who should carry the risk when a graduate can't afford the payment?",
      "What's worth paying extra for in a college, and what isn't?",
    ],
    reflection: "Did your 'dream school' change when it became a monthly number?",
    exitTicket: "Turn $30,000 in loans into a monthly payment using the $11-per-$1,000 rule. Write one sentence about whether you'd sign.",
  },
  {
    id: "fender-bender",
    topic: "insurance",
    title: "Fender bender",
    question: "Minimum liability, full coverage, or skip it?",
    minutes: 45,
    objective: "Explain what each part of car insurance covers and what a deductible trades off.",
    keyIdea:
      "Liability insurance pays for damage you cause to others; California requires it. Collision pays for your own car minus the deductible. A higher deductible means a lower monthly premium but a bigger bill on the day something happens. Driving uninsured means the whole bill is yours, plus a suspended license.",
    warmUp: "Ask: what's the most expensive thing you could break by accident this year? Then ask who would pay.",
    situation:
      "You're 17 with a used car worth about $6,000. Insurance options: state-minimum liability only for $95 a month, liability plus collision with a $1,000 deductible for $165 a month, or 'no insurance for now' to save money until your next paycheck.",
    choices: [
      {
        id: "liability",
        text: "Liability only. It's the law, and it's cheaper.",
        outcome:
          "Two months in, you rear-end someone at a light. Their $9,000 repair is covered. Your $4,200 repair is not, and you don't have $4,200. The car sits.",
        coachNote: "You protected everyone except yourself. Sometimes that's the right trade for an old car; here it took your ride away.",
        score: 55,
      },
      {
        id: "collision",
        text: "Liability plus collision, $1,000 deductible.",
        outcome:
          "Same crash. Their car is covered, your car is fixed, and you pay $1,000 instead of $4,200. The extra $70 a month was $140 by the time it saved you $3,200.",
        coachNote: "The deductible was the right size: painful, but possible.",
        score: 90,
      },
      {
        id: "skip",
        text: "Skip it for a month.",
        outcome:
          "Same crash, no insurance. You owe $13,200 in total, your license is suspended, and the other driver's insurer sends it to collections. The month you saved $95 cost years.",
        coachNote: "Insurance is the one bill that's cheapest right before you need it.",
        score: 5,
      },
    ],
    coachAsk: "If a $1,000 deductible would wreck your month, what would you change?",
    replies: [
      { text: "Pick a lower deductible and pay more each month.", back: "That's a real option: a $500 deductible might cost $20 more a month. You're choosing to pay a little more always instead of a lot more once." },
      { text: "Start a $1,000 emergency fund so I can afford the deductible.", back: "That's the pairing insurers assume you have: a deductible you could actually cover. The fund makes the cheaper policy safe." },
      { text: "Drive less until I can afford full coverage.", back: "Honest answer. Just don't let 'until' turn into 'uninsured'. Liability is required every day the car is on the road." },
    ],
    discussion: [
      "Why does the state require liability but not collision?",
      "When is liability-only the smart choice? When is it a gamble?",
      "What else works like insurance in your life: a phone case, a backup charger, a spare key?",
    ],
    reflection: "What deductible could you cover tomorrow? What would it take to double it?",
    exitTicket: "Write who pays for each car in the crash under each option.",
  },
  {
    id: "w4-day",
    topic: "taxes",
    title: "W-4 day",
    question: "Exempt, single, or blank: what goes on the W-4?",
    minutes: 45,
    objective: "Explain what a W-4 controls, when 'exempt' is allowed, and why filing a return matters.",
    keyIdea:
      "A W-4 only sets how much income tax is withheld from each check; it doesn't change what you owe. You can claim exempt only if you had no federal tax liability last year and expect none this year. Over-withholding isn't lost: filing a return gets it back.",
    warmUp: "Show a blank W-4. Ask students to find the single most important box. (It's the signature. Everything above it is a choice.)",
    situation:
      "First day at your summer job. HR hands you a W-4. You'll earn about $3,600 this summer and nothing else this year. Your friend says to write 'Exempt' because 'students don't pay taxes.' The form also offers 'single, no adjustments.' Or you could leave it blank and hand it back.",
    choices: [
      {
        id: "exempt",
        text: "Write 'Exempt.' Students don't pay taxes, right?",
        outcome:
          "This year it happens to be allowed: $3,600 is under the standard deduction and you had no tax liability last year, so nothing is withheld and nothing is owed. But 'students don't pay taxes' isn't a rule; the income amount is. Next year, with a bigger job, the same move could leave you with a bill in April.",
        coachNote: "Right answer, wrong reason. The test is income and last year's liability, not whether you're in school.",
        score: 65,
      },
      {
        id: "single",
        text: "Single, no adjustments.",
        outcome:
          "About $20 a week is withheld, roughly $240 over the summer. In February you file a one-page return and get it back as a refund. You earned nothing extra, but you never risked a bill.",
        coachNote: "Safe and simple. The cost is an interest-free loan to the government until you file.",
        score: 85,
      },
      {
        id: "blank",
        text: "Leave it blank.",
        outcome:
          "A blank W-4 is treated as single with no adjustments, so the result is the same as the middle option. The difference: you didn't know that, and you didn't know you could get the money back.",
        coachNote: "It worked by accident. Next time, make it work on purpose.",
        score: 50,
      },
    ],
    coachAsk: "If about $240 gets withheld and you file to get it back, what did that cost you?",
    replies: [
      { text: "Nothing, it comes back.", back: "Almost: it costs you the use of $240 for a few months and one hour filing. Cheap insurance against an April surprise, as long as you actually file." },
      { text: "The hassle of filing.", back: "One free form, under an hour, and it's also how you learn the system before the stakes are higher. Think of it as a practice round with your own money." },
      { text: "I wouldn't bother filing for $240.", back: "That's the one losing move: the money only comes back if you ask. Unclaimed refunds from teen jobs are common. File." },
    ],
    discussion: [
      "Why does the government withhold instead of sending a bill once a year?",
      "What could go wrong if someone claims exempt without qualifying?",
      "What documents do you need to file a return, and when do they arrive?",
    ],
    reflection: "What would you tell a friend who says students never pay taxes?",
    exitTicket: "In two sentences: what does a W-4 control, and what doesn't it control?",
  },
  {
    id: "fifty-a-month",
    topic: "investing",
    title: "$50 a month at 17",
    question: "Where does $50 a month go for the next 48 years?",
    minutes: 45,
    objective: "Compare returns over long periods and connect time, risk and account type.",
    keyIdea:
      "Starting early matters more than starting big. $50 a month is $28,800 over 48 years; at a 4% savings rate it grows to about $83,000 and at a 7% average stock-market return to about $210,000. Higher return means more ups and downs along the way, which is why time is what makes stocks work.",
    warmUp: "Ask students to guess what $50 a month from 17 to 65 turns into. Write the guesses down; reveal at the end.",
    situation:
      "You have a summer job and can set aside $50 a month. Three places it could go: checking (0%), a high-yield savings account (around 4%), or a custodial Roth IRA invested in a broad index fund (historically about 7% a year on average, with real drops along the way). You'll keep it up until 65.",
    choices: [
      {
        id: "checking",
        text: "Keep it in checking. I want it where I can see it.",
        outcome: "After 48 years you have exactly what you put in: $28,800, worth less than that after inflation. Safe from drops, not safe from time.",
        coachNote: "No risk of losing dollars, guaranteed loss of buying power.",
        score: 25,
      },
      {
        id: "hysa",
        text: "High-yield savings at about 4%.",
        outcome: "About $83,000 at 65. No scary years, and you can take it out any time. Inflation eats part of the gain, but you more than doubled your money.",
        coachNote: "Solid for money you'll need soon. For 48-year money, you left a lot on the table.",
        score: 60,
      },
      {
        id: "roth",
        text: "The Roth IRA in an index fund.",
        outcome:
          "About $210,000 at 65, and withdrawals in retirement are tax-free because you paid tax on the way in. Along the way there are years it drops 20% or more; the people who win are the ones who don't stop at those moments.",
        coachNote: "The number is big because the time is long. The job requirement is real: a Roth needs earned income.",
        score: 95,
      },
    ],
    coachAsk: "Which number surprised you most, and why?",
    replies: [
      { text: "The $210,000. It doesn't feel possible from $50.", back: "That's compounding: the growth starts growing. The last 10 years do more work than the first 30, which is why starting at 17 beats starting at 30 with twice the money." },
      { text: "That checking actually loses value.", back: "Inflation is the quiet one. If prices rise 3% a year and your money earns 0%, you're going backward slowly. Safe isn't the same as still." },
      { text: "That the stock option drops 20% some years.", back: "Right, and that's the price of the 7%. Volatility is temporary for a diversified fund held for decades; it's only permanent if you sell at the bottom." },
    ],
    discussion: [
      "Why does the same $50 end up so different in each account?",
      "When is a savings account the better choice, even with the lower return?",
      "What would make someone stop investing during a bad year, and how could they plan for that?",
    ],
    reflection: "What's one thing you'd want to understand before putting money in the market?",
    exitTicket: "Rank the three options by return and by risk. Write which you'd use for a car in two years and which for retirement.",
  },
  {
    id: "thirty-five-an-hour-dm",
    topic: "consumer-protection",
    title: "The $35-an-hour DM",
    question: "A DM offers $35/hr remote work and sends a check first. Scam or not?",
    minutes: 45,
    objective: "Spot the pattern of job and check scams and know the two-step response: verify, then report.",
    keyIdea:
      "Real employers never pay you first and ask for money back. Fake checks clear for a few days, then bounce, and the bank takes the money out of your account. The tells are speed, secrecy, gift cards and 'send some of it back.'",
    warmUp: "Read a real-sounding scam DM aloud. Ask: what's the first thing that feels off? Students usually catch the gift cards.",
    situation:
      "An Instagram account DMs you: '$35/hr remote data entry, start today.' They send a $2,400 check 'for equipment,' ask you to deposit it, buy $1,900 in gift cards for 'the vendor,' and keep $500 as your first pay. They need it done by tonight.",
    choices: [
      {
        id: "deposit",
        text: "Deposit the check and buy the cards. $500 for an hour's work.",
        outcome:
          "The deposit shows up, you buy the cards and send the codes. Four days later the check bounces, your balance drops to negative $1,900, and the bank wants it back. The 'employer' is gone.",
        coachNote: "The money that looked like yours was never there. Gift-card codes are cash that can't be traced.",
        score: 5,
      },
      {
        id: "verify",
        text: "Reply: 'Can we do a video call, and what's the company email?'",
        outcome:
          "The account stalls, then pressures you: 'No time, do it tonight.' Real employers have a website, a phone number and no rush. You don't deposit anything.",
        coachNote: "Verification is the move. A real job survives a question; a scam can't.",
        score: 85,
      },
      {
        id: "report",
        text: "Report the account and block it.",
        outcome: "Nothing lost, and the platform flags the account before it reaches the next person. You also tell a friend who got the same DM.",
        coachNote: "Clean exit, and you protected someone else. If you'd already deposited, step one would be calling the bank.",
        score: 95,
      },
    ],
    coachAsk: "What's the single tell in that DM that should end the conversation?",
    replies: [
      { text: "They want me to send money back.", back: "That's the one. No legitimate job pays you and then asks for part of it back, in cards, cash or crypto. The direction of money tells the story." },
      { text: "The 'tonight' deadline.", back: "Pressure is the second tell: it's there so you don't check. Anything real can wait a day. Sleeping on it is a defense." },
      { text: "Honestly, I'm not sure I'd have caught it.", back: "That's why the rule is simple: never move money for someone you haven't verified independently, and never pay with gift cards. You don't need to spot every trick, just those two." },
    ],
    discussion: [
      "Why does the fake check 'clear' at first? What does 'available' really mean?",
      "Who ends up paying when a scam succeeds: the bank, the store or the person?",
      "What would you do in the first hour after realizing you sent money to a scammer?",
    ],
    reflection: "What's a rule you'll use for any money request from someone online?",
    exitTicket: "List three red flags from the DM and the one action for each.",
  },
  {
    id: "four-paths",
    topic: "college",
    title: "Four paths after 12th grade",
    question: "Dream school, aid-stacked CSU, or an apprenticeship?",
    minutes: 45,
    objective: "Compare post-high-school paths by net price and by what they pay you back.",
    keyIdea:
      "Every path has a price and a payoff. FAFSA or CADAA unlocks grants that don't get repaid; community-college promise programs can make the first two years nearly free; apprenticeships pay you while you train. The 'dream school' is a number, and it belongs in the comparison.",
    warmUp: "Ask who has heard of the FAFSA, the Cal Grant, or a paid apprenticeship. Count hands for each.",
    situation:
      "Senior year. You could apply only to one private university with a $62,000 sticker price and hope for aid. You could file FAFSA and CADAA, apply to CSU and UC, and use your local community college's promise program as a backup. Or you could enter an electrician apprenticeship that pays $22 an hour from day one while you train for four years.",
    choices: [
      {
        id: "one-school",
        text: "Only the private school. Go big.",
        outcome:
          "You get in with $20,000 a year in aid, which leaves $42,000 a year. With no backup, you sign for loans you don't understand yet. It's a great campus and a $1,400 monthly payment at 22.",
        coachNote: "One application means one price. Applying wide is how you get leverage.",
        score: 25,
      },
      {
        id: "apply-wide",
        text: "File the aid forms, apply wide, keep the promise program as a backup.",
        outcome:
          "The Cal Grant covers CSU tuition; a UC offer comes with $18,000 in grants. You pick a campus where the loans stay under $20,000 total. The community college spot was there if nothing landed.",
        coachNote: "You turned one decision into several options. That's what the forms are for.",
        score: 95,
      },
      {
        id: "apprentice",
        text: "The apprenticeship.",
        outcome:
          "You earn about $45,000 in year one and finish with a journeyman license and no debt. Different path, real money, and college is still available later, often with an employer that helps pay.",
        coachNote: "Paid to learn is a strong deal. The honest question is whether the trade is one you want.",
        score: 85,
      },
    ],
    coachAsk: "When does the FAFSA or CADAA open, and what stops people from filing it?",
    replies: [
      { text: "Fall of senior year. People think it's only for low-income families.", back: "Right on the timing, and that myth is expensive. Many middle-income families qualify for something, and most colleges require the form for any aid at all, including merit." },
      { text: "I don't know when it opens.", back: "It opens in the fall of senior year, and California's priority deadline is in early spring. Put both on your phone now; late forms are the most common way students lose grants." },
      { text: "The form looks hard.", back: "It takes about an hour with a parent's tax info, and your counselor or a free workshop can sit with you. An hour for thousands of dollars is the best wage you'll see this year." },
    ],
    discussion: [
      "Why might an apprenticeship be a better financial decision than a four-year degree? When isn't it?",
      "What's the difference between a grant, a scholarship and a loan?",
      "What should a school's name be worth in dollars, and who decides?",
    ],
    reflection: "What's one application or form you'll complete this year because of this lesson?",
    exitTicket: "Write the four-year net price for two paths and the first-year income for the third.",
  },
  {
    id: "payday-feeling",
    topic: "psychology",
    title: "The payday feeling",
    question: "40% off sneakers, two hours left, payday just hit. Buy?",
    minutes: 45,
    objective: "Recognize how urgency and reward feelings drive spending, and practice one cool-off rule.",
    keyIdea:
      "Stores sell urgency because it works: a timer turns 'do I want this' into 'do I want to miss this.' Money psychology is noticing the feeling before acting on it. A 24-hour rule costs nothing and catches most impulse buys.",
    warmUp: "Ask students to describe the last thing they bought within an hour of seeing it. How do they feel about it now?",
    situation:
      "Your paycheck just landed: $380. Your phone buzzes with a 40%-off drop on sneakers you've wanted, $96 instead of $160, two hours left. Your phone plan and bus pass take $110 this week, and you're saving for a $600 laptop.",
    choices: [
      {
        id: "buy-now",
        text: "Buy them now. This is literally why I work.",
        outcome:
          "They arrive, they're great. Then the bus pass, phone bill and a friend's birthday hit the same week and the laptop fund gets nothing for the third month in a row. The shoes were real; so was the delay.",
        coachNote: "Not wrong to enjoy your money. The question is whether the timer chose, or you did.",
        score: 40,
      },
      {
        id: "tomorrow",
        text: "Screenshot it. Decide tomorrow.",
        outcome:
          "The next day you still want them, about half as much. The same model is 30% off the following month, which is when you buy, after the bills and $100 to the laptop.",
        coachNote: "Urgency has a half-life. Tomorrow you is a better shopper than tonight you.",
        score: 90,
      },
      {
        id: "skip-bus",
        text: "Buy them and skip the bus pass for two weeks to make up for it.",
        outcome: "You walk 40 minutes each way and get a $75 fare citation the one day you chance it. The $96 shoes cost $171 and some blisters.",
        coachNote: "Paying for a want by cutting a need usually costs more than the want.",
        score: 20,
      },
    ],
    coachAsk: "What does the two-hour timer actually do to your brain?",
    replies: [
      { text: "It makes me feel like I'll lose something.", back: "That's loss aversion, and sellers know it beats desire. Naming it helps: 'I'm not wanting shoes, I'm fearing a missed deal.' Deals come back. They always come back." },
      { text: "It stops me from thinking.", back: "That's the design. The cool-off rule gives thinking a chance: nothing over $50 without sleeping on it. Most wants don't survive the night; the real ones do." },
      { text: "Honestly, nothing. I'd just buy them.", back: "Then make it a planned buy: a $100 line in your month for things you want. Spending inside a line you chose isn't impulse, it's a budget doing its job." },
    ],
    discussion: [
      "Why do drops, timers and 'only 3 left' work on almost everyone?",
      "What's the difference between treating yourself and impulse spending?",
      "What rule could you actually keep, not just agree with?",
    ],
    reflection: "Name a feeling that leads you to spend. What's your plan for the next time it shows up?",
    exitTicket: "Write your personal cool-off rule in one sentence, with a dollar amount.",
  },
  {
    id: "team-fundraiser",
    topic: "giving",
    title: "The team fundraiser",
    question: "Give $200, give three hours, or protect the laptop fund?",
    minutes: 45,
    objective: "Treat giving as a planned decision with tradeoffs, including time as a gift.",
    keyIdea:
      "Giving is a budget line like any other: decide the amount before the ask, not during it. Time and skills count as giving. There's no wrong answer here; there's only whether you chose it on purpose.",
    warmUp: "Ask: when was the last time someone asked you for money for a cause? How did you decide?",
    situation:
      "Your cousin's soccer team needs $600 for tournament travel by Friday. You have $500 saved toward a $600 laptop for senior year. You could give $200, give $20 and three hours running the team's car wash, or give nothing and keep saving.",
    choices: [
      {
        id: "give-200",
        text: "Give $200. Family comes first.",
        outcome:
          "The team makes the trip. Your laptop moves from next month to three months out. You feel good about it, and you're also a little short when your own back-to-school costs land.",
        coachNote: "A real gift with a real cost, and you knew both. That's a decision, not a reaction.",
        score: 75,
      },
      {
        id: "car-wash",
        text: "$20 plus three hours at the car wash.",
        outcome:
          "The car wash raises $340 with you running the line, more than your $200 would have. The team gets there, your laptop fund is nearly untouched, and you spent a Saturday morning with your cousin.",
        coachNote: "Time was worth more than money here, and you kept your own goal on track.",
        score: 95,
      },
      {
        id: "keep-saving",
        text: "Keep saving. The laptop is for school.",
        outcome: "The team raises it from other families. You buy the laptop on schedule. It's not a bad choice; it's a choice that only works if you're honest that you said no.",
        coachNote: "Protecting a goal is valid. Just notice whether you'd want to be asked again.",
        score: 60,
      },
    ],
    coachAsk: "If you decided your giving amount before anyone asked, what would it be for a month?",
    replies: [
      { text: "Maybe $20, if I'm earning.", back: "Then $20 is a yes you can give without stress, and anything above it is a conscious extra. The number protects both your goals and your generosity." },
      { text: "I'd rather give time than money right now.", back: "Time counts, and for a lot of causes it's worth more. Put it on the same list: 'three hours a month' is a giving plan." },
      { text: "Zero. I need everything I earn.", back: "That's an honest season, and plans change. The habit of deciding on purpose is the thing to keep, even when the number is zero." },
    ],
    discussion: [
      "Why is it easier to give when the amount is decided ahead of time?",
      "When is giving time better than giving money? When is it worse?",
      "How do you say no to a cause you care about without guilt?",
    ],
    reflection: "What's one cause or person you'd plan to give to this year, and how: money, time or skill?",
    exitTicket: "Write your giving plan for a month: an amount, a time commitment, or both.",
  },
  {
    id: "easy-money-loan",
    topic: "other",
    title: "The $300 'easy money' loan",
    question: "Payday loan, buy-now-pay-later, or fix it another way?",
    minutes: 45,
    objective: "Turn a fee into an APR and compare fast-money options against cheaper alternatives.",
    keyIdea:
      "A '$45 fee for two weeks' on $300 is a 391% APR. Payday loans are built to be rolled over; the fees repeat and the principal doesn't move. Before borrowing fast, price the repair, the family loan and the installment plan. The cheapest money is usually the slowest to find.",
    warmUp: "Write '$45 to borrow $300 for 2 weeks' on the board. Ask: what's the interest rate? Then show the APR.",
    situation:
      "Your phone screen shatters the week before finals. A storefront offers a $300 payday loan with a $45 fee, due in two weeks. A buy-now-pay-later app offers a new phone in four payments of $75. A repair shop can fix the screen for $90, and an aunt would lend you the $90 if you pay back $30 a paycheck.",
    choices: [
      {
        id: "payday",
        text: "The payday loan. Two weeks, I'll have it.",
        outcome:
          "Your check doesn't stretch and you roll it over: another $45. Six weeks later you've paid $135 in fees and still owe $300. The phone works; your month doesn't.",
        coachNote: "The fee was never the price. The roll-over was.",
        score: 10,
      },
      {
        id: "bnpl",
        text: "Buy-now-pay-later, four payments of $75.",
        outcome:
          "No interest if you pay on time, but one late payment adds a fee and the app auto-charges the card you linked, which overdrafts your account. You also now own a $300 phone you didn't need.",
        coachNote: "Cheaper than the payday loan, pricier than a fix. BNPL is a loan wearing sneakers.",
        score: 45,
      },
      {
        id: "repair",
        text: "Fix the screen, borrow $90 from family, pay $30 a paycheck.",
        outcome:
          "Phone works by Friday. Three paychecks later your aunt is paid back, no fees, no new phone, and you kept a relationship intact by paying on time.",
        coachNote: "Smallest loan, fastest exit. The repair was the move the storefront didn't want you to price.",
        score: 95,
      },
    ],
    coachAsk: "How did a $45 fee turn into a 391% APR?",
    replies: [
      { text: "Because it's $45 for two weeks, 26 times a year.", back: "Exactly: 15% per two weeks, times 26 periods, about 391% a year. Fees in weeks hide rates in years. Always annualize before you compare." },
      { text: "I didn't know you could turn a fee into a rate.", back: "Now you do: divide the fee by the amount, then multiply by how many of those periods fit in a year. Every 'small fee' has an APR hiding in it." },
      { text: "A credit card at 27% sounds cheap next to that.", back: "It is, by comparison, which is the trap: the payday rate makes everything else look reasonable. The real comparison is the $90 repair at 0%." },
    ],
    discussion: [
      "Why are payday lenders common in some neighborhoods and rare in others?",
      "When is borrowing from family a good idea, and what makes it go wrong?",
      "What's the difference between needing a phone and needing a new phone?",
    ],
    reflection: "What's your 'before I borrow fast' checklist?",
    exitTicket: "Calculate the APR on a $60 fee for a $400 two-week loan. Write one cheaper alternative.",
  },
];

export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
export const lessonsForTopic = (topic: TopicId) => LESSONS.filter((l) => l.topic === topic);

/** The example scenario from finstackiq.com, shown on the preview page. */
export const SAMPLE_SCENARIO = {
  kicker: "Money Muvz · example scenario",
  question: "You made $120 selling phone cases. Restock today at 20% off, or hit the mall with friends?",
  choices: ["Spend it all at the mall. I earned it.", "Put all $120 into restocking for the discount.", "Restock some, save some, spend a little."],
  coach: "Pick an answer. There is no grade, just a consequence and a conversation.",
};
