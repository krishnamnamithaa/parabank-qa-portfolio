# Postman REST API Testing Guide

**Collection File:** `ParaBank_API_Test_Collection.postman_collection.json`  
**Environment File:** `ParaBank_Environment.postman_environment.json`  

---

## 1. Overview

This Postman test suite validates the RESTful backend endpoints of the **ParaBank Online Banking System**.

### Endpoints Covered:
- `GET /services/bank/customers/{id}/accounts`: Fetch all customer accounts.
- `GET /services/bank/accounts/{id}`: Fetch detailed account object by ID.
- `POST /services/bank/transfer`: Perform internal fund transfer between accounts.
- `GET /services/bank/accounts/{id}/transactions`: Retrieve historical transactions.
- `POST /services/bank/billpay`: Process utility bill payment debit.

---

## 2. Importing & Running in Postman GUI

1. Launch **Postman**.
2. Click **Import** (top left).
3. Drag & drop both `ParaBank_API_Test_Collection.postman_collection.json` and `ParaBank_Environment.postman_environment.json`.
4. In the top right environment dropdown, select **ParaBank Production Environment**.
5. Select the collection **ParaBank Online Banking API Test Suite**.
6. Click **Run Collection**.
7. Click **Run ParaBank Online Banking API Test Suite**.
8. View real-time test execution results (Pass/Fail metrics, response times, HTTP status codes).

---

## 3. Command Line Execution with Newman CLI

To run the API test suite in CI/CD build scripts (GitHub Actions / Jenkins):

```bash
# 1. Install Newman globally
npm install -g newman newman-reporter-htmlextra

# 2. Execute Postman collection with environment
newman run api_testing/ParaBank_API_Test_Collection.postman_collection.json \
  -e api_testing/ParaBank_Environment.postman_environment.json

# 3. Generate HTML Visual Report
newman run api_testing/ParaBank_API_Test_Collection.postman_collection.json \
  -e api_testing/ParaBank_Environment.postman_environment.json \
  -r htmlextra --reporter-htmlextra-export evidence/newman_api_report.html
```

---

## 4. Key Assertions Summary

- `pm.response.to.have.status(200)`: Asserts valid HTTP OK response status.
- `pm.expect(pm.response.responseTime).to.be.below(1000)`: SLA validation enforcing sub-1000ms backend response latency.
- `pm.expect(jsonData).to.be.an('array')`: Validates JSON structure type for list endpoints.
