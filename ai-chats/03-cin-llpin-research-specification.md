# CIN LLPIN Research Specification

Export of visible conversation text, December 28, 2026. Messages are in chronological order. Non-text interface elements, files, and embedded citations may not be reproduced by this export.

## User

I am building a CIN and LLPIN checker as part of a take-home
engineering assignment for FileSure, an Indian corporate
intelligence platform.

The application should allow users to paste multiple CINs and
LLPINs, one per line, and return the following information:

- Validity with precise validation errors
- Entity classification (Company or LLP)
- Listing status
- State of registration
- Year of incorporation
- Company type

The primary users are chartered accountants, corporate lawyers
and business owners.

Before writing any code, I want you to research the official
Indian CIN and LLPIN structures using authoritative sources,
preferably MCA and other government documentation.

Explain:
1. The meaning of each identifier segment.
2. Recognised state and company-type codes.
3. Validation rules and exceptional cases.
4. Information that cannot be extracted from the identifier.
5. The distinction between structural validity and actual
   registration verification.

Provide references for your findings and clearly identify
any assumptions.

Do not generate code yet. I want to review the research first.

---

## ChatGPT

# CIN &amp; LLPIN Checker — Research and Validation Specification

**Project\:** FileSure – Take-home Engineering Assignment
**Target users\:** Chartered accountants, corporate lawyers and business owners
**Scope\:** Identifier structure, validation rules, information extraction and registration verification.

## 1\. Understanding CIN and LLPIN

In India, the Ministry of Corporate Affairs (MCA) maintains registration records for companies and Limited Liability Partnerships (LLPs). These entities are assigned different identification numbers by the Registrar.

| Feature | CIN | LLPIN |
|--------|--------|--------|
| Full form | Corporate Identification Number | Limited Liability Partnership Identification Number |
| Entity | Company | Limited Liability Partnership |
| Standard length | 21 characters | 8 characters, including hyphen |
| Format | Alphanumeric | Alphanumeric with hyphen |
| Encodes registration details | Yes | No, beyond identifying the entity category |
| Issuing authority | Registrar of Companies | Registrar under the LLP framework |

The most important design principle for this application is that **a structurally valid identifier does not necessarily belong to an officially registered entity.**

The application should distinguish between information decoded from an identifier and information independently verified against MCA records.

## 2\. CIN structure and segment meanings

The official MCA Corporate Data Management metadata document confirms that a CIN consists of six structured segments. citeturn446630search12turn446630search11

Consider this illustrative CIN: `U72900TG2021PTC123456`

---

Illustrative decoding only. Registration has not been verified.

| Position | Length | Segment | Expected format |
|--------|--------|--------|--------|
| 1 | 1 | Listing status | L or U |
| 2–6 | 5 | Industry classification | Digits |
| 7–8 | 2 | State of registration | Letters |
| 9–12 | 4 | Incorporation year | Digits |
| 13–15 | 3 | Company type | Letters |
| 16–21 | 6 | ROC registration number | Digits |

### 2.1 Listing status

| Code | Meaning |
|--------|--------|
| L | Listed company |
| U | Unlisted company |

A public limited company is not necessarily listed. Therefore, `U` combined with `PLC` is perfectly possible.

The listing status encoded in a historical CIN should not be treated as independently verified current stock exchange status.

### 2.2 Industry classification

The five-digit segment represents an industry classification associated with the National Industrial Classification (NIC).

The government's Annual Survey of Industries manual specifically references NIC-2004 when explaining CIN structure. Consequently, validating every historical CIN against only the latest NIC classification could incorrectly reject genuine identifiers. citeturn446630search11turn446630search13

**Recommendation\:** Validate the five-digit format initially. Industry-code lookup can be an optional enhancement using versioned classification datasets.

### 2.3 Registration number

The final six digits represent the registration number assigned by the ROC.

Important considerations\:

- Leading zeros must be preserved.
- The registration number should be stored as text.
- The six-digit number alone should not be treated as a globally unique company identifier.
- No checksum algorithm is documented in the official CIN structure reviewed.

## 3\. Recognised state and union territory codes

The following is a working state-code mapping for the application. It includes commonly documented CIN codes, including historical union territory codes. It is not an independently certified, exhaustive MCA code dictionary. citeturn446630search4turn446630search11

