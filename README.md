# 🏦 Online Banking Application Testing Project

[![QA Execution](https://img.shields.io/badge/QA%20Execution-Passed%20(89.5%25)-emerald?style=for-the-badge&logo=github)](https://github.com)
[![Test Cases](https://img.shields.io/badge/Test%20Cases-57%20Executed-indigo?style=for-the-badge&logo=testrail)](docs/Test_Cases.md)
[![Selenium IDE](https://img.shields.io/badge/UI%20Automation-Selenium%20IDE-green?style=for-the-badge&logo=selenium)](automation/selenium_ide/)
[![Postman API](https://img.shields.io/badge/API%20Testing-Postman-orange?style=for-the-badge&logo=postman)](api_testing/)
[![JMeter Load Test](https://img.shields.io/badge/Performance-Apache%20JMeter-red?style=for-the-badge&logo=apachejmeter)](performance_testing/)
[![Jira Defects](https://img.shields.io/badge/Defects%20Logged-6%20Jira%20Bugs-critical?style=for-the-badge&logo=jira)](bug_reports/)

A comprehensive, industry-grade **Software Quality Assurance & Software Testing Portfolio Project** targeting the **ParaBank Demo Retail Banking System**. This repository contains a full IEEE 829 Test Plan, 57 detailed Test Cases, Selenium IDE UI Automation Suites, Postman REST API Test Collections with assertions, Apache JMeter Performance Load Scripts, Jira Defect Reports, and an Interactive Visual Evidence Dashboard.

---

## 📌 Table of Contents

- [Project Objective](#-project-objective)
- [Target System Under Test (SUT)](#-target-system-under-test-sut)
- [Tested Banking Modules](#-tested-banking-modules)
- [Testing Methodologies & Types](#-testing-methodologies--types)
- [Repository Structure](#-repository-structure)
- [Tools & Technologies](#-tools--technologies)
- [Quick Start Execution Guides](#-quick-start-execution-guides)
  - [1. Selenium IDE UI Automation](#1-selenium-ide-ui-automation)
  - [2. Postman REST API Suite](#2-postman-rest-api-suite)
  - [3. Apache JMeter Load Testing](#3-apache-jmeter-load-testing)
  - [4. Jira Defect CSV Import](#4-jira-defect-csv-import)
- [Test Execution & Summary Metrics](#-test-execution--summary-metrics)
- [Defects Logged (Jira Summary)](#-defects-logged-jira-summary)
- [Interactive Visual Evidence Dashboard](#-interactive-visual-evidence-dashboard)
- [Safety & Compliance Disclaimer](#-safety--compliance-disclaimer)

---

## 🎯 Project Objective

The primary objective of this project is to perform end-to-end quality assurance verification on an online retail banking platform to validate functional completeness, UI responsiveness, REST API schemas, performance stability under peak user concurrency, and system vulnerability safeguards.

---

## 🌐 Target System Under Test (SUT)

- **Application:** ParaBank Demo Retail Banking Application
- **Live URL:** `https://parabank.parasoft.com/parabank/index.htm`
- **REST Services Base URL:** `https://parabank.parasoft.com/parabank/services/bank`
- **Demo Test Credentials:**  
  - **Username:** `john`  
  - **Password:** `demo`  

---

## 📦 Tested Banking Modules (12 Modules)

| # | Module | Scope & Core Validations |
| :-: | :--- | :--- |
| 1 | **User Registration** | New user onboarding, form validations, duplicate username checks, field formatting. |
| 2 | **User Login** | Authentication logic, credential masking, case sensitivity, forgot login info flow. |
| 3 | **Account Dashboard** | Account summary table, available balance aggregation, layout responsiveness. |
| 4 | **Account Balance & Details** | Account activity lookup, period filtering, opening new checking/savings accounts. |
| 5 | **Beneficiary Management** | External payee setup, payee address/phone input rules, account number verification. |
| 6 | **Fund Transfer** | Account-to-account transfer, real-time balance debit/credit, overdraft checks. |
| 7 | **Transaction History** | Date/amount search filters, transaction detail audit trail, debit vs credit entries. |
| 8 | **Bill Payments** | Utility payment debits, payee selection, mandatory field validations. |
| 9 | **Profile Management** | Update address, city, state, zip, phone; multi-session profile persistence. |
| 10 | **Logout** | Session termination, browser cache prevention, session token invalidation. |
| 11 | **Invalid Login Attempts** | Bad credential handling, account lockout policy, SQL injection & XSS resistance. |
| 12 | **Session Timeout** | Idle session auto-expiration, action prevention post-timeout, concurrent dual logins. |

---

## 🧪 Testing Methodologies & Types

- **Functional Testing:** Business logic, form submissions, workflow verification.
- **UI / UX Testing:** Element positioning, font styling, responsive alignment, error text visibility.
- **API Testing:** HTTP status code validation (200 OK), JSON response schema assertions, response latency benchmarks (<1000ms).
- **Negative Testing:** Empty fields, mismatch passwords, boundary values, invalid data formats.
- **Regression Testing:** Automated UI regression suite via Selenium IDE `.side`.
- **Performance Testing:** 50 virtual users peak concurrency load testing via Apache JMeter `.jmx`.
- **Security Testing:** Session cookie invalidation, browser back-button cache checks, SQLi & XSS payload testing.

---

## 📂 Repository Structure

```
.
├── README.md                                             # Master Project Documentation & Quick Start
├── docs/
│   ├── Test_Plan.md                                      # IEEE 829 Compliant Master Test Plan
│   ├── Test_Scenarios.md                                 # Module-wise High Level Test Scenarios
│   ├── Test_Cases.md                                     # 57 Detailed Test Cases (Markdown View)
│   ├── Test_Cases.csv                                    # 57 Detailed Test Cases (Excel/CSV Export)
│   └── Test_Summary_Report.md                            # Executive QA Metrics & Sign-off Report
├── automation/
│   └── selenium_ide/
│       ├── ParaBank_Online_Banking_Tests.side            # Selenium IDE JSON Project File
│       └── Selenium_IDE_Execution_Guide.md               # Playback & CLI Runner Guide
├── api_testing/
│   ├── ParaBank_API_Test_Collection.postman_collection.json # Postman REST Collection v2.1
│   ├── ParaBank_Environment.postman_environment.json    # Postman Environment Variables File
│   └── Postman_API_Testing_Guide.md                      # Postman & Newman Execution Guide
├── performance_testing/
│   ├── ParaBank_Performance_Test_Plan.jmx               # Apache JMeter Load Test Script
│   └── JMeter_Performance_Testing_Guide.md               # CLI & GUI Performance Testing Guide
├── bug_reports/
│   ├── Bug_Reports.md                                    # 6 Comprehensive Jira Defect Reports
│   ├── Bug_Reports.csv                                   # CSV File Ready for Jira/Azure DevOps Import
│   └── Jira_Import_Guide.md                              # Step-by-Step Jira CSV Import Guide
└── evidence/
    ├── Evidence_Log.md                                   # Test Execution & Assertion Logs
    └── visual_evidence_dashboard.html                    # Interactive Glassmorphic Visual Dashboard
```

---

## 🛠 Tools & Technologies

| Purpose | Tool / Technology | Artifact Format |
| :--- | :--- | :--- |
| **UI Automation** | Selenium IDE Extension / `selenium-side-runner` | `.side` (JSON) |
| **API Testing** | Postman Client / Newman CLI | `.postman_collection.json` |
| **Performance Testing** | Apache JMeter 5.5+ | `.jmx` (XML) |
| **Defect Tracking** | Jira Software / CSV Import | `.md` & `.csv` |
| **Test Management** | Markdown / Excel / Google Sheets | `.md` & `.csv` |
| **Evidence Presentation**| HTML5 / CSS3 Vanilla Glassmorphism | `.html` |

---

## 🚀 Quick Start Execution Guides

### 1. Selenium IDE UI Automation
1. Install the **Selenium IDE** browser extension for Chrome or Firefox.
2. Open Selenium IDE -> Select **Open an existing project**.
3. Choose [`automation/selenium_ide/ParaBank_Online_Banking_Tests.side`](automation/selenium_ide/ParaBank_Online_Banking_Tests.side).
4. Click **Run all tests** to execute automated record-and-playback suites.

### 2. Postman REST API Suite
```bash
# Run API Collection via Newman CLI
npm install -g newman
newman run api_testing/ParaBank_API_Test_Collection.postman_collection.json \
  -e api_testing/ParaBank_Environment.postman_environment.json
```

### 3. Apache JMeter Load Testing
```bash
# Execute 50 Virtual Users Load Test in Non-GUI Mode
jmeter -n -t performance_testing/ParaBank_Performance_Test_Plan.jmx \
       -l evidence/jmeter_results.jtl \
       -e -o evidence/jmeter_report_dashboard
```

### 4. Jira Defect CSV Import
1. Log into Jira -> Settings -> **System** -> **External System Import**.
2. Upload [`bug_reports/Bug_Reports.csv`](bug_reports/Bug_Reports.csv).
3. Map Summary, Issue Type, Priority, Component, Description fields -> Click **Import**.

---

## 📊 Test Execution & Summary Metrics

- **Total Test Cases Executed:** 57
- **Passed:** 51 (**89.5%**)
- **Failed (Defects Logged):** 6 (**10.5%**)
- **JMeter Average Response Latency:** 536 ms
- **JMeter 90th Percentile Response Latency:** 845 ms
- **JMeter Error Rate:** 0.00%
- **QA Sign-off Status:** **CONDITIONAL PASS** (Pending fix for Critical Overdraft & Session defects)

---

## 🐛 Defects Logged (Jira Summary)

| Defect ID | Summary | Priority | Severity | Component | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [BUG-PB-001](bug_reports/Bug_Reports.md#defect-1-bug-pb-001) | Overdraft transfer creates negative balance without warning | Highest | Critical | Fund Transfer | OPEN |
| [BUG-PB-002](bug_reports/Bug_Reports.md#defect-2-bug-pb-002) | Bill Payment processes amount exceeding available balance | Highest | Critical | Bill Payments | OPEN |
| [BUG-PB-003](bug_reports/Bug_Reports.md#defect-3-bug-pb-003) | Alphabetic characters accepted in Payee Phone field | Low | Low | Beneficiary Setup | OPEN |
| [BUG-PB-004](bug_reports/Bug_Reports.md#defect-4-bug-pb-004) | Cached Accounts Overview accessible via Back button post-logout | High | High | Logout & Security | OPEN |
| [BUG-PB-005](bug_reports/Bug_Reports.md#defect-5-bug-pb-005) | New Savings Account created using source account with $0 balance | Medium | Medium | Account Balance | OPEN |
| [BUG-PB-006](bug_reports/Bug_Reports.md#defect-6-bug-pb-006) | User account not locked after 5 consecutive failed login attempts | Medium | Medium | Invalid Login | OPEN |

---

## 💻 Interactive Visual Evidence Dashboard

To view an interactive visual dashboard of test execution metrics, terminal playback logs, and visual evidence cards, open:
[evidence/visual_evidence_dashboard.html](file:///c:/Users/namit/OneDrive/Desktop/NEW/evidence/visual_evidence_dashboard.html) in your browser.

---

## 🛡 Safety & Compliance Disclaimer

This software testing project utilizes **ONLY** public demo retail banking systems ([ParaBank](https://parabank.parasoft.com)) and mock/synthetic data. No real banking credentials, real customer financial details, or actual monetary transactions were used at any stage of testing.

BY KRISHNAM NAMITHAA
