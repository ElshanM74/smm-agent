# Multi-Country Public Procurement Intelligence — Research Report

**For:** AZTender / ProcureScope (extending the Azerbaijan baseline analysis)
**Date:** 2026-06-20
**Coverage:** CIS / post-Soviet · GCC / Gulf · EU & Eastern Europe · Turkey & Iran
**Machine-readable companion:** [`aztender-integration/data/country_intelligence.json`](../aztender-integration/data/country_intelligence.json)

> **Method & reliability note.** Compiled from fan-out web research (UN EGDI 2024, World Bank GTMI, EU Single Market Scoreboard, Open Contracting Partnership registry, Transparency International CPI 2024, Government Transparency Institute / DIGIWHIST, OCCRP, OLAF/EPPO, TI national chapters, KOBİA/Ministry of Economy AZ). Many primary government/PDF hosts returned HTTP 403 to automated fetch, so several figures were captured via search-index snippets of those same sources and cross-checked across outlets. Numbers carry a year; gaps are explicit. **Re-verify load-bearing figures against the primary PDFs/datasets before any external publication.**

---

## 0. Executive summary

Three questions drove this research, mapped to three analytical blocks:

- **Block A — Which government structures digitalize procurement the most?** Leaders by *digital readiness*: **Saudi Arabia (EGDI #6), UAE (#11), Bahrain (#18), Kazakhstan (#24), Turkey (#27), Ukraine (#30)**. But high EGDI ≠ open data: the **GCC and Turkey score very high on e-government yet publish essentially no machine-readable procurement data**. The genuine *open-contracting* leaders are **Ukraine (Prozorro), Georgia, Kazakhstan, Armenia, Kyrgyzstan and Poland** — all live OCDS publishers with APIs.
- **Block B — Where do the same companies keep winning big tenders?** Strongest documented concentration: **Turkey ("Gang of Five", tenders > the entire 2020 state budget), Iran (IRGC's Khatam al-Anbiya, ~$50bn no-bid), Romania (70% of construction authorities had one dominant contractor; COVID top-quartile winners took 88–96%), Bulgaria (state-capture clusters), Kyrgyzstan (presidential proxy firms, OCCRP ~$137M)**. Highest **single-bid rates**: Ukraine ~61%, Poland 56%, Romania 44%, Lithuania 44%, Bulgaria 36% (+20% no-call).
- **Block C — Azerbaijan startups with tax-exemption certificates × tender wins.** **There is no public, machine-readable link between certificate holders and tender winners, and no documented example of a certified startup winning a matching tender.** The certificate side (KOBİA) publishes only counts (182 in Dec-2024 → 263 in Mar-2026), not a holder registry; the procurement side (etender.gov.az) has no API/OCDS and poor post-award disclosure. A match must be **built manually**, keyed on **VÖEN** (tax ID). Full methodology in §5.

**Where analytics adds the most value** = high concentration risk **and** low data openness (the gap nobody fills): **GCC (Saudi/UAE/Bahrain), Turkey, Romania, Bulgaria, Uzbekistan, Azerbaijan.** Easiest automated coverage (open data ready): **Ukraine, Georgia, Kazakhstan, Poland, Armenia, EU/TED.**

---

## 1. Comparative scorecard

| Country | Region | EGDI 2024 (rank / score) | GTMI '22 | Portal API | Native OCDS | Single-bid / non-competitive | CPI 2024 |
|---|---|---|---|---|---|---|---|
| **Azerbaijan** (baseline) | CIS | 74 / 0.7607 | A | ❌ | ❌ | single-source **46.7%** (’20), ~57% direct (’24) | n/a |
| Kazakhstan | CIS | **24 / 0.9009** | A | ✅ REST+GraphQL | ✅ | single-source 81%→**23.5%** (’24) | 40 / 88 |
| Ukraine (Prozorro) | CIS | 30 / 0.8841 | A | ✅ | ✅ v1.1 | single-bid **~61%** (’24) | n/a |
| Uzbekistan | CIS | 63 / 0.7999 | A | ❌ | ❌ | direct **56.8%** (’24) | 32 / 121 |
| Georgia | CIS | 69 / 0.7792 | B | ✅ | ✅ CC0, 3-day | simplified **45%** of value (’23) | n/a |
| Armenia | CIS | 48 / 0.8422 | B | ✅ | ✅ | non-competitive **49%** value (’18) | n/a |
| Kyrgyzstan | CIS | 78 / 0.7316 | B | ✅ | ✅ | direct 4% (’21); 2022 secrecy law | 25 |
| **Saudi Arabia** | GCC | **6 / 0.96022** | – | ❌ | ❌ | not published | n/a |
| UAE | GCC | 11 / 0.9533 | – | ❌ | ❌ | not published | n/a |
| Bahrain | GCC | 18 / 0.9196 | – | ❌ | ❌ | not published | n/a |
| Oman | GCC | 41 / 0.8576 | – | ❌ | ❌ | not published | n/a |
| Qatar | GCC | 53 / – | – | ❌ | ❌ | not published | n/a |
| Kuwait | GCC | 66 / 0.7812 | – | ❌ | ❌ | top-5 <40% (’25, est.) | n/a |
| EU (TED) | EU | – | – | ✅ anon | ❌ (OCP profiles) | EU avg single-bid **28%** | – |
| Poland | EU | – | – | ✅ | ✅ (since ’18) | single-bid **56%** | 53 / 53 |
| Romania | EU | – | – | ⚠️ undocumented | ⚠️ committed | single-bid **44%** | 46 |
| Bulgaria | EU | – | – | ❌ | ❌ | single-bid **36%**, no-call **20%** | 43 / 76 |
| Estonia | EU | – | – | ✅ | ❌ (OpenTender) | single-bid ~30% | **76 / 13** |
| Latvia | EU | – | – | ⚠️ download | ❌ (OpenTender) | single-bid **22%** | 59 / 38 |
| Lithuania | EU | – | – | ❌ | ⚠️ planned | single-bid **44%** | 63 / 32 |
| **Turkey** | TR | 27 / 0.8913 | – | ❌ (unofficial) | ❌ | "Gang of Five" — see §4 | n/a |
| Iran | TR | 101 / 0.6564 | – | ❌ | ❌ | IRGC Khatam al-Anbiya | n/a |

*GTMI: only World Bank group letters (A/B) were retrievable; exact numeric scores live in the WB GTMI dataset (data360.worldbank.org/en/dataset/WB_GTMI) which blocked automated fetch.*

---

## 2. Block A — Digitalization readiness (who digitalizes procurement, and how openly)

**Two different things are often conflated:** *e-government maturity* (EGDI) and *procurement data openness* (API/OCDS). The most actionable map separates them:

- **High EGDI + high data openness (best-case):** Kazakhstan, Ukraine, Estonia, Poland. → Automated AZTender ingestion is trivial.
- **High EGDI + closed procurement data (the paradox):** **Saudi Arabia, UAE, Bahrain, Turkey.** World-class digital government, but procurement awards are published only as PDFs/gazette listings — *no* OCDS, *no* API, *no* method-split. → Largest analytics gap.
- **Mid EGDI + open data (over-performers):** Georgia (CC0, 3-day refresh), Armenia (live OCDS), Kyrgyzstan (OCDS since 2019). → Punch above their weight on transparency.
- **Mid EGDI + closed data:** Uzbekistan (Group A GTMI, "Very High" EGDI, but no OCDS and fragmented across xarid.uz / xarid.uzex.uz / xt-xarid.uz / xarid.mf.uz).

**Open-data leaders (live OCDS + API), ready to plug in:**
| Country | OCDS endpoint | Notes |
|---|---|---|
| Ukraine | `public-api.prozorro.gov.ua/api/2.5?opt_schema=ocds` | OCDS v1.1, weekly bulk, BI Prozorro (49 dashboards) |
| Georgia | `odapi.spa.ge` | OCDS v1.1, **CC0**, refreshed every 3 days, Swagger docs |
| Kazakhstan | `ows.goszakup.gov.kz/v2/ocds` (+ GraphQL) | token-gated; general gov only |
| Armenia | `armeps.am/ocds/release` | live OCDS release-packages |
| Kyrgyzstan | OCP registry publication 29 | OCDS back to 2019 |
| Poland | OCID `ocds-148610`, BZP API | strongest native OCDS in Eastern Europe |
| EU/TED | `api.ted.europa.eu/v3/notices/search` | anonymous; eForms XML; OCDS via OCP profiles only |

**Cross-EU layer:** **OpenTender.eu / DIGIWHIST** (Government Transparency Institute) republishes **OCDS for ~35 jurisdictions** (incl. Bulgaria, Romania, Estonia, Latvia, Lithuania where there is no native OCDS) — the single best fallback source for the EU set.

**Government structures investing most in digitalization (by spend signal):** Saudi Arabia (Vision 2030, NEOM), UAE (Digital Government Strategy 2025), Kazakhstan (general-gov procurement ~$25.1bn in 2024; all state-regulated ~$61bn, ~23% of GDP), Turkey (e-Devlet: 68.2M users ≈ 96% of 15+ population), Bahrain (Cloud-First since 2017; 1,385+ services migrated). Exact IT line-items are mostly not public — flagged.

---

## 3. Block B — Winner concentration & collusion risk

### Quantitative competition signal (single-bid / non-competitive share)
- **Ukraine ~61%** single-bid (only 39.15% of competitive procurements drew 2+ bids; ~1.9 bidders/lot, TI Ukraine 2025) — high risk *despite* world-leading transparency.
- **Poland 56%**, **Romania 44%**, **Lithuania 44%**, **Bulgaria 36%** single-bid (EU Single Market Scoreboard 2024; EU avg 28%, red-flag threshold 20%). **Bulgaria's 20% "no-call" rate** is among the EU's worst.
- **Uzbekistan 56.8%** and **Azerbaijan ~57%** by *direct contract* (different denominator than single-bid, but the dominant non-competitive proxy).
- **Latvia 22%** and **Estonia ~30%** are the clean end of the EU set (Estonia CPI 76, rank 13).
- **Kazakhstan** is the clearest *improver*: single-source 81% (2017) → 23.5% (2024); avg bidders 3.16 → 4.2.

### Documented "same firms keep winning" cases (strongest evidence)
- **Turkey — "Gang of Five" (Beşli Çete): Cengiz, Limak, Kolin, Kalyon, MNG/Makyol.** Tenders won ≈ **$150bn** (CHP MP, 2020) — **exceeding the entire 2020 central-government budget**; five Turkish firms rank among the **world's top-10 infrastructure public-tender winners** (World Bank PPI 1990–2018); Istanbul Airport = €22bn IGA consortium (2013). Mechanism: Law 4734 amended **~191 times**, plus Article **21(b)** negotiated-procedure and exemption abuse (Esen & Gümüşçü; Gürakar 2016).
- **Iran — Khatam al-Anbiya (KAA/GHORB), the IRGC engineering arm.** 800+ registered companies, ~1,700 government contracts, **~$50bn+ largely no-bid**; EU/UN/OFAC-sanctioned. Concentration *outside* meaningful competition.
- **Romania.** Construction 2009–2014: **28%** of contracting authorities had a single procurement partner; **70%** had one contractor doing >50% of spend (ANTICORRP / Doroftei & Dimulescu). COVID healthcare: top-quartile winners captured **88–96%** of surge funds (GTI/SELDI). **OLAF 2023: Romania #1 in the EU (16 investigations).**
- **Bulgaria.** Recurring buyer-supplier clusters that "gained power over a larger share of contracts since 2016"; political connections raise risk (**World Bank PRWP 10444, 2023 — "state capture"**).
- **Kyrgyzstan.** ~5 proxy firms linked to the Presidential Administrative Directorate ran ≥11 major state projects (OCCRP 2024; ≥6 worth ~$137M). Compounded by the **2022 law** that hides ~⅓ of budget spending (state-owned companies exempt from tendering/publishing).
- **GCC.** Cannot be quantified (no structured award data), but qualitatively: state-linked incumbents (e.g. Bahrain's **Beyon/BNET** in telecom & gov-IT) and global vendors (**SAP / Oracle / AWS** + local SIs) recur across digital-government awards.

### Risk-flagging infrastructure already in the field
- **DOZORRO** (TI Ukraine) — AI-based pattern detection on Prozorro CDB.
- **Ukraine State Audit Service** — automatic checks against **35 risk indicators**.
- **Government Transparency Institute CRI** — 0–1 Corruption Risk Index built on red flags (single bidding = most reliable proxy; no-call; non-open procedure; short ad period; subjective award criteria; abnormal decision period; tax-haven supplier). Global Public Procurement Dataset ≈ 72M contracts, 42 countries.

---

## 4. Block C — Azerbaijan: startup tax-exemption certificate × tender wins

### The certificate
- **Issuer:** **KOBİA / SMBDA** (Small and Medium Business Development Agency), under the **Ministry of Economy**. Applications → Expert Council (~30-day review) → grant/refuse.
  *Common confusion:* **IRIA/IDDA** (idda.az, Ministry of Digital Development & Transport) runs innovation **funding** — it does **not** issue the tax certificate.
- **Legal basis:** Tax Code **Art. 102.1.31** (income tax, individuals) and **Art. 106.1.23** (profit tax, legal entities) — **3-year exemption on innovation-activity income only**. Amending **Law No. 1356-VQD (30 Nov 2018, eff. 1 Jan 2019)**. "Startup" criteria set by Cabinet decision **29 Jan 2021**. Micro & small subjects only. *A startup-specific simplified-tax exemption is NOT confirmed (likely conflation).*
- **How many:** **182** (4 Dec 2024) → **263** (Mar 2026) → ~**282** (Jun 2026, approximate). **No public holder registry** — only aggregate/per-batch counts and sector breakdowns. Named sample (from a KOBİA batch): İmza İdea Lab, Baysart, NM Soft, SALAMXPERT, AL Digital, TTC Service, Narchin, RR Company.

### The procurement side
- **etender.gov.az**, operated by the **Antimonopoly Agency under the President** (since Aug 2024); new Public Procurement Law in force Jan 2024. Result protocols list 1st/2nd/3rd suppliers + prices, **but there is no API/OCDS**, ~**57%** of 2024 purchases were direct contracts, and post-award disclosure is rated poor (TPP ~49%).

### The honest answer to the cross-reference question
**No public, machine-readable link exists between certificate holders and tender winners, and no documented example of a certified startup winning a tender that matches its certificate was found.** Both datasets are weak on the public side. The join key is **VÖEN** (10-digit tax ID; free public search at taxes.gov.az). Beneficial ownership is **not** public.

### Methodology to build the cross-reference (primary data collection)
1. **Assemble the holder list** — scrape every KOBİA / Ministry of Economy certificate-batch press release (smb.gov.az/all-news, economy.gov.az/post) **or** file an information request (məlumat sorğusu) to KOBİA for the list with VÖENs (most reliable).
2. **Resolve each holder → VÖEN** via taxes.gov.az / e-taxes commersialChecker (caps, drop the legal-form suffix). VÖEN is the canonical join key; name-matching alone is unreliable.
3. **Harvest tender winners** from etender.gov.az result protocols (winner name, VÖEN if shown, subject, amount, buyer, date).
4. **Join on VÖEN** (fuzzy name match as fallback/validation).
5. **Activity-match** the tender subject vs the startup's certified innovation activity → flag wins **outside** certified scope (a potential certificate/tax-exemption-misuse signal — exactly the kind of red flag AZTender can productize).
6. **Carry the caveats:** beneficial ownership not public (no related-party detection); ~57% direct procurement may never appear as competitive results; shallow disclosure means some wins are simply unpublished.

**Items still needing primary confirmation:** verbatim Tax Code Art. 102.1.31 / 106.1.23 text (e-qanun.az); Cabinet decision number for the 29 Jan 2021 criteria (reported No. 20); whether etender.gov.az exposes winner name + VÖEN without login; the latest cumulative count (~282).

---

## 5. Recommendations for AZTender / ProcureScope

1. **Phase 1 — open-data countries (fast wins):** ingest Ukraine, Georgia, Kazakhstan, Armenia, Kyrgyzstan, Poland and EU/TED via their OCDS/APIs; for Romania/Bulgaria/Baltics use OpenTender.eu. These give immediate multi-country single-bid and concentration scoring with zero scraping.
2. **Phase 2 — high-value, closed markets (the moat):** Saudi Arabia, UAE, Bahrain, Turkey, Uzbekistan, Azerbaijan — high spend / high concentration / **no open data**. Build portal harvesters + structuring here; this is where AZTender's differentiation lives because no one else has the data.
3. **Collusion engine:** reuse the GTI CRI red-flag set (single bidding, no-call, non-open procedure, short ad window, subjective criteria, abnormal decision period, tax-haven/related supplier). Calibrate against EU Single Market Scoreboard benchmarks (EU avg single-bid 28%, red threshold 20%).
4. **Azerbaijan certificate module (unique IP):** implement the §4 VÖEN-keyed pipeline as a standalone "certificate-misuse / tax-exemption abuse" detector — a feature no generic tender tool offers.
5. **Compliance gating:** exclude/segregate **Iran** (OFAC/EU/UN sanctions; KAA-linked entities) from any commercial flow; EU AI Act audit-chain applies to the EU set.

---

## 6. Key sources

UN E-Government Survey 2024 (EGDI) · World Bank GovTech Maturity Index 2022 (data360.worldbank.org/en/dataset/WB_GTMI) · EU Single Market & Competitiveness Scoreboard — Public Procurement · Open Contracting Partnership Data Registry (data.open-contracting.org) · Transparency International CPI 2024 · Government Transparency Institute / DIGIWHIST / OpenTender.eu · ECA Special Report 28/2023 · World Bank PRWP 10444 (Bulgaria state capture, 2023) · ANTICORRP (Romania) · OCCRP (Kyrgyzstan, 2024) · OLAF Report 2023 / EPPO · TI Ukraine (Prozorro/DOZORRO), TI Georgia, TI Armenia, TI Lithuania · KOBİA / Ministry of Economy AZ, e-qanun.az, taxes.gov.az · Iran Watch / UANI / OFAC (Khatam al-Anbiya) · Esen & Gümüşçü; Gürakar (2016) "Politics of Favoritism in Public Procurement in Turkey".

*Full per-country source URLs are in the JSON companion under each country's `sources[]`.*
