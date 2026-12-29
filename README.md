# CIN & LLPIN checker

[Open the live checker](https://yashumittapalli123.github.io/cin-checker/) or open index.html directly. The HTML, CSS and vanilla JavaScript run locally without a backend or dependencies. Run the 29 tests with `npm test` or `node --test checker.test.js` using Node 22 or newer.

## Design

checker.js normalizes ASCII case, trims outer whitespace and validates each nonblank line. Repeated identifiers point to the first source line and count separately. app.js preserves order, renders 25 results per page and exports all rows in the selected filter. CSV fields are quoted and formula-like prefixes escaped. Editing clears stale results. Large pastes use setRangeText, which may affect native undo history. Memory grows with input size.

The four filters are All, Valid, Warnings and Invalid. Unknown two-letter state or three-letter company codes produce warnings and preserve the other fields. Malformed fields take priority and count as invalid. Valid means the format passed. Only MCA records can confirm registration.

## Test examples

Try sample data gives three valid rows, one warning and one invalid row. Add a copy of the first line to see a duplicate label. For the 10,000-line demo, expect 5,000 valid, 2,500 warnings and 2,500 invalid across 400 pages. CSV includes warnings and duplicate references.

## Rules and limitations

- [ASI instruction manual §3.3.3](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) describes listing, industry, state, year, ownership and registration fields.
- [FIU-IND FINGate manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) supplies ownership labels. OPC is also accepted. The state dictionary accepts common aliases such as TG and TS. It is a local compatibility list, not an authoritative history of MCA codes.
- Year range 1850 through the current Indian calendar year is a plausibility check. Industry and registration fields are checked for width and digits only. No cross-field eligibility or allotment check.
- Domestic LLPINs use AAA-1234. The identifier alone does not establish a state or year. Foreign registrations are outside scope. Verify issuance through [MCA](https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html).

## Publish

Push main to a public GitHub repository. In Settings → Pages select Deploy from a branch, main and / (root). Test the link signed out. Export the original editor conversation as Markdown into ai-chats and verify the full prompt before submission.
