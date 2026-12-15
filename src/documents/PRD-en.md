# S-BRO | Product Requirements Document

Portfolio edition · December 15, 2026 · Based on WA-Bot documentation

S-BRO helps operators manage multiple WhatsApp devices, send announcements to consenting customers and review the outcome of each message. This PRD defines user-visible behavior, exception handling and acceptance criteria.

## Users and primary workflow

An administrator provisions accounts and sets device limits. Operators use their own account data. Customers can unsubscribe or send questions to the shop.

### Example operator journey

- A fictional shop changes its opening hours. The operator links a device, imports consenting customers and reviews recipients and message content.
- The operator names the campaign, chooses a sender and starts it. Once the campaign is saved, the operator closes the dashboard.
- One customer opts out before their turn. The operator returns to review skipped recipients and failed attempts. A separate chatbot flow handles questions about opening hours.

Core priorities follow the high-priority SRS items. Delivery acknowledgement updates under FR-04 have medium priority and depend on information available from WhatsApp. The source matrix lists no dedicated test for FR-04.

## PR-01 Recipient preferences

The operator uses a list backed by consent. Announcements include unsubscribe instructions. The system checks preferences during queue processing, including for lists prepared earlier.

### Acceptance criteria

- AC-01A. When a customer sends STOP in a private conversation before the check, the system records the opt-out and skips the customer without attempting a campaign send.
- AC-01B. With two recipients and one opt-out, the report records why the recipient was skipped. Processing continues for the remaining recipient.
- AC-01C. If an operator attempts an individual message to an opted-out recipient, the usual send is blocked. An exception requires explicit action.

Reference BR-01 · FR-19 · TC-OPT-01

## PR-02 Progress and message outcomes

The operator selects “View Delivery Details” on a campaign card. The side panel shows each send attempt and any available delivery or read receipt.

### Acceptance criteria

- AC-02A. Campaign cards and details update while processing continues. The operator can still open another campaign form.
- AC-02B. If one attempt fails and another succeeds, their distinct results remain after queue completion. Status totals must match the recipient details.
- AC-02C. “Accepted by WhatsApp” alone does not prove delivery. For text messages, “Delivered to Recipient” or “Read” confirms that the message reached the recipient’s device.

Reference BR-02 · FR-04, FR-05, FR-12 · TC-UI-01, TC-UI-03

## PR-03 Account access and quotas

Administrators set device limits. Regular users manage only their own devices and account data. Global monitoring is restricted to administrators.

### Acceptance criteria

- AC-03A. If a user selects a WhatsApp session or a saved contact belonging to another account, the system rejects the campaign before creating the queue. The user cannot view the other account’s campaign reports.
- AC-03B. Once the device quota is full, a request to add another device is rejected and the saved device count stays the same.
- AC-03C. Regular users cannot see global monitoring in the menu or access the page through a direct link.

Reference BR-03 · FR-25, FR-27, FR-28 · TC-AUTH-03, TC-AUTH-04, TC-AUTH-05, TC-MON-02

## PR-04 Device sessions and campaign queue

The operator links a device using a QR code, chooses an active session, names the campaign and checks recipients. Once the server saves the job, processing continues in the background.

### Acceptance criteria

- AC-04A. Two sessions can be managed independently. A campaign created for the first session uses only that sender. The campaign name remains visible after reopening the dashboard.
- AC-04B. With the service and session available, closing the browser after saving does not halt the queue. The operator can return to the same campaign and see its latest progress.
- AC-04C. If the selected WhatsApp session is offline at the pre-send check, the worker pauses the campaign. After reconnection, it can resume pending work without resending messages marked as “Sent”.

Reference BR-04 · FR-01, FR-02, FR-03, FR-09, FR-16 · TC-AUTH-01, TC-AUTH-02, TC-MSG-01, TC-MSG-02, TC-RECON-01

## PR-05 Contact import and personalization

Operators import CSV files or Sheet1 of an XLSX workbook into a contact group. Extra columns can be used as named variables in bulk messages.

### Acceptance criteria

- AC-05A. Before saving, operators can preview columns and rows and choose how to handle duplicates. Excel sheets other than Sheet1 are ignored.
- AC-05B. For two recipients with different Branch values, each message contains the matching branch. Editing contacts after saving the queue does not replace values already copied into the campaign.
- AC-05C. If the recipient has no name and the operator supplied a fallback greeting, the message uses that greeting.

Reference BR-05 · FR-10, FR-34 · TC-MSG-03, TC-CONTACT-IMPORT-01, TC-MSG-05

## PR-06 Editing templates and media

Operators can reuse announcements and update attachments. Edits apply to the selected template throughout the workflow.

### Acceptance criteria

- AC-06A. The edit form shows previous values. Saving updates the same template without creating a duplicate.
- AC-06B. If the operator selects a replacement attachment and cancels, the original template and attachment remain available.
- AC-06C. Edits from unauthorized accounts are rejected. Invalid changes leave the saved version intact.

Reference BR-06 · FR-21, FR-48 · TC-MEDIA-01, TC-MEDIA-02, TC-TEMPLATE-01

## PR-07 Chatbot reply flows

Operators assign reply flows to specific devices. Customer questions trigger replies according to the active flow on the receiving device.

### Acceptance criteria

- AC-07A. If only the first device has an opening hours flow, the same question on the second device does not trigger the first device’s flow.
- AC-07B. When a trigger produces two replies and one fails, metrics record one trigger, one successful send and one failure.
- AC-07C. Operators can see progress while importing or exporting flows. Opening the flow list does not require the full content of every flow.

Reference BR-07 · FR-06, FR-22, FR-26 · TC-REPLY-01, TC-FLOW-03, TC-FLOW-05

## Product boundaries and validation

Processing depends on available services, device sessions and connectivity. Accounts must remain isolated. Tests use simulated accounts and recipients. The public simulator sends no messages.

### Proposed evaluation

- Use a test campaign with mixed results. Reconcile pending, skipped, failed and sent counts with the recipient total. Check device confirmation separately.
- Repeat with the dashboard closed, the device disconnected and an unauthorized account. Inspect changes to the queue, report and saved data.
- Review findings with operators and administrators. Record any send after opt-out or unauthorized access as an issue that must be resolved.

### Interpretation

Clock-based scheduling, self-service payments and experimental AI retrieval are outside these acceptance criteria. FR and TC identifiers follow the WA-Bot SRS and matrix in sections 2.1–2.2. PR and AC identifiers belong to this edition. These examples do not establish that all acceptance tests have passed.
