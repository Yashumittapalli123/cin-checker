# CIN & LLPIN checker

Open index.html directly. No build, API keys, analytics or network calls. Run `node --test checker.test.js` with Node 22 or newer.

## Design

checker.js normalizes ASCII case and validates each nonblank line independently. app.js preserves order and source lines, renders 50 results per page and exports all rows in the selected filter. CSV fields are quoted and formula-like prefixes escaped. Editing clears stale results. Large pastes use setRangeText, which may affect native undo history. Memory grows with input size.

## Rules and limitations

- [ASI instruction manual §3.3.3](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) describes listing, industry, state, year, ownership and registration fields.
- [FIU-IND FINGate manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) supplies ownership labels. OPC is also accepted. The state dictionary accepts common aliases such as TG and TS. It is a local compatibility list, not an authoritative history of MCA codes.
- Year range 1850 through the current Indian calendar year is a plausibility check. Industry and registration fields are checked for width and digits only. No cross-field eligibility or allotment check.
- Domestic LLPINs use AAA-1234. The identifier alone does not establish a state or year. Foreign registrations are outside scope. Verify issuance through [MCA](https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html).

## Publish

Push main to a public GitHub repository. In Settings → Pages select Deploy from a branch, main and / (root). Test the link signed out. Export the original editor conversation as Markdown into ai-chats and verify the full prompt before submission.