| Code | State / Union Territory |
|--------|--------|
| AN | Andaman and Nicobar Islands |
| AP | Andhra Pradesh |
| AR | Arunachal Pradesh |
| AS | Assam |
| BR | Bihar |
| CH | Chandigarh |
| CT | Chhattisgarh |
| DN | Dadra and Nagar Haveli |
| DD | Daman and Diu |
| DL | Delhi |
| GA | Goa |
| GJ | Gujarat |
| HR | Haryana |
| HP | Himachal Pradesh |
| JK | Jammu and Kashmir |
| JH | Jharkhand |
| KA | Karnataka |
| KL | Kerala |
| LD | Lakshadweep |
| MP | Madhya Pradesh |
| MH | Maharashtra |
| MN | Manipur |
| ML | Meghalaya |
| MZ | Mizoram |
| NL | Nagaland |
| OR | Odisha |
| PY | Puducherry |
| PB | Punjab |
| RJ | Rajasthan |
| SK | Sikkim |
| TN | Tamil Nadu |
| TG | Telangana |
| TR | Tripura |
| UP | Uttar Pradesh |
| UR | Uttarakhand |
| WB | West Bengal |

### 3.1 Exceptional state-code cases

Administrative boundaries and state names have changed over time.

| Case | Recommended handling |
|--------|--------|
| Odisha was previously called Orissa | Retain OR |
| Telangana was formed in 2014 | Do not automatically reject an incorporation year before 2014 with TG |
| Dadra and Nagar Haveli and Daman and Diu merged in 2020 | Retain historical DN and DD codes |
| Jammu and Kashmir reorganisation in 2019 | Preserve historical identifiers |
| Ladakh | Verify the applicable CIN code against MCA records before adding it |
| Alternative codes such as TS, UK, CG or OD | Do not automatically accept them as CIN codes merely because they are used elsewhere |

A company incorporated in Andhra Pradesh before Telangana was formed may subsequently have an updated CIN reflecting Telangana while retaining its original incorporation year.

**Implementation decision\:** Maintain a configurable state-code dictionary rather than assuming that vehicle registration, GST, ISO and CIN state codes are interchangeable.

## 4\. Recognised company-type codes

Characters 13–15 represent the company's classification or ownership category.

### 4.1 Government-documented codes

The Ministry of Statistics and Programme Implementation's Annual Survey of Industries manual explicitly documents these six codes. citeturn604043search7

| Code | Company type |
|--------|--------|
| PTC | Private Limited Indian Non-Government Company |
| PLC | Public Limited Indian Non-Government Company |
| GOI | Union Government Company |
| SGC | State Government Company |
| FLC | Public Limited Foreign Company incorporated in India |
| FTC | Private Limited Foreign Company incorporated in India |

### 4.2 Additional commonly documented codes

These codes are reported in secondary corporate-information references. They should be cross-checked against MCA master data before treating the dictionary as exhaustive. citeturn446630search4

| Code | Company type |
|--------|--------|
| OPC | One Person Company |
| NPL | Not-for-Profit Licensed Company |
| GAP | Public Guarantee and Association Company |
| GAT | Private Guarantee and Association Company |
| ULL | Public Unlimited Liability Company |
| ULT | Private Unlimited Liability Company |

### Important classification considerations

- **OPC\:** One Person Company under the Companies Act, 2013.
- **NPL\:** Commonly associated with Section 8 companies and historical Section 25 companies.
- **GOI and SGC\:** Describe government ownership rather than listing status.
- **FTC and FLC\:** Should not be confused with foreign entities registered under a Foreign Company Registration Number (FCRN).

There is conflicting secondary documentation about the expansion of FLC. For this assignment, the government ASI manual's definition should take precedence.

Also, the three-character segment does not necessarily provide every aspect of a company's legal classification, ownership or liability structure.

## 5\. LLPIN structure

An LLP is governed by the urlLimited Liability Partnership Act, 2008turn604043search1\.

MCA's published list of LLPs registered in 2009 provides direct evidence of the standard LLPIN format, including identifiers such as `AAA-0001`, `AAA-0002` and `AAA-0003`\. citeturn604043search8

```svg
<svg viewBox="0 0 320 100" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="45" y="8" width="95" height="40" rx="6" fill="#2563eb" fill-opacity=".12" /><rect x="180" y="8" width="95" height="40" rx="6" fill="#0d9488" fill-opacity=".12" /><text x="92" y="34" text-anchor="middle" font-size="22" font-weight="bold" fill="#2563eb">AAA</text><text x="160" y="34" text-anchor="middle" font-size="22" fill="currentColor">-</text><text x="227" y="34" text-anchor="middle" font-size="22" font-weight="bold" fill="#0d9488">0001</text><path d="M92 51 V64 M227 51 V64 M160 43 V82" stroke="currentColor" opacity=".5" /><g fill="currentColor" font-size="11" text-anchor="middle"><text x="92" y="77">Alphabetic series</text><text x="227" y="77">Numeric sequence</text><text x="160" y="95">Separator</text></g></svg>
```

7 alphanumeric characters plus one hyphen = 8 total characters.

| Position | Meaning | Validation |
|--------|--------|--------|
| 1–3 | Alphabetic series | Three uppercase letters |
| 4 | Separator | Hyphen |
| 5–8 | Numeric sequence | Four digits |

The alphabetic and numeric segments function as an identification series. They do not provide a documented state, industry or incorporation-year encoding.

