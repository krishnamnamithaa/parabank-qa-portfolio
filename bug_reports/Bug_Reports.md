# Jira Defect Reports Log: Online Banking Application

**Document Version:** 1.0  
**Target SUT:** ParaBank Online Banking  
**Total Defects Logged:** 6  

---

## Detailed Bug Reports

### Defect 1: BUG-PB-001
- **Issue Key:** `BUG-PB-001`
- **Summary:** Overdraft fund transfer allowed creating negative balance without user warning or transaction block
- **Project:** ParaBank QA (PB)
- **Issue Type:** Bug
- **Status:** Open
- **Priority:** Highest
- **Severity:** Critical
- **Component:** Fund Transfer
- **Reporter:** Senior QA Lead
- **Environment:** Production SUT (`https://parabank.parasoft.com/parabank/transfer.htm`), Chrome 126.0
- **Prerequisites:** User logged in with checking account balance of $400.00.
- **Steps to Reproduce:**
  1. Log into ParaBank with valid customer account `john`.
  2. Navigate to 'Transfer Funds' side navigation link (`/parabank/transfer.htm`).
  3. Enter Amount: `$5000.00` (exceeding available balance of $400.00).
  4. Select From Account `12345` and To Account `13579`.
  5. Click 'TRANSFER' button.
- **Expected Result:** System should reject the transfer attempt, display an error message ("Transfer Failed: Insufficient Funds"), and leave account balance unchanged.
- **Actual Result:** System completes the transfer, displays "Transfer Complete!", and updates account balance to a negative value (-$4600.00).
- **Impact:** Critical financial vulnerability allowing unapproved overdraft debits without line-of-credit authorization.

---

### Defect 2: BUG-PB-002
- **Issue Key:** `BUG-PB-002`
- **Summary:** Bill Payment processes payment amounts exceeding available account balance
- **Project:** ParaBank QA (PB)
- **Issue Type:** Bug
- **Status:** Open
- **Priority:** Highest
- **Severity:** Critical
- **Component:** Bill Payments
- **Reporter:** Senior QA Lead
- **Environment:** Web App (`/parabank/billpay.htm`), Firefox 127.0
- **Prerequisites:** Customer account active with $324.50 available balance.
- **Steps to Reproduce:**
  1. Navigate to Bill Pay page.
  2. Enter valid Payee details (Name, Street, City, Zip, Phone, Account #).
  3. Enter Amount: `$10000.00`.
  4. Select source account with balance $324.50.
  5. Click 'Send Payment'.
- **Expected Result:** Transaction blocked with error message: "Bill Payment Failed: Insufficient funds in selected account."
- **Actual Result:** System displays "Bill Payment Complete" confirmation and debits account balance below zero.
- **Impact:** Prevents proper balance checks, leading to accounting errors and unbacked external payments.

---

### Defect 3: BUG-PB-003
- **Issue Key:** `BUG-PB-003`
- **Summary:** Alphabetic characters accepted in Payee Phone Number input field without client-side or server-side validation
- **Project:** ParaBank QA (PB)
- **Issue Type:** Bug
- **Status:** Open
- **Priority:** Low
- **Severity:** Low
- **Component:** Beneficiary Setup / Bill Pay
- **Reporter:** QA Automation Specialist
- **Environment:** Web App (`/parabank/billpay.htm`)
- **Steps to Reproduce:**
  1. Open Bill Pay form.
  2. Type non-numeric alphabetic text `INVALIDPHONE` into 'Phone #' field.
  3. Complete remaining fields and click 'Send Payment'.
- **Expected Result:** Field validation prevents form submission displaying error: "Phone number must contain numeric characters only."
- **Actual Result:** Payment processes successfully with alphabetic phone string saved into backend DB.
- **Impact:** Minor data integrity issue resulting in corrupted customer phone records.

---

### Defect 4: BUG-PB-004
- **Issue Key:** `BUG-PB-004`
- **Summary:** Cached Accounts Overview page accessible via browser Back button post-logout without re-authentication
- **Project:** ParaBank QA (PB)
- **Issue Type:** Bug
- **Status:** Open
- **Priority:** High
- **Severity:** High
- **Component:** Logout & Session Security
- **Reporter:** Security Test Engineer
- **Environment:** Chrome 126, Edge 125
- **Steps to Reproduce:**
  1. Log into ParaBank customer portal and view `/parabank/overview.htm`.
  2. Click 'Log Out' link to terminate session.
  3. Immediately click browser Back button.
- **Expected Result:** Browser displays login prompt or session expired error message; cached financial data is purged.
- **Actual Result:** Browser renders cached Accounts Overview page showing balances and account numbers.
- **Impact:** High security risk on shared/public workstation terminals where subsequent users can view private financial data.

---

### Defect 5: BUG-PB-005
- **Issue Key:** `BUG-PB-005`
- **Summary:** New Savings Account created using source account with $0.00 balance
- **Project:** ParaBank QA (PB)
- **Issue Type:** Bug
- **Status:** Open
- **Priority:** Medium
- **Severity:** Medium
- **Component:** Account Balance / Open Account
- **Reporter:** QA Test Engineer
- **Environment:** Web App (`/parabank/openaccount.htm`)
- **Steps to Reproduce:**
  1. Select 'Open New Account' from side menu.
  2. Select Account Type: `SAVINGS`.
  3. Select a source account that currently holds a `$0.00` balance.
  4. Click 'OPEN NEW ACCOUNT'.
- **Expected Result:** System rejects account opening or requires minimum initial deposit transfer.
- **Actual Result:** Account created successfully with $0.00 opening balance.
- **Impact:** Violates minimum opening balance business rule for high-yield savings accounts.

---

### Defect 6: BUG-PB-006
- **Issue Key:** `BUG-PB-006`
- **Summary:** User account not locked after 5 consecutive failed login attempts
- **Project:** ParaBank QA (PB)
- **Issue Type:** Bug
- **Status:** Open
- **Priority:** Medium
- **Severity:** Medium
- **Component:** Invalid Login & Security
- **Reporter:** Security QA Specialist
- **Environment:** Web App (`/parabank/index.htm`)
- **Steps to Reproduce:**
  1. Enter valid username `john`.
  2. Enter incorrect password `WrongPassword1`.
  3. Click 'Log In' 5 consecutive times.
- **Expected Result:** Account is locked out for 15 minutes; message displayed: "Account locked due to multiple failed login attempts."
- **Actual Result:** User can attempt unlimited failed logins without account lockout or CAPTCHA challenge.
- **Impact:** Vulnerable to brute-force credential stuffing attacks.
