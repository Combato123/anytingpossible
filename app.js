/* Anyting Possible — v2.1 Interactive Conversion & Bilingual Engine */
(function () {
  "use strict";

  const I18N = {
    EN: {
      avail_pill: "Accepting Q1 Projects • LA & Remote",
      nav_solutions: "Who We Help",
      nav_demo: "Sample SOP",
      nav_process: "How It Works",
      nav_pricing: "Packages & Pricing",
      nav_about: "Founder & FAQ",
      cta_header: "Request Free 15-Min Review",
      hero_eyebrow: "VAN NUYS • SAN FERNANDO VALLEY • GREATER LOS ANGELES & 100% REMOTE",
      hero_title: "Turn Daily Know-How Into Audit-Ready Bilingual SOPs — Without Disrupting Your Floor.",
      hero_sub: "Independent operations, visual workflow diagrams, root-cause fixes, and plain-language English & Spanish procedure hubs built with 8 years of Medtronic medical-device quality discipline.",
      hero_cta_primary: "Request a Free 15-Min Scope Review",
      hero_cta_secondary: "Start With a $450 Single-SOP Pilot",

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
      hero_card_toggle_hint: "Click EN / ES to preview live parity:",
      hero_step_1: "1. Put on clean nitrile gloves and clear single-use tray items into lined disposal.",
      hero_step_2: "2. Wipe high-touch surfaces thoroughly; keep wet for full 2-minute sanitizer dwell time.",
      hero_step_3: "3. Restock intake tray to par list and flip door indicator tag to READY / LISTO.",
      hero_step_warn: "If bio-spill or equipment fault occurs: mark room OUT OF SERVICE and alert Practice Manager.",
      hero_card_footer: "View-Only QMS Lite Hub • Visual + 2-Click Access",

      chaos_eyebrow: "THE COST OF UNDOCUMENTED OPERATIONS",
      chaos_title: "Hard Work Isn’t the Problem. Unwritten Habits Are.",
      chaos_sub: "When procedures live inside one manager’s head, quality shifts every time someone calls out sick, takes vacation, or joins the team.",
      before_badge: "BEFORE ANYTING POSSIBLE",
      before_title: "Informal Tribal Knowledge",
      before_1: "New hires shadow different leads and learn 3 conflicting ways to do the same job.",
      before_2: "English and Spanish staff work from mismatched verbal instructions or walls of dense text nobody reads.",
      before_3: "The same preventable intake, turnover, or closing mistakes repeat every week.",
      before_4: "Audits, customer inspections, or staff turnover trigger last-minute stress.",
      after_badge: "AFTER ANYTING POSSIBLE",
      after_title: "Controlled “QMS Lite” Precision",
      after_1: "Every core routine has one clear, diagram-driven standard written at an 8th-grade reading level.",
      after_2: "1-to-1 matched English and Spanish steps with bold times, thresholds, and escalation rules.",
      after_3: "CAPA and A3 root-cause guardrails stop repeat rework at the handoff instead of blaming staff.",
      after_4: "Version-controlled, View-Only digital hub and KPI visibility trackers staff open in 2 clicks.",

      ind_eyebrow: "SOLUTIONS BY INDUSTRY & WORKFLOW",
      ind_title: "Built for Local Teams & Regulated Operations",
      ind_sub: "Select your operation below to see the exact bottlenecks we eliminate and what we deliver.",
      tab_clinics: "1. Clinics & Pharmacies",
      tab_trades: "2. Trades, Auto & Warehouses",
      tab_offices: "3. Growing Offices & SMBs",
      tab_medtech: "4. MedTech & Regulated Quality",

      demo_eyebrow: "INTERACTIVE DELIVERABLE PREVIEW",
      demo_title: "See What Your Team Actually Receives",
      demo_sub: "Test a live sample from our single-file “QMS Lite” SOP Portal below. Switch languages or check off steps just like your staff will on day one.",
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
      demo_cta_note: "Want to see one of YOUR messy routines look like this in 3–5 business days?",
      demo_cta_btn: "Try a $450 Single-Process Pilot →",

      proc_eyebrow: "ZERO ON-SITE DISRUPTION • SELF-DIRECTED EXECUTION",
      proc_title: "How We Build Your System Remotely in 3 Simple Steps",
      proc_sub: "No consultants standing in your hallway, and no dense walls of corporate text your crew won’t read.",
      step1_num: "STEP 01 • 15–20 MINS",
      step1_title: "Quick Digital Process Capture",
      step1_desc: "Record a 5-minute narrated phone video of the task, share a quick screen recording, or talk through it on a short remote call. Raw notes are all we need.",
      step2_num: "STEP 02 • VISUAL FLOWS & EN/ES DRAFTING",
      step2_title: "A3 / CAPA Audit & Visual Flowcharts",
      step2_desc: "We isolate upstream error traps, map complex handoffs into clear Visio / swimlane visual diagrams instead of dense text walls, and author matched English and Spanish SOPs.",
      step3_num: "STEP 03 • 2-CLICK HUB & KPI VISIBILITY",
      step3_title: "Controlled QMS Lite & Tracker Handoff",
      step3_desc: "We launch your approved v1.0 procedures inside a View-Only Google Workspace / M365 hub or offline HTML SOP Portal—complete with printable checklists, training logs, and optional KPI Call-to-Action trackers.",

      price_eyebrow: "PACKAGES & TRANSPARENT FLAT-RATE PRICING",
      price_title: "Clear Scope. Fixed Flat Rates. Zero Hourly Surprises.",
      price_sub: "Every project is locked as a fixed flat-rate quote in writing after a 15-minute scope review.",
      pilot_badge: "LOW-RISK LOCAL & REMOTE ENTRY",
      pilot_title: "Single-Process Bilingual Pilot",
      pilot_price: "Starting at $450",
      pilot_terms: "Flat rate • Under $500 payable upon v1.0 delivery (no upfront deposit)",
      pilot_desc: "Hand off your #1 most frustrating daily routine. Receive 1 complete English & Spanish SOP + printable floor checklist + 1 revision round in 3–5 business days.",
      pilot_btn: "Claim a $450 Single-SOP Pilot",

      pkg1_tag: "CORE ROUTINES",
      pkg1_title: "Custom SOP Starter Pack",
      pkg1_price: "Starting at $1,500",
      pkg1_time: "Typical turnaround: 7–10 business days",
      pkg1_desc: "Ideal for clinics, shops, and offices standardizing their highest-impact daily workflows.",
      pkg1_f1: "3 to 5 bilingual (English & Spanish) SOPs",
      pkg1_f2: "Visual step diagrams replacing dense text blocks",
      pkg1_f3: "Printable 1-page verification checklists",
      pkg1_f4: "1 structured owner revision round",
      pkg1_btn: "Scope Starter Pack",

      pkg2_tag: "MOST POPULAR • FULL SYSTEM",
      pkg2_title: "“QMS Lite” Digital Hub",
      pkg2_price: "Starting at $3,500",
      pkg2_time: "Typical turnaround: 2–3 weeks",
      pkg2_desc: "A complete, audit-clean operations library your staff can pull up in two clicks.",
      pkg2_f1: "8 to 10 bilingual SOPs + Visio / visual workflow maps for multi-role handoffs",
      pkg2_f2: "View-Only Google Workspace / M365 Hub OR Offline Interactive HTML Portal",
      pkg2_f3: "Document Control Spine (IDs, versions & obsolete archive)",
      pkg2_f4: "Staff Training Sign-Off Log, KPI Call-to-Action tracker & 30-min team walkthrough",
      pkg2_btn: "Scope QMS Lite Hub",

      pkg3_tag: "AUDITS & REGULATED OPS",
      pkg3_title: "CAPA Audit & Compliance Readiness",
      pkg3_price: "Starting at $4,500",
      pkg3_time: "Typical turnaround: 3–4 weeks (or contract block)",
      pkg3_desc: "Deep A3/CAPA remediation, inspection readiness, or fractional medtech quality support.",
      pkg3_f1: "End-to-end CAPA / A3 / DMAIC bottleneck & upstream rework audit",
      pkg3_f2: "Inspection-readiness governance spine & 7-audit-tested QC checklist",
      pkg3_f3: "Fractional MedTech FDA 483 / Warning Letter remediation, MDR, or 21-country PSR QC",
      pkg3_f4: "Prioritized remediation roadmap & executive KPI summary",
      pkg3_btn: "Request Custom Scope",

      addons_title: "Flexible Add-Ons & Milestone Terms:",
      addon_1: "Additional Bilingual SOP or Visio Flow Map: Starting at $350",
      addon_2: "Quarterly SOP & KPI Hub Maintenance: Starting at $400/mo",
      addon_3: "Expedited Turnaround: +25%",
      addon_terms: "Standard Milestone Terms: Projects under $500 payable upon delivery; projects $500+ split 50% deposit to start / 50% upon approved v1.0 handoff.",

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

      faq_heading: "Common Questions Before Hiring Us",
      faq1_q: "How can you write accurate SOPs if you haven’t worked inside our specific shop or clinic?",
      faq1_a: "You supply the raw know-how in 5–10 minutes (a quick phone video, screen recording, or call). We supply 8 years of A3 and CAPA process engineering—turning rough recordings into visual diagrams, clear triggers, exact thresholds, exception paths, and matched English/Spanish steps while flagging any open policy numbers for your sign-off rather than guessing.",
      faq2_q: "My crew won’t read long text documents—how do you keep SOPs usable?",
      faq2_a: "We hate walls of text too. Following the exact visual-guide approach proven in regulated operations, we pair concise 8th-grade action steps (3 lines max per step) with clean Microsoft Visio / swimlane process flowcharts and 1-page station checklists staff can scan in seconds.",
      faq3_q: "Will I have to micromanage this project or pull my staff off the floor?",
      faq3_a: "No. Everything runs 100% remotely with self-directed execution requiring minimal owner supervision. Capture a task on a phone in 5 minutes between shifts, and we handle all flow-mapping, bilingual authoring, and hub organization asynchronously.",
      faq4_q: "How do you protect confidential business or clinical privacy—and do we need new software?",
      faq4_a: "We never collect or store patient PHI, credit cards, or live passwords (blank forms or dummy examples are all we need), and zero monthly software subscriptions are required. We deploy directly inside your existing Google Workspace or Microsoft 365 (View-Only for staff) or deliver an offline single-file HTML SOP Portal you own outright.",
      faq5_q: "Can MedTech manufacturers or suppliers hire you for FDA remediation or backlog overflow?",
      faq5_a: "Yes. Founder Jake Moran takes scoped B2B contract blocks for FDA Form 483 / Warning Letter remediation documentation, post-market MDR & complaint timeline review, +20% backlog-clearing pushes, 21-country PSR technical data purification, and Supplier CAPAs across SmartSolve, TrackWise, and SAP workflows.",

      contact_eyebrow: "START A CONVERSATION • DIRECT FOUNDER RESPONSE",
      contact_title: "Tell Us Which Workflow Needs Clarity First",
      contact_sub: "Request a written flat-rate quote by email or pick a callback window that fits your day. Founder Jake Moran replies personally within 1 business day.",
      contact_direct_phone: "Direct Phone / Text:",
      contact_direct_email: "Direct Email:",
      contact_direct_area: "Location & Reach:",
      contact_area_val: "Van Nuys / San Fernando Valley, Los Angeles, CA 91402 (Local & 100% Remote)",
      contact_promise_title: "Zero-Pressure Commitment:",
      contact_promise_body: "Self-directed founder execution, fixed flat-rate quotes, no surprise hourly billing, and strict confidentiality on every inquiry.",

      form_name: "Your Name *",
      form_business: "Company & Industry *",
      form_contact: "Best Email or Phone *",
      form_interest: "What Are You Interested In?",
      opt_pilot: "$450 Single-Process Bilingual Pilot",
      opt_starter: "Custom SOP Starter Pack (Starting at $1,500)",
      opt_hub: "“QMS Lite” Digital Hub / HTML Portal (Starting at $3,500)",
      opt_capa: "CAPA Workflow Audit & Inspection Readiness ($4,500+)",
      opt_medtech: "Fractional MedTech / FDA Remediation & Quality Overflow",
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
      form_submit: "Send Inquiry & Get Flat-Rate Scope",

      footer_tagline: "Process Optimization, QMS Lite & Bilingual SOP Systems (English / Español)",
      footer_disclaimer_short: "Operational & quality systems consulting only; not legal, financial, or clinical medical advice.",
      footer_privacy: "Privacy Policy",
      footer_terms: "Terms of Service",
      footer_disclaimer_btn: "Consulting Disclaimer"
    },

    ES: {
      avail_pill: "Aceptando Proyectos Q1 • LA y Remoto",
      nav_solutions: "A Quién Ayudamos",
      nav_demo: "Ejemplo de SOP",
      nav_process: "Cómo Funciona",
      nav_pricing: "Paquetes y Precios",
      nav_about: "Fundador y Preguntas",
      cta_header: "Revisión Gratis de 15 Min",
      hero_eyebrow: "VAN NUYS • VALLE DE SAN FERNANDO • GRAN LOS ÁNGELES Y 100% REMOTO",
      hero_title: "Convierta su Operación Diaria en Manuales SOP Bilingües Listos para Auditoría — Sin Interrumpir a su Equipo.",
      hero_sub: "Consultoría independiente de procesos, diagramas visuales de flujo, corrección de errores de raíz y centros digitales en inglés y español respaldados por 8 años de calidad en dispositivos médicos en Medtronic.",
      hero_cta_primary: "Solicitar Revisión Gratis de 15 Min",
      hero_cta_secondary: "Probar Piloto de 1 SOP desde $450",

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
      hero_card_footer: "Centro QMS Lite de Solo Lectura • Visual + 2 Clics",

      chaos_eyebrow: "EL COSTO DE NO DOCUMENTAR PROCESOS",
      chaos_title: "El Problema No Es Falta de Esfuerzo. Son las Rutinas No Escritas.",
      chaos_sub: "Cuando los procesos viven solo en la cabeza de un encargado, la calidad cambia cada vez que alguien falta, sale de vacaciones o entra personal nuevo.",
      before_badge: "ANTES DE ANYTING POSSIBLE",
      before_title: "Conocimiento Informal Improvisado",
      before_1: "Los nuevos empleados aprenden 3 formas distintas y contradictorias de hacer la misma tarea.",
      before_2: "El personal trabaja con instrucciones verbales desiguales o textos largos que nadie lee en piso.",
      before_3: "Los mismos errores evitables de recepción, limpieza o cierre se repiten cada semana.",
      before_4: "Las inspecciones, auditorías o rotación de personal provocan estrés de último minuto.",
      after_badge: "DESPUÉS DE ANYTING POSSIBLE",
      after_title: "Precisión Controlada “QMS Lite”",
      after_1: "Cada rutina clave tiene un estándar claro con apoyo visual y lectura práctica de nivel directo.",
      after_2: "Pasos 1-a-1 idénticos en inglés y español con tiempos, límites y rutas de escalación en negritas.",
      after_3: "Controles CAPA y A3 de causa raíz que eliminan el retrabajo sin culpar al personal.",
      after_4: "Centro digital de Solo Lectura con control de versiones y tableros KPI accesibles en 2 clics.",

      ind_eyebrow: "SOLUCIONES POR INDUSTRIA Y OPERACIÓN",
      ind_title: "Diseñado para Negocios Locales y Operaciones Reguladas",
      ind_sub: "Seleccione su sector para ver los cuellos de botella exactos que resolvemos y qué entregamos.",
      tab_clinics: "1. Clínicas y Farmacias",
      tab_trades: "2. Talleres, Oficios y Almacenes",
      tab_offices: "3. Oficinas y PyMEs en Crecimiento",
      tab_medtech: "4. Calidad MedTech y Regulatoria",

      demo_eyebrow: "VISTA PREVIA INTERACTIVA DEL ENTREGABLE",
      demo_title: "Vea Exactamente lo que Recibe su Equipo",
      demo_sub: "Pruebe un ejemplo real de nuestro Portal SOP “QMS Lite”. Cambie de idioma o marque pasos tal como lo hará su personal desde el primer día.",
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
      demo_cta_note: "¿Quiere ver una de SUS rutinas diarias así de clara en 3 a 5 días hábiles?",
      demo_cta_btn: "Probar Piloto de 1 Proceso desde $450 →",

      proc_eyebrow: "CERO INTERRUPCIONES EN SU LOCAL • EJECUCIÓN AUTODIRIGIDA",
      proc_title: "Cómo Construimos su Sistema 100% Remoto en 3 Pasos",
      proc_sub: "Sin consultores estorbando en su pasillo ni manuales llenos de texto denso que nadie consulta.",
      step1_num: "PASO 01 • 15–20 MIN",
      step1_title: "Captura Digital Rápida",
      step1_desc: "Grabe un video narrado de 5 minutos con su celular, comparta pantalla o platíquenos el proceso en una breve llamada. Notas en bruto son suficientes.",
      step2_num: "PASO 02 • DIAGRAMAS VISUALES Y EN/ES",
      step2_title: "Auditoría A3 / CAPA y Flujos Visuales",
      step2_desc: "Detectamos errores de origen, convertimos entregas complejas en diagramas visuales tipo Visio en vez de muros de texto y redactamos SOPs idénticos en inglés y español.",
      step3_num: "PASO 03 • HUB EN 2 CLICS Y TABLERO KPI",
      step3_title: "Entrega de Centro QMS Lite y Control",
      step3_desc: "Instalamos sus procedimientos v1.0 en un centro de Solo Lectura en Google Workspace / M365 o Portal HTML sin conexión—con listas imprimibles, bitácoras de firma y tableros opcionales de seguimiento KPI.",

      price_eyebrow: "PAQUETES Y PRECIOS FIJOS TRANSPARENTES",
      price_title: "Alcance Claro. Tarifa Fija. Cero Sorpresas por Hora.",
      price_sub: "Cada proyecto se cotiza con precio fijo por escrito tras una breve revisión de alcance de 15 minutos.",
      pilot_badge: "ENTRADA DE BAJO RIESGO LOCAL Y REMOTA",
      pilot_title: "Piloto Bilingüe de Un Proceso",
      pilot_price: "Desde $450",
      pilot_terms: "Tarifa fija • Proyectos menores a $500 se pagan al entregar v1.0 (sin anticipo)",
      pilot_desc: "Entréguenos su rutina diaria más frustrante. Reciba 1 SOP completo en inglés y español + lista imprimible + 1 ronda de revisión en 3 a 5 días hábiles.",
      pilot_btn: "Solicitar Piloto de $450",

      pkg1_tag: "RUTINAS CLAVE",
      pkg1_title: "Paquete Inicial de SOPs",
      pkg1_price: "Desde $1,500",
      pkg1_time: "Entrega típica: 7–10 días hábiles",
      pkg1_desc: "Ideal para clínicas, talleres y oficinas que buscan estandarizar sus tareas diarias críticas.",
      pkg1_f1: "3 a 5 SOPs bilingües (Inglés y Español)",
      pkg1_f2: "Diagramas visuales de pasos en lugar de bloques densos de texto",
      pkg1_f3: "Listas de verificación imprimibles de 1 página",
      pkg1_f4: "1 ronda estructurada de revisión",
      pkg1_btn: "Cotizar Paquete Inicial",

      pkg2_tag: "MÁS POPULAR • SISTEMA COMPLETO",
      pkg2_title: "Centro Digital “QMS Lite”",
      pkg2_price: "Desde $3,500",
      pkg2_time: "Entrega típica: 2–3 semanas",
      pkg2_desc: "Biblioteca operativa lista para auditorías que su personal abre en dos clics.",
      pkg2_f1: "8 a 10 SOPs bilingües + mapas visuales de flujo (estilo Visio) en procesos clave",
      pkg2_f2: "Centro de Solo Lectura en Google / M365 O Portal HTML Interactivo Offline",
      pkg2_f3: "Control Documental (IDs, versiones y archivo de obsoletos)",
      pkg2_f4: "Bitácora de Capacitación, tablero KPI de seguimiento y sesión de 30 min con su equipo",
      pkg2_btn: "Cotizar Centro QMS Lite",

      pkg3_tag: "AUDITORÍA Y CALIDAD REGULADA",
      pkg3_title: "Auditoría CAPA y Preparación",
      pkg3_price: "Desde $4,500",
      pkg3_time: "Entrega típica: 3–4 semanas (o bloque por contrato)",
      pkg3_desc: "Remediación A3/CAPA de causa raíz, preparación para inspecciones o soporte de calidad MedTech.",
      pkg3_f1: "Auditoría CAPA / A3 / DMAIC de cuellos de botella y retrabajo",
      pkg3_f2: "Columna de control documental y lista QC probada en 7+ auditorías",
      pkg3_f3: "Soporte MedTech en remediación FDA 483 / Warning Letter, MDR o QC de PSR en 21 países",
      pkg3_f4: "Hoja de ruta priorizada y resumen ejecutivo de KPIs",
      pkg3_btn: "Solicitar Alcance a Medida",

      addons_title: "Complementos y Condiciones Transparentes:",
      addon_1: "SOP Bilingüe Adicional o Diagrama Visio: Desde $350",
      addon_2: "Mantenimiento Trimestral de Hub y KPIs: Desde $400/mes",
      addon_3: "Entrega Urgente: +25%",
      addon_terms: "Condiciones: Proyectos menores a $500 se pagan contra entrega; proyectos de $500+ se dividen 50% de anticipo / 50% al aprobar entregables v1.0.",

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

      faq_heading: "Preguntas Frecuentes Antes de Contratarnos",
      faq1_q: "¿Cómo redactan SOPs exactos si no han trabajado dentro de nuestra clínica o taller?",
      faq1_a: "Usted aporta el conocimiento práctico en 5–10 minutos (un video corto con celular, grabación de pantalla o llamada). Nosotros aportamos 8 años de ingeniería A3 y CAPA—convirtiendo grabaciones en diagramas visuales, disparadores claros, límites exactos, rutas de excepción y pasos bilingües, confirmando cualquier dato faltante sin adivinar.",
      faq2_q: "Mi equipo no lee documentos largos—¿cómo hacen que sí usen los SOPs?",
      faq2_a: "También evitamos los muros de texto. Aplicando el enfoque de guías visuales probado en operaciones reguladas, combinamos pasos directos (máximo 3 líneas por paso) con diagramas de flujo estilo Microsoft Visio y listas de 1 página por estación.",
      faq3_q: "¿Tendré que supervisar cada detalle o sacar a mi personal de piso?",
      faq3_a: "No. Todo funciona 100% remoto con ejecución autodirigida que requiere mínima supervisión del dueño. Usted captura una tarea en 5 minutos entre turnos y nosotros entregamos diagramas, traducción y centro digital listos para revisión.",
      faq4_q: "¿Cómo protegen los datos confidenciales y qué software necesitamos comprar?",
      faq4_a: "Nunca solicitamos ni almacenamos datos médicos de pacientes (PHI), tarjetas ni contraseñas (bastan formularios en blanco o ejemplos de prueba), y no requiere pagar suscripciones nuevas. Instalamos el sistema en su Google Workspace o Microsoft 365 actual (Solo Lectura para empleados) o entregamos un Portal SOP HTML sin conexión.",
      faq5_q: "¿Pueden empresas MedTech o proveedores contratar soporte para remediación FDA o rezagos?",
      faq5_a: "Sí. Jake Moran ofrece bloques por contrato B2B para documentación de remediación FDA Form 483 / Warning Letter, revisión post-mercado MDR, reducción de rezagos (+20% empuje de productividad), depuración técnica de datos PSR en 21 países y CAPAs de proveedores en entornos SmartSolve, TrackWise y SAP.",

      contact_eyebrow: "INICIE UNA CONVERSACIÓN • RESPUESTA DIRECTA DEL FUNDADOR",
      contact_title: "Cuéntenos Qué Proceso Necesita Claridad Primero",
      contact_sub: "Solicite una cotización fija por correo o elija el horario de llamada que mejor se adapte a su día. Jake Moran responde personalmente en menos de 1 día hábil.",
      contact_direct_phone: "Teléfono Directo / Texto:",
      contact_direct_email: "Correo Directo:",
      contact_direct_area: "Ubicación y Cobertura:",
      contact_area_val: "Van Nuys / Valle de San Fernando, Los Ángeles, CA 91402 (Local y 100% Remoto)",
      contact_promise_title: "Compromiso Cero Presión:",
      contact_promise_body: "Ejecución directa del fundador, tarifas fijas por escrito, sin cobros sorpresa por hora y confidencialidad total en cada consulta.",

      form_name: "Su Nombre *",
      form_business: "Empresa y Giro *",
      form_contact: "Mejor Correo o Teléfono *",
      form_interest: "¿Qué Servicio le Interesa?",
      opt_pilot: "Piloto Bilingüe de 1 Proceso ($450 tarifa fija)",
      opt_starter: "Paquete Inicial de SOPs (Desde $1,500)",
      opt_hub: "Centro Digital “QMS Lite” / Portal HTML (Desde $3,500)",
      opt_capa: "Auditoría CAPA y Preparación para Inspección ($4,500+)",
      opt_medtech: "Soporte MedTech / Remediación FDA y Calidad Regulatoria",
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
      form_submit: "Enviar Consulta y Recibir Cotización Fija",

      footer_tagline: "Optimización de Procesos, QMS Lite y Sistemas SOP Bilingües (English / Español)",
      footer_disclaimer_short: "Consultoría operativa y de sistemas de calidad únicamente; no constituye asesoría legal, financiera ni médica.",
      footer_privacy: "Política de Privacidad",
      footer_terms: "Términos de Servicio",
      footer_disclaimer_btn: "Aviso de Consultoría"
    }
  };

  const INDUSTRY_DATA = {
    clinics: {
      EN: {
        badge: "TIER 1 • LOCAL HEALTHCARE & CLINICAL OPS",
        title: "Independent Medical, Dental, Optometry, Vet Clinics & Pharmacies",
        hook: "Get patient intake, room turnover, sanitization dwell times, and daily temperature/compliance logs out of the practice manager’s head and into audit-clean bilingual checklists and visual station guides staff pull up in two clicks.",
        pains: [
          "Inconsistent room prep or missing daily refrigeration/sterilization sign-offs right before an inspection.",
          "Front-desk and back-office staff improvising patient check-in or closing handoffs across shifts.",
          "Weeks spent retraining every new medical assistant or pharmacy tech from scratch."
        ],
        deliverables: [
          "Patient Intake & Front-Desk Triage SOP + Visual Flow Guide (EN/ES)",
          "Exam Room / Operatory Sanitization & Dwell-Time Checklist",
          "Daily Equipment, Cold-Chain & Closing Verification Log",
          "View-Only Clinic QMS Lite Hub + Inspection-Ready Training Sign-Off Sheet"
        ],
        proof: "Backed by backroom QC experience across 7+ regulatory audits and 8 years at Medtronic Minimed—strictly zero patient PHI required."
      },
      ES: {
        badge: "NIVEL 1 • CLÍNICAS LOCALES Y FARMACIAS",
        title: "Clínicas Médicas, Dentales, Optometría, Veterinarias y Farmacias",
        hook: "Saque la recepción de pacientes, preparación de consultorios, tiempos de desinfección y bitácoras diarias de la cabeza del gerente y páselos a guías visuales y listas bilingües listas para inspección en dos clics.",
        pains: [
          "Preparación desigual de estaciones o firmas faltantes en bitácoras diarias antes de una inspección.",
          "Recepción y asistentes improvisando registros o entregas de turno.",
          "Semanas perdidas entrenando desde cero a cada nuevo asistente o técnico."
        ],
        deliverables: [
          "SOP Bilingüe y Diagrama Visual de Recepción en Mostrador (EN/ES)",
          "Lista de Desinfección y Tiempo de Acción entre Pacientes",
          "Bitácora Diaria de Equipos, Cadena de Frío y Cierre",
          "Centro Digital QMS Lite de Solo Lectura + Registro de Capacitación para Inspección"
        ],
        proof: "Respaldado por soporte QC en 7+ auditorías regulatorias y 8 años en Medtronic Minimed—sin requerir datos PHI de pacientes."
      }
    },
    trades: {
      EN: {
        badge: "TIER 2 • TRADES, AUTO, FIELD & WAREHOUSE OPS",
        title: "Auto Repair & Body, HVAC, Plumbing, Electrical & Local Warehouses",
        hook: "Stop job quality from depending on which lead tech is on shift. Replace unwritten habits and dense text binders with visual Visio swimlane diagrams and bilingual checklists for bay turnover, safety, receiving, and lockup.",
        pains: [
          "Tools misplaced, incomplete bay cleanup, or skipped safety/torque checks during busy rushes.",
          "Language gaps or long text SOPs nobody on the shop floor reads, causing repeat rework.",
          "Receiving, quarantine, or dispatch errors because checklists only exist verbally."
        ],
        deliverables: [
          "Visual Swimlane Process Flow + Vehicle / Job Intake SOP (EN/ES)",
          "Service Bay Turnover, PPE & Tool Accountability Checklist",
          "Warehouse Receiving, Quarantine & Dispatch Verification WI",
          "A3 Upstream Rework Fix + Printable Laminated QR Station Cards"
        ],
        proof: "Built with Kaizen workflow design, Visio visual mapping, and A3 root-cause fixes proven to cut weekly team rework."
      },
      ES: {
        badge: "NIVEL 2 • TALLERES, OFICIOS Y ALMACENES",
        title: "Talleres Mecánicos, HVAC, Plomería, Electricistas y Almacenes",
        hook: "Evite que la calidad dependa de qué técnico líder está en turno. Reemplace hábitos no escritos y carpetas densas con diagramas visuales estilo Visio y listas bilingües para entrega de bahías, seguridad, almacén y cierre.",
        pains: [
          "Herramienta extraviada, limpieza incompleta o revisiones de seguridad omitidas en horas pico.",
          "Brechas de idioma o documentos largos que nadie lee en piso, causando retrabajo constante.",
          "Errores de recepción, cuarentena o despacho porque las reglas solo existen de palabra."
        ],
        deliverables: [
          "Diagrama Visual de Flujo + SOP Bilingüe de Recepción de Trabajo (EN/ES)",
          "Lista de Entrega de Bahía, EPP y Control de Herramientas",
          "Instrucción de Recepción de Almacén, Cuarentena y Despacho",
          "Corrección A3 contra Retrabajo + Tarjetas QR Imprimibles por Estación"
        ],
        proof: "Diseñado con metodología Kaizen, mapeo visual en Visio y mejoras A3 comprobadas para reducir retrabajos semanales."
      }
    },
    offices: {
      EN: {
        badge: "TIER 3 • GROWING OFFICES, IT & MULTI-STAFF SMBS",
        title: "Property Management, Bookkeeping, Agencies, MSPs & Local Offices",
        hook: "Capture undocumented software routines, multi-team onboarding steps, and billing handoffs into visual runbooks and simple KPI Call-to-Action trackers before vacations or turnover stall your operation.",
        pains: [
          "One key admin owns critical billing, CRM, or reporting tasks nobody else knows how to run.",
          "Rogue, outdated Word and spreadsheet templates floating across shared folders with zero KPI visibility.",
          "Owners stuck supervising every handoff and answering the same internal 'how do I do this?' questions."
        ],
        deliverables: [
          "Client Onboarding & Software Handoff Visual Runbook (EN/ES)",
          "Billing, Escalation & Customer Follow-Up Work Instruction",
          "Document Control Spine + Simple Team Call-to-Action KPI Dashboard",
          "Searchable 2-Click Google Workspace / Microsoft 365 Operations Hub"
        ],
        proof: "Backed by international multi-team onboarding experience and 99.7%+ on-time KPI dashboard governance."
      },
      ES: {
        badge: "NIVEL 3 • OFICINAS Y PYMES EN CRECIMIENTO",
        title: "Administración de Propiedades, Contabilidad, Agencias y Oficinas",
        hook: "Documente flujos de software, integración de personal y cierres administrativos en manuales visuales y tableros simples de seguimiento KPI antes de que las vacaciones o la rotación frenen su empresa.",
        pains: [
          "Una sola persona domina tareas críticas de facturación o CRM que nadie más sabe ejecutar.",
          "Formatos viejos y duplicados de Word o Excel circulando sin control de versión ni visibilidad de metas.",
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
      EN: {
        badge: "TIER 4 • MEDTECH, FDA REMEDIATION & REGULATED QUALITY",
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
        badge: "NIVEL 4 • MEDTECH, REMEDIACIÓN FDA Y CALIDAD REGULADA",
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
      body_EN: "All consulting packages, SOP Starter Packs, QMS Lite Hubs, and CAPA workflow audits described on anytingpossible.com are governed by a written flat-rate Scope of Work confirmed with the client prior to kickoff. Projects under $500 are payable upon v1.0 delivery; projects $500 and above require a 50% kickoff deposit and 50% upon approved v1.0 handoff unless otherwise stated in writing. Client retains full internal usage rights to final paid SOP deliverables upon full payment, while Anyting Possible retains underlying reusable layout methodologies.",
      body_ES: "Todos los paquetes de SOPs, Centros QMS Lite y auditorías CAPA descritos en anytingpossible.com se rigen por un Alcance de Trabajo con tarifa fija confirmado por escrito antes de iniciar. Los proyectos menores a $500 se pagan al entregar la versión v1.0; los proyectos de $500 o más requieren 50% de anticipo y 50% al aprobar la entrega v1.0 salvo acuerdo escrito distinto. El cliente recibe derechos completos de uso interno sobre sus entregables liquidados."
    },
    disclaimer: {
      title_EN: "Operational Consulting Disclaimer",
      title_ES: "Aviso de Consultoría Operativa",
      body_EN: "Anyting Possible provides operational process documentation, bilingual workflow standardization, and quality-systems consulting only. Nothing on this website or within sample procedures constitutes legal advice, licensed clinical/medical advice, CPA tax accounting, or official regulatory certification. Clients remain responsible for verifying final operational procedures against their applicable licensing boards, legal counsel, and facility safety regulations.",
      body_ES: "Anyting Possible ofrece únicamente documentación de procesos operativos, estandarización bilingüe y consultoría en sistemas de calidad. Ningún contenido de este sitio o de los ejemplos constituye asesoría legal, consejo médico clínico, contabilidad fiscal ni certificación gubernamental oficial. Cada cliente es responsable de validar la aplicación final de sus procedimientos conforme a sus licencias y normativas aplicables."
    }
  };

  let currentLang = "EN";
  let heroCardLang = "EN";
  let activeIndustry = "clinics";
  let demoViewMode = "DUAL";
  let checkedDemoIds = new Set(["chk-1"]);

  function formatBold(mdText) {
    return mdText.replace(/\*\*(.+?)\*\*/g, '<strong class="font-black text-obsidian">$1</strong>');
  }

  function renderHeroCard() {
    const dict = I18N[heroCardLang];
    const ids = ["hero_card_doc", "hero_card_title", "hero_card_role", "hero_step_1", "hero_step_2", "hero_step_3", "hero_step_warn", "hero_card_footer"];
    ids.forEach((key) => {
      const el = document.getElementById("hc_" + key);
      if (el) el.textContent = dict[key];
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

  function renderIndustryPanel() {
    const data = INDUSTRY_DATA[activeIndustry][currentLang];
    const container = document.getElementById("industryPanelContent");
    if (!container || !data) return;

    const painsHtml = data.pains.map((p) =>
      `<li class="flex items-start gap-2.5 text-sm text-slatebody"><span class="text-rose-600 font-black mt-0.5">✕</span><span>${p}</span></li>`
    ).join("");

    const delivHtml = data.deliverables.map((d) =>
      `<li class="flex items-start gap-2.5 text-sm text-obsidian font-medium"><span class="text-tealbrand font-black mt-0.5">✓</span><span>${d}</span></li>`
    ).join("");

    const painHeading = currentLang === "EN" ? "Common Bottlenecks We Fix" : "Cuellos de Botella que Resolvemos";
    const delivHeading = currentLang === "EN" ? "Typical Deliverables" : "Entregables Típicos";
    const ctaText = currentLang === "EN" ? "Scope This Operation →" : "Cotizar Esta Operación →";

    container.innerHTML = `
      <div class="mb-6">
        <span class="spec-tag inline-block text-xs font-bold uppercase px-2.5 py-1 rounded bg-tealbrand/10 text-tealbrand mb-2">${data.badge}</span>
        <h3 class="text-xl sm:text-2xl font-black text-obsidian mb-2">${data.title}</h3>
        <p class="text-sm sm:text-base text-slatebody leading-relaxed">${data.hook}</p>
      </div>
      <div class="grid md:grid-cols-2 gap-6 pt-5 border-t border-rule">
        <div class="bg-rose-50/50 border border-rose-200/70 rounded-lg p-5">
          <h4 class="text-xs font-black uppercase tracking-wider text-rose-900 mb-3">${painHeading}</h4>
          <ul class="space-y-2.5">${painsHtml}</ul>
        </div>
        <div class="bg-teal-50/50 border border-teal-200/80 rounded-lg p-5">
          <h4 class="text-xs font-black uppercase tracking-wider text-tealbrand mb-3">${delivHeading}</h4>
          <ul class="space-y-2.5">${delivHtml}</ul>
        </div>
      </div>
      <div class="mt-6 pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p class="text-xs font-bold text-slatebody"><span class="text-tealbrand font-black">★</span> ${data.proof}</p>
        <a href="#contact" data-prefill="${activeIndustry}" class="industry-cta-link inline-flex items-center justify-center shrink-0 bg-obsidian text-white text-xs font-black px-4 py-2.5 rounded-md hover:bg-tealbrand transition">${ctaText}</a>
      </div>
    `;

    document.querySelectorAll(".industry-tab").forEach((btn) => {
      const isSel = btn.getAttribute("data-tab") === activeIndustry;
      btn.setAttribute("aria-selected", isSel ? "true" : "false");
    });

    container.querySelectorAll(".industry-cta-link").forEach((link) => {
      link.addEventListener("click", function () {
        const select = document.getElementById("interestSelect");
        if (select) {
          if (activeIndustry === "medtech") select.value = "MEDTECH";
          else if (activeIndustry === "clinics" || activeIndustry === "offices") select.value = "HUB";
          else select.value = "STARTER";
        }
      });
    });
  }

  function renderDemoSteps() {
    const listEl = document.getElementById("demoStepsContainer");
    const progEl = document.getElementById("demoProgressBadge");
    if (!listEl) return;

    const total = DEMO_STEPS.length;
    const done = checkedDemoIds.size;
    if (progEl) {
      progEl.textContent = `${I18N[currentLang].demo_progress_prefix} ${done} / ${total}`;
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
    document.documentElement.lang = lang === "ES" ? "es" : "en";
    const dict = I18N[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    const toggleLabel = document.getElementById("langToggleLabel");
    if (toggleLabel) {
      toggleLabel.textContent = lang === "EN" ? "ES • Español" : "EN • English";
    }

    renderHeroCard();
    renderIndustryPanel();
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

  document.addEventListener("DOMContentLoaded", function () {
    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLanguage(currentLang === "EN" ? "ES" : "EN");
      });
    }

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

    document.querySelectorAll(".industry-tab").forEach((btn) => {
      btn.addEventListener("click", function () {
        activeIndustry = this.getAttribute("data-tab");
        renderIndustryPanel();
      });
    });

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

    document.querySelectorAll("[data-select-package]").forEach((btn) => {
      btn.addEventListener("click", function () {
        const val = this.getAttribute("data-select-package");
        const sel = document.getElementById("interestSelect");
        if (sel && val) sel.value = val;
      });
    });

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

    const form = document.getElementById("intakeForm");
    const statusBox = document.getElementById("formStatusBox");
    if (form && statusBox) {
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        const fd = new FormData(form);
        if (fd.get("company_website_hp")) return;

        const payload = {
          name: (fd.get("name") || "").toString().trim(),
          business: (fd.get("business") || "").toString().trim(),
          contactInfo: (fd.get("contactInfo") || "").toString().trim(),
          interest: (fd.get("interest") || "").toString().trim(),
          callbackWindow: (fd.get("callbackWindow") || "").toString().trim(),
          sopLang: (fd.get("sopLang") || "").toString().trim(),
          painPoint: (fd.get("painPoint") || "").toString().trim(),
          uiLang: currentLang
        };

        let deliveredServerSide = false;
        try {
          const res = await fetch("/api/inquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (res.ok) deliveredServerSide = true;
        } catch (_) {
          deliveredServerSide = false;
        }

        const subject = encodeURIComponent(`[Anyting Possible Inquiry] ${payload.interest} — ${payload.business}`);
        const bodyLines = [
          `Name: ${payload.name}`,
          `Company / Industry: ${payload.business}`,
          `Contact (Email/Phone): ${payload.contactInfo}`,
          `Package / Interest: ${payload.interest}`,
          `Preferred Reply / Callback Window: ${payload.callbackWindow}`,
          `SOP Language Scope: ${payload.sopLang}`,
          ``,
          `Primary Workflow / Pain Point:`,
          payload.painPoint
        ].join("\n");

        statusBox.classList.remove("hidden");
        if (deliveredServerSide) {
          statusBox.innerHTML = currentLang === "ES"
            ? `<p class="font-bold text-tealbright">✓ Consulta recibida. Jake Moran responderá personalmente en menos de 1 día hábil.</p>`
            : `<p class="font-bold text-tealbright">✓ Inquiry received. Founder Jake Moran will reply personally within 1 business day.</p>`;
          form.reset();
        } else {
          const mailHref = `mailto:jake@anytingpossible.com?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
          statusBox.innerHTML = currentLang === "ES"
            ? `<div class="space-y-2"><p class="font-bold text-tealbright">✓ Resumen de consulta listo para envío directo a jake@anytingpossible.com:</p><div class="flex flex-wrap gap-2"><a href="${mailHref}" class="inline-block bg-tealbright text-darkcanvas font-black px-3.5 py-2 rounded text-xs">Abrir en Correo y Enviar →</a></div></div>`
            : `<div class="space-y-2"><p class="font-bold text-tealbright">✓ Inquiry summary formatted for direct delivery to jake@anytingpossible.com:</p><div class="flex flex-wrap gap-2"><a href="${mailHref}" class="inline-block bg-tealbright text-darkcanvas font-black px-3.5 py-2 rounded text-xs">Open Pre-Filled Email to Send →</a></div></div>`;
          window.location.href = mailHref;
        }
      });
    }

    applyLanguage("EN");
  });
})();