### 5.1 Information available from LLPIN

| Required field | Result |
|--------|--------|
| Structural validity | Can be checked |
| Entity classification | LLP |
| Listing status | Not applicable |
| State of registration | Cannot be derived |
| Incorporation year | Cannot be derived |
| Company type | Limited Liability Partnership |
| Registration verification | Requires MCA lookup |

**Important\:** Do not label an LLP as an unlisted company. An LLP is a different legal entity structure and does not have the same equity-listing classification as a company.

The distinction between unavailable information and non-applicable information is important for professional users.

## 6\. Validation rules

I recommend dividing validation into three independent levels.

**Level 1 — Structural validation**

Length, character positions and separators

**Level 2 — Semantic validation**

Recognised codes and plausible incorporation year

**Level 3 — Registration verification**

Matching the identifier against authoritative records

### 6.1 CIN validation rules

| Validation field | Rule |
|--------|--------|
| Length | Exactly 21 characters |
| Listing status | L or U |
| Industry code | Exactly five ASCII digits |
| State code | Exactly two ASCII letters |
| State recognition | Check against maintained dictionary |
| Incorporation year | Exactly four ASCII digits |
| Year plausibility | Positive year, not in the future |
| Company type | Exactly three ASCII letters |
| Type recognition | Check against maintained dictionary |
| Registration number | Exactly six ASCII digits |
| Special characters | Not permitted |
| Internal spaces | Not permitted |

### 6.2 LLPIN validation rules

| Validation field | Rule |
|--------|--------|
| Length | Exactly eight characters |
| Alphabetic prefix | Three ASCII letters |
| Separator | Hyphen at position four |
| Numeric suffix | Exactly four ASCII digits |
| Internal spaces | Not permitted |
| Additional characters | Not permitted |

Neither identifier has a publicly documented checksum algorithm in the sources reviewed.

Do not invent checksum rules or claim that a mathematically valid identifier has been issued by MCA.

### 6.3 Input normalisation

Since the application supports bulk copy-and-paste, it should handle common input mistakes gracefully.

| Input condition | Recommended behaviour |
|--------|--------|
| Lowercase letters | Convert to uppercase |
| Leading or trailing spaces | Trim automatically |
| Empty lines | Ignore |
| Windows and Unix line endings | Support both |
| Duplicate identifiers | Flag as duplicates, not invalid |
| Missing LLPIN hyphen | Report precise error |
| Internal spaces | Report precise error |
| Unicode dash instead of hyphen | Report error with correction suggestion |
| Letter O instead of digit 0 | Report error; do not silently replace |
| Multiple identifiers on one line | Ask user to enter one per line |

These are proposed usability decisions, not statutory MCA validation requirements.

## 7\. Precise validation error messages

Instead of returning only “Invalid CIN”, the application should explain exactly what is wrong.

| Example input or segment | Recommended error |
|--------|--------|
| CIN containing 20 characters | CIN must contain exactly 21 characters. Found 20. |
| `X72900TG2021PTC123456` | Invalid listing status at position 1. Expected L or U. |
| `U72A00TG2021PTC123456` | Industry code at positions 2–6 must contain five digits. |
| `U72900ZZ2021PTC123456` | State code ZZ is not recognised. |
| `U72900TG2O21PTC123456` | Incorporation year must contain four digits. |
| `U72900TG2099PTC123456` | Incorporation year cannot be in the future. |
| `U72900TG2021XYZ123456` | Company-type code XYZ is not recognised. |
| `U72900TG2021PTC12345A` | Registration number must contain six digits. |
| `AAA1234` | LLPIN must contain a hyphen at position 4. |
| `AA-1234` | LLPIN prefix must contain three letters. |
| `AAA-12B4` | LLPIN suffix must contain four digits. |
| `12345678` | Input does not match a supported CIN or LLPIN format. |

An unrecognised state or company-type code should ideally produce a **semantic warning or review-required status**, rather than claiming the entity does not exist.

This is especially important because the complete official code dictionary has not been established.

## 8\. Exceptional cases to consider

| Exceptional case | Correct approach |
|--------|--------|
| Company incorporated before 1956 | Do not reject solely based on age |
| Company incorporated before 2000 | Accept structurally plausible CINs |
| Company incorporated before 2013 | Do not reject because the current Companies Act is from 2013 |
| Company changes registered state | Historical CIN may differ from current CIN |
| Company becomes listed or delisted | Listing character may change |
| Company converts from private to public | Company-type segment may change |
| Company struck off | CIN may still be structurally valid |
| Company dissolved or amalgamated | Registration history must be checked |
| Company converts into LLP | Current entity may use an LLPIN |
| Registration number has leading zeros | Preserve all six digits |
| LLPIN has leading zeros | Preserve all four digits |
| FCRN or FLLPIN supplied | Report unsupported identifier type |

