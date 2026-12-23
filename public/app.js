/* Anyting Possible — v2.2 Multi-Page Interactive Conversion & Bilingual Engine */
(function () {
 "use strict";

 /**
 * ZERO-COST GOOGLE APPS SCRIPT WEBHOOK CONFIGURATION:
 * Option 1 (Cloudflare Pages Server-Side Proxy — Recommended):
 * Add GAS_WEBHOOK_URL in Cloudflare Pages -> Project Settings -> Environment Variables.
 * The form posts to /api/inquiry first.
 * Option 2 (Direct Static / Local Preview Fallback):
 * Paste your deployed Google Apps Script Web App URL (https://script.google.com/macros/s/.../exec)
 * into GAS_DIRECT_WEBHOOK_URL below so even local file:// or preview builds submit directly without leaving the page!
 */
 const GAS_DIRECT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzo2o4Zijm6NdEbCmiQsEx0rAeZjqPqkmG1ANI8h-hkqcsR5MhTGYEfCMIJc0y-w046Qg/exec";

 const I18N = {
 EN: {
 avail_pill: "Accepting Q1 Projects • LA & Remote",
 nav_home: "Overview",
 nav_solutions: "Who We Help",
 nav_demo: "Sample SOP & Flow",
 nav_pricing: "Packages & Pricing",
 nav_about: "Founder & FAQ",
 cta_header: "Request Free 15-Min Review",
 mob_call: "Call (818) 233-1899",
 mob_quote: "Get Flat-Rate Scope",

 /* INDEX HERO */
 hero_eyebrow: "VAN NUYS • SAN FERNANDO VALLEY • GREATER LOS ANGELES & 100% REMOTE",
 hero_title: "Turn Daily Know-How Into Audit-Ready Bilingual SOPs — Without Disrupting Your Floor.",
 hero_sub: "Plain-language English & Spanish checklists, visual workflow diagrams, root-cause fixes, and 2-click digital procedure hubs built with 8 years of Medtronic medical-device quality discipline.",
 hero_cta_primary: "Request a Free 15-Min Scope Review",
 hero_cta_secondary: "Start With a $149 Express Checklist or $395 Pilot",

 metric_1_num: "8 Yrs",
 metric_1_label: "Medtronic Quality & Compliance",
 metric_2_num: "7+",
 metric_2_label: "Regulatory Audits Supported",
 metric_3_num: "99.7%+",
 metric_3_label: "On-Time Regulated KPI",
 metric_4_num: "EN / ES",
 metric_4_label: "Visual Flow & Checklist SOPs",

 hero_card_doc: "DOC-ID: SOP-CLN-002 • v1.0 APPROVED",
 hero_card_title: "Exam Room & Station Turnover",
 hero_card_role: "Owner: Lead Assistant • Target: 4 Mins",
 hero_card_toggle_hint: "Tap EN / ES to preview live parity:",
 hero_step_1: "1. Put on clean nitrile gloves and clear single-use tray items into lined disposal.",
 hero_step_2: "2. Wipe high-touch surfaces thoroughly; keep wet for full 2-minute sanitizer dwell time.",
 hero_step_3: "3. Restock intake tray to par list and flip door indicator tag to READY / LISTO.",
 hero_step_warn: "If bio-spill or equipment fault occurs: mark room OUT OF SERVICE and alert Practice Manager.",
 hero_card_footer: "2-Click Digital Hub (QMS Lite) • View-Only Staff Access",
 hero_card_demo_link: "Try Full Interactive Demo →",

 /* BEFORE / AFTER */
 chaos_eyebrow: "THE COST OF UNDOCUMENTED OPERATIONS",
 chaos_title: "Hard Work Isn’t the Problem. Unwritten Habits Are.",
 chaos_sub: "When procedures live inside one manager’s head, quality shifts every time someone calls out sick, takes vacation, or joins the team.",
 before_badge: "BEFORE ANYTING POSSIBLE",
 before_title: "Informal Tribal Knowledge",
 before_1: "New hires shadow different leads and learn 3 conflicting ways to do the same job.",
 before_2: "English and Spanish staff work from mismatched verbal instructions or walls of dense text nobody reads.",
 before_3: "The same preventable intake, bay turnover, or closing mistakes repeat every week.",
 before_4: "Audits, customer inspections, or staff turnover trigger last-minute stress.",
 after_badge: "AFTER ANYTING POSSIBLE",
 after_title: "2-Click Digital Operations Hub (QMS Lite)",
 after_1: "One clear, diagram-driven standard per routine—written at an accessible 8th-grade reading level.",
 after_2: "1-to-1 matched English and Spanish steps with bold times, limits, and escalation contacts.",
 after_3: "CAPA and A3 root-cause guardrails stop repeat rework at the handoff instead of blaming staff.",
 after_4: "A clean, View-Only digital procedure binder your crew opens in 2 clicks on existing devices.",

 /* ALL-VISIBLE 4-CARD INDUSTRY GRID (NO HIDDEN TABS) */
 ind_eyebrow: "SOLUTIONS BY INDUSTRY & WORKFLOW",
 ind_title: "Built for Local Teams & Regulated Operations",
 ind_sub: "Every sector we serve is visible at a glance—click into your industry playbook to see exact bottlenecks and deliverables.",
 ind1_badge: "01 • CLINICS & PHARMACIES",
 ind1_title: "Medical, Dental, Vet Clinics & Pharmacies",
 ind1_desc: "Standardize patient check-in, room sanitization dwell times, and daily cold-chain/closing logs with zero patient PHI required.",
 ind1_b1: "Patient Intake & Operatory Turnover SOPs (EN/ES)",
 ind1_b2: "Inspection-ready logs & View-Only Clinic SOP Hub",
 ind1_link: "Explore Clinics Playbook →",

 ind2_badge: "02 • TRADES, AUTO & WAREHOUSES",
 ind2_title: "Auto Shops, HVAC, Plumbing & Warehouses",
 ind2_desc: "Stop job quality from depending on who is on shift. Replace unwritten habits with visual swimlane flows and laminated QR bay checklists.",
 ind2_b1: "Bay Turnover, Safety/PPE & Tool Accountability Lists",
 ind2_b2: "Receiving, Quarantine & Lockup Visual Workflows",
 ind2_link: "Explore Trades & Warehouse Playbook →",

 ind3_badge: "03 • GROWING OFFICES & SMBS",
 ind3_title: "Property Mgmt, Agencies, MSPs & Offices",
 ind3_desc: "Capture billing, CRM, and multi-team onboarding routines into clean visual runbooks and simple KPI trackers before turnover stalls growth.",
 ind3_b1: "Client Onboarding & Software Handoff Runbooks",
 ind3_b2: "Version-controlled Google / M365 Operations Hub",
 ind3_link: "Explore Office & SMB Playbook →",

 ind4_badge: "04 • MEDTECH & REGULATED QUALITY",
 ind4_title: "Medical Device, Biotech & Suppliers",
 ind4_desc: "Scoped B2B contract blocks with an 8-year Medtronic specialist for FDA Form 483 / Warning Letter remediation, MDRs, and 21-country PSR QC.",
 ind4_b1: "FDA 483 / Warning Letter & Supplier CAPA Support",
 ind4_b2: "High-throughput (+20%) MDR & 21-Country PSR QC",
 ind4_link: "Explore MedTech Quality Playbook →",

 /* 3-STEP REMOTE PROCESS + VISUAL FLOWCHART TEASER */
 proc_eyebrow: "ZERO ON-SITE DISRUPTION • SELF-DIRECTED EXECUTION",
 proc_title: "How We Build Your System Remotely in 3 Simple Steps",
 proc_sub: "No consultants standing in your hallway, and no dense walls of corporate text your crew won’t read.",
 step1_num: "STEP 01 • 15–20 MINS",
 step1_title: "Quick Digital Process Capture",
 step1_desc: "Send a 3-to-5 minute narrated phone video, screen recording, or rough notes—or hop on a short 15-minute scope call.",
 step2_num: "STEP 02 • VISUAL FLOWS & EN/ES DRAFTING",
 step2_title: "Root-Cause Check & Visual Diagrams",
 step2_desc: "We close upstream error traps, map multi-step handoffs into clear visual swimlane diagrams, and write matched English & Spanish steps.",
 step3_num: "STEP 03 • 2-CLICK DIGITAL BINDER HANDOFF",
 step3_title: "2-Click Operations Hub (QMS Lite)",
 step3_desc: "We launch approved v1.0 SOPs inside your Google Workspace / Microsoft 365 (View-Only for staff) or an offline single-file HTML Portal.",

 flow_preview_tag: "VISUAL WORKFLOW PROOF • NO WALLS OF TEXT",
 flow_preview_title: "Diagram-Driven Swimlanes Paired With 1-Page Floor Checklists",
 flow_preview_sub: "Your team sees the entire handoff in 5 seconds—triggers, critical thresholds, escalation rules, and role owners.",
 flow_n1_role: "FRONT DESK / INTAKE",
 flow_n1_act: "1. Log Arrival & Verify ID",
 flow_n2_role: "TECH / ASSISTANT",
 flow_n2_act: "2. Prep Bay & 2-Min Wipe",
 flow_n3_role: "CAPA QC GATE",
 flow_n3_act: "3. Check Par & Safe Limits",
 flow_n4_role: "SHIFT VERIFIED",
 flow_n4_act: "4. Flip Tag READY / LISTO",
 flow_preview_btn: "Test Live Interactive SOP & Flowchart →",

 /* PRICING OPTION A — SCOPED ENTRY LADDER */
 price_eyebrow: "PACKAGES & TRANSPARENT FLAT-RATE PRICING",
 price_title: "Scoped for Every Stage — From a $149 Checklist to Full Systems.",
 price_sub: "Why pay for custom engineering when AI is free? Because raw AI can’t audit your 5-minute shop video, catch missing safety or compliance traps, verify Southern California workplace Spanish, or organize a View-Only hub. Every quote is locked in writing upfront.",

 entry1_badge: "FAST ASYNC ENTRY • 100% CREDITABLE",
 entry1_title: "Express 1-Page Bilingual Checklist",
 entry1_price: "$149 Flat",
 entry1_terms: "Async form/video note only • Delivered in 48–72 hrs • 100% creditable toward a Starter Pack within 30 days",
 entry1_desc: "Need one simple routine (up to 10 steps) cleaned up fast on a tight budget? Send rough notes or a 3-minute clip and receive a crisp, print-ready branded English & Spanish PDF checklist (no live calls or flowcharts).",
 entry1_btn: "Start With $149 Express Checklist",

 entry2_badge: "MOST POPULAR TEST DRIVE • PAY ON DELIVERY",
 entry2_title: "Full Single-SOP & Visual Flow Pilot",
 entry2_price: "$395 Flat",
 entry2_terms: "Under $500 payable upon v1.0 delivery (zero upfront deposit) • 3–5 business days",
 entry2_desc: "Hand off your #1 most frustrating multi-step routine. Includes a 15-min review, CAPA error-trap check, custom visual workflow diagram, full English & Spanish SOP + printable floor checklist, and 1 revision round.",
 entry2_btn: "Claim $395 Full Single-SOP Pilot",

 pkg1_tag: "CORE ROUTINES (3–5 SOPS)",
 pkg1_title: "Custom SOP Starter Pack",
 pkg1_price: "Starting at $1,250",
 pkg1_time: "Typical turnaround: 7–10 business days",
 pkg1_desc: "Ideal for clinics, shops, and offices standardizing their top daily routines.",
 pkg1_f1: "3 to 5 bilingual (English & Spanish) SOPs",
 pkg1_f2: "Visual step diagrams replacing dense text blocks",
 pkg1_f3: "Printable 1-page station verification checklists",
 pkg1_f4: "1 structured owner revision round ($149 Express credit eligible)",
 pkg1_btn: "Scope Starter Pack",

 pkg2_tag: "BEST VALUE • COMPLETE 2-CLICK BINDER",
 pkg2_title: "2-Click Digital Hub (“QMS Lite”)",
 pkg2_price: "Starting at $2,950",
 pkg2_time: "Typical turnaround: 2–3 weeks",
 pkg2_desc: "A complete, View-Only digital procedure binder your crew opens in two clicks.",
 pkg2_f1: "8 to 10 bilingual SOPs + visual swimlane workflow maps",
 pkg2_f2: "View-Only Google Workspace / M365 Hub OR Offline HTML SOP Portal",
 pkg2_f3: "Document Control Spine (IDs, versions & obsolete archive)",
 pkg2_f4: "Staff Training Sign-Off Log, KPI tracker & 30-min team walkthrough",
 pkg2_btn: "Scope QMS Lite Hub",

 pkg3_tag: "AUDITS & REGULATED MEDTECH",
 pkg3_title: "CAPA Audit & MedTech Quality",
 pkg3_price: "Starting at $4,500",
 pkg3_time: "3–4 weeks or scoped B2B contract block",
 pkg3_desc: "Deep A3/CAPA remediation, inspection readiness, or fractional MedTech FDA support.",
 pkg3_f1: "End-to-end CAPA / A3 / DMAIC bottleneck & rework audit",
 pkg3_f2: "Inspection-readiness spine & 7-audit-tested QC checklist",
 pkg3_f3: "Fractional MedTech FDA 483 / Warning Letter, MDR, or 21-country PSR QC",
 pkg3_f4: "Prioritized remediation roadmap & executive KPI summary",
 pkg3_btn: "Request Custom Scope",

 price_compare_link: "Compare Full Deliverables Matrix & Payment Terms →",
 addons_title: "Flexible Add-Ons & Milestone Terms:",
 addon_1: "Additional Bilingual SOP or Visio Flow Map: Starting at $325",
 addon_2: "Quarterly SOP & KPI Hub Maintenance: Starting at $395/mo",
 addon_3: "Expedited Turnaround: +25%",
 addon_terms: "Standard Milestone Terms: Pilots under $500 payable upon delivery ($149 Express upfront or on invoice); projects $500+ split 50% deposit to start / 50% upon approved v1.0 handoff.",

 /* DEMO PAGE & INTERACTIVE SOP-OPS-104 */
 demo_eyebrow: "LIVE INTERACTIVE DELIVERABLE SANDBOX",
 demo_title: "Test a Live “QMS Lite” Digital Procedure Binder",
 demo_sub: " What does “QMS Lite SOP Portal” mean? Simply put: instead of dusty paper binders nobody updates, your team gets a clean, single-page digital hub where they switch English/Spanish in one tap and check off daily steps.",
 demo_view_en: "English",
 demo_view_es: "Español",
 demo_view_dual: "Side-by-Side (EN + ES)",
 demo_reset: "Reset Checklist",
 demo_doc_title: "SOP-OPS-104: End-of-Shift Closing, Safety & Lockup Verification",
 demo_meta_dept: "Dept: Floor & Front Desk",
 demo_meta_owner: "Approver: Operations Manager",
 demo_meta_cycle: "Review: Annual (v1.0 Controlled)",
 demo_alert_title: "CRITICAL ESCALATION RULE:",
 demo_alert_body: "Never leave cash drawers, controlled storage, or powered heat equipment unattended if a lock fails. Call Shift Lead at ext. 101 immediately.",
 demo_progress_prefix: "Verified:",
 demo_complete_title: "✓ All 4 / 4 Closing Steps Verified — Audit Trail Ready!",
 demo_complete_sub: "In a live client hub, completing all checks timestamps the shift log or prints a clean daily sign-off record. Want one of your messy routines built like this?",
 demo_complete_btn: "Turn My Routine Into a $395 Pilot →",
 demo_cta_note: "Want to see one of YOUR daily routines look this clean in 48–72 hours?",
 demo_cta_btn: "Start With a $149 Express Checklist or $395 Pilot →",

 /* ABOUT & FAQ */
 about_eyebrow: "FOUNDER CREDENTIALS & VERIFIED TRACK RECORD",
 about_title: "Medical-Device Quality Discipline, Translated for Everyday Operations",
 founder_role: "Founder, Anyting Possible • Process, Bilingual SOP & Quality Systems",
 founder_bio_1: "Before launching Anyting Possible in the San Fernando Valley, Jake Moran spent 8 years (2018–2026) as a Quality & Regulatory Compliance Specialist at Medtronic Minimed in Northridge, CA, earning his B.S. in Bioengineering from the University of California, Merced.",
 founder_bio_2: "Across eight years in regulated medtech—including four years of specialized medical review—Jake contributed directly to FDA Form 483 and Warning Letter remediation efforts, supported backroom QC across 7+ internal and international regulatory audits, oversaw quality checks for 21-country Periodic Summary Report (PSR) compliance, and sustained 99.7%+ on-time KPIs across 49,800+ documented case and investigation tasks.",
 founder_bio_3: "Recognized across six consecutive annual evaluations for self-directed execution with minimal supervision, Jake replaces dense walls of corporate text with diagram-driven guides, A3 root-cause fixes, and bilingual checklists that save owners management time from day one.",
 cred_1_label: "Education",
 cred_1_val: "B.S. Bioengineering, UC Merced",
 cred_2_label: "Industry Pedigree",
 cred_2_val: "8 Yrs Medtronic Minimed (99.7%+ On-Time KPI)",
 cred_3_label: "Audit & FDA Track Record",
 cred_3_val: "FDA 483 / Warning Letter Remediation & 7+ Audits",
 cred_4_label: "Systems & Methods",
 cred_4_val: "SmartSolve • TrackWise • SAP • Visio • A3 / DMAIC",
 cred_5_label: "Global & Bilingual Reach",
 cred_5_val: "Native EN/ES Parity • 21-Country PSR QC",
 cred_6_label: "Working Style & Base",
 cred_6_val: "Self-Directed Execution • Van Nuys, LA (91402)",

 privacy_pledge_tag: "ZERO-PHI & CONFIDENTIALITY STANDARD",
 privacy_pledge_title: "Strict Data Minimization — Zero Patient PHI or Passwords Required",
 privacy_pledge_body: "We never ask for or store Protected Health Information (PHI), live customer financial data, or system passwords. Blank intake forms, sanitized screenshots, or 5-minute walkthrough videos of empty stations are all we need to engineer audit-ready procedures.",

 faq_heading: "Common Questions Before Hiring Us",
 faq1_q: "How can you write accurate SOPs if you haven’t worked inside our specific shop or clinic?",
 faq1_a: "You supply the raw know-how in 5–10 minutes (a quick phone video, screen recording, or call). We supply 8 years of A3 and CAPA process engineering—turning rough recordings into visual diagrams, clear triggers, exact thresholds, exception paths, and matched English/Spanish steps while flagging any open policy numbers for your sign-off rather than guessing.",
 faq2_q: "Why shouldn’t I just ask free AI to write an SOP for me?",
 faq2_a: "Free AI generates generic walls of text—it won’t watch your 5-minute bay video, spot a missing 2-minute sanitizer dwell time or failed-lock escalation rule, draw a clean multi-role flowchart, verify natural Southern California workplace Spanish, or configure View-Only staff permissions. And if you just want one quick checklist on a budget, our $149 Express tier gives you human-engineered precision without big-consulting fees.",
 faq3_q: "Will I have to micromanage this project or pull my staff off the floor?",
 faq3_a: "No. Everything runs 100% remotely with self-directed execution requiring minimal owner supervision. Capture a task on a phone in 5 minutes between shifts, and we handle all flow-mapping, bilingual authoring, and hub organization asynchronously.",
 faq4_q: "How do you protect confidential business or clinical privacy—and do we need new software?",
 faq4_a: "We never collect or store patient PHI, credit cards, or live passwords, and zero monthly software subscriptions are required. We deploy directly inside your existing Google Workspace or Microsoft 365 (View-Only for staff) or deliver an offline single-file HTML SOP Portal you own outright.",
 faq5_q: "Can MedTech manufacturers or suppliers hire you for FDA remediation or backlog overflow?",
 faq5_a: "Yes. Founder Jake Moran takes scoped B2B contract blocks for FDA Form 483 / Warning Letter remediation documentation, post-market MDR & complaint timeline review, +20% backlog-clearing pushes, 21-country PSR technical data purification, and Supplier CAPAs across SmartSolve, TrackWise, and SAP workflows.",

 /* SOLUTIONS SUB-PAGE HEADERS */
 sol_page_eyebrow: "INDUSTRY PLAYBOOKS • DIRECT SHAREABLE GUIDES",
 sol_page_title: "Operational Bottlenecks We Eliminate by Sector",
 sol_page_sub: "Jump directly to your operation below to inspect typical pain points, concrete deliverables, and verified quality proof.",
 sol_pain_head: "Common Bottlenecks We Fix",
 sol_deliv_head: "What Your Team Receives",
 sol_scope_btn: "Scope This Industry Package →",

 /* PRICING COMPARISON TABLE SUB-PAGE */
 comp_eyebrow: "SIDE-BY-SIDE DELIVERABLES MATRIX",
 comp_title: "Compare Entry Pilots & Core System Packages",
 comp_col_feature: "Deliverable / Included Scope",
 comp_r1: "Number of Bilingual (EN/ES) Procedures",
 comp_r1_c1: "1 Checklist (≤10 steps)",
 comp_r1_c2: "1 Full SOP + Checklist",
 comp_r1_c3: "3–5 Full SOPs",
 comp_r1_c4: "8–10 Full SOPs",
 comp_r2: "Intake & Discovery Format",
 comp_r2_c1: "Async Form / 3-Min Clip",
 comp_r2_c2: "15-Min Call + Video",
 comp_r2_c3: "Remote Video + Review",
 comp_r2_c4: "Full Remote Capture + Walkthrough",
 comp_r3: "Visual Swimlane / Visio Flowchart",
 comp_r3_c1: "—",
 comp_r3_c2: "✓ Included (1 Flow)",
 comp_r3_c3: "✓ Key Step Diagrams",
 comp_r3_c4: "✓ Multi-Role Flow Maps",
 comp_r4: "2-Click View-Only Hub / Offline HTML Portal",
 comp_r4_c1: " Branded PDF",
 comp_r4_c2: "Docs + Print PDF",
 comp_r4_c3: "Folder Pack + PDFs",
 comp_r4_c4: "✓ Full Hub or HTML Portal + Logs",
 comp_r5: "Typical Turnaround",
 comp_r5_c1: "48–72 Hours",
 comp_r5_c2: "3–5 Business Days",
 comp_r5_c3: "7–10 Business Days",
 comp_r5_c4: "2–3 Weeks",

 /* INTAKE FORM & FULL-WRAP PACKAGE CARDS (ZERO TRUNCATION & ZERO FORCED MAILTO) */
 contact_eyebrow: "START A CONVERSATION • DIRECT FOUNDER RESPONSE",
 contact_title: "Tell Us Which Workflow Needs Clarity First",
 contact_sub: "Submit right here on the website—no email app required. Request a written flat-rate quote or pick a callback window, and founder Jake Moran replies personally within 1 business day.",
 contact_direct_phone: "Direct Phone / Text:",
 contact_direct_email: "Direct Email:",
 contact_direct_area: "Location & Reach:",
 contact_area_val: "Van Nuys / San Fernando Valley, Los Angeles, CA 91402 (Local & 100% Remote)",
 contact_promise_title: "Zero-Pressure Commitment:",
 contact_promise_body: "Self-directed founder execution, fixed flat-rate quotes in writing, no surprise hourly billing, and strict confidentiality on every inquiry.",

 form_name: "Your Name *",
 form_business: "Company & Industry *",
 form_contact: "Best Email or Phone *",
 form_interest: "What Are You Interested In? (Tap One — Full Scope Shown)",

 pkg_opt_express_title: "Express 1-Page Bilingual Checklist",
 pkg_opt_express_sub: "Async form/video note (≤10 steps) • Branded EN/ES PDF in 48–72 hrs • 100% creditable to Starter Pack",
 pkg_opt_express_price: "$149 Flat",

 pkg_opt_pilot_title: "Full Single-SOP & Visual Flow Pilot",
 pkg_opt_pilot_sub: "15-min review + CAPA gap check + visual diagram + EN/ES SOP & checklist (pay on delivery)",
 pkg_opt_pilot_price: "$395 Flat",

 pkg_opt_starter_title: "Custom SOP Starter Pack (3–5 SOPs)",
 pkg_opt_starter_sub: "Core daily routines, visual step diagrams, printable checklists & 1 owner revision round",
 pkg_opt_starter_price: "From $1,250",

 pkg_opt_hub_title: "2-Click Digital Hub (“QMS Lite” • 8–10 SOPs)",
 pkg_opt_hub_sub: "View-Only Google / M365 Hub OR Offline HTML Portal + flow maps + training & KPI trackers",
 pkg_opt_hub_price: "From $2,950",

 pkg_opt_capa_title: "CAPA Workflow Audit & Inspection Readiness",
 pkg_opt_capa_sub: "End-to-end A3 / CAPA root-cause bottleneck audit, 7-audit QC checklist & remediation roadmap",
 pkg_opt_capa_price: "From $4,500",

 pkg_opt_medtech_title: "Fractional MedTech / FDA 483 & Quality Support",
 pkg_opt_medtech_sub: "FDA Form 483 / Warning Letter remediation, MDR backlog turnaround, 21-country PSR QC & Supplier CAPAs",
 pkg_opt_medtech_price: "Custom Block",

 form_window: "Preferred Reply or Callback Window (PT)",
 win_async: "Email / Written Quote First — No Call Needed",
 win_lunch: "Lunch Window (11:30 AM – 1:00 PM PT)",
 win_after: "After-Hours (5:00 PM – 7:30 PM PT)",
 win_morning: "Morning (8:00 AM – 11:00 AM PT)",
 win_afternoon: "Afternoon (1:00 PM – 5:00 PM PT)",
 form_lang: "SOP Language Scope",
 lang_both: "Bilingual (English + Español)",
 lang_en: "English Only",
 lang_es: "Español Only",
 form_pain: "Which daily routine, audit gap, or quality backlog causes the most headaches? *",
 form_privacy_note: "Privacy reminder: Please do not include patient PHI, passwords, or sensitive customer records.",
 form_submit: "Send Inquiry Directly on Website",

 footer_tagline: "Process Optimization, 2-Click QMS Lite Hubs & Bilingual SOP Systems (English / Español)",
 footer_disclaimer_short: "Operational & quality systems consulting only; not legal, financial, or clinical medical advice.",
 footer_privacy: "Privacy Policy",
 footer_terms: "Terms of Service",
 footer_disclaimer_btn: "Consulting Disclaimer"
 },

 ES: {
 avail_pill: "Aceptando Proyectos Q1 • LA y Remoto",
 nav_home: "Inicio",
 nav_solutions: "Industrias",
 nav_demo: "Ejemplo SOP y Flujo",
 nav_pricing: "Paquetes y Precios",
 nav_about: "Fundador y FAQ",
 cta_header: "Revisión Gratis de 15 Min",
 mob_call: "Llamar (818) 233-1899",
 mob_quote: "Cotizar con Tarifa Fija",

 hero_eyebrow: "VAN NUYS • VALLE DE SAN FERNANDO • GRAN LOS ÁNGELES Y 100% REMOTO",
 hero_title: "Convierta su Operación Diaria en Manuales SOP Bilingües Listos para Auditoría — Sin Interrumpir a su Equipo.",
 hero_sub: "Listas claras en inglés y español, diagramas visuales de flujo, corrección de errores de raíz y carpetas digitales en 2 clics respaldadas por 8 años de calidad en dispositivos médicos en Medtronic.",
 hero_cta_primary: "Solicitar Revisión Gratis de 15 Min",
 hero_cta_secondary: "Empezar con Lista Express $149 o Piloto $395",

 metric_1_num: "8 Años",
 metric_1_label: "Calidad Regulatoria Medtronic",
 metric_2_num: "7+",
 metric_2_label: "Auditorías Regulatorias Apoyadas",
 metric_3_num: "99.7%+",
 metric_3_label: "Puntualidad KPI Regulada",
 metric_4_num: "EN / ES",
 metric_4_label: "Diagramas Visuales y Listas SOP",

 hero_card_doc: "DOC-ID: SOP-CLN-002 • v1.0 APROBADO",
 hero_card_title: "Preparación de Consultorio / Estación",
 hero_card_role: "Responsable: Asistente Líder • Meta: 4 Min",
 hero_card_toggle_hint: "Toque EN / ES para ver la paridad en vivo:",
 hero_step_1: "1. Colocarse guantes limpios de nitrilo y desechar materiales de un solo uso en bolsa sellada.",
 hero_step_2: "2. Desinfectar superficies de contacto; mantener húmedas los 2 minutos completos de acción.",
 hero_step_3: "3. Reabastecer bandeja según lista base y girar letrero de puerta a READY / LISTO.",
 hero_step_warn: "Si hay derrame biológico o falla de equipo: marcar FUERA DE SERVICIO y avisar a Gerencia.",
 hero_card_footer: "Carpeta Digital en 2 Clics (QMS Lite) • Solo Lectura",
 hero_card_demo_link: "Probar Demo Interactivo →",

 chaos_eyebrow: "EL COSTO DE NO DOCUMENTAR PROCESOS",
 chaos_title: "El Problema No Es Falta de Esfuerzo. Son las Rutinas No Escritas.",
 chaos_sub: "Cuando los procesos viven solo en la cabeza de un encargado, la calidad cambia cada vez que alguien falta, sale de vacaciones o entra personal nuevo.",
 before_badge: "ANTES DE ANYTING POSSIBLE",
 before_title: "Conocimiento Informal Improvisado",
 before_1: "Los nuevos empleados aprenden 3 formas distintas y contradictorias de hacer la misma tarea.",
 before_2: "El personal trabaja con instrucciones verbales desiguales o textos largos que nadie lee en piso.",
 before_3: "Los mismos errores evitables de recepción, bahía o cierre se repiten cada semana.",
 before_4: "Las inspecciones, auditorías o rotación de personal provocan estrés de último minuto.",
 after_badge: "DESPUÉS DE ANYTING POSSIBLE",
 after_title: "Centro Operativo Digital en 2 Clics (QMS Lite)",
 after_1: "Un estándar claro con diagrama visual por rutina, redactado en lenguaje directo y práctico.",
 after_2: "Pasos 1-a-1 idénticos en inglés y español con tiempos, límites y contactos en negritas.",
 after_3: "Controles CAPA y A3 de causa raíz que eliminan el retrabajo sin culpar al personal.",
 after_4: "Una carpeta digital limpia de Solo Lectura que su equipo abre en 2 clics en sus equipos actuales.",

 ind_eyebrow: "SOLUCIONES POR INDUSTRIA Y OPERACIÓN",
 ind_title: "Diseñado para Negocios Locales y Operaciones Reguladas",
 ind_sub: "Todos los sectores visibles de un vistazo—entre a la guía de su industria para ver cuellos de botella y entregables exactos.",
 ind1_badge: "01 • CLÍNICAS Y FARMACIAS",
 ind1_title: "Clínicas Médicas, Dentales, Veterinarias y Farmacias",
 ind1_desc: "Estandarice recepción, tiempos de desinfección y bitácoras diarias de cadena de frío y cierre sin requerir datos PHI de pacientes.",
 ind1_b1: "SOPs Bilingües de Recepción y Preparación (EN/ES)",
 ind1_b2: "Bitácoras listas para inspección y Hub de Solo Lectura",
 ind1_link: "Ver Guía para Clínicas →",

 ind2_badge: "02 • TALLERES, OFICIOS Y ALMACENES",
 ind2_title: "Talleres Mecánicos, HVAC, Plomería y Almacenes",
 ind2_desc: "Evite que la calidad dependa de quién está en turno. Reemplace hábitos verbales con flujos visuales y listas QR laminadas por estación.",
 ind2_b1: "Listas de Bahía, Seguridad/EPP y Control de Herramienta",
 ind2_b2: "Flujos Visuales de Recepción, Cuarentena y Cierre",
 ind2_link: "Ver Guía para Talleres y Almacén →",

 ind3_badge: "03 • OFICINAS Y PYMES EN CRECIMIENTO",
 ind3_title: "Administración, Agencias, Soporte TI y Oficinas",
 ind3_desc: "Documente facturación, CRM e integración de personal en manuales visuales y tableros KPI simples antes de que la rotación frene su negocio.",
 ind3_b1: "Manuales Visuales de Alta de Clientes y Software",
 ind3_b2: "Centro Operativo en Google / M365 con Control de Versión",
 ind3_link: "Ver Guía para Oficinas y PyMEs →",

 ind4_badge: "04 • CALIDAD MEDTECH Y REGULATORIA",
 ind4_title: "Dispositivos Médicos, Biotech y Proveedores",
 ind4_desc: "Bloques por contrato B2B con ex Especialista de Medtronic (8 años) para remediación FDA Form 483 / Warning Letter, MDR y PSR en 21 países.",
 ind4_b1: "Soporte FDA 483 / Warning Letter y CAPA de Proveedores",
 ind4_b2: "Empuje (+20%) en Rezagos MDR y QC de PSR en 21 Países",
 ind4_link: "Ver Guía de Calidad MedTech →",

 proc_eyebrow: "CERO INTERRUPCIONES EN SU LOCAL • EJECUCIÓN AUTODIRIGIDA",
 proc_title: "Cómo Construimos su Sistema 100% Remoto en 3 Pasos",
 proc_sub: "Sin consultores estorbando en su pasillo ni manuales llenos de texto denso que nadie consulta.",
 step1_num: "PASO 01 • 15–20 MIN",
 step1_title: "Captura Digital Rápida",
 step1_desc: "Envíe un video narrado de 3 a 5 minutos con celular, grabación de pantalla o notas simples—o converse 15 minutos por llamada.",
 step2_num: "PASO 02 • DIAGRAMAS VISUALES Y EN/ES",
 step2_title: "Revisión de Causa Raíz y Diagramas",
 step2_desc: "Cerramos trampas de error, mapeamos entregas en diagramas visuales claros y redactamos pasos idénticos en inglés y español.",
 step3_num: "PASO 03 • CARPETA DIGITAL EN 2 CLICS",
 step3_title: "Centro Operativo en 2 Clics (QMS Lite)",
 step3_desc: "Activamos sus SOPs v1.0 en Google Workspace / Microsoft 365 (Solo Lectura para personal) o en un Portal HTML sin conexión.",

 flow_preview_tag: "PRUEBA VISUAL • CERO MUROS DE TEXTO",
 flow_preview_title: "Diagramas Visuales de Flujo Combinados con Listas de 1 Página",
 flow_preview_sub: "Su equipo entiende toda la entrega en 5 segundos—disparadores, límites críticos, reglas de escalación y responsables.",
 flow_n1_role: "RECEPCIÓN / ENTRADA",
 flow_n1_act: "1. Registrar y Validar ID",
 flow_n2_role: "TÉCNICO / ASISTENTE",
 flow_n2_act: "2. Preparar y 2-Min Acción",
 flow_n3_role: "FILTRO QC CAPA",
 flow_n3_act: "3. Verificar Insumos y Rango",
 flow_n4_role: "TURNO VERIFICADO",
 flow_n4_act: "4. Girar Tarjeta READY / LISTO",
 flow_preview_btn: "Probar SOP Interactivo y Diagrama en Vivo →",

 price_eyebrow: "PAQUETES Y PRECIOS FIJOS TRANSPARENTES",
 price_title: "Opciones para Cada Etapa — Desde una Lista Express de $149 hasta Sistemas Completos.",
 price_sub: "¿Por qué contratar ingeniería de procesos si existe IA gratuita? Porque la IA no revisa el video de su taller, no detecta trampas de seguridad o auditoría, no valida el español laboral del Sur de California ni configura permisos de Solo Lectura. Todo se cotiza con tarifa fija por escrito.",

 entry1_badge: "ENTRADA RÁPIDA ASÍNCRONA • 100% ABONABLE",
 entry1_title: "Lista Bilingüe Express de 1 Página",
 entry1_price: "$149 Fijos",
 entry1_terms: "Solo formulario/nota de video • Entrega en 48–72 hrs • 100% abonable al Paquete Inicial en 30 días",
 entry1_desc: "¿Necesita ordenar 1 rutina sencilla (máx. 10 pasos) con presupuesto ligero? Envíe notas o un clip de 3 min y reciba una lista PDF en inglés y español lista para imprimir (sin llamadas ni diagramas).",
 entry1_btn: "Empezar con Lista Express de $149",

 entry2_badge: "PILOTO COMPLETO MÁS POPULAR • PAGO CONTRA ENTREGA",
 entry2_title: "Piloto Completo de 1 SOP + Diagrama Visual",
 entry2_price: "$395 Fijos",
 entry2_terms: "Proyectos menores a $500 se pagan al entregar v1.0 (sin anticipo) • 3–5 días hábiles",
 entry2_desc: "Entréguenos su rutina más problemática. Incluye revisión de 15 min, filtro CAPA contra errores, diagrama visual de flujo, SOP completo EN/ES + lista de piso y 1 ronda de revisión.",
 entry2_btn: "Solicitar Piloto Completo de $395",

 pkg1_tag: "RUTINAS CLAVE (3–5 SOPS)",
 pkg1_title: "Paquete Inicial de SOPs",
 pkg1_price: "Desde $1,250",
 pkg1_time: "Entrega típica: 7–10 días hábiles",
 pkg1_desc: "Ideal para clínicas, talleres y oficinas que estandarizan sus tareas diarias principales.",
 pkg1_f1: "3 a 5 SOPs bilingües (Inglés y Español)",
 pkg1_f2: "Diagramas visuales de pasos en vez de bloques densos de texto",
 pkg1_f3: "Listas de verificación imprimibles de 1 página por estación",
 pkg1_f4: "1 ronda de revisión (aplica crédito de $149 Express)",
 pkg1_btn: "Cotizar Paquete Inicial",

 pkg2_tag: "MEJOR VALOR • CARPETA COMPLETA EN 2 CLICS",
 pkg2_title: "Centro Digital en 2 Clics (“QMS Lite”)",
 pkg2_price: "Desde $2,950",
 pkg2_time: "Entrega típica: 2–3 semanas",
 pkg2_desc: "Biblioteca operativa de Solo Lectura lista para auditorías que su equipo abre en dos clics.",
 pkg2_f1: "8 a 10 SOPs bilingües + mapas visuales de flujo entre puestos",
 pkg2_f2: "Centro de Solo Lectura en Google / M365 O Portal HTML Offline",
 pkg2_f3: "Control Documental (IDs, versiones y archivo de obsoletos)",
 pkg2_f4: "Bitácora de Capacitación, tablero KPI y sesión de 30 min con su equipo",
 pkg2_btn: "Cotizar Centro QMS Lite",

 pkg3_tag: "AUDITORÍA Y CALIDAD MEDTECH",
 pkg3_title: "Auditoría CAPA y Calidad MedTech",
 pkg3_price: "Desde $4,500",
 pkg3_time: "3–4 semanas o bloque por contrato B2B",
 pkg3_desc: "Remediación profunda A3/CAPA, preparación para inspecciones o soporte MedTech FDA.",
 pkg3_f1: "Auditoría CAPA / A3 / DMAIC de cuellos de botella y retrabajo",
 pkg3_f2: "Columna de control documental y lista QC probada en 7+ auditorías",
 pkg3_f3: "Soporte MedTech FDA 483 / Warning Letter, MDR o QC de PSR en 21 países",
 pkg3_f4: "Hoja de ruta priorizada y resumen ejecutivo de KPIs",
 pkg3_btn: "Solicitar Alcance a Medida",

 price_compare_link: "Comparar Tabla Completa de Entregables y Pagos →",
 addons_title: "Complementos y Condiciones Transparentes:",
 addon_1: "SOP Bilingüe Adicional o Diagrama Visio: Desde $325",
 addon_2: "Mantenimiento Trimestral de Hub y KPIs: Desde $395/mes",
 addon_3: "Entrega Urgente: +25%",
 addon_terms: "Condiciones: Pilotos menores a $500 pagaderos contra entrega ($149 Express al ordenar o facturar); proyectos de $500+ se dividen 50% anticipo / 50% al aprobar v1.0.",

 demo_eyebrow: "DEMO INTERACTIVO EN VIVO",
 demo_title: "Pruebe una Carpeta Digital de Procedimientos “QMS Lite”",
 demo_sub: "¿Qué significa “Portal SOP QMS Lite”? Muy simple: en lugar de carpetas de papel que nadie actualiza, su equipo abre una página digital limpia donde cambia entre inglés y español en un clic y marca sus tareas del turno.",
 demo_view_en: "English",
 demo_view_es: "Español",
 demo_view_dual: "Lado a Lado (EN + ES)",
 demo_reset: "Reiniciar Lista",
 demo_doc_title: "SOP-OPS-104: Verificación de Cierre de Turno, Seguridad y Bloqueo",
 demo_meta_dept: "Depto: Piso y Recepción",
 demo_meta_owner: "Aprueba: Gerente de Operaciones",
 demo_meta_cycle: "Revisión: Anual (v1.0 Controlado)",
 demo_alert_title: "REGLA CRÍTICA DE ESCALACIÓN:",
 demo_alert_body: "Nunca deje cajas, almacén controlado o equipos térmicos encendidos sin supervisión si falla una cerradura. Llame al Líder de Turno a la ext. 101 de inmediato.",
 demo_progress_prefix: "Verificados:",
 demo_complete_title: "✓ ¡4 de 4 Pasos de Cierre Verificados — Listo para Auditoría!",
 demo_complete_sub: "En un portal real de cliente, completar los 4 puntos registra hora de cierre o imprime constancia diaria. ¿Quiere ver una rutina suya así de clara?",
 demo_complete_btn: "Convertir Mi Rutina en un Piloto de $395 →",
 demo_cta_note: "¿Quiere ver una de SUS rutinas diarias así de clara en 48–72 horas?",
 demo_cta_btn: "Empezar con Lista Express $149 o Piloto $395 →",

 about_eyebrow: "CREDENCIALES Y TRAYECTORIA VERIFICADA",
 about_title: "Disciplina de Calidad en Dispositivos Médicos Aplicada a su Negocio",
 founder_role: "Fundador, Anyting Possible • Sistemas de Procesos, Calidad y SOPs Bilingües",
 founder_bio_1: "Antes de fundar Anyting Possible en el Valle de San Fernando, Jake Moran trabajó 8 años (2018–2026) como Especialista de Calidad y Cumplimiento Regulatorio en Medtronic Minimed en Northridge, CA, tras graduarse en Bioingeniería (B.S.) por la Universidad de California, Merced.",
 founder_bio_2: "En ocho años dentro de tecnología médica regulada—incluyendo cuatro años de revisión médica especializada—participó directamente en remediaciones de FDA Form 483 y Warning Letters, brindó soporte QC en más de 7 auditorías regulatorias internas e internacionales, supervisó controles de calidad de reportes PSR para 21 países y sostuvo métricas de 99.7%+ de puntualidad en más de 49,800 casos y tareas documentadas.",
 founder_bio_3: "Reconocido durante seis evaluaciones anuales consecutivas por su ejecución autodirigida con mínima supervisión, Jake reemplaza manuales densos con guías visuales, mejoras A3 de causa raíz y listas bilingües que ahorran tiempo de supervisión desde el primer día.",
 cred_1_label: "Educación",
 cred_1_val: "B.S. Bioingeniería, UC Merced",
 cred_2_label: "Trayectoria",
 cred_2_val: "8 Años en Medtronic Minimed (99.7%+ KPI Puntual)",
 cred_3_label: "Auditorías y FDA",
 cred_3_val: "Remediación FDA 483 / Warning Letter y 7+ Auditorías",
 cred_4_label: "Sistemas y Métodos",
 cred_4_val: "SmartSolve • TrackWise • SAP • Visio • A3 / DMAIC",
 cred_5_label: "Alcance Global y Bilingüe",
 cred_5_val: "Paridad Nativa EN/ES • QC de PSR en 21 Países",
 cred_6_label: "Estilo y Sede Local",
 cred_6_val: "Ejecución Autodirigida • Van Nuys, LA (91402)",

 privacy_pledge_tag: "ESTÁNDAR CERO-PHI Y CONFIDENCIALIDAD",
 privacy_pledge_title: "Minimización Estricta de Datos — Cero PHI de Pacientes ni Contraseñas",
 privacy_pledge_body: "Nunca solicitamos ni almacenamos información médica protegida (PHI), datos financieros privados ni contraseñas. Nos bastan formularios en blanco, capturas sin datos reales o videos de 5 minutos de estaciones vacías para diseñar procedimientos listos para auditoría.",

 faq_heading: "Preguntas Frecuentes Antes de Contratarnos",
 faq1_q: "¿Cómo redactan SOPs exactos si no han trabajado dentro de nuestra clínica o taller?",
 faq1_a: "Usted aporta el conocimiento práctico en 5–10 minutos (video corto, pantalla o llamada). Nosotros aportamos 8 años de ingeniería A3 y CAPA—convirtiendo grabaciones en diagramas visuales, disparadores claros, límites exactos y pasos bilingües, confirmando cualquier dato faltante sin adivinar.",
 faq2_q: "¿Por qué no pedirle simplemente a una IA gratuita que escriba mis SOPs?",
 faq2_a: "La IA gratuita genera muros genéricos de texto—no revisa el video de su bahía, no detecta tiempos críticos de desinfección o fallas de bloqueo, no dibuja diagramas entre puestos, no valida el español laboral local ni configura carpetas de Solo Lectura. Y si busca algo rápido y económico, nuestra Lista Express de $149 le da precisión profesional sin tarifas infladas.",
 faq3_q: "¿Tendré que supervisar cada detalle o sacar a mi personal de piso?",
 faq3_a: "No. Todo funciona 100% remoto con ejecución autodirigida que requiere mínima supervisión del dueño. Capture una tarea en 5 minutos entre turnos y nosotros entregamos todo listo para revisión.",
 faq4_q: "¿Cómo protegen los datos confidenciales y qué software necesitamos comprar?",
 faq4_a: "Nunca recopilamos PHI de pacientes ni contraseñas, y no requiere pagar software mensual nuevo. Instalamos el sistema en su Google Workspace o Microsoft 365 actual (Solo Lectura) o entregamos un Portal SOP HTML sin conexión.",
 faq5_q: "¿Pueden empresas MedTech o proveedores contratar soporte para remediación FDA o rezagos?",
 faq5_a: "Sí. Jake Moran ofrece bloques por contrato B2B para documentación FDA Form 483 / Warning Letter, revisión MDR, reducción de rezagos (+20%), depuración de PSR en 21 países y CAPAs de proveedores en SmartSolve, TrackWise y SAP.",

 sol_page_eyebrow: "GUÍAS POR INDUSTRIA • ENLACES COMPARTIBLES",
 sol_page_title: "Cuellos de Botella Operativos que Eliminamos por Sector",
 sol_page_sub: "Explore su giro para revisar problemas frecuentes, entregables concretos y respaldo técnico verificado.",
 sol_pain_head: "Problemas Frecuentes que Resolvemos",
 sol_deliv_head: "Lo que Recibe su Equipo",
 sol_scope_btn: "Cotizar Este Giro Ahora →",

 comp_eyebrow: "TABLA COMPARATIVA DE ENTREGABLES",
 comp_title: "Compare Pilotos de Entrada y Paquetes Completos",
 comp_col_feature: "Entregable / Alcance Incluido",
 comp_r1: "Cantidad de Procedimientos Bilingües (EN/ES)",
 comp_r1_c1: "1 Lista (≤10 pasos)",
 comp_r1_c2: "1 SOP Completo + Lista",
 comp_r1_c3: "3–5 SOPs Completos",
 comp_r1_c4: "8–10 SOPs Completos",
 comp_r2: "Formato de Captura",
 comp_r2_c1: "Formulario / Clip 3 Min",
 comp_r2_c2: "Llamada 15 Min + Video",
 comp_r2_c3: "Video Remoto + Revisión",
 comp_r2_c4: "Captura Completa + Sesión",
 comp_r3: "Diagrama Visual de Flujo / Visio",
 comp_r3_c1: "—",
 comp_r3_c2: "✓ Incluido (1 Flujo)",
 comp_r3_c3: "✓ Diagramas Clave",
 comp_r3_c4: "✓ Mapas Multi-Puesto",
 comp_r4: "Centro 2 Clics Solo Lectura / Portal HTML",
 comp_r4_c1: "PDF con Marca",
 comp_r4_c2: "Docs + PDF Imprimible",
 comp_r4_c3: "Carpeta + PDFs",
 comp_r4_c4: "✓ Hub Completo o Portal HTML + Bitácoras",
 comp_r5: "Tiempo Típico de Entrega",
 comp_r5_c1: "48–72 Horas",
 comp_r5_c2: "3–5 Días Hábiles",
 comp_r5_c3: "7–10 Días Hábiles",
 comp_r5_c4: "2–3 Semanas",

 contact_eyebrow: "INICIE UNA CONVERSACIÓN • RESPUESTA DIRECTA DEL FUNDADOR",
 contact_title: "Cuéntenos Qué Proceso Necesita Claridad Primero",
 contact_sub: "Envíe su consulta directamente aquí en el sitio—sin abrir aplicaciones de correo. Solicite cotización fija por escrito o elija horario de llamada; Jake Moran responde en menos de 1 día hábil.",
 contact_direct_phone: "Teléfono Directo / Texto:",
 contact_direct_email: "Correo Directo:",
 contact_direct_area: "Ubicación y Cobertura:",
 contact_area_val: "Van Nuys / Valle de San Fernando, Los Ángeles, CA 91402 (Local y 100% Remoto)",
 contact_promise_title: "Compromiso Cero Presión:",
 contact_promise_body: "Ejecución directa del fundador, tarifas fijas por escrito, sin cobros sorpresa por hora y confidencialidad total.",

 form_name: "Su Nombre *",
 form_business: "Empresa y Giro *",
 form_contact: "Mejor Correo o Teléfono *",
 form_interest: "¿Qué Servicio le Interesa? (Toque Uno — Texto Completo Visible)",

 pkg_opt_express_title: "Lista Bilingüe Express de 1 Página",
 pkg_opt_express_sub: "Nota/video asíncrono (≤10 pasos) • PDF EN/ES en 48–72 hrs • 100% abonable al Paquete Inicial",
 pkg_opt_express_price: "$149 Fijos",

 pkg_opt_pilot_title: "Piloto Completo de 1 SOP + Diagrama Visual",
 pkg_opt_pilot_sub: "Revisión 15 min + filtro CAPA + diagrama visual + SOP EN/ES y lista (pago contra entrega)",
 pkg_opt_pilot_price: "$395 Fijos",

 pkg_opt_starter_title: "Paquete Inicial de SOPs (3–5 SOPs)",
 pkg_opt_starter_sub: "Rutinas diarias clave, diagramas visuales, listas imprimibles y 1 ronda de revisión",
 pkg_opt_starter_price: "Desde $1,250",

 pkg_opt_hub_title: "Centro Digital en 2 Clics (“QMS Lite” • 8–10 SOPs)",
 pkg_opt_hub_sub: "Hub Solo Lectura Google / M365 O Portal HTML Offline + mapas de flujo + bitácora y KPI",
 pkg_opt_hub_price: "Desde $2,950",

 pkg_opt_capa_title: "Auditoría CAPA y Preparación para Inspección",
 pkg_opt_capa_sub: "Auditoría A3 / CAPA de causa raíz, lista QC de 7+ auditorías y hoja de ruta operativa",
 pkg_opt_capa_price: "Desde $4,500",

 pkg_opt_medtech_title: "Soporte MedTech / Remediación FDA 483 y Calidad",
 pkg_opt_medtech_sub: "Remediación FDA Form 483 / Warning Letter, rezagos MDR, QC de PSR en 21 países y CAPAs",
 pkg_opt_medtech_price: "Bloque B2B",

 form_window: "Preferencia de Respuesta o Horario de Llamada (PT)",
 win_async: "Correo / Cotización Escrita Primero — Sin Llamada",
 win_lunch: "Horario de Almuerzo (11:30 AM – 1:00 PM PT)",
 win_after: "Después de Horario (5:00 PM – 7:30 PM PT)",
 win_morning: "Mañana (8:00 AM – 11:00 AM PT)",
 win_afternoon: "Tarde (1:00 PM – 5:00 PM PT)",
 form_lang: "Idioma de los Procedimientos",
 lang_both: "Bilingüe (Inglés + Español)",
 lang_en: "Solo Inglés",
 lang_es: "Solo Español",
 form_pain: "¿Qué rutina diaria, auditoría o cuello de botella le causa más dolores de cabeza? *",
 form_privacy_note: "Aviso de privacidad: No incluya datos médicos de pacientes (PHI), contraseñas ni expedientes sensibles.",
 form_submit: "Enviar Consulta Directamente en el Sitio",

 footer_tagline: "Optimización de Procesos, Centros QMS Lite en 2 Clics y SOPs Bilingües (English / Español)",
 footer_disclaimer_short: "Consultoría operativa y de sistemas de calidad únicamente; no constituye asesoría legal, financiera ni médica.",
 footer_privacy: "Política de Privacidad",
 footer_terms: "Términos de Servicio",
 footer_disclaimer_btn: "Aviso de Consultoría"
 }
 };

 const PACKAGE_LABELS = {
 EXPRESS_149: "$149 Express 1-Page Bilingual Checklist",
 PILOT_395: "$395 Full Single-SOP & Visual Flow Pilot",
 STARTER_1250: "Custom SOP Starter Pack (Starting at $1,250)",
 HUB_2950: "2-Click Digital Hub / QMS Lite Portal (Starting at $2,950)",
 CAPA_4500: "CAPA Workflow Audit & Inspection Readiness (Starting at $4,500)",
 MEDTECH_BLOCK: "Fractional MedTech / FDA 483 Remediation & Quality Block"
 };

 const INDUSTRY_DATA = {
 clinics: {
 pkgCode: "HUB_2950",
 EN: {
 badge: "SECTOR 01 • LOCAL HEALTHCARE & CLINICAL OPS",
 title: "Independent Medical, Dental, Optometry, Vet Clinics & Pharmacies",
 hook: "Get patient check-in, room turnover, sanitization dwell times, and daily temperature/compliance logs out of the practice manager’s head and into audit-clean bilingual checklists and visual station guides staff pull up in two clicks.",
 pains: [
 "Inconsistent room prep or missing daily refrigeration/sterilization sign-offs right before an inspection.",
 "Front-desk and back-office staff improvising patient intake or closing handoffs across shifts.",
 "Weeks spent retraining every new medical assistant or pharmacy tech from scratch."
 ],
 deliverables: [
 "Patient Check-In & Front-Desk Triage SOP + Visual Flow Guide (EN/ES)",
 "Exam Room / Operatory Sanitization & 2-Min Dwell-Time Checklist",
 "Daily Equipment, Cold-Chain (2°C–8°C) & Closing Verification Log",
 "View-Only 2-Click Clinic SOP Hub + Inspection-Ready Training Sign-Off Sheet"
 ],
 proof: "Backed by backroom QC experience across 7+ regulatory audits and 8 years at Medtronic Minimed—strictly zero patient PHI required."
 },
 ES: {
 badge: "SECTOR 01 • CLÍNICAS LOCALES Y FARMACIAS",
 title: "Clínicas Médicas, Dentales, Optometría, Veterinarias y Farmacias",
 hook: "Saque la recepción de pacientes, preparación de consultorios, tiempos de desinfección y bitácoras diarias de la cabeza del gerente y páselos a guías visuales y listas bilingües listas para inspección en dos clics.",
 pains: [
 "Preparación desigual de estaciones o firmas faltantes en bitácoras diarias antes de una inspección.",
 "Recepción y asistentes improvisando registros o entregas de turno.",
 "Semanas perdidas entrenando desde cero a cada nuevo asistente o técnico."
 ],
 deliverables: [
 "SOP Bilingüe y Diagrama Visual de Recepción en Mostrador (EN/ES)",
 "Lista de Desinfección y Tiempo de Acción (2 Min) entre Pacientes",
 "Bitácora Diaria de Equipos, Cadena de Frío (2°C–8°C) y Cierre",
 "Carpeta Digital de Solo Lectura en 2 Clics + Registro de Capacitación"
 ],
 proof: "Respaldado por soporte QC en 7+ auditorías regulatorias y 8 años en Medtronic Minimed—sin requerir datos PHI de pacientes."
 }
 },
 trades: {
 pkgCode: "STARTER_1250",
 EN: {
 badge: "SECTOR 02 • TRADES, AUTO, FIELD & WAREHOUSE OPS",
 title: "Auto Repair & Body, HVAC, Plumbing, Electrical & Local Warehouses",
 hook: "Stop job quality from depending on which lead tech is on shift. Replace unwritten habits and dense text binders with visual swimlane diagrams and laminated QR checklists for bay turnover, safety, receiving, and lockup.",
 pains: [
 "Tools misplaced, incomplete bay cleanup, or skipped safety/torque checks during busy rushes.",
 "Language gaps or long text SOPs nobody on the shop floor reads, causing repeat weekly rework.",
 "Receiving, quarantine, or dispatch errors because checklists only exist verbally."
 ],
 deliverables: [
 "Visual Swimlane Process Flow + Vehicle / Job Intake SOP (EN/ES)",
 "Service Bay Turnover, PPE & Tool Accountability Checklist",
 "Warehouse Receiving, Quarantine & Dispatch Verification Guide",
 "A3 Upstream Rework Fix + Printable Laminated QR Station Cards"
 ],
 proof: "Built with Kaizen workflow design, Visio visual mapping, and A3 root-cause fixes proven to cut weekly team rework."
 },
 ES: {
 badge: "SECTOR 02 • TALLERES, OFICIOS Y ALMACENES",
 title: "Talleres Mecánicos, HVAC, Plomería, Electricistas y Almacenes",
 hook: "Evite que la calidad dependa de qué técnico líder está en turno. Reemplace hábitos no escritos y carpetas densas con diagramas visuales y listas QR laminadas para entrega de bahías, seguridad, almacén y cierre.",
 pains: [
 "Herramienta extraviada, limpieza incompleta o revisiones de seguridad omitidas en horas pico.",
 "Brechas de idioma o documentos largos que nadie lee en piso, causando retrabajo constante.",
 "Errores de recepción, cuarentena o despacho porque las reglas solo existen de palabra."
 ],
 deliverables: [
 "Diagrama Visual de Flujo + SOP Bilingüe de Recepción de Trabajo (EN/ES)",
 "Lista de Entrega de Bahía, EPP y Control de Herramientas",
 "Guía de Recepción de Almacén, Cuarentena y Despacho",
 "Corrección A3 contra Retrabajo + Tarjetas QR Laminadas por Estación"
 ],
 proof: "Diseñado con metodología Kaizen, mapeo visual en Visio y mejoras A3 comprobadas para reducir retrabajos semanales."
 }
 },
 offices: {
 pkgCode: "HUB_2950",
 EN: {
 badge: "SECTOR 03 • GROWING OFFICES, IT & MULTI-STAFF SMBS",
 title: "Property Management, Bookkeeping, Agencies, MSPs & Local Offices",
 hook: "Capture undocumented software routines, multi-team onboarding steps, and billing handoffs into visual runbooks and simple KPI Call-to-Action trackers before vacations or turnover stall your operation.",
 pains: [
 "One key admin owns critical billing, CRM, or reporting tasks nobody else knows how to run.",
 "Rogue, outdated Word and spreadsheet templates floating across shared folders with zero version control.",
 "Owners stuck supervising every handoff and answering the same internal 'how do I do this?' questions."
 ],
 deliverables: [
 "Client Onboarding & Software Handoff Visual Runbook (EN/ES)",
 "Billing, Escalation & Customer Follow-Up Work Instruction",
 "Document Control Spine + Simple Team Call-to-Action KPI Tracker",
 "Searchable 2-Click Google Workspace / Microsoft 365 Operations Hub"
 ],
 proof: "Backed by international multi-team onboarding experience and 99.7%+ on-time KPI dashboard governance."
 },
 ES: {
 badge: "SECTOR 03 • OFICINAS Y PYMES EN CRECIMIENTO",
 title: "Administración de Propiedades, Contabilidad, Agencias y Oficinas",
 hook: "Documente flujos de software, integración de personal y cierres administrativos en manuales visuales y tableros simples de seguimiento KPI antes de que las vacaciones o la rotación frenen su empresa.",
 pains: [
 "Una sola persona domina tareas críticas de facturación o CRM que nadie más sabe ejecutar.",
 "Formatos viejos y duplicados de Word o Excel circulando sin control de versión.",
 "Dueños supervisando cada entrega y respondiendo las mismas dudas operativas todo el día."
 ],
 deliverables: [
 "Manual Visual Paso a Paso de Alta y Flujos de Software (EN/ES)",
 "Instrucción de Facturación, Disputas y Escalación",
 "Control de Versiones + Tablero Simple KPI de Seguimiento Operativo",
 "Centro Operativo Buscable en 2 Clics en Google Workspace o M365"
 ],
 proof: "Respaldado por experiencia integrando equipos multidisciplinarios y sosteniendo tableros con 99.7%+ de puntualidad KPI."
 }
 },
 medtech: {
 pkgCode: "MEDTECH_BLOCK",
 EN: {
 badge: "SECTOR 04 • MEDTECH, FDA REMEDIATION & REGULATED QUALITY",
 title: "Medical Device Manufacturers, Biotech Suppliers & Quality Teams",
 hook: "Bring in a self-directed former Medtronic Quality & Regulatory Compliance Specialist on scoped B2B contract blocks for FDA Form 483 / Warning Letter remediation, backlog turnaround, 21-country PSR data purification, and Supplier CAPAs.",
 pains: [
 "FDA Form 483 observations, Warning Letter commitments, or upcoming GMED/ISO 13485 audits straining internal QA teams.",
 "Complaint, MDR adjudication, or medical-review aging backlogs needing a high-throughput (+20%), 99.7%+ on-time push.",
 "Multi-country Periodic Summary Report (PSR) datasets or supplier filings suffering from upstream coding/data discrepancies."
 ],
 deliverables: [
 "FDA Form 483 / Warning Letter Remediation Guides, Training & Backroom Audit QC Support",
 "Post-Market MDR & Device-Log Timeline Reconstruction (User-Error vs. Device Root-Cause)",
 "21-Country Periodic Summary Report (PSR) QC & Technical Data Purification",
 "SmartSolve / TrackWise / SAP Work Instructions, Visio Process Flows & A3 / DMAIC Supplier CAPAs"
 ],
 proof: "B.S. Bioengineering (UC Merced) • 8 yrs Medtronic Minimed • 7+ regulatory audits supported • 49,800+ documented regulated tasks at 99.7%+ on-time KPI."
 },
 ES: {
 badge: "SECTOR 04 • MEDTECH, REMEDIACIÓN FDA Y CALIDAD REGULADA",
 title: "Fabricantes de Dispositivos Médicos, Proveedores Biotech y Equipos QA",
 hook: "Integre por bloques de contrato B2B a un ex Especialista de Calidad y Cumplimiento Regulatorio de Medtronic con ejecución autodirigida para remediación FDA Form 483 / Warning Letter, reducción de rezagos, depuración PSR en 21 países y CAPAs.",
 pains: [
 "Observaciones FDA Form 483, compromisos de Warning Letter o auditorías GMED / ISO 13485 saturando al equipo interno.",
 "Rezagos de envejecimiento en quejas, MDR o revisión médica que requieren empuje de +20% de productividad con 99.7%+ de puntualidad.",
 "Datos de Reportes Periódicos (PSR) multinacionales o reportes de proveedores con errores de codificación de origen."
 ],
 deliverables: [
 "Guías de Remediación FDA 483 / Warning Letter, Capacitación y Soporte QC de Auditoría",
 "Reconstrucción de Líneas de Tiempo Post-Mercado MDR (Error de Usuario vs. Falla de Dispositivo)",
 "Control de Calidad y Depuración Técnica de Datos para PSR en 21 Países",
 "Instrucciones en SmartSolve / TrackWise / SAP, Flujos en Visio y CAPAs de Proveedores con A3 / DMAIC"
 ],
 proof: "B.S. Bioingeniería (UC Merced) • 8 años en Medtronic Minimed • 7+ auditorías apoyadas • 49,800+ tareas reguladas documentadas con 99.7%+ KPI puntual."
 }
 }
 };

 const DEMO_STEPS = [
 {
 id: "chk-1",
 en_verb: "Clear & Sanitize Workstations:",
 en_body: "Remove all loose paperwork, wipe counters with approved disinfectant (**2-minute wet contact time**), and restock intake supplies to par.",
 es_verb: "Limpiar y Desinfectar Estaciones:",
 es_body: "Retirar documentos sueltos, limpiar mostradores con desinfectante aprobado (**2 minutos de contacto húmedo**) y reabastecer insumos base."
 },
 {
 id: "chk-2",
 en_verb: "Lock Terminals & Regulated Records:",
 en_body: "Press **Win + L** on all desktop stations, place physical intake forms inside the locked cabinet, and verify **zero customer/patient PII** remains visible.",
 es_verb: "Bloquear Equipos y Registros:",
 es_body: "Presionar **Win + L** en todas las computadoras, guardar formularios físicos bajo llave y verificar que **cero datos privados** queden a la vista."
 },
 {
 id: "chk-3",
 en_verb: "Inspect Equipment & Power Shutoffs:",
 en_body: "Confirm thermal/shop appliances are switched **OFF**, storage unit reads **2°C – 8°C (36°F – 46°F)**, and log reading on **FRM-OPS-104**.",
 es_verb: "Verificar Equipos y Apagado:",
 es_body: "Confirmar que equipos térmicos estén en **OFF**, unidad de resguardo marque **2°C – 8°C (36°F – 46°F)** y anotar lectura en **FRM-OPS-104**."
 },
 {
 id: "chk-4",
 en_verb: "Sign Off Closing Log & Arm Perimeter:",
 en_body: "Initial and timestamp the digital or clipboard **Closing Log before 6:15 PM**, engage deadbolt, and verify alarm panel shows **ARMED**.",
 es_verb: "Firmar Bitácora de Cierre y Alarma:",
 es_body: "Firmar con hora la **Bitácora de Cierre antes de las 6:15 PM**, asegurar cerrojo principal y confirmar panel en estado **ARMED**."
 }
 ];

 const LEGAL_CONTENT = {
 privacy: {
 title_EN: "Privacy Policy (anytingpossible.com)",
 title_ES: "Política de Privacidad (anytingpossible.com)",
 body_EN: "Effective Date: December 2026. Anyting Possible respects your privacy and enforces strict data minimization. When you submit an inquiry form, email jake@anytingpossible.com, or call (818) 233-1899, we collect only the business contact and workflow scope details you voluntarily provide solely to prepare your flat-rate quote or schedule a requested callback. We do not sell, rent, or share your contact information with third-party marketers. Do not submit Protected Health Information (PHI), passwords, or confidential customer financial records through this website. We use privacy-friendly, cookie-free aggregate traffic metrics (Cloudflare Web Analytics). To request deletion of an inquiry record, email jake@anytingpossible.com.",
 body_ES: "Fecha de vigencia: Diciembre 2026. Anyting Possible respeta su privacidad y aplica minimización estricta de datos. Al enviar el formulario, escribir a jake@anytingpossible.com o llamar al (818) 233-1899, recopilamos únicamente los datos de contacto comercial y alcance operativo que usted proporciona para preparar su cotización fija o devolverle la llamada. Nunca vendemos ni compartimos sus datos con terceros. No envíe información médica protegida (PHI), contraseñas ni registros financieros sensibles en este formulario. Para solicitar la eliminación de sus datos de contacto, escriba a jake@anytingpossible.com."
 },
 terms: {
 title_EN: "Terms of Service",
 title_ES: "Términos de Servicio",
 body_EN: "All consulting packages, Express Checklists, Single-SOP Pilots, Starter Packs, QMS Lite Hubs, and CAPA workflow audits described on anytingpossible.com are governed by a written flat-rate Scope of Work confirmed with the client prior to kickoff. The $149 Express Checklist is 100% creditable toward a Custom SOP Starter Pack within 30 days. Single-SOP Pilots under $500 ($395 Pilot) are payable upon v1.0 delivery; projects $500 and above require a 50% kickoff deposit and 50% upon approved v1.0 handoff unless otherwise stated in writing. Client retains full internal usage rights to final paid SOP deliverables upon full payment.",
 body_ES: "Todos los paquetes, Listas Express ($149), Pilotos ($395), Paquetes Iniciales, Centros QMS Lite y auditorías CAPA descritos en anytingpossible.com se rigen por un Alcance de Trabajo con tarifa fija confirmado por escrito antes de iniciar. La Lista Express de $149 es 100% abonable a un Paquete Inicial dentro de 30 días. Los pilotos menores a $500 ($395) se pagan al entregar la versión v1.0; los proyectos de $500 o más requieren 50% de anticipo y 50% al aprobar la entrega v1.0 salvo acuerdo escrito distinto."
 },
 disclaimer: {
 title_EN: "Operational Consulting Disclaimer",
 title_ES: "Aviso de Consultoría Operativa",
 body_EN: "Anyting Possible provides operational process documentation, bilingual workflow standardization, and quality-systems consulting only. Nothing on this website or within sample procedures constitutes legal advice, licensed clinical/medical advice, CPA tax accounting, or official regulatory certification. Clients remain responsible for verifying final operational procedures against their applicable licensing boards, legal counsel, and facility safety regulations.",
 body_ES: "Anyting Possible ofrece únicamente documentación de procesos operativos, estandarización bilingüe y consultoría en sistemas de calidad. Ningún contenido de este sitio o de los ejemplos constituye asesoría legal, consejo médico clínico, contabilidad fiscal ni certificación gubernamental oficial. Cada cliente es responsable de validar la aplicación final de sus procedimientos conforme a sus licencias y normativas aplicables."
 }
 };

 let currentLang = "EN";
 try {
 const saved = localStorage.getItem("ap_site_lang");
 if (saved === "ES" || saved === "EN") currentLang = saved;
 } catch (_) {}

 let heroCardLang = currentLang;
 let demoViewMode = "DUAL";
 let checkedDemoIds = new Set(["chk-1"]);

 function formatBold(mdText) {
 return mdText.replace(/\*\*(.+?)\*\*/g, '<strong class="font-black text-obsidian">$1</strong>');
 }

 function selectPackageRadio(pkgCode) {
 if (!pkgCode) return;
 const radio = document.querySelector(`input[name="interest"][value="${pkgCode}"]`);
 if (radio) {
 radio.checked = true;
 }
 }

 function renderHeroCard() {
 const dict = I18N[heroCardLang];
 const ids = ["hero_card_doc", "hero_card_title", "hero_card_role", "hero_step_1", "hero_step_2", "hero_step_3", "hero_step_warn", "hero_card_footer"];
 ids.forEach((key) => {
 const el = document.getElementById("hc_" + key);
 if (el && dict[key]) el.textContent = dict[key];
 });
 const btnEn = document.getElementById("heroCardEnBtn");
 const btnEs = document.getElementById("heroCardEsBtn");
 if (btnEn && btnEs) {
 btnEn.className = heroCardLang === "EN"
 ? "px-2.5 py-1 text-xs font-black rounded bg-tealbright text-darkcanvas transition"
 : "px-2.5 py-1 text-xs font-bold rounded text-slate-300 hover:text-white transition";
 btnEs.className = heroCardLang === "ES"
 ? "px-2.5 py-1 text-xs font-black rounded bg-tealbright text-darkcanvas transition"
 : "px-2.5 py-1 text-xs font-bold rounded text-slate-300 hover:text-white transition";
 }
 }

 function renderSolutionsPlaybooks() {
 const wrap = document.getElementById("solutionsPlaybookList");
 if (!wrap) return;

 const dict = I18N[currentLang];
 const sectors = ["clinics", "trades", "offices", "medtech"];
 const accents = {
 clinics: "border-t-4 border-t-tealbrand",
 trades: "border-t-4 border-t-amber-600",
 offices: "border-t-4 border-t-sky-700",
 medtech: "border-t-4 border-t-obsidian"
 };

 wrap.innerHTML = sectors.map((key) => {
 const sectorObj = INDUSTRY_DATA[key];
 const data = sectorObj[currentLang];
 const painsHtml = data.pains.map((p) =>
 `<li class="flex items-start gap-2.5 text-sm text-slatebody"><span class="text-rose-600 font-black mt-0.5">✕</span><span>${p}</span></li>`
 ).join("");
 const delivHtml = data.deliverables.map((d) =>
 `<li class="flex items-start gap-2.5 text-sm text-obsidian font-medium"><span class="text-tealbrand font-black mt-0.5">✓</span><span>${d}</span></li>`
 ).join("");

 return `
 <article id="${key}" class="scroll-mt-28 bg-white border border-rule ${accents[key]} rounded-xl p-6 sm:p-8 shadow-sm">
 <div class="mb-6">
 <span class="spec-tag inline-block text-xs font-bold uppercase px-2.5 py-1 rounded bg-surfacelight border border-rule text-tealbrand mb-2">${data.badge}</span>
 <h2 class="text-2xl sm:text-3xl font-black text-obsidian mb-2">${data.title}</h2>
 <p class="text-sm sm:text-base text-slatebody leading-relaxed">${data.hook}</p>
 </div>
 <div class="grid md:grid-cols-2 gap-6 pt-5 border-t border-rule">
 <div class="bg-rose-50/50 border border-rose-200/80 rounded-lg p-5">
 <h3 class="text-xs font-black uppercase tracking-wider text-rose-900 mb-3">${dict.sol_pain_head}</h3>
 <ul class="space-y-2.5">${painsHtml}</ul>
 </div>
 <div class="bg-teal-50/50 border border-teal-200/80 rounded-lg p-5">
 <h3 class="text-xs font-black uppercase tracking-wider text-tealbrand mb-3">${dict.sol_deliv_head}</h3>
 <ul class="space-y-2.5">${delivHtml}</ul>
 </div>
 </div>
 <div class="mt-6 pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4">
 <p class="text-xs font-bold text-slatebody"><span class="text-tealbrand font-black">★</span> ${data.proof}</p>
 <a href="index.html?pkg=${sectorObj.pkgCode}#contact" class="inline-flex items-center justify-center shrink-0 bg-obsidian text-white text-xs font-black px-5 py-3 rounded-md hover:bg-tealbrand transition">${dict.sol_scope_btn}</a>
 </div>
 </article>
 `;
 }).join("");
 }

 function renderDemoSteps() {
 const listEl = document.getElementById("demoStepsContainer");
 const progEl = document.getElementById("demoProgressBadge");
 const bannerEl = document.getElementById("demoCompleteBanner");
 if (!listEl) return;

 const total = DEMO_STEPS.length;
 const done = checkedDemoIds.size;
 if (progEl) {
 progEl.textContent = `${I18N[currentLang].demo_progress_prefix} ${done} / ${total}`;
 progEl.className = done === total
 ? "spec-tag shrink-0 text-xs font-black px-3.5 py-1.5 rounded-full bg-emerald-600 text-white shadow-sm"
 : "spec-tag shrink-0 text-xs font-black px-3.5 py-1.5 rounded-full bg-tealbrand text-white";
 }

 if (bannerEl) {
 bannerEl.classList.toggle("hidden", done < total);
 }

 listEl.innerHTML = DEMO_STEPS.map((step, idx) => {
 const isChecked = checkedDemoIds.has(step.id);
 const num = idx + 1;
 let contentCols = "";
 if (demoViewMode === "EN") {
 contentCols = `<div class="step-text text-sm text-slatebody"><strong class="text-obsidian font-black">${num}. ${step.en_verb}</strong> ${formatBold(step.en_body)}</div>`;
 } else if (demoViewMode === "ES") {
 contentCols = `<div class="step-text text-sm text-slatebody"><strong class="text-obsidian font-black">${num}. ${step.es_verb}</strong> ${formatBold(step.es_body)}</div>`;
 } else {
 contentCols = `
 <div class="grid sm:grid-cols-2 gap-3 sm:gap-5 w-full">
 <div class="step-text text-sm text-slatebody"><span class="spec-tag text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-obsidian mr-1.5">EN</span><strong class="text-obsidian font-black">${num}. ${step.en_verb}</strong> ${formatBold(step.en_body)}</div>
 <div class="step-text text-sm text-slatebody sm:border-l sm:border-rule sm:pl-4"><span class="spec-tag text-[10px] font-bold px-1.5 py-0.5 rounded bg-tealbrand/15 text-tealbrand mr-1.5">ES</span><strong class="text-obsidian font-black">${num}. ${step.es_verb}</strong> ${formatBold(step.es_body)}</div>
 </div>
 `;
 }

 return `
 <label for="${step.id}" class="flex items-start gap-3.5 p-4 rounded-lg border border-rule cursor-pointer hover:border-tealbrand transition select-none ${isChecked ? "sop-step-checked" : "bg-white"}">
 <input id="${step.id}" type="checkbox" ${isChecked ? "checked" : ""} data-step-id="${step.id}" class="demo-step-checkbox mt-1 h-5 w-5 rounded border-slate-400 text-tealbrand focus:ring-tealbrand cursor-pointer shrink-0" />
 ${contentCols}
 </label>
 `;
 }).join("");

 listEl.querySelectorAll(".demo-step-checkbox").forEach((cb) => {
 cb.addEventListener("change", function () {
 const id = this.getAttribute("data-step-id");
 if (this.checked) checkedDemoIds.add(id);
 else checkedDemoIds.delete(id);
 renderDemoSteps();
 });
 });

 ["EN", "ES", "DUAL"].forEach((mode) => {
 const btn = document.getElementById("demoMode_" + mode);
 if (btn) {
 btn.className = demoViewMode === mode
 ? "px-3 py-1.5 text-xs font-black rounded bg-obsidian text-white transition"
 : "px-3 py-1.5 text-xs font-bold rounded bg-slate-100 text-slatebody hover:bg-slate-200 transition";
 }
 });
 }

 function applyLanguage(lang) {
 currentLang = lang;
 heroCardLang = lang;
 try { localStorage.setItem("ap_site_lang", lang); } catch (_) {}
 document.documentElement.lang = lang === "ES" ? "es" : "en";
 const dict = I18N[lang];

 document.querySelectorAll("[data-i18n]").forEach((el) => {
 const key = el.getAttribute("data-i18n");
 if (dict[key]) el.textContent = dict[key];
 });

 document.querySelectorAll(".lang-toggle-label").forEach((lbl) => {
 lbl.textContent = lang === "EN" ? "ES • Español" : "EN • English";
 });

 renderHeroCard();
 renderSolutionsPlaybooks();
 renderDemoSteps();
 }

 function openModal(type) {
 const modal = document.getElementById("legalModal");
 const titleEl = document.getElementById("legalModalTitle");
 const bodyEl = document.getElementById("legalModalBody");
 const entry = LEGAL_CONTENT[type];
 if (!modal || !entry) return;
 titleEl.textContent = currentLang === "ES" ? entry.title_ES : entry.title_EN;
 bodyEl.textContent = currentLang === "ES" ? entry.body_ES : entry.body_EN;
 modal.classList.remove("hidden");
 modal.classList.add("flex");
 }

 function closeModal() {
 const modal = document.getElementById("legalModal");
 if (modal) {
 modal.classList.add("hidden");
 modal.classList.remove("flex");
 }
 }

 async function submitInquiryPayload(payload) {
 // 1. Primary Server-Side Route: Cloudflare Pages Function (/api/inquiry -> GAS_WEBHOOK_URL)
 if (window.location.protocol.startsWith("http")) {
 try {
 const res = await fetch("/api/inquiry", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify(payload)
 });
 if (res.ok) {
 const data = await res.json().catch(() => ({ ok: true }));
 if (data && data.ok) return { delivered: true, channel: "cloudflare_api" };
 }
 } catch (_) {}
 }

 // 2. Direct Zero-Cost Google Apps Script Web App Fallback (text/plain avoids CORS preflight so visitors never leave the page)
 if (GAS_DIRECT_WEBHOOK_URL && GAS_DIRECT_WEBHOOK_URL.startsWith("https://script.google.com/")) {
 try {
 await fetch(GAS_DIRECT_WEBHOOK_URL, {
 method: "POST",
 mode: "no-cors",
 headers: { "Content-Type": "text/plain;charset=utf-8" },
 body: JSON.stringify(payload)
 });
 return { delivered: true, channel: "google_apps_script_direct" };
 } catch (_) {}
 }

 return { delivered: false, channel: "unconfigured_preview" };
 }

 document.addEventListener("DOMContentLoaded", function () {
 // URL query pre-selection (e.g., index.html?pkg=EXPRESS_149#contact)
 try {
 const params = new URLSearchParams(window.location.search);
 const prePkg = params.get("pkg");
 if (prePkg) selectPackageRadio(prePkg);
 } catch (_) {}

 // Language switchers (desktop & mobile)
 document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
 btn.addEventListener("click", function () {
 applyLanguage(currentLang === "EN" ? "ES" : "EN");
 });
 });

 // Mobile Navigation Drawer
 const mobBtn = document.getElementById("mobileMenuBtn");
 const mobDrawer = document.getElementById("mobileNavDrawer");
 if (mobBtn && mobDrawer) {
 mobBtn.addEventListener("click", function () {
 const isOpen = !mobDrawer.classList.contains("hidden");
 mobDrawer.classList.toggle("hidden", isOpen);
 mobBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
 });
 mobDrawer.querySelectorAll("a").forEach((a) => {
 a.addEventListener("click", function () {
 mobDrawer.classList.add("hidden");
 mobBtn.setAttribute("aria-expanded", "false");
 });
 });
 }

 // Hero Mini SOP Card toggle
 const hcEn = document.getElementById("heroCardEnBtn");
 const hcEs = document.getElementById("heroCardEsBtn");
 if (hcEn) hcEn.addEventListener("click", function () { heroCardLang = "EN"; renderHeroCard(); });
 if (hcEs) hcEs.addEventListener("click", function () { heroCardLang = "ES"; renderHeroCard(); });

 document.querySelectorAll(".hero-mini-check").forEach((cb) => {
 cb.addEventListener("change", function () {
 const row = this.closest("label");
 if (row) row.classList.toggle("opacity-60", this.checked);
 });
 });

 // Demo Portal language view modes & reset
 ["EN", "ES", "DUAL"].forEach((mode) => {
 const btn = document.getElementById("demoMode_" + mode);
 if (btn) btn.addEventListener("click", function () { demoViewMode = mode; renderDemoSteps(); });
 });

 const resetBtn = document.getElementById("demoResetBtn");
 if (resetBtn) {
 resetBtn.addEventListener("click", function () {
 checkedDemoIds.clear();
 renderDemoSteps();
 });
 }

 // Same-page package pre-select buttons
 document.querySelectorAll("[data-select-package]").forEach((btn) => {
 btn.addEventListener("click", function () {
 const val = this.getAttribute("data-select-package");
 selectPackageRadio(val);
 });
 });

 // FAQ accordions
 document.querySelectorAll(".faq-trigger").forEach((trigger) => {
 trigger.addEventListener("click", function () {
 const answer = this.nextElementSibling;
 const icon = this.querySelector(".faq-icon");
 const expanded = this.getAttribute("aria-expanded") === "true";
 this.setAttribute("aria-expanded", expanded ? "false" : "true");
 if (answer) answer.classList.toggle("hidden", expanded);
 if (icon) icon.textContent = expanded ? "+" : "−";
 });
 });

 // Legal modals
 document.querySelectorAll("[data-modal]").forEach((btn) => {
 btn.addEventListener("click", function () {
 openModal(this.getAttribute("data-modal"));
 });
 });
 const closeBtn = document.getElementById("closeModalBtn");
 const modalBackdrop = document.getElementById("legalModal");
 if (closeBtn) closeBtn.addEventListener("click", closeModal);
 if (modalBackdrop) {
 modalBackdrop.addEventListener("click", function (e) {
 if (e.target === modalBackdrop) closeModal();
 });
 }
 document.addEventListener("keydown", function (e) {
 if (e.key === "Escape") closeModal();
 });

 // Fixed On-Page Intake Form Handler — NEVER triggers automatic OS mail-client redirects!
 const form = document.getElementById("intakeForm");
 const statusBox = document.getElementById("formStatusBox");
 const submitBtn = document.getElementById("intakeSubmitBtn");

 if (form && statusBox) {
 form.addEventListener("submit", async function (e) {
 e.preventDefault();
 const fd = new FormData(form);
 if (fd.get("company_website_hp")) return;

 const interestCode = (fd.get("interest") || "PILOT_395").toString().trim();
 const payload = {
 name: (fd.get("name") || "").toString().trim(),
 business: (fd.get("business") || "").toString().trim(),
 contactInfo: (fd.get("contactInfo") || "").toString().trim(),
 interest: interestCode,
 interestLabel: PACKAGE_LABELS[interestCode] || interestCode,
 callbackWindow: (fd.get("callbackWindow") || "").toString().trim(),
 sopLang: (fd.get("sopLang") || "").toString().trim(),
 painPoint: (fd.get("painPoint") || "").toString().trim(),
 sourcePage: window.location.pathname.split("/").pop() || "index.html",
 uiLang: currentLang
 };

 if (submitBtn) {
 submitBtn.disabled = true;
 submitBtn.classList.add("opacity-75");
 submitBtn.textContent = currentLang === "ES" ? "Enviando consulta..." : "Sending inquiry...";
 }

 const result = await submitInquiryPayload(payload);

 if (submitBtn) {
 submitBtn.disabled = false;
 submitBtn.classList.remove("opacity-75");
 submitBtn.textContent = I18N[currentLang].form_submit;
 }

 const summaryText = [
 `To: jake@anytingpossible.com`,
 `Name: ${payload.name}`,
 `Company & Industry: ${payload.business}`,
 `Contact: ${payload.contactInfo}`,
 `Selected Package: ${payload.interestLabel}`,
 `Callback / Reply Window: ${payload.callbackWindow}`,
 `SOP Language: ${payload.sopLang}`,
 `Workflow Details: ${payload.painPoint}`
 ].join("\n");

 statusBox.classList.remove("hidden");

 if (result.delivered) {
 statusBox.innerHTML = currentLang === "ES"
 ? `<div class="space-y-1.5"><p class="font-black text-tealbright text-sm">✓ Consulta enviada directamente a Jake Moran (jake@anytingpossible.com).</p><p class="text-slate-300 text-xs">No necesita abrir ninguna aplicación de correo. Recibirá respuesta personal y tarifa fija por escrito en menos de 1 día hábil.</p></div>`
 : `<div class="space-y-1.5"><p class="font-black text-tealbright text-sm">✓ Inquiry delivered directly to Jake Moran (jake@anytingpossible.com).</p><p class="text-slate-300 text-xs">No email app needed—you’re all set right here on the website. Expect a personal reply within 1 business day.</p></div>`;
 form.reset();
 selectPackageRadio("PILOT_395");
 } else {
 // Safe in-browser fallback (ONLY shown before GAS_WEBHOOK_URL is pasted—ZERO automatic OS mailto popups!)
 const subjectEnc = encodeURIComponent(`[Anyting Possible Inquiry] ${payload.interestLabel} — ${payload.business}`);
 const bodyEnc = encodeURIComponent(summaryText);
 const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=jake@anytingpossible.com&su=${subjectEnc}&body=${bodyEnc}`;

 statusBox.innerHTML = currentLang === "ES"
 ? `<div class="space-y-3">
 <p class="font-black text-tealbright text-sm">✓ Resumen de consulta capturado en pantalla (Modo Vista Previa Local):</p>
 <p class="text-slate-300 text-xs">Para activar el envío automático en 1 clic sin salir de la página, pegue la URL de su Google Apps Script en <code class="text-tealbright">GAS_WEBHOOK_URL</code>. Mientras tanto, copie su consulta en 1 clic o envíela directo en Gmail Web:</p>
 <div class="flex flex-wrap gap-2.5">
 <button type="button" id="copyScopeBtn" class="bg-tealbright text-darkcanvas font-black px-3.5 py-2 rounded text-xs hover:opacity-95 transition">Copiar Resumen + Correo (1 Clic)</button>
 <a href="${gmailWebUrl}" target="_blank" rel="noopener" class="border border-tealbright text-tealbright font-bold px-3.5 py-2 rounded text-xs hover:bg-tealbright/10 transition">Enviar por Gmail en Navegador ↗</a>
 </div>
 </div>`
 : `<div class="space-y-3">
 <p class="font-black text-tealbright text-sm">✓ Inquiry captured right here on the page (Preview Mode — No Mail App Popup):</p>
 <p class="text-slate-300 text-xs">Once your Google Apps Script URL is pasted into <code class="text-tealbright">GAS_WEBHOOK_URL</code>, this submits 100% automatically on click. Right now in local preview, you can copy the scope in 1 click or send via Gmail in your browser:</p>
 <div class="flex flex-wrap gap-2.5">
 <button type="button" id="copyScopeBtn" class="bg-tealbright text-darkcanvas font-black px-3.5 py-2 rounded text-xs hover:opacity-95 transition">Copy Inquiry & Email (1 Click)</button>
 <a href="${gmailWebUrl}" target="_blank" rel="noopener" class="border border-tealbright text-tealbright font-bold px-3.5 py-2 rounded text-xs hover:bg-tealbright/10 transition">Send in Gmail Web (Browser) ↗</a>
 </div>
 </div>`;

 const copyBtn = document.getElementById("copyScopeBtn");
 if (copyBtn && navigator.clipboard) {
 copyBtn.addEventListener("click", function () {
 navigator.clipboard.writeText(summaryText).then(function () {
 copyBtn.textContent = currentLang === "ES" ? "✓ ¡Copiado al Portapapeles!" : "✓ Copied to Clipboard!";
 });
 });
 }
 }
 });
 }

 applyLanguage(currentLang);
 });
})();
