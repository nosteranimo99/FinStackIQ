// Prewritten "Request access" email: people fill in the blanks and send.
const SUBJECT = "FinStack IQ access request";
const BODY = `Hello FinStack IQ team,

I'm interested in bringing FinStack IQ to my school or district.

My name:
My role (teacher, principal, district leader, parent or other):
School or district:
City and state:
Grade bands I'm interested in (K–2, 3–5, 6–8, 9–12):
About how many students:
What I'd like to know or do next (a demo, pricing, a pilot):

Best way to reach me:

Thank you!`;

export const ACCESS_MAIL = `mailto:info@finstackiq.com?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;

// Prewritten "Become a partner" email for companies that want to host paid interns.
const P_SUBJECT = "FinStack IQ internship partnership";
const P_BODY = `Hello FinStack IQ team,

Our company is interested in hosting paid interns through FinStack IQ.

My name and title:
Company:
What we do:
City (San Francisco, Oakland or other):
Kinds of work interns could do:
How many interns we could host:
When we could start (summer, fall or spring):
What I'd like to know or do next (a call, program details, pricing):

Best way to reach me:

Thank you!`;

export const PARTNER_MAIL = `mailto:info@finstackiq.com?subject=${encodeURIComponent(P_SUBJECT)}&body=${encodeURIComponent(P_BODY)}`;
