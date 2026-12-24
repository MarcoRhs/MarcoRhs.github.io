# Marco Rohns

**KI-Implementierung und Lösungsberatung | Enterprise Customer Success | Technische Umsetzung**

Uplengen, Deutschland · marco.rohns12@gmail.com
linkedin.com/in/marco-rohns · marcorhs.github.io/de/ · manemap.app · [Chatbot am Flughafen Wien](https://marcorhs.github.io/de/#vienna)
Ab sofort verfügbar · Unbefristet und remote aus Deutschland · Vollzeit oder passende Teilzeit

## Profil

Bei Ryte verantwortete ich Onboarding und Verlängerungen für rund 90 Kundenkonten mit etwa 3 Mio. € wiederkehrendem Jahresumsatz. Bei e-bot7 begleitete ich Unternehmen beim Start ihrer KI-Chatbots. Heute entwickle ich die Kotlin-App und das Backend von ManeMap. Der tägliche Betrieb läuft automatisiert. Meine Mitgründerin Laura betreut die Pferdefachinhalte, ich pflege die App außerhalb meiner Arbeitszeit. Ich suche eine Rolle in KI-Implementierung, Lösungsberatung, technischem Customer Success oder Technical Account Management. Bis zu eine Dienstreise pro Quartal ist möglich.

## Berufserfahrung

### Gründer — ManeMap (The Rohns UG)
08.2025 – heute · Remote

Technologien: Kotlin · Compose Multiplatform · Supabase (PostgreSQL, Row Level Security, Edge Functions, pgvector) · Deno/TypeScript · Gemini · RAG · RevenueCat · Claude Code

- Seit April 2026 Entwicklung und Veröffentlichung der aktuellen Kotlin-App und des Supabase-Backends. Zuvor Koordination der ersten, extern entwickelten React-Native-Version. Seit Mai 2026 in beiden App-Stores verfügbar, mit zahlenden Monats- und Jahresabonnenten.
- Konzipierte Milo, einen KI-Assistenten mit Vektorsuche in einer kuratierten tiermedizinischen Wissensbasis auf Deutsch und Englisch. Pferdeprofil, Wetter und Trainingsverlauf fließen in die täglichen Pflegehinweise ein.
- Entwickelte Prüfungen für gesundheitliche Risiken. Feste Muster und eine zusätzliche Modellklassifikation erkennen Notfallsignale vor der Antwort. Serverseitige Filter entfernen interne Kennzeichnungen und bedenkliche Angaben zu Medikamenten.
- Verantworte Architektur, Zugriffsregeln, Tests und Freigaben. KI-Werkzeuge unterstützen die Umsetzung und Qualitätssicherung. Zeitmessungen pro Verarbeitungsschritt helfen bei der Fehlersuche.
- Entwickelte den öffentlichen Lebenslauf-Assistenten AskCV mit Eingabeprüfung, Anfragelimits, geprüften Quellenbezeichnungen und dokumentierten Tests.
- Nach einem Kundenhinweis fand ich heraus, dass Milo das falsche Pferdeprofil verwendete. Innerhalb eines Tages korrigierte ich die Auswahl auf dem Server.
- Automatisierte den Tagesbericht und die Aktualisierung der Dashboards mit n8n. Behob Fehler bei API-Aufrufen und berücksichtigte die Zeitzonen der Datenquellen.

### Customer Success Manager · Senior ab September 2023 — Ryte GmbH (von Semrush übernommen)
08.2022 – 09.2025 · Remote

Werkzeuge: Ryte-Plattform für Website-Optimierung und SEO · Jira · Confluence

- Betreute rund 90 Kundenkonten mit etwa 3 Mio. € wiederkehrendem Jahresumsatz. Zuständig für Einführung, Nutzung, technische Problemlösung und Vertragsverlängerungen.
- Im September 2023 aufgrund der Ergebnisse im Kundenportfolio zum Senior Customer Success Manager befördert.
- Die Geschäftsleitung wollte kurz nach der Unterschrift aussteigen. Noch vor dem Auftakt richtete ich Arbeitsabläufe für die Ziele des Kunden ein. So sah das Team in den ersten Wochen Ergebnisse. Ich vereinbarte einen Onboardingplan und zeigte in regelmäßigen Gesprächen, welche Ziele wir erreichten. Der Kunde verlängerte und erhöhte den Monatsvertrag von rund 10.000 auf 12.000 €.
- Verantwortete Verlängerungen und Ausbau bei Unternehmenskunden in der DACH-Region und international. Begleitete Kunden von der Einführung und Zielplanung bis zu regelmäßigen Geschäftsgesprächen. Arbeitete mit nutzungs- und lizenzbasierten Abrechnungsmodellen.
- Wirkte an der automatisierten Kundeneinführung mit und nutzte Produktdaten, um die Nutzung zu verbessern. Führte KI-gestützte SEO-Funktionen bei Kunden ein und entwickelte Leitfäden mit messbaren Zielen.
- Koordinierte Produkt, Entwicklung und Vertrieb, um technische Probleme zu lösen und Kundenanforderungen in die Produktplanung einzubringen.

### Customer Adoption Manager — e-bot7 (von LivePerson übernommen)
02.2021 – 07.2022 · Hybrid

Schwerpunkt: KI-Chatbots im Kundenservice von Unternehmen

- Begleitete Kundenserviceteams von der Einarbeitung bis zum Start ihrer KI-Chatbots. Verfolgte die Nutzung und Kundenzufriedenheit. Am Flughafen Wien begleitete ich als Teil des e-bot7-Teams die Einführung des Chatbots.
- Für den Flughafen Wien richtete ich die Übergabe an Zendesk ein, testete sie und schulte die für den Chatbot zuständige Person in der Pflege der Dialoge.
- Konfigurierte Gesprächsabläufe, Trainingsdaten für die Sprachverarbeitung, Ausweich- und Eskalationsregeln. Stimmte REST-Schnittstellen, Datenformate, Anfragelimits und die Übergabe an Servicemitarbeitende ab.
- Wertete Nutzungsdaten aus, um Einstiegshürden zu erkennen und Produktverbesserungen abzuleiten. Arbeitete mit Produkt, Vertrieb und Entwicklung in internationalen Teams und passte eingebettete Chat-Oberflächen mit CSS an.

### Consultant — eXperts consulting center, München
03.2020 – 01.2021

- Vermittelte IT-Fachkräfte, Ingenieure und Führungskräfte. Verantwortete den gesamten Prozess von der Kundenakquise bis zur Besetzung.

### Project Manager — Move-Ment.net, Spanien und Deutschland
09.2011 – 02.2020 · ab 2018 auf Projektbasis

- Plante und realisierte Kunden- und Veranstaltungsprojekte mit Teams aus verschiedenen Fachbereichen. Vereinfachte Abläufe mit Lean-Methoden.

## Technische Architektur und Entscheidungen

- **Milo:** Risikoeinstufung, Vektorsuche mit 768 Dimensionen, Pferdedaten als Kontext, Antwortgenerierung mit Gemini und serverseitige Ausgabekontrollen.
- **Technologiewahl:** Datenhaltung, Anmeldung, Funktionen und Wissenssuche in Supabase gebündelt. Die externe React-Native-Version durch eine gemeinsame Kotlin-Codebasis für iOS und Android abgelöst.
- **Milo-Testbericht:** Die selbst veröffentlichte Auswertung zu v117 vom 21. August 2026 dokumentiert 103 Fälle zur regelbasierten Notfallweiterleitung, darunter einen bekannten Fehler, keine unbeabsichtigten Verschlechterungen und 12 bestandene Kurzprüfungen im Live-System. Klinische Richtigkeit, Suchqualität und spätere Versionen lagen außerhalb des Prüfumfangs. [Testbericht (Englisch)](https://marcorhs.github.io/docs/milo-evaluation.md)
- **AskCV-Testbericht:** AskCV nutzt den vollständigen Lebenslauf im Prompt. Der Bericht vom 2. Oktober 2026 dokumentiert 31 von 31 bestandenen musterbezogenen Wiederholungstests und separate Prüfungen im Live-System. Gültige Quellenbezeichnungen allein belegen keine Aussagen. [Testbericht (Englisch)](https://marcorhs.github.io/docs/evaluation.md)
- **Einblick:** [ManeMap-Architektur](https://marcorhs.github.io/de/architecture.html) · [AskCV-Fallstudie](https://marcorhs.github.io/de/askcv.html) · [Nachweise](https://marcorhs.github.io/de/evidence.html) · [Öffentlicher Quellcode](https://github.com/MarcoRhs/MarcoRhs.github.io). Angaben zum privaten ManeMap-Code stammen aus eigener Arbeit.

## Kenntnisse

- **Kundenprojekte:** KI-Einführung, Enterprise Customer Success, Abstimmung mit Beteiligten, Projektmanagement, Jira, Confluence, monday.com
- **KI und Sprachmodelle:** RAG, Vektorsuche mit pgvector, Embeddings, Prompt Engineering, Sicherheitsprüfungen, Evaluation und Wiederholungstests, Schutz vor manipulativen Anweisungen, Gemini, Claude / Anthropic API, OpenAI API, KI-Agenten, Claude Code und MCP-Anbindungen
- **Entwicklung:** Kotlin, Compose Multiplatform, Supabase, PostgreSQL, Row Level Security, Edge Functions (Deno / TypeScript), REST-APIs, RevenueCat, Veröffentlichungen im App Store und bei Google Play
- **Automatisierung:** Geschäftsprozesse, n8n, Make.com, Zapier, Schnittstellenanbindungen

## Weiterbildung und Zertifikate

- AI Agent Bootcamp — AI Academy (2025)
- Foundations of AI — AI Academy (2024)
- Generative AI Overview for Project Managers — Project Management Institute (2024)
- Artificial Intelligence for Project Managers — LinkedIn Learning, PMI-anerkannter Kurs (2024)
- Introduction to Microsoft 365 Copilot — Microsoft (2023)
- Generative AI Learning Path — Google Cloud Skills Boost (2023)
- Career Essentials in Generative AI — Microsoft & LinkedIn (2023)
- Digital Marketing & E-commerce Certificate — Coursera / Google (2023)
- ThePowerMBA — Online-Programm für Unternehmensführung (2020–2022)
- Zertifikate in Betriebswirtschaft — Harvard Business Publishing (2021–2022)
- Projektmanagement — IHK Akademie (2019)

## Sprachen

Deutsch und Spanisch auf Muttersprachenniveau · Englisch fließend
