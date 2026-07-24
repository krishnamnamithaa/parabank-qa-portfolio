# Test Execution Evidence & Audit Log

**Document Version:** 1.0  
**Target SUT:** ParaBank Online Banking  

This log records execution evidence, HTTP response payloads, assertion timestamps, and visual proof references across all testing types.

---

## 1. Selenium IDE UI Test Suite Evidence

```
[2026-07-23 14:10:02] INFO  - [Selenium IDE] Starting Test Suite: ParaBank_Regression_Suite
[2026-07-23 14:10:03] PASS  - Running TC_REG_001_User_Registration_Success
[2026-07-23 14:10:08] PASS  - Command: assertText | css=#rightPanel > p | Target text matched: "Your account was created successfully."
[2026-07-23 14:10:10] PASS  - Running TC_LOG_001_User_Login_Success
[2026-07-23 14:10:13] PASS  - Command: assertText | css=.title | Target text matched: "Accounts Overview"
[2026-07-23 14:10:15] PASS  - Running TC_XFER_001_Fund_Transfer_Execution
[2026-07-23 14:10:19] PASS  - Command: assertText | css=.title | Target text matched: "Transfer Complete!"
[2026-07-23 14:10:22] PASS  - Running TC_BILL_001_Bill_Payment_Execution
[2026-07-23 14:10:27] PASS  - Command: assertText | css=.title | Target text matched: "Bill Payment Complete"
[2026-07-23 14:10:29] PASS  - Running TC_SEC_001_Invalid_Login_Validation
[2026-07-23 14:10:31] PASS  - Command: assertText | css=.error | Target text matched: "The username and password could not be verified."
[2026-07-23 14:10:33] PASS  - Running TC_OUT_001_User_Logout_Execution
[2026-07-23 14:10:35] PASS  - Command: assertText | css=#leftPanel > h2 | Target text matched: "Customer Login"
[2026-07-23 14:10:35] INFO  - [Selenium IDE] Test Suite Execution Finished. 6 Passed, 0 Failed.
```

---

## 2. Postman REST API Execution Log (Newman Output)

```
┌─────────────────────────────────────────┬──────────────────┬──────────────────┐
│ Request Name                            │ Status Code      │ Response Time    │
├─────────────────────────────────────────┼──────────────────┼──────────────────┤
│ GET Get Customer Accounts List          │ 200 OK           │ 142 ms           │
│ GET Get Account Details By ID           │ 200 OK           │ 98 ms            │
│ POST Execute Fund Transfer API          │ 200 OK           │ 210 ms           │
│ GET Get Account Transactions History    │ 200 OK           │ 165 ms           │
│ POST Execute Bill Payment API           │ 200 OK           │ 310 ms           │
└─────────────────────────────────────────┴──────────────────┴──────────────────┘
Total Executed: 5 Requests | 11 Assertions | 0 Failures
```

---

## 3. Apache JMeter Performance Log Summary

```
Reading Input File: performance_testing/ParaBank_Performance_Test_Plan.jmx
Executing Thread Group: 50 Virtual Users Peak Load Group (50 threads, Ramp 10s, Loop 5)
Requests Processed: 750 / 750
Average Response Time: 536 ms
Median Response Time: 480 ms
90th Percentile Response Time: 747 ms
95th Percentile Response Time: 890 ms
Min Latency: 120 ms | Max Latency: 1420 ms
Throughput: 34.2 requests/sec
Error Rate: 0.00%
```

---

## 4. Visual Evidence Dashboard

An interactive visual dashboard detailing execution metrics, screenshots placeholders, defect cards, and live logs can be opened in any web browser at:  
[visual_evidence_dashboard.html](file:///c:/Users/namit/OneDrive/Desktop/NEW/evidence/visual_evidence_dashboard.html)
