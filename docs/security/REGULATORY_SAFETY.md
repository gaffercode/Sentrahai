# Regulatory & Clinical Safety Boundaries — Sentraverse

> Clinical safety posture, regulatory references, non-medical-device boundaries, and human decision authority for `projects/healthcare/sentrahai`.

---

## 1. Non-Medical-Device & CDSS Boundary

Sentraverse is a **public product showcase and clinical reference website**. Under [LICENSE](../../LICENSE) and `/terms` ([app/terms/page.tsx](../../app/terms/page.tsx)):

- Sentra AI is positioned strictly as a **Clinical Decision Support System (CDSS)** designed to assist — never replace — licensed healthcare professionals.
- It is **not** a certified medical device under BPOM, Kemenkes RI, FDA, EU MDR, or equivalent regulatory frameworks unless separately documented for a specific downstream clinical application.
- All diagnostic, therapeutic, prescription, and referral authority rests solely with the treating licensed clinician.

---

## 2. Clinical Content Governance & Human Authority

| Surface | Clinical Content Present | Authority & Sign-Off Rule |
|---|---|---|
| Landing Copy & Metadata ([app/layout.tsx](../../app/layout.tsx), [components/Hero.tsx](../../components/Hero.tsx), [components/Services.tsx](../../components/Services.tsx)) | Quantitative metrics (`40%` misdiagnosis reduction, `97.2%` triage accuracy, `3×` faster decisions, 7 clinical protocols) & JSON-LD `SoftwareApplication.featureList` | Quantitative clinical efficacy claims require explicit verification and approval by Chief (`dr. Ferdi Iskandar`) before modification or publication. |
| Interactive Clinical Demos (`SentraSim`, `Audrey`, `ClinicalTrajectory`, `ClinicalPrognosis`) | Simulated CAP (46F), Appendicitis (Alvarado 7/10), and HTN + DM Type 2 longitudinal scenarios | Strictly synthetic illustrative data; no live patient inference or external clinical DB connection. Plausibility reviewed by Chief. |
| Sentrapedia ([app/sentrapedia/page.tsx](../../app/sentrapedia/page.tsx), [components/sentrapedia/diseases-data.ts](../../components/sentrapedia/diseases-data.ts)) | 144 SKDI Level 4A primary-care conditions, ICD-10 codes, first-line regimens, and referral red flags | Open educational/grounding reference with SKDI as the scope reference and KMK 1186/2022 as amended by KMK 1936/2022 as a general FKTP practice-guideline reference, not a condition-by-condition validation; does not execute automated diagnosis or clinical orders. |
| `POST /api/sentra-assist` ([app/api/sentra-assist/route.ts](../../app/api/sentra-assist/route.ts)) | Edge Gemini proxy with CDSS Indonesian system prompt instructing probabilistic differential framing and physician final authority | Requires `GEMINI_API_KEY` (unconfigured by default); has no clinical safety filter beyond upstream model + system prompt, and is not wired into the public UI. |
| `public/llms.txt` ([public/llms.txt](../../public/llms.txt)) | Machine-readable AI summary citing pilot collaboration with RSIA Melinda DHAI and 7 protocols | Must stay synchronized with Chief-verified claims; must never claim unverified certifications or live PHI processing. |

---

## 3. Prohibited Claims & Escalation Path

1. **No PHI ingestion**: Sentraverse must not accept, log, or store real patient identifiers.
2. **No fabricated regulatory clearances**: Never claim Kemenkes/BPOM/FDA medical device clearance or production clinical validation without verifiable external documentation.
3. **Escalation**: Any suspected clinical misinformation, unsafe recommendation in `/sentrapedia` or `/api/sentra-assist`, or accidental PHI exposure must be escalated immediately to Chief (`dr. Ferdi Iskandar`, `drferdiiskandar@melinda.co.id` / `drferdiiskandar@sentrahai.com`).
