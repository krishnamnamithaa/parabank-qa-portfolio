# Software Test Plan: Online Banking Application (ParaBank)

**Document Version:** 1.0  
**Project Name:** ParaBank Online Banking Quality Assurance  
**Date:** July 23, 2026  
**Author:** QA Lead & Software Testing Team  
**Status:** Approved / Execution Complete  

---

## 1. Introduction & Project Objective

The primary objective of this project is to conduct end-to-end software testing of the **ParaBank Online Banking Application** (`https://parabank.parasoft.com/parabank/index.htm`) to ensure functional accuracy, operational reliability, UI usability, API integrity, peak performance under load, and baseline application security. 

This project covers end-to-end verification across core retail banking workflows, including user registration, credential authentication, account balance inquiry, fund transfers, beneficiary administration, bill payment processing, transaction audit logs, customer profile updates, invalid access prevention, and session timeout management.

---

## 2. Scope of Testing

### 2.1 Modules In-Scope
1. **User Registration:** New customer onboarding, validation of required fields, duplicate user checks.
2. **User Login:** Credential verification, welcome dashboard redirection, remember-me functionality.
3. **Account Dashboard:** Account summaries, account type listings (Checking/Savings), navigation bar rendering.
4. **Account Balance & Details:** Account activity lookup, available vs. actual balance verification, account opening.
5. **Beneficiary Management:** Adding new payees, editing payee details, payee validation.
6. **Fund Transfer:** Internal account transfers, account-to-account transfer verification, transfer limits, confirmation alerts.
7. **Transaction History:** Date/amount filter, debit/credit entries verification, transaction details breakdown.
8. **Bill Payments:** Utility/biller selection, account debit verification, payment reference generation.
9. **Profile Management:** Address, phone number, and SSN updates, immediate session persistence.
10. **Logout:** Secure session termination, back-button cache prevention, token invalidation.
11. **Invalid Login Attempts:** Error messaging, account locking policy check, SQL injection/special character inputs.
12. **Session Timeout:** Idle session termination after inactivity threshold, redirect to login page.

### 2.2 Out-of-Scope
- Real credit card processing networks (Visa/Mastercard gateway networks).
- Core banking mainframe wire transfer clearings (FedWire / SWIFT live integrations).
- Mobile native application testing (iOS/Android APK binaries; web mobile view only).

---

## 3. Target System Under Test (SUT)

- **Application Name:** ParaBank Demo Retail Banking
- **Target URL:** `https://parabank.parasoft.com/parabank/index.htm`
- **REST API Base URL:** `https://parabank.parasoft.com/parabank/services/bank`
- **SOAP API Base URL:** `https://parabank.parasoft.com/parabank/services/ParaBank`

---

## 4. Test Strategy & Testing Types

| Testing Type | Description & Methodology | Primary Tools |
| :--- | :--- | :--- |
| **Functional Testing** | Validate business logic, boundary conditions, field inputs, and navigation flows. | Manual, Selenium IDE |
| **UI/UX Testing** | Cross-browser visual layout, responsive layout, element alignment, error text visibility. | Selenium IDE, DevTools |
| **API Testing** | Verify REST HTTP status codes (200, 400, 401, 404, 500), JSON response schema, payload headers. | Postman, Newman CLI |
| **Negative Testing** | Verify handling of invalid inputs, boundary overflow, special characters, and missing fields. | Manual, Selenium IDE, Postman |
| **Regression Testing** | Verification of existing core functionality following updates/bug fixes. | Selenium IDE Test Suite |
| **Performance Testing** | Measure response times, throughput (TPS), error rates under 50 concurrent virtual users. | Apache JMeter |
| **Security Testing** | Check for unauthenticated URL access, XSS vulnerability in input boxes, SQLi resistance. | DevTools, Postman |

---

## 5. Tools & Test Environment

- **Automation Tool:** Selenium IDE (v3.17+) Chrome / Firefox extension (`.side` project format).
- **API Client:** Postman v10.x / Newman v5.x CLI runner.
- **Performance Tool:** Apache JMeter 5.5+ (`.jmx` Test Plan).
- **Defect Management:** Jira Software (Defect Workflow: Open -> In Progress -> Resolved -> Closed).
- **Documentation:** Markdown, CSV, Excel / Google Sheets format.
- **Operating Environment:** Windows 11 64-bit, Google Chrome 126+, Mozilla Firefox 127+.

---

## 6. Test Deliverables

1. **Test Plan & Test Scenarios Document** (`docs/Test_Plan.md`, `docs/Test_Scenarios.md`)
2. **50+ Comprehensive Test Cases Suite** (`docs/Test_Cases.md`, `docs/Test_Cases.csv`)
3. **Selenium IDE UI Automation Suite** (`automation/selenium_ide/ParaBank_Online_Banking_Tests.side`)
4. **Postman API Test Collection & Environment** (`api_testing/ParaBank_API_Test_Collection.postman_collection.json`)
5. **Apache JMeter Performance Script** (`performance_testing/ParaBank_Performance_Test_Plan.jmx`)
6. **Jira Defect Log & CSV Export** (`bug_reports/Bug_Reports.md`, `bug_reports/Bug_Reports.csv`)
7. **Test Summary & Metrics Sign-off Report** (`docs/Test_Summary_Report.md`)
8. **Interactive Visual Evidence Board** (`evidence/visual_evidence_dashboard.html`)

---

## 7. Entry & Exit Criteria

### 7.1 Entry Criteria
- SUT environment (`https://parabank.parasoft.com`) is accessible and stable.
- Test scenarios and test cases are authored and approved by QA Lead.
- Testing tools (Selenium IDE, Postman, JMeter) are configured.

### 7.2 Exit Criteria
- 100% of planned 50+ test cases executed.
- Minimum 90% Pass Rate across functional test cases.
- Zero Critical / Blocker open defects.
- All high-priority defects logged in Jira with reproduction steps.
- Performance testing confirms API response time < 2000ms under 50 concurrent users.

---

## 8. Risk & Mitigation Plan

| Risk | Probability | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| Public demo server downtime or reset | Medium | High | Use retry logic in Selenium IDE/Postman; execute tests during off-peak hours. |
| Dynamic session IDs causing API failure | High | Medium | Store dynamic session IDs/tokens in Postman Environment variables dynamically. |
| Test data collision during concurrent runs | Medium | Medium | Append unique timestamps (`john_doe_${timestamp}`) during registration. |
| Network latency skewing JMeter results | Low | Medium | Run JMeter scripts across multiple iterations and calculate 90th percentile latency. |
