# CIN LLPIN Research

Export of visible conversation text, December 28, 2026. Messages are in chronological order. Non-text interface elements, files, and embedded citations may not be reproduced by this export.

## User

I have a take-home assignment from FileSure. I need to build a CIN and LLPIN checker. Before we start coding, research how these identifiers work and explain their structure with examples. Use official sources wherever possible.

---

## ChatGPT

# CIN and LLPIN Checker – Research and Requirements

For your FileSure take-home assignment, the first step is to understand how Indian corporate identification numbers are structured, what information can be extracted from them, and what requires verification against government records.

The two identifiers are issued under the Ministry of Corporate Affairs (MCA), Government of India.

| Feature | CIN | LLPIN |
|--------|--------|--------|
| Full form | Corporate Identity Number | Limited Liability Partnership Identification Number |
| Applicable to | Registered companies | Limited Liability Partnerships |
| Length | 21 characters | 8 characters, including hyphen |
| Format | Alphanumeric | Three letters, hyphen, four digits |
| Contains incorporation details | Yes | No |
| Issuing authority | Registrar of Companies | Registrar of Companies |

An important distinction for your application is that **a structurally valid identifier does not necessarily belong to a registered entity.**

## 1\. CIN structure

According to the official MCA corporate data metadata document, a CIN consists of six segments representing listing status, industry, state, incorporation year, company type and registration number. citeturn273250search12

Example CIN — 21 characters

U72900TG2024PTC123456

| Position | Length | Example | Meaning |
|--------|--------|--------|--------|
| 1 | 1 | U | Listing status |
| 2–6 | 5 | 72900 | Industry code |
| 7–8 | 2 | TG | State code |
| 9–12 | 4 | 2024 | Incorporation year |
| 13–15 | 3 | PTC | Company type |
| 16–21 | 6 | 123456 | Registration number |

### A. Listing status

| Code | Meaning |
|--------|--------|
| L | Listed company |
| U | Unlisted company |

Any other character in the first position should produce a validation error.

### B. Industry code

The next five digits represent the company's economic activity using an industry classification code.

For the initial version of your application, validate that this segment contains exactly five numeric digits. Full industry-code verification requires an appropriate official classification dataset, including historical codes.

### C. State of registration

Common state codes include\:

| Code | State |
|--------|--------|
| TG | Telangana |
| AP | Andhra Pradesh |
| MH | Maharashtra |
| KA | Karnataka |
| TN | Tamil Nadu |
| DL | Delhi |
| GJ | Gujarat |
| RJ | Rajasthan |
| UP | Uttar Pradesh |
| WB | West Bengal |
| KL | Kerala |
| HR | Haryana |
| PB | Punjab |
| BR | Bihar |
| OR | Odisha |
| MP | Madhya Pradesh |

These are examples, not an exhaustive list. Your checker should also account for historical state and union territory codes.

### D. Year of incorporation

This is a four-digit calendar year.

Examples: `1995`, `2008`, `2024`\.

Recommended validation\:

- Must contain four digits.
- Must not be a future year.
- Must represent a plausible incorporation year.
- Do not reject companies incorporated before 1956 or 2013 simply because they predate modern Companies Acts.

### E. Company type

| Code | Meaning |
|--------|--------|
| PTC | Private Limited Company |
| PLC | Public Limited Company |
| OPC | One Person Company |
| NPL | Not-for-profit company |
| GOI | Government of India company |
| SGC | State Government company |
| FTC | Subsidiary of a foreign company |
| ULT | Unlimited company |
| GAP | General Association Public |
| GAT | General Association Private |

The common codes are supported by published CIN explanations. However, a complete official enumeration, particularly for uncommon and legacy codes, needs further verification before enforcing a strict whitelist. citeturn273250search2turn273250search7

### F. Registration number

The final six digits represent the registration number assigned by the ROC.

Leading zeros must be preserved. For example, `000123` should remain a string rather than being converted to the number `123`\.

## 2\. LLPIN structure

An LLPIN identifies a Limited Liability Partnership registered in India.

Example LLPIN — 8 characters

```svg
<svg viewBox="0 0 340 115" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="58" y="18" width="96" height="43" rx="6" fill="#2563eb" fill-opacity=".12" stroke="#2563eb" /><text x="106" y="46" font-size="24" font-weight="bold" fill="#2563eb" text-anchor="middle">ABC</text><text x="170" y="46" font-size="24" fill="currentColor" text-anchor="middle">-</text><rect x="186" y="18" width="96" height="43" rx="6" fill="#0d9488" fill-opacity=".12" stroke="#0d9488" /><text x="234" y="46" font-size="24" font-weight="bold" fill="#0d9488" text-anchor="middle">1234</text><path d="M106 61 V77 M234 61 V77" stroke="currentColor" opacity=".5" /><text x="106" y="92" font-size="12" fill="currentColor" text-anchor="middle">Alphabetic series</text><text x="234" y="92" font-size="12" fill="currentColor" text-anchor="middle">Numeric series</text></svg>
```

