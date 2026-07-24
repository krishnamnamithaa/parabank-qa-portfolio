# Test Summary & Metrics Sign-off Report: Online Banking Application

**Document Version:** 1.0  
**Project Name:** ParaBank Online Banking Quality Assurance  
**Execution Period:** July 20, 2026 – July 23, 2026  
**Lead QA Analyst:** Senior QA Test Engineer  
**Sign-off Status:** CONDITIONAL PASS (Pending Critical Defect Fixes)  

---

## 1. Executive Summary

This report provides the final quality assessment summary for the **ParaBank Online Banking Application** (`https://parabank.parasoft.com/parabank/index.htm`). 

A total of **57 test cases** were executed across 12 banking modules using a multi-layered testing methodology comprising manual functional testing, Selenium IDE UI automation, Postman REST API testing, Apache JMeter load testing, and security vulnerability checks.

Out of 57 planned test cases:
- **Passed:** 51 Test Cases (**89.47%**)
- **Failed:** 6 Test Cases (**10.53%**)
- **Blocked / Skipped:** 0 Test Cases (**0%**)

---

## 2. Test Execution Metrics Breakdown

### 2.1 Pass/Fail Metrics by Module

| Module Name | Total Cases | Passed | Failed | Pass Rate (%) | Module Health Status |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **1. User Registration** | 6 | 6 | 0 | 100.0% | 🟢 STABLE |
| **2. User Login** | 5 | 5 | 0 | 100.0% | 🟢 STABLE |
| **3. Account Dashboard** | 5 | 5 | 0 | 100.0% | 🟢 STABLE |
| **4. Account Balance** | 5 | 4 | 1 | 80.0% | 🟡 NEEDS ATTENTION |
| **5. Beneficiary Management** | 4 | 3 | 1 | 75.0% | 🟡 NEEDS ATTENTION |
| **6. Fund Transfer** | 6 | 5 | 1 | 83.3% | 🔴 CRITICAL DEFECT |
| **7. Transaction History** | 5 | 5 | 0 | 100.0% | 🟢 STABLE |
| **8. Bill Payments** | 5 | 4 | 1 | 80.0% | 🔴 CRITICAL DEFECT |
| **9. Profile Management** | 4 | 4 | 0 | 100.0% | 🟢 STABLE |
| **10. Logout** | 3 | 2 | 1 | 66.7% | 🔴 SECURITY RISK |
| **11. Invalid Login & Security** | 6 | 5 | 1 | 83.3% | 🟡 NEEDS ATTENTION |
| **12. Session Timeout** | 3 | 3 | 0 | 100.0% | 🟢 STABLE |
| **TOTAL** | **57** | **51** | **6** | **89.47%** | **CONDITIONAL** |

---

## 3. Testing Type Metrics

```
+---------------------+-------------------+----------+---------+
| Testing Type        | Total Executed    | Passed   | Failed  |
+---------------------+-------------------+----------+---------+
| Functional Testing  | 20                | 19       | 1       |
| UI / UX Testing     | 10                | 9        | 1       |
| API Testing         | 6                 | 6        | 0       |
| Negative Testing    | 14                | 12       | 2       |
| Security Testing    | 6                 | 4        | 2       |
| Performance Testing | 1                 | 1        | 0       |
+---------------------+-------------------+----------+---------+
```

---

## 4. Defect Distribution Summary

A total of **6 defects** were logged in Jira during execution:

| Defect ID | Summary | Priority | Severity | Module | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG-PB-001** | Overdraft transfers permitted creating negative balance without warning | Highest | Critical | Fund Transfer | OPEN |
| **BUG-PB-002** | Bill payment processes amounts exceeding available source balance | Highest | Critical | Bill Payments | OPEN |
| **BUG-PB-003** | Alphabetic input accepted in Payee Phone Number field without validation | Low | Low | Beneficiary Setup | OPEN |
| **BUG-PB-004** | Cached Account Overview dashboard accessible via browser back button after logout | High | High | Logout & Security | OPEN |
| **BUG-PB-005** | New savings account created using source account with $0 balance | Medium | Medium | Account Balance | OPEN |
| **BUG-PB-006** | User account not locked after 5 consecutive invalid login attempts | Medium | Medium | Invalid Login | OPEN |

---

## 5. Automation & Performance Results

### 5.1 UI Automation (Selenium IDE)
- **Execution Engine:** Selenium IDE `.side` Test Suite.
- **Scenarios Automated:** 6 Key Scenarios (Registration, Login, Fund Transfer, Bill Pay, Negative Login, Logout).
- **Execution Speed:** 100% automated pass rate on positive flows; average suite execution time: **42.4 seconds**.

### 5.2 API Test Automation (Postman)
- **Collection Suite:** 6 Endpoint assertions.
- **Pass Rate:** 100% (6/6 HTTP assertions passed).
- **Average Response Time:** **185 ms**.

### 5.3 Performance & Load Testing (Apache JMeter)
- **Virtual Users:** 50 Concurrent Threads.
- **Ramp-Up Period:** 10 Seconds.
- **Loop Count:** 5.
- **Total Requests:** 250 HTTP Requests.
- **Average Response Time:** **620 ms**.
- **90th Percentile Response Time:** **845 ms** (SLA Target: < 2000 ms).
- **Error Rate:** **0.00%** (SLA Target: < 1.0%).

---

## 6. Recommendations & QA Sign-off Conclusion

### 6.1 Recommendations
1. **Remediate Overdraft Logic (BUG-PB-001 & BUG-PB-002):** Implement server-side check ensuring `TransferAmount <= AvailableBalance` before committing debits.
2. **Fix Session Cache on Logout (BUG-PB-004):** Set HTTP Headers `Cache-Control: no-cache, no-store, must-revalidate` and `Pragma: no-cache` on protected banking routes.
3. **Enforce Lockout Policy (BUG-PB-006):** Track failed authentication attempts in DB and lock account for 15 minutes after 5 consecutive failures.

### 6.2 Sign-off Status
**Status: CONDITIONAL PASS**  
The ParaBank Online Banking application demonstrates strong baseline functionality, excellent REST API stability, and high performance throughput. Production release is **pending resolution and verification of Critical Defects BUG-PB-001, BUG-PB-002, and BUG-PB-004**.
