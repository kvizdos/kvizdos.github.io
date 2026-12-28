# Kenton Vizdos

**Software Engineer | Security Automation, Infrastructure & Operational Tooling**

Richmond, VA · [kv.codes](https://kv.codes/) · [LinkedIn](https://www.linkedin.com/in/kentonvizdos/) · [GitHub](https://github.com/kvizdos)

## Summary

Engineer who turns manual, rules-driven operational work into automated systems with built-in controls, so people only handle the exceptions that need judgment. Architected and run six production systems in an Arizona charter school    district, including automated records handling, document verification, and statute-driven attendance reporting with approval gates. Security work includes access control design for FERPA-protected student data, phishing analysis, automated vulnerability scanning, production incident management with written postmortems, and threat intelligence research on the gray-market academic fraud ecosystem.

## Experience

### [Edvizion](https://edvizion.com/) · Co-Founder & Chief Architect

Jun 2023 – Present · Remote

- Architected and currently maintain six production systems for an Arizona charter district in Go and TypeScript on AWS, automating manual enrollment, attendance, and records workflows so internal customer teams only handle exceptions.
- Automated student records requests, eliminating peak-season overtime for the first time; staff handled the following peak, the busiest of the year, without late nights.
- Replaced manual attendance collection with Attendance Logs, processing 63,900+ logs since its October 2023 launch: automatic roster import, weekly guardian approval, and SIS-ready exports, with an approval gate so nothing is reported until approved. Doubled the online school’s revenue despite declining enrollment.
- Enhanced and automated enrollment document verification, flagging missing or unreadable records so staff review only the exceptions.
- Deployed Dependency-Track and automated govulncheck scanning for continuous vulnerability auditing and monitoring of production code, alongside automated dependency update pipelines that keep ongoing maintenance simple.
- Led production incident response through resolution and wrote postmortems, adding monitoring, alerting, and regression tests to prevent recurrence.
- Designed OAuth 2.0 and OpenID Connect authentication with permission-based access controls for FERPA-protected student records.

### SingleStone · Returning Intern, 3 Terms

2018 – 2021

- **Full Stack Engineer Intern** (2020–2021): built a serverless AWS recruitment platform in Python, with PyTest and Cypress test automation.
- **Application Development Intern** (2019): built an automated chat notification announcing new sales.
- **Web Developer Intern**, Reverb (now SingleStone) (2018): implemented Angular frontends with a designer.

## Technical Skills

**Automation & Tooling:** Go, Python, TypeScript, SQL, REST APIs, webhooks, event-driven systems, workflow automation, CI/CD

**Security & Identity:** OAuth 2.0, OpenID Connect, JWT, AWS IAM, access control design, identity matching, phishing analysis, Dependency-Track, govulncheck, automated dependency updates

**Monitoring & Incident Management:** OpenTelemetry, Sentry, Prometheus, Grafana, structured logging, alerting, root cause analysis, postmortems

**Compliance:** FERPA, state attendance reporting (A.R.S. 15-808)

**Infrastructure:** AWS (Lambda, Fargate, API Gateway, SQS, EventBridge), Terraform, Docker

**Data & Integrations:** PostgreSQL, MongoDB, DynamoDB, Cloudflare D1, SIS/LMS rostering, LTI 1.3


## Threat Research & Speaking

### Academic Threat Intelligence: The Integrity Illusion

Co-lead an applied research initiative mapping the actors, commercial incentives, and institutional risks behind the gray-market academic fraud ecosystem in K–12 and higher-ed distance learning. Co-presented with Michael Vizdos.

- **Keynote**, Maryland College Testing Association (MCTA) · October 2026
- United States Distance Learning Association (USDLA) · June 2026

## Selected Writing · [kv.codes](https://kv.codes/)

- **A Perfectly Timed Phish: Inside a School-Targeted PDF Attack:** analysis of a targeted phishing campaign against schools using encrypted PDFs, DocSend links, and timed delivery.
- **Authentication vs. Authorization:** why most access-control bugs come from authorization, not authentication.
- **Getting the Output of govulncheck:** pulling Go vulnerability scan results into applications for automated reporting.
- **Searching ~3M JSON Records in 130ms:** a raw-bytes JSON scanner in Go, more than 200x faster than jq.
- **91% Faster Docker Builds:** cut CI build times from 9 minutes to 45 seconds with multi-stage builds and layer caching.

## Recognition & Certifications

- **Certified Scrum Developer®** (2025), **Product Owner®** (2018), **ScrumMaster®** (2017) · Scrum Alliance
- **RVATech Next-Gen Award** · RVATech · 2020
- **SpiderHacks Best Financial Hack (Capital One-sponsored, 2019), First Place (2018)** · ACM @ University of Richmond
- Co-Organizer, ScrumRVA (Richmond Scrum Alliance user group) · 2017 – Present