MCA's official Find CIN service explicitly supports searching for inactive CINs and previous company names, confirming that historical identifiers need special consideration. citeturn446630search0

### Rules that should not be hardcoded without further evidence

Do not automatically reject an identifier because\:

- Its incorporation year is unusually old.
- Its registration number consists of zeros.
- Its industry code is absent from the latest NIC dataset.
- Its LLPIN prefix appears unusual.
- Its state was created after the company's incorporation.
- Its listing and company-type combination appears uncommon.

These situations can be flagged for review, but the sources reviewed do not establish sufficient universal rejection rules.

## 9\. Information that cannot be extracted

An identifier is not a complete corporate profile.

| Information | CIN alone | LLPIN alone |
|--------|--------|--------|
| Entity classification | Yes | Yes |
| Encoded listing status | Yes | Not applicable |
| State of registration | Yes | No |
| Incorporation year | Yes | No |
| Company-type code | Yes | Not applicable |
| Industry code | Yes | No |
| Legal entity name | No | No |
| Exact incorporation date | No | No |
| Current registered address | No | No |
| Active or inactive status | No | No |
| Directors or partners | No | No |
| PAN or GSTIN | No | No |
| Authorised or paid-up capital | No | No |
| Revenue and profitability | No | No |
| Compliance or filing status | No | No |
| Actual registration existence | No | No |

MCA maintains many of these attributes separately in its master data and statutory filings. citeturn446630search13turn446630search9

## 10\. Structural validity vs actual registration verification

This is the most important distinction for FileSure's intended audience.

### Structural validity

Structural validation determines whether an identifier follows the expected format.

For example\:

**U72900TG2021PTC123456**

Structurally valid

Registration not verified

---

The identifier follows the expected structure. This does not establish that MCA has issued it.

This validation can be performed offline without accessing any external database.

### Actual registration verification

Registration verification determines whether an identifier exists in authoritative records and, where available, retrieves its current registration status.

Potential verification sources\:

| Source | Purpose |
|--------|--------|
| urlMCA Master Data Servicesturn446630search2 | Entity lookup and registration status |
| urlMCA Find CINturn446630search0 | Company identifiers and historical CIN lookup |
| urlMCA Find LLPINturn446630search1 | LLP identifier lookup |
| urlGovernment Company Master Dataturn446630search9 | Published company datasets and API-based data access |

The government open-data catalogue provides company master data, including registration information and company status. However, a published dataset may not reflect real-time changes.

MCA's Find CIN and Find LLPIN services also use CAPTCHA. Automated bulk verification should therefore rely on an authorised data source rather than assuming unrestricted programmatic access.

### Recommended application statuses

| Status | Meaning |
|--------|--------|
| Structurally valid | Format and recognised-code checks passed |
| Invalid format | One or more structural rules failed |
| Review required | Format passed but a code or combination needs confirmation |
| Not verified | No registration lookup performed |
| Registration verified | Matching authoritative record found |
| Not found | No match in the queried source |
| Verification unavailable | Lookup failed or source unavailable |

Registration verification should be displayed separately from structural validity.

Even a verified registration does not automatically establish that a company is active, compliant, financially sound or trustworthy.

## 11\. Recommended application output

For the assignment, I suggest a result table similar to the following.

## Validation results

Sample preview

Identifiers

# 3

Valid formats

# 2

Invalid formats

# 1

---

**U72900TG2021PTC123456**

---

**AAA-0001**

---

**U72900TG2099PTC123456**

Invalid incorporation year: 2099 is in the future.

Illustrative interface. No live registration lookup has been performed.

This presentation gives professional users a clear understanding of the results without misleading them about the level of verification performed.

## 12\. Assumptions and research limitations

The following assumptions should be explicitly documented in the project's README.

| Assumption | Confidence |
|--------|--------|
| CIN follows the six-segment, 21-character structure | Officially documented |
| L and U represent listing status | Officially documented |
| Six primary ownership codes follow the ASI manual | Government documented |
| Standard LLPIN contains three letters, a hyphen and four digits | Supported by official MCA records |
| LLPIN segments do not encode state or incorporation year | Supported by available documentation |
| Complete state-code dictionary | Requires further MCA dataset verification |
| Additional company-type codes | Requires further MCA dataset verification |
| Future incorporation years are invalid | Logical validation rule |
| Lowercase input can be normalised | Application design decision |
| No checksum validation is implemented | No official algorithm found |
| Offline validation is sufficient for the initial assignment | Proposed scope decision |

**Research limitation\:** I found authoritative government documentation confirming the CIN structure and six ownership codes, along with official historical LLPIN records. However, I did not establish a complete official specification covering every historical state code, company-type code, reserved sequence or exceptional identifier.

I would not claim 100% coverage of every MCA-issued identifier until the dictionaries have been tested against official master datasets.

