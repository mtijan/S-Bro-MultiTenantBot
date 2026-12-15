# S-BRO | Business Requirements Document

Portfolio edition · December 15, 2026 · Based on WA-Bot documentation

Our family business needs to reach customers from several WhatsApp numbers. Operators should be able to close their laptops once a campaign is saved and check each recipient’s result later. This document explains the business needs and proposes ways to assess the benefits.

## Problem and objectives

In our LeadWave setup, we had difficulty keeping the service online, running it on a Windows computer accessed through Remote Desktop, and connecting as many devices as we needed. These issues reflect our experience with that configuration.

We chose to separate preparing a campaign from sending it. A shop may close before its queue finishes. Operating around the clock is a design goal that depends on the service, network and WhatsApp sessions remaining available. There is no uptime guarantee.

### Stakeholders

- The business owner sets communication goals, determines who may receive announcements and decides how to follow up on failures.
- Operators prepare contacts, choose a sender, launch campaigns and review results.
- Administrators manage access and account capacity. Customers decide whether to keep receiving messages.

## BR-01 Respect customer preferences

Customer preferences can change after a campaign is created. If a customer opts out before their turn, the team must honor that choice. Possessing a phone number alone does not establish consent.

### Business rule and measure

- The team records the basis for permission and includes unsubscribe instructions. Campaign processing must skip customers who have opted out.
- For each campaign, compare opt-outs at the time of the check with send attempts. Investigate every attempt involving a recipient who had already opted out.

Reference PR-01 · FR-19 · Platform governance 3

## BR-02 Identify customers who need follow-up

The business owner needs to distinguish pending, failed and skipped messages from confirmed device deliveries. Resending to the whole list risks disturbing customers who have already received the announcement.

### Decision and measure

- Review failures by recipient before deciding how to follow up. A completed campaign can still contain failed attempts.
- Time how long it takes to find the first failure after opening a report. Compare both workflows on the same test campaign and reconcile summary counts with recipient details.

Reference PR-02 · FR-04, FR-05, FR-12 · SDLC 3.7

## BR-03 Separate account responsibilities

When teams share a platform, choosing the wrong sender can confuse customers or expose another team’s data. Daily work should use an account with the appropriate permissions.

### Controls and measure

- Administrators assign access and device limits. Teams manage only the devices, contacts, templates, campaigns and reports they are authorized to use.
- Test two separate accounts after permission changes. Record incorrectly accepted requests and any unauthorized data disclosure or job creation.

Reference PR-03 · FR-25, FR-27, FR-28 · SaaS operations 1–2

## BR-04 Continue sending after closing the dashboard

Waiting for every message before closing the shop burdens operators. They need to choose one of several devices and leave the dashboard once their campaign is saved.

### Dependencies and measure

- The service must keep running and the sender session must be available. If the connection drops, inspect the device and queue before starting new work.
- Compare saved jobs with recorded outcomes after closing the dashboard. Count pending recipients separately and record connection interruptions during observation.

Reference PR-04 · FR-01, FR-02, FR-03, FR-09, FR-16 · SDLC 3.3 and 3.6.2

## BR-05 Keep recipient data accurate

Copying customer details by hand can put the wrong information in a message. The team needs to inspect imported data before using it in a campaign.

### Business rule and measure

- Operators review columns and duplicates. Personalized content must reflect recipient data when the campaign was created.
- Compare each synthetic message with its source row. Count values belonging to other recipients, unresolved fields and duplicate-handling errors separately.

Reference PR-05 · FR-10, FR-34 · WA-Bot import and personalization guide

## BR-06 Reuse the right announcement

Opening hours and attachments can change. Operators need to update existing material without losing the saved version when they cancel an edit.

### Business rule and measure

- Template owners can revise content and media. Cancelling must keep the previous material available for reuse.
- Reopen the template after saving and after cancelling. Record lost edits, accidentally deleted attachments and unwanted copies.

Reference PR-06 · FR-21, FR-48 · Template editing notes

## BR-07 Answer routine questions consistently

Customers may ask about opening hours or location after receiving an announcement. The team needs standard replies appropriate to the number the customer contacted.

### Business rule and measure

- Operators assign a reply flow to the right device and revise answers when information changes.
- Review flow triggers, successful sends and failed sends separately. One trigger can produce multiple messages, so the three counts alone do not form a success rate.

Reference PR-07 · FR-06, FR-22, FR-26 · SDLC 2.1

## Scope and evaluation

Scope covers devices, contacts, templates, queued campaigns, reporting and rule-based replies. Self-service billing, clock-based scheduling and experimental AI retrieval fall outside this document.

### Evaluating benefits

- Start with identical synthetic data in the previous workflow and S-BRO. Operators record timing and exceptions. The business owner and administrator review results before setting targets.
- If a test exposes a send after opt-out or unauthorized data access, stop the affected test and investigate before proceeding.
- Use aggregate figures by period for later reviews. Separate device interruptions from content errors. No financial savings, delivery rate or measured business gain is claimed.

### Sources

The project owner provided the family story. The requirements draw on WA-Bot’s charter, SRS and traceability matrix (sections 1.1 and 2.1–2.2), campaign diagrams, user guide, operating policies and feature notes. BR and PR identifiers belong to this portfolio edition. FR identifiers follow the source document.