| Position | Example | Meaning |
|--------|--------|--------|
| 1–3 | ABC | Alphabetic series |
| 4 | \- | Mandatory separator |
| 5–8 | 1234 | Numeric series |

Unlike CIN, LLPIN does not directly encode the state, incorporation year, industry or listing status.

MCA provides a dedicated LLPIN search facility and uses approved LLPINs to retrieve registered entity details in statutory forms. citeturn273250search0turn273250search14

For your application, an LLPIN result should look like this\:

**ABC-1234**

(Valid format)

---

Never attempt to derive a state or year from the alphabetic or numeric series.

## 3\. Real-world examples from government records

| Entity name | Identifier |
|--------|--------|
| IMOST Academy (India) Private Limited | `U80302KL2014PTC037125` |
| Matrix Open Source Innovations LLP | `AAA-1403` |
| Impero Ceramic LLP | `AAO-0420` |
| Digital Gurukulam LLP | `AAP-4117` |

These identifiers appear in official IBBI and MCA records and can be used as test fixtures. Their current registration status has not been verified. citeturn838398search12turn838398search38turn838398search37

## 4\. Proposed validation rules

Before implementing the application, we should define the expected validation behaviour.

| Validation rule | CIN | LLPIN |
|--------|--------|--------|
| Trim surrounding whitespace | Yes | Yes |
| Convert lowercase to uppercase | Yes | Yes |
| Validate exact length | 21 | 8 |
| Validate character positions | Yes | Yes |
| Validate listing code | Yes | N/A |
| Validate state code | Yes | N/A |
| Validate incorporation year | Yes | N/A |
| Validate company type | Yes | N/A |
| Validate hyphen position | N/A | Yes |
| Detect duplicate inputs | Yes | Yes |
| Preserve leading zeros | Yes | Yes |

### Example validation errors

Your application should provide specific error messages instead of simply displaying "Invalid identifier."

| Input | Expected result |
|--------|--------|
| `U72900TG2024PTC123456` | Valid format |
| `X72900TG2024PTC123456` | Invalid listing status. Expected L or U. |
| `U72900ZZ2024PTC123456` | Unrecognised state code: ZZ. |
| `U72900TG2099PTC123456` | Incorporation year cannot be in the future. |
| `U72900TG2024PTC12345` | CIN must contain 21 characters. |
| `ABC-1234` | Valid format |
| `ABC1234` | Missing hyphen after the third character. |
| `AB1-1234` | First three characters must be letters. |
| `ABC-12X4` | Last four characters must be digits. |
| `abc-1234` | Valid after normalization |

These are proposed test cases, not confirmed registration records.

## 5\. Format validation vs actual verification

This is one of the most important engineering decisions for the assignment.

**Format validation**

Can be performed locally without an API.

- Length
- Character pattern
- Recognised codes
- Encoded information

**Registry verification**

Requires authoritative company records.

- Actual existence
- Company name
- Active or inactive status
- LLP incorporation details

MCA's Master Data Services provide registered company and LLP information. citeturn838398search33

A correctly formatted CIN could be fabricated, outdated or associated with a struck-off company. Therefore, our application should use **Valid Format** rather than **Verified Company** unless an actual registry lookup has been performed.

## 6\. Proposed processing workflow

## 7\. Official reference sources

**urlMCA Corporate Data Metadatahttps://www.mcacdm.nic.in/docs/metadata.pdf?utm_source=chatgpt.com#page=1**

Primary reference for the six segments of a CIN.

---

**urlMCA – Find CINhttps://mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html?utm_source=chatgpt.com**

Official company identifier search facility.

---

**urlMCA – Find LLPINhttps://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html?utm_source=chatgpt.com**

Official LLP identifier search facility.

---

**urlMCA LLP Form 3 – Official FAQshttps://www.mca.gov.in/content/dam/mca/pdf/Revised-Filing-Steps-and-FAQs-of-Form-3-LLP-20230607.pdf?utm_source=chatgpt.com#page=4**

Government documentation containing LLPIN format examples.

---

**urlMCA21 Official User Guidehttps://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf?utm_source=chatgpt.com#page=24**

Instructions for retrieving company and LLP master data.

## 8\. Final recommendation for FileSure

For this assignment, I recommend building a checker that supports\:

- Bulk CIN and LLPIN validation.
- Automatic entity classification.
- Accurate extraction of encoded information.
- Segment-specific validation errors.
- Duplicate detection.
- Mobile-friendly results.
- CSV export.
- A clear distinction between format validation and government verification.

**Research limitations\:** The core CIN structure is confirmed by official MCA documentation, and the LLPIN pattern is supported by official examples. However, an exhaustive official list of historical state codes, company-type codes and LLPIN allocation rules has not yet been established. I also have not confirmed access to an authorised live MCA API.

We should document these limitations rather than make unsupported assumptions.

**Next step\:** Decide the system architecture, technology stack, directory structure and validation strategy before writing any code.

---