## 13\. References

**1\. MCA Corporate Data Management — Metadata**

Primary technical reference for CIN segments and company master-data attributes.

urlOfficial MCA metadata documenthttps://www.mcacdm.nic.in/docs/metadata.pdf

---

**2\. Ministry of Statistics and Programme Implementation**

Annual Survey of Industries Manual 2022–23, Section 3.3.3. Documents CIN structure, industry classification and ownership codes.

urlOfficial ASI manualturn604043search7

---

**3\. Companies Act, 2013**

Section 7(3) concerns the allotment of CIN. Section 12(3)(c) concerns its use in company correspondence and official publications.

urlCompanies Act — India Codeturn604043search9

---

**4\. Limited Liability Partnership Act, 2008**

Legal framework governing LLP formation and registration, including Section 12.

urlLLP Act — India Codeturn604043search1

---

**5\. MCA — List of LLPs registered during 2009**

Direct evidence of LLPIN formatting and historical identifier issuance.

urlOfficial LLP registration listturn604043search8

---

**6\. Open Government Data Platform India**

MCA-contributed company master dataset, useful for verification and testing.

urlCompany Master Dataturn446630search9

---

**7\. Secondary reference — CIN and LLPIN Lookup**

Supplementary state and company-type mappings. Not treated as a statutory authority.

urlOfinLegal referenceturn446630search4

## 14\. Final recommendation for the FileSure assignment

Build the initial application as a **bulk CIN and LLPIN structural validator and metadata decoder**, with registration verification clearly separated as an optional capability.

The strongest engineering features would be\:

- Segment-specific validation errors.
- Configurable state and company-type dictionaries.
- Support for historical identifiers.
- Reliable handling of bulk input.
- Clear distinction between unavailable and non-applicable information.
- Transparent source attribution.
- Separation of structural validity from verified registration.
- Test cases covering normal inputs, malformed identifiers and historical exceptions.

For chartered accountants and corporate lawyers, accuracy and transparency are more important than populating every field. Showing “Not encoded in LLPIN” is preferable to guessing a state or incorporation year.

**No application code has been generated at this stage.** The above specification is intended for review before implementation.

---

## User

Based on your research, propose a suitable system architecture
for this application.

Compare vanilla JavaScript, React and a backend-based approach
in terms of maintainability, performance, complexity, privacy
and deployment.

The application should support large batches of identifiers,
work on mobile devices and be deployable on free hosting.

I prefer minimal dependencies and clear separation of concerns.

Recommend an architecture, explain your trade-offs and propose
a directory structure. Avoid unnecessary overengineering.

Do not implement anything yet.

---

## ChatGPT

# FileSure CIN &amp; LLPIN Checker — System Architecture

## 1\. Architecture objectives

Based on the identifier research and assignment requirements, the application should be designed around six priorities\:

- **Accuracy\:** Reliable identifier validation and precise error messages.
- **Performance\:** Efficient processing of thousands of identifiers.
- **Privacy\:** Avoid transmitting potentially confidential client lists to external servers.
- **Maintainability\:** Keep validation logic independent of the user interface.
- **Accessibility\:** Responsive design for desktop, tablet and mobile devices.
- **Simplicity\:** Minimal dependencies, infrastructure and deployment costs.

Since structural validation and metadata extraction are deterministic operations, they do not require a database, external API or backend server.

## 2\. Technology comparison

| Criteria | Vanilla JavaScript | React | Backend-based approach |
|--------|--------|--------|--------|
| Maintainability | High with modular architecture | High for complex interfaces | Requires frontend and backend maintenance |
| Performance | Excellent for this use case | Excellent with appropriate rendering optimisation | Additional network latency |
| Complexity | Low | Moderate | High |
| Dependencies | None required | React and build tooling | Server framework and potentially a database |
| Privacy | Processing stays in browser | Processing stays in browser if client-side | Identifiers transmitted to server |
| Large batch support | Excellent with batching | Excellent with batching and optimised rendering | Good, subject to server limits |
| Mobile support | Responsive CSS | Responsive CSS | Depends on frontend |
| Free hosting | Simple static hosting | Static hosting after build | Requires backend-compatible hosting |
| Offline processing | Possible | Possible | Generally unavailable |
| Deployment | Very simple | Requires a build step in typical setups | More configuration |
| Suitability | Excellent | Good | Unnecessary for initial scope |

### Option A — Vanilla JavaScript

Use HTML, CSS and modern JavaScript ES modules.

**Advantages\:** No runtime framework dependencies, fast initial loading, straightforward deployment, local processing and easy debugging.

**Disadvantages\:** DOM updates and application state must be managed manually. This can become difficult if the application develops into a large corporate intelligence dashboard.

For a focused identifier checker, these disadvantages are manageable through proper module separation.

### Option B — React

Use React components for the input area, summary statistics, validation results, filters and error messages.

