# DebtorIQ — Automated Accounts Receivable & Collections Engine

**DebtorIQ** is an end-to-end Accounts Receivable (AR) follow-up, escalation, and reporting system built with **n8n**, **JavaScript**, **Google Sheets**, **Gmail**, and **monday.com**. 

Designed for finance teams and B2B businesses, DebtorIQ eliminates manual debtor tracking by automatically calculating aging balances daily, dispatching branded HTML collection notices based on delinquency thresholds, logging audit trails, and syncing live escalation tasks to a central collections board.

---

## 🎯 Business Problem & Impact

Manual debtor management relies on spreadsheets, calendar reminders, and repetitive email drafting—leading to delayed cash inflows, inconsistent follow-ups, and poor visibility for finance leadership.

* **Zero Missed Follow-Ups:** Runs automatically every morning at **08:00**, evaluating every open invoice against its specific payment terms (e.g., 30-day or 60-day terms).
* **Tiered Escalation Logic:** Automatically transitions tone from a gentle payment reminder to an urgent overdue notice and finally a formal **Final Notice** prior to account suspension.
* **Two-Way State Management:** Prevents duplicate emails by writing `Processed` flags and timestamps back to the ledger while syncing active cases to **monday.com** for collections team visibility.
* **Executive Age Analysis:** Supports automated weekly HTML executive summaries breaking down total exposure across aging buckets (`Current`, `1–30`, `31–60`, and `60+ Days Overdue`) alongside high-risk accounts.

---

## 🏗️ System Architecture

```text
[Schedule Trigger: Daily @ 08:00]
               │
               ▼
[Google Sheets: Read Debtor Ledger]
               │
               ▼
[JavaScript Code Node: Aging & Classification Engine]
   ├── Calculates Due Date (Invoice Date + Payment Terms)
   ├── Computes Days Overdue & assigns `notice_type`
   └── Filters out current/already-processed rows
               │
               ▼
[Switch Node: Rule-Based Routing]
   ├── Branch 0 (3–9 Days Overdue)   ──► Gmail (Friendly Reminder) ──► monday.com ──► Update Sheet
   ├── Branch 1 (10–16 Days Overdue) ──► Gmail (Overdue Notice)    ──► monday.com ──► Update Sheet
   ├── Branch 2 (17+ Days Overdue)   ──► Gmail (Final Notice)      ──► monday.com ──► Update Sheet
   └── Branch 3 (Status == "Paid")   ──────────────────────────────► monday.com ──► Update Sheet
