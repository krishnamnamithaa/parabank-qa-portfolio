# Test Scenarios Specification: Online Banking Application (ParaBank)

**Document Version:** 1.0  
**Target Application:** ParaBank Demo Retail Banking  

This document outlines high-level test scenarios designed to validate end-to-end functionality, UI consistency, security behavior, API responses, and performance across 12 core banking modules.

---

## Module 1: User Registration
- **TS_REG_01:** Verify new customer registration with valid, complete personal and login information.
- **TS_REG_02:** Verify system validation when required registration fields are left blank.
- **TS_REG_03:** Verify registration attempt using an existing / duplicate username.
- **TS_REG_04:** Verify password masking and password confirmation mismatch validation.
- **TS_REG_05:** Verify field formatting constraints (Zip code format, SSN format, Phone number validation).

## Module 2: User Login
- **TS_LOG_01:** Verify successful authentication using valid customer credentials.
- **TS_LOG_02:** Verify authentication behavior when submitting empty username or password fields.
- **TS_LOG_03:** Verify case sensitivity enforcement for username and password fields.
- **TS_LOG_04:** Verify navigation link to customer registration page from login widget.
- **TS_LOG_05:** Verify GUI elements on login page (logo, input boxes, submit button, footer links).

## Module 3: Account Dashboard
- **TS_DASH_01:** Verify default landing page display immediately after successful authentication.
- **TS_DASH_02:** Verify accurate displaying of customer welcome banner (`Welcome Firstname Lastname`).
- **TS_DASH_03:** Verify account table listing containing Account Number, Balance, and Available Amount columns.
- **TS_DASH_04:** Verify side navigation bar links (Open New Account, Accounts Overview, Transfer Funds, Bill Pay, Find Transactions, Update Contact Info, Request Loan, Log Out).
- **TS_DASH_05:** Verify total balance aggregation calculation across all active user accounts.

## Module 4: Account Balance & Account Details
- **TS_ACC_01:** Verify viewing detailed transaction activity by clicking on a specific Account Number link.
- **TS_ACC_02:** Verify filtering account activity by Activity Period (All, Current Month) and Transaction Type (All, Credit, Debit).
- **TS_ACC_03:** Verify creation of a new Checking or Savings account via 'Open New Account' workflow.
- **TS_ACC_04:** Verify immediate debit of minimum opening deposit from source account upon opening a new account.
- **TS_ACC_05:** Verify accurate rendering of Account Details metadata (Account Type, Account Number, Balance, Available).

## Module 5: Beneficiary Management (Payee Setup)
- **TS_BEN_01:** Verify adding a new external payee/beneficiary with valid address and account details.
- **TS_BEN_02:** Verify error handling when adding a beneficiary with missing mandatory fields.
- **TS_BEN_03:** Verify validation of account number confirmation field matching original payee account number.
- **TS_BEN_04:** Verify phone number and numerical validation during payee creation.

## Module 6: Fund Transfer
- **TS_XFER_01:** Verify internal fund transfer between two valid customer accounts (Checking to Savings).
- **TS_XFER_02:** Verify account balance update in real time immediately post-transfer execution.
- **TS_XFER_03:** Verify system error handling when attempting a transfer with amount exceeding available balance.
- **TS_XFER_04:** Verify transfer validation when entering zero or negative transfer amounts.
- **TS_XFER_05:** Verify generation of unique transfer confirmation message and details breakdown.

## Module 7: Transaction History
- **TS_TXN_01:** Verify complete list display of recent debits and credits in transaction history table.
- **TS_TXN_02:** Verify search functionality for transactions by ID, Date, Date Range, or Amount.
- **TS_TXN_03:** Verify transaction details modal/page rendering upon clicking an individual transaction description link.
- **TS_TXN_04:** Verify audit trail accuracy: transferred amount, date stamp, type (Debit/Credit), and account ID.

## Module 8: Bill Payments
- **TS_BILL_01:** Verify successful bill payment execution to a registered payee.
- **TS_BILL_02:** Verify debit reflection on the selected source account following bill payment completion.
- **TS_BILL_03:** Verify system handling when bill payment amount exceeds source account balance.
- **TS_BILL_04:** Verify mandatory input validation for Payee Name, Street, City, State, Zip, Phone, Account, and Amount.

## Module 9: Profile Management
- **TS_PROF_01:** Verify customer profile update (Address, Phone, City, Zip Code) via Update Contact Info page.
- **TS_PROF_02:** Verify persistence of updated customer information across subsequent user logins.
- **TS_PROF_03:** Verify validation errors when updating profile with empty required fields.

## Module 10: Logout
- **TS_OUT_01:** Verify session termination upon clicking 'Log Out' link.
- **TS_OUT_02:** Verify browser Back button navigation prevention following successful logout.
- **TS_OUT_03:** Verify session cookie destruction and redirection back to main login page.

## Module 11: Invalid Login Attempts & Security
- **TS_SEC_01:** Verify error message display when entering invalid credentials (`The username and password could not be verified`).
- **TS_SEC_02:** Verify security behavior against SQL Injection payloads in login fields (`' OR '1'='1`).
- **TS_SEC_03:** Verify security behavior against Cross-Site Scripting (XSS) script tags in input fields (`<script>alert(1)</script>`).
- **TS_SEC_04:** Verify direct URL access restriction to authenticated pages (`/parabank/overview.htm`) without prior login.

## Module 12: Session Timeout
- **TS_TO_01:** Verify automatic user session expiry after defined period of user inactivity.
- **TS_TO_02:** Verify automatic redirection to session expired login page upon attempting actions post-timeout.