**Advantages\:** Reusable components, structured state management and easier expansion into a larger application.

**Disadvantages\:** Additional dependencies, build tooling and bundle overhead. React does not inherently make identifier validation faster.

React would be appropriate if FileSure intended to expand the checker into a larger corporate intelligence product.

### Option C — Backend-based architecture

Use a frontend connected to a Node.js, Python FastAPI or similar backend.

**Advantages\:** Supports authenticated APIs, centralised verification, persistent records, access control and integration with authorised corporate databases.

**Disadvantages\:** Increased infrastructure complexity, network latency, privacy responsibilities and hosting limitations.

A backend becomes justified when actual MCA registration verification or persistent user data is required. It is unnecessary for structural validation alone.

## 3\. Recommended architecture

I recommend a **client-side, modular Vanilla JavaScript architecture** with no backend, no database and zero third-party runtime dependencies.

**Static Hosting**

HTML · CSS · JavaScript · Reference data

Initial application load

**User's browser**

Local processing

**Presentation layer**

Input · Buttons · Results · Filters

**Application controller**

Events · Batch processing · Application state

**Validation engine**

CIN and LLPIN rules

**Metadata decoder**

Identifier segments

**Reference data**

State codes · Company types · Listing codes

Identifiers never need to leave the browser

### Recommended technology stack

| Component | Technology |
|--------|--------|
| Structure | Semantic HTML5 |
| Styling | CSS3 |
| Application logic | Modern JavaScript |
| Module system | Native ES modules |
| Reference data | JavaScript lookup dictionaries |
| Application state | In-memory JavaScript objects |
| Large batch processing | Chunked processing |
| Background processing | Native Web Workers, if required |
| Testing | Node.js built-in test runner |
| Version control | Git |
| Hosting | GitHub Pages |
| Database | Not required |
| Backend | Not required |

This architecture requires no React, Bootstrap, Tailwind, Express, MongoDB or external validation libraries.

## 4\. Separation of concerns

The application should contain five logical layers, without introducing unnecessary abstraction.

**Presentation layer**

Displays the input area, validation results, error messages, summary statistics and pagination. Contains no identifier validation rules.

---

**Application controller**

Handles user actions, coordinates processing, maintains application state and passes results to the presentation layer.

---

**Validation engine**

Checks identifier length, character positions, recognised codes and year plausibility. Returns structured validation errors.

---

**Metadata decoder**

Extracts listing status, state, incorporation year and company type from valid identifier segments.

---

**Reference data layer**

Stores recognised codes independently of the validation logic, allowing future corrections without changing the core engine.

The validation engine and metadata decoder should be pure functions wherever possible. They should not access the DOM, modify global variables or make network requests.

This also allows the same validation logic to be reused in a future React application or backend service.

## 5\. Application data flow

One invalid identifier should never interrupt the processing of the remaining identifiers.

The application should preserve the original input, normalised identifier and original line number so users can easily locate and correct errors.

## 6\. Proposed directory structure

The following structure is sufficient for the assignment without overengineering.

