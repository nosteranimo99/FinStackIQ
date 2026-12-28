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