**filesure-cin-llpin-checker/**

A package configuration is included only to simplify running automated tests. Node.js would be a development tool, not a production server requirement.

There is no need for separate repositories, service classes, database models, API controllers or dependency injection frameworks.

## 7\. Large batch processing strategy

For this application, the main performance bottleneck is likely to be rendering thousands of result rows rather than validating the identifiers themselves.

### 7.1 Computational complexity

Let \(n\) represent the number of identifiers and \(m\) represent the total input length.

| Operation | Time complexity |
|--------|--------|
| Input normalisation | O(m) |
| Validation of one standard identifier | O(1) |
| Metadata extraction | O(1) |
| Reference-code lookup | O(1) average |
| Batch validation | O(n) for bounded-length identifiers |
| Duplicate detection using a Set | O(n) average |
| Result storage | O(n), assuming bounded-length inputs |
| Rendering one page of k results | O(k) |

Since CINs and LLPINs have fixed standard lengths, individual validation operations are inexpensive.

### 7.2 Proposed batch targets

Proposed engineering targets — not measured benchmarks

I would initially design for 10,000 identifiers per batch and benchmark the application before setting a permanent maximum.

### 7.3 Performance techniques

| Technique | Purpose |
|--------|--------|
| Chunked processing | Prevent long-running tasks from freezing the interface |
| Pagination | Render only 25, 50 or 100 results at a time |
| Set-based duplicate detection | Avoid repeatedly searching previous entries |
| Predefined validation patterns | Avoid rebuilding validation rules for each identifier |
| Batched DOM updates | Reduce unnecessary rendering operations |
| Progress indicator | Inform users during large batch operations |
| Explicit validation button | Avoid revalidating the entire batch on every keystroke |

### 7.4 Should we use Web Workers?

Web Workers allow JavaScript processing to run separately from the main interface thread.

However, they introduce additional message handling and data-transfer overhead.

My recommendation is to begin with chunked processing and pagination. Introduce a Web Worker only if testing shows noticeable interface freezing on lower-powered mobile devices.

Reference: urlMDN — Web Workers APIhttps://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API\.

## 8\. Proposed result data model

Every processed identifier should return a consistent result structure, regardless of whether it is valid or invalid.

| Field | Purpose |
|--------|--------|
| Original input | Exact value entered by the user |
| Normalised identifier | Trimmed and uppercase value |
| Line number | Position in the original input |
| Entity type | Company, LLP or unknown |
| Structural status | Valid or invalid |
| Semantic status | Recognised, review required or not evaluated |
| Listing status | Listed, unlisted or not applicable |
| State code | Extracted state code, if available |
| State name | Decoded state name |
| Incorporation year | Extracted year, if available |
| Company type | Decoded classification |
| Registration number | Registration sequence as text |
| Errors | Collection of precise validation errors |
| Warnings | Unrecognised or exceptional codes |
| Duplicate status | Whether the identifier appeared previously |
| Verification status | Not verified |

The result model should distinguish between\:

- **Not applicable\:** Listing status for an LLP.
- **Not encoded\:** Incorporation year or state for an LLP.
- **Unknown\:** A code that is not recognised by the reference dictionary.
- **Not verified\:** Actual registration has not been checked.

This distinction makes the application more reliable for professional users.

## 9\. Responsive user interface

The interface should look like a professional corporate utility rather than a complex analytics dashboard.

Desktop layout

Table-based results for efficient comparison.

Mobile layout

```svg
<svg viewBox="0 0 320 258" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="87" y="2" width="146" height="254" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" /><rect x="93" y="9" width="134" height="23" rx="5" fill="#16334a" /><text x="100" y="23" font-size="9" font-weight="bold" fill="white">FileSure Checker</text><text x="99" y="47" font-size="9" font-weight="bold" fill="#16334a">Validate identifiers</text><rect x="99" y="55" width="122" height="43" rx="4" fill="white" stroke="#cbd5e1" /><text x="104" y="67" font-size="6.5" fill="#475569">U72900TG2021PTC123456</text><text x="104" y="79" font-size="7" fill="#475569">AAA-0001</text><rect x="99" y="104" width="122" height="20" rx="4" fill="#16334a" /><text x="160" y="117" font-size="8" text-anchor="middle" fill="white">Validate identifiers</text><rect x="99" y="130" width="122" height="22" rx="4" fill="#e2e8f0" /><text x="105" y="144" font-size="7" fill="#334155">100 total · 95 valid · 5 invalid</text><rect x="99" y="159" width="122" height="57" rx="4" fill="white" stroke="#cbd5e1" /><text x="105" y="170" font-size="6.7" font-weight="bold" fill="#334155">U72900TG2021PTC123456</text><text x="105" y="182" font-size="7" fill="#15803d">Structurally valid</text><text x="105" y="194" font-size="7" fill="#334155">State: Telangana</text><text x="105" y="206" font-size="7" fill="#334155">2021 · Private Limited</text><rect x="99" y="221" width="122" height="23" rx="4" fill="white" stroke="#cbd5e1" /><text x="105" y="235" font-size="8" fill="#334155">AAA-0001 · LLP</text></svg>
```

Stacked result cards without horizontal overflow.

*Conceptual wireframes, not an implemented interface.*

### Essential interface features

| Feature | Priority |
|--------|--------|
| Multiline identifier input | Essential |
| Validate and clear buttons | Essential |
| Total, valid and invalid counts | Essential |
| Detailed validation errors | Essential |
| Responsive results | Essential |
| Registration verification disclaimer | Essential |
| Valid, invalid and review filters | Recommended |
| Pagination | Recommended |
| CSV export | Optional enhancement |
| Dark mode | Not necessary |
| Login and user accounts | Not necessary |
| Charts and animations | Not necessary |

Accessibility should include proper form labels, keyboard navigation, readable contrast, descriptive error messages and status indicators that do not rely solely on colour.

## 10\. Privacy and security

Although CINs and LLPINs are generally public identifiers, a collected list of identifiers may reveal a firm's clients, acquisition targets or ongoing due diligence activities.

| Concern | Proposed solution |
|--------|--------|
| Confidential client lists | Process identifiers entirely in the browser |
| Data retention | Keep results in memory only |
| Third-party tracking | Avoid analytics and tracking scripts |
| External dependencies | Use native browser functionality |
| Cross-site scripting | Render user input as text, not executable HTML |
| Excessively large input | Enforce a documented input-size limit |
| Accidental form submission | Handle validation locally |
| CSV formula injection | Sanitize exported user-controlled values if CSV export is added |
| API credential exposure | Do not include secret keys in frontend files |

The application should display a short privacy notice\:

> All identifiers are processed locally in your browser. Your input is not uploaded to a server or stored by this application.

This statement should be verified through browser network testing before release. The hosting provider may still collect ordinary website access logs, such as IP addresses.

## 11\. Deployment strategy

The entire application can be deployed as static files.

| Hosting platform | Advantages | Suitability |
|--------|--------|--------|
| urlGitHub Pageshttps://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages?from=20423&from_column=20423&utm_source=chatgpt.com | Repository-based hosting, no build required | Recommended for assignment |
| urlCloudflare Pageshttps://developers.cloudflare.com/pages/framework-guides/deploy-anything/?utm_source=chatgpt.com | Static hosting and Git integration | Good alternative |
| urlNetlifyhttps://www.netlify.com/ | Simple static deployment and previews | Good alternative |
| urlVercelhttps://vercel.com/ | Convenient deployment workflows | More useful if adopting React |

GitHub Pages officially supports publishing HTML, CSS and JavaScript directly from a repository, including public repositories on GitHub Free. citeturn356185search0

### Proposed deployment workflow

**Local development**

**GitHub repository**

**Live website**

The final submission can include a live demo URL, source repository, README, research documentation and automated test results.

No paid server, database connection, environment secrets or production Node.js runtime would be required.

For a future commercial production deployment, hosting terms and usage limits should be reviewed separately.

## 12\. Testing strategy

Testing is particularly important because the target audience relies on accurate corporate information.

| Test category | Coverage |
|--------|--------|
| Unit tests | Individual CIN and LLPIN validation rules |
| Decoder tests | State, year, listing and company-type extraction |
| Boundary tests | Incorrect lengths, future years and leading zeros |
| Historical cases | Legacy codes and changed state boundaries |
| Batch tests | Mixed identifiers, duplicates and blank lines |
| Security tests | HTML injection and malformed input |
| Performance tests | 100, 1,000 and 10,000 identifiers |
| Responsive tests | Mobile, tablet and desktop |
| Browser tests | Chrome, Edge, Firefox and Safari |
| Privacy tests | Confirm identifiers are not transmitted |

The native Node.js test runner is sufficient for automated testing of the core logic. A third-party testing framework is not necessary for the initial version.

Reference: urlNode.js — Test Runnerhttps://nodejs.org/api/test.html\.

## 13\. Future extensibility

The modular architecture allows the application to evolve without rewriting its validation engine.

| Future requirement | Architectural change |
|--------|--------|
| Actual MCA registration verification | Add an authorised verification service |
| Company name and registration status | Integrate an authoritative master-data source |
| CSV file uploads | Add a file-input parser |
| Excel export | Add an export module |
| Complex dashboard | Consider migrating the UI to React |
| Saved validation history | Introduce optional persistent storage |
| Public validation API | Reuse the core engine in a backend |

These features should only be introduced when there is a confirmed requirement.

## 14\. Architecture decision record

| Decision | Selected approach | Reason |
|--------|--------|--------|
| Frontend framework | Vanilla JavaScript | Minimal dependencies |
| Architecture | Modular client-side | Clear separation of concerns |
| Processing | Browser-based | Performance and privacy |
| Backend | None | No server-side operation required |
| Database | None | No persistent data required |
| Reference data | Static dictionaries | Easy maintenance |
| Batch rendering | Pagination | Efficient mobile performance |
| Testing | Native Node.js test runner | No additional testing dependencies |
| Deployment | GitHub Pages | Simple, free assignment hosting |
| Registration verification | Outside initial scope | Requires authoritative data access |

## 15\. Assumptions and limitations

The following are proposed engineering decisions rather than confirmed FileSure requirements.

- The initial scope is structural validation and metadata decoding, not live MCA registration verification.
- A batch of 10,000 identifiers is a proposed testing target. Actual performance must be measured.
- The complete historical state and company-type dictionaries still require further verification, as identified in the research phase.
- Unknown codes should produce review warnings instead of unsupported claims of invalid registration.
- Web Workers, CSV export and persistent storage are optional enhancements, not mandatory dependencies.
- Mobile performance and browser compatibility have not yet been tested.

## 16\. Final recommendation

Selected architecture

# Modular Vanilla JavaScript

Runtime dependencies

# 0

Target batch size

# 10,000

Backend servers

# 0

Target hosting cost

# ₹0

---

Client-side validation

Independent validation engine

Mobile-first responsive design

Maintainable reference dictionaries

Privacy-focused processing

For the FileSure engineering assignment, choosing Vanilla JavaScript over React demonstrates that the technology was selected according to the problem's requirements rather than simply using a familiar framework.

The application can remain small, fast, maintainable and professionally designed while retaining the flexibility to support more advanced corporate intelligence features later.

**No implementation has been started.** This architecture is proposed for your review before proceeding to development.

---

