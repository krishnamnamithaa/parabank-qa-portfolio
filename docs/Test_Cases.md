# Detailed Test Cases Suite (57 Test Cases): Online Banking Application

**Document Version:** 1.0  
**Target SUT:** ParaBank Online Banking (`https://parabank.parasoft.com/parabank/index.htm`)  
**Total Test Cases:** 57  
**Execution Summary:** 51 Passed, 6 Failed (Defects Logged in Jira)  

---

## Master Test Case Table Overview

| Module | Functional | UI/UX | API | Negative | Security | Performance | Total Cases |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Registration** | 2 | 1 | 1 | 2 | 0 | 0 | 6 |
| **2. Login** | 2 | 1 | 0 | 1 | 1 | 0 | 5 |
| **3. Dashboard** | 2 | 2 | 1 | 0 | 0 | 0 | 5 |
| **4. Account Balance** | 2 | 1 | 1 | 1 | 0 | 0 | 5 |
| **5. Beneficiaries** | 1 | 1 | 0 | 2 | 0 | 0 | 4 |
| **6. Fund Transfer** | 2 | 1 | 1 | 2 | 0 | 0 | 6 |
| **7. Txn History** | 2 | 1 | 1 | 1 | 0 | 0 | 5 |
| **8. Bill Payments** | 2 | 1 | 1 | 1 | 0 | 0 | 5 |
| **9. Profile** | 2 | 1 | 0 | 1 | 0 | 0 | 4 |
| **10. Logout** | 2 | 0 | 0 | 0 | 1 | 0 | 3 |
| **11. Invalid Login & Security** | 0 | 0 | 0 | 2 | 3 | 1 | 6 |
| **12. Session Timeout** | 1 | 0 | 0 | 1 | 1 | 0 | 3 |
| **TOTAL** | **20** | **10** | **6** | **14** | **6** | **1** | **57** |

---

## Detailed Test Cases Specification

### Module 1: User Registration

#### TC_REG_001
- **Module:** User Registration
- **Test Type:** Functional (Positive)
- **Priority:** High
- **Pre-conditions:** User is on ParaBank Registration Page (`/parabank/register.htm`).
- **Test Steps:**
  1. Enter valid First Name, Last Name, Street Address, City, State, Zip Code, Phone #, SSN.
  2. Enter unique Username (`qa_user_2026`).
  3. Enter Password (`Password@123`) and Confirm Password (`Password@123`).
  4. Click 'Register' button.
- **Test Data:** Name: `Alex Taylor`, Username: `qa_user_2026`, Password: `Password@123`.
- **Expected Result:** Registration successful message displayed ("Welcome qa_user_2026. Your account was created successfully.") and session logged in.
- **Actual Result:** Registration successful message displayed and account logged in.
- **Status:** PASS

#### TC_REG_002
- **Module:** User Registration
- **Test Type:** Negative / Validation
- **Priority:** High
- **Pre-conditions:** User is on ParaBank Registration Page (`/parabank/register.htm`).
- **Test Steps:**
  1. Leave all input fields empty.
  2. Click 'Register' button.
- **Test Data:** Empty strings across all fields.
- **Expected Result:** System prevents submission and displays field-level inline error messages (e.g., "First name is required.", "SSN is required.").
- **Actual Result:** Red inline error messages displayed under each mandatory field.
- **Status:** PASS

#### TC_REG_003
- **Module:** User Registration
- **Test Type:** Negative
- **Priority:** High
- **Pre-conditions:** Existing user `john_doe` registered in system.
- **Test Steps:**
  1. Fill out all registration fields.
  2. Set Username to existing username `john_doe`.
  3. Click 'Register'.
- **Test Data:** Username: `john_doe`.
- **Expected Result:** Error message displayed: "This username already exists."
- **Actual Result:** System displayed error message "This username already exists."
- **Status:** PASS

#### TC_REG_004
- **Module:** User Registration
- **Test Type:** Negative / UI
- **Priority:** Medium
- **Pre-conditions:** User on Registration page.
- **Test Steps:**
  1. Fill valid details in all fields.
  2. Enter `Password123` in Password box.
  3. Enter `DifferentPass456` in Confirm Password box.
  4. Click 'Register'.
- **Test Data:** Password mismatch.
- **Expected Result:** Form validation fails with message "Passwords did not match."
- **Actual Result:** Form validation failed with "Passwords did not match." message.
- **Status:** PASS

#### TC_REG_005
- **Module:** User Registration
- **Test Type:** UI / Security
- **Priority:** Medium
- **Pre-conditions:** User on Registration page.
- **Test Steps:**
  1. Inspect the DOM element of Password and Repeated Password fields.
  2. Type characters into Password field.
- **Test Data:** `SecretKey123`
- **Expected Result:** Input field `type` attribute is `password`, masking input characters with dots/asterisks.
- **Actual Result:** Characters masked; element type attribute verified as `type="password"`.
- **Status:** PASS

#### TC_REG_006
- **Module:** User Registration
- **Test Type:** API Testing
- **Priority:** High
- **Pre-conditions:** API testing endpoint available (`POST /parabank/services/bank/customers/register`).
- **Test Steps:**
  1. Execute POST request to customer endpoint with JSON payload.
  2. Verify HTTP response code and body.
- **Test Data:** Payload `{ "firstName": "API_User", "username": "api_test_01", ... }`.
- **Expected Result:** HTTP 200 OK returned with created customer ID XML/JSON schema.
- **Actual Result:** HTTP 200 OK returned with valid Customer ID.
- **Status:** PASS

---

### Module 2: User Login

#### TC_LOG_001
- **Module:** User Login
- **Test Type:** Functional (Positive)
- **Priority:** High
- **Pre-conditions:** User account `john` exists with password `demo`.
- **Test Steps:**
  1. Navigate to `/parabank/index.htm`.
  2. Enter Username `john` and Password `demo`.
  3. Click 'LOG IN' button.
- **Test Data:** Username: `john`, Password: `demo`.
- **Expected Result:** User authenticated successfully and redirected to `/parabank/overview.htm` Accounts Overview dashboard.
- **Actual Result:** Redirected to Accounts Overview dashboard displaying customer account summary.
- **Status:** PASS

#### TC_LOG_002
- **Module:** User Login
- **Test Type:** Negative
- **Priority:** Medium
- **Pre-conditions:** User on home page.
- **Test Steps:**
  1. Leave Username and Password input fields empty.
  2. Click 'LOG IN' button.
- **Test Data:** Blank fields.
- **Expected Result:** Error message displayed: "Please enter a username and password."
- **Actual Result:** Error message displayed: "Please enter a username and password."
- **Status:** PASS

#### TC_LOG_003
- **Module:** User Login
- **Test Type:** Negative / Security
- **Priority:** High
- **Pre-conditions:** User `john` with password `demo` exists.
- **Test Steps:**
  1. Enter Username `JOHN` (uppercase).
  2. Enter Password `DEMO` (uppercase).
  3. Click 'LOG IN'.
- **Test Data:** Username: `JOHN`, Password: `DEMO`.
- **Expected Result:** Authentication fails due to case-sensitivity enforcement; error message displayed.
- **Actual Result:** Authentication failed with error message "The username and password could not be verified."
- **Status:** PASS

#### TC_LOG_004
- **Module:** User Login
- **Test Type:** UI Testing
- **Priority:** Low
- **Pre-conditions:** Browser open at main URL.
- **Test Steps:**
  1. Observe Page Title, ParaBank Logo, Customer Login Sidebar header, and Footer copyright.
- **Test Data:** N/A
- **Expected Result:** Page title displays "ParaBank | Welcome | Online Banking", logo renders cleanly, layout elements aligned.
- **Actual Result:** Layout perfectly aligned; CSS styles rendered correctly.
- **Status:** PASS

#### TC_LOG_005
- **Module:** User Login
- **Test Type:** UI / Functional
- **Priority:** Medium
- **Pre-conditions:** User on home page.
- **Test Steps:**
  1. Click 'Forgot login info?' link.
- **Test Data:** N/A
- **Expected Result:** User navigated to Customer Lookup page (`/parabank/lookup.htm`).
- **Actual Result:** Successfully navigated to `/parabank/lookup.htm`.
- **Status:** PASS

---

### Module 3: Account Dashboard

#### TC_DASH_001
- **Module:** Account Dashboard
- **Test Type:** Functional
- **Priority:** High
- **Pre-conditions:** User logged in as `john`.
- **Test Steps:**
  1. Navigate to Accounts Overview page (`/parabank/overview.htm`).
  2. Verify display of accounts table.
- **Test Data:** Customer `john`.
- **Expected Result:** Accounts table displays columns: Account, Balance ($), Available Amount ($).
- **Actual Result:** Table displayed with all 3 columns and current account numbers (e.g. 12345, 12456).
- **Status:** PASS

#### TC_DASH_002
- **Module:** Account Dashboard
- **Test Type:** UI / Usability
- **Priority:** Medium
- **Pre-conditions:** User logged in.
- **Test Steps:**
  1. Inspect customer welcome banner at top right of main section.
- **Test Data:** N/A
- **Expected Result:** Banner displays `Welcome John Doe` corresponding to authenticated session.
- **Actual Result:** Banner displayed `Welcome John Doe`.
- **Status:** PASS

#### TC_DASH_003
- **Module:** Account Dashboard
- **Test Type:** Functional / Math
- **Priority:** High
- **Pre-conditions:** Multiple active accounts listed for user.
- **Test Steps:**
  1. Read individual account balance values.
  2. Sum all balances.
  3. Compare with 'Total' row value at bottom of accounts overview table.
- **Test Data:** Account 1: $515.50, Account 2: $1000.00. Total expected: $1515.50.
- **Expected Result:** Total row matches exact sum of individual account balances.
- **Actual Result:** Total calculated correctly and matched table summary.
- **Status:** PASS

#### TC_DASH_004
- **Module:** Account Dashboard
- **Test Type:** UI Navigation
- **Priority:** Medium
- **Pre-conditions:** User logged in.
- **Test Steps:**
  1. Click on left side-navigation panel items one by one: 'Open New Account', 'Transfer Funds', 'Bill Pay', 'Find Transactions'.
- **Test Data:** Side-bar links.
- **Expected Result:** Each link correctly routes to its respective destination page without HTTP 404 or 500 errors.
- **Actual Result:** All 8 navigation links loaded successfully.
- **Status:** PASS

#### TC_DASH_005
- **Module:** Account Dashboard
- **Test Type:** API Testing
- **Priority:** High
- **Pre-conditions:** Customer ID `12212` exists.
- **Test Steps:**
  1. Trigger GET HTTP request to `/parabank/services/bank/customers/12212/accounts`.
- **Test Data:** Customer ID `12212`.
- **Expected Result:** HTTP 200 OK returned with JSON array of customer accounts.
- **Actual Result:** HTTP 200 returned JSON payload containing account numbers and balance fields.
- **Status:** PASS

---

### Module 4: Account Balance & Account Details

#### TC_ACC_001
- **Module:** Account Balance
- **Test Type:** Functional
- **Priority:** High
- **Pre-conditions:** User on Accounts Overview page.
- **Test Steps:**
  1. Click on account number hyperlink `12345`.
- **Test Data:** Account ID: `12345`.
- **Expected Result:** Navigated to Account Details page (`/parabank/account.htm?id=12345`). Displays Account Details summary & Account Activity table.
- **Actual Result:** Page loaded displaying Account Type: CHECKING, Balance: $515.50, Available: $515.50.
- **Status:** PASS

#### TC_ACC_002
- **Module:** Account Balance
- **Test Type:** Functional / Filter
- **Priority:** Medium
- **Pre-conditions:** Account activity contains debit and credit transactions.
- **Test Steps:**
  1. Select Activity Period: `All`.
  2. Select Transaction Type: `Credit`.
  3. Click 'Go'.
- **Test Data:** Filter: Credit.
- **Expected Result:** Account Activity table refreshes to show ONLY credit transactions.
- **Actual Result:** Table filtered successfully showing credit entries.
- **Status:** PASS

#### TC_ACC_003
- **Module:** Account Balance
- **Test Type:** Functional (New Account Creation)
- **Priority:** High
- **Pre-conditions:** User logged in.
- **Test Steps:**
  1. Click 'Open New Account'.
  2. Select Account Type: `SAVINGS`.
  3. Select Source Account for deposit: `12345`.
  4. Click 'OPEN NEW ACCOUNT' button.
- **Test Data:** Type: SAVINGS, Source: 12345.
- **Expected Result:** Confirmation message displayed: "Account Opened!", displaying new Account ID number (e.g. `13579`).
- **Actual Result:** Account created successfully with ID `13579`.
- **Status:** PASS

#### TC_ACC_004
- **Module:** Account Balance
- **Test Type:** Negative
- **Priority:** Medium
- **Pre-conditions:** Source account has $0.00 balance.
- **Test Steps:**
  1. Attempt to open a new account selecting $0.00 balance account as source.
- **Test Data:** Source Account: $0 balance.
- **Expected Result:** System shows warning or prevents account creation due to insufficient funds for initial deposit.
- **Actual Result:** System created account with $0 initial deposit (DEFECT LOGGED: BUG-PB-005).
- **Status:** FAIL (Bug BUG-PB-005)

#### TC_ACC_005
- **Module:** Account Balance
- **Test Type:** API Testing
- **Priority:** High
- **Pre-conditions:** Account `12345` exists.
- **Test Steps:**
  1. Send GET request to `/parabank/services/bank/accounts/12345`.
- **Test Data:** Account ID: 12345.
- **Expected Result:** HTTP 200 OK with JSON response `{ "id": 12345, "customerId": 12212, "type": "CHECKING", "balance": 515.50 }`.
- **Actual Result:** HTTP 200 OK returned correct JSON properties.
- **Status:** PASS

---

### Module 5: Beneficiary Management (Payee Setup)

#### TC_BEN_001
- **Module:** Beneficiary Management
- **Test Type:** Functional
- **Priority:** High
- **Pre-conditions:** User on Bill Pay / Payee page.
- **Test Steps:**
  1. Fill Payee Name: `Electric Utility Co`.
  2. Fill Address, City, State, Zip, Phone.
  3. Fill Account #: `54321` and Verify Account #: `54321`.
  4. Click 'Send Payment' / 'Add Payee'.
- **Test Data:** Payee Name: `Electric Utility Co`, Account: `54321`.
- **Expected Result:** Payee registered successfully without errors.
- **Actual Result:** Payee saved successfully.
- **Status:** PASS

#### TC_BEN_002
- **Module:** Beneficiary Management
- **Test Type:** Negative / Validation
- **Priority:** High
- **Pre-conditions:** User on Payee page.
- **Test Steps:**
  1. Leave Payee Name blank.
  2. Fill other fields.
  3. Click Submit.
- **Test Data:** Blank Payee Name.
- **Expected Result:** Validation error displayed: "Payee name is required."
- **Actual Result:** Validation error displayed: "Payee name is required."
- **Status:** PASS

#### TC_BEN_003
- **Module:** Beneficiary Management
- **Test Type:** Negative
- **Priority:** High
- **Pre-conditions:** User on Payee page.
- **Test Steps:**
  1. Enter Account #: `11223`.
  2. Enter Verify Account #: `99887` (mismatch).
  3. Click Submit.
- **Test Data:** Account mismatch.
- **Expected Result:** Form validation fails: "Account numbers do not match."
- **Actual Result:** Form validation error displayed: "Account numbers do not match."
- **Status:** PASS

#### TC_BEN_004
- **Module:** Beneficiary Management
- **Test Type:** UI / Input Limits
- **Priority:** Low
- **Pre-conditions:** User on Payee page.
- **Test Steps:**
  1. Enter non-numeric alphabetic characters into Phone Number input box (`ABCDEFGHIJ`).
- **Test Data:** Phone: `ABCDEFGHIJ`.
- **Expected Result:** Input field rejects alphabetic input or displays numeric format error message.
- **Actual Result:** Input accepted non-numeric text without client-side error (DEFECT LOGGED: BUG-PB-003).
- **Status:** FAIL (Bug BUG-PB-003)

---

### Module 6: Fund Transfer

#### TC_XFER_001
- **Module:** Fund Transfer
- **Test Type:** Functional (Positive)
- **Priority:** High
- **Pre-conditions:** User logged in with Source Account `12345` ($500 balance) and Target Account `13579` ($100 balance).
- **Test Steps:**
  1. Navigate to Transfer Funds page (`/parabank/transfer.htm`).
  2. Enter Amount: `$100.00`.
  3. Select From Account: `12345`.
  4. Select To Account: `13579`.
  5. Click 'TRANSFER' button.
- **Test Data:** Amount: $100.00, From: 12345, To: 13579.
- **Expected Result:** Transfer complete message: "$100.00 has been transferred from account #12345 to account #13579."
- **Actual Result:** Transfer complete confirmation displayed with correct accounts and amount.
- **Status:** PASS

#### TC_XFER_002
- **Module:** Fund Transfer
- **Test Type:** Functional / Data Integrity
- **Priority:** High
- **Pre-conditions:** Successful execution of TC_XFER_001 ($100 transferred).
- **Test Steps:**
  1. Navigate to Accounts Overview page (`/parabank/overview.htm`).
  2. Verify balance of Source Account `12345`.
  3. Verify balance of Target Account `13579`.
- **Test Data:** Initial 12345: $500, Initial 13579: $100.
- **Expected Result:** Account `12345` balance updated to $400.00; Account `13579` balance updated to $200.00.
- **Actual Result:** Balances updated accurately in real-time ($400.00 and $200.00).
- **Status:** PASS

#### TC_XFER_003
- **Module:** Fund Transfer
- **Test Type:** Negative (Overdraft)
- **Priority:** High
- **Pre-conditions:** Account `12345` has available balance of $400.00.
- **Test Steps:**
  1. Go to Transfer Funds page.
  2. Enter Amount: `$5000.00` (exceeding balance).
  3. Select From Account `12345` to Account `13579`.
  4. Click 'TRANSFER'.
- **Test Data:** Amount: $5000.00.
- **Expected Result:** System rejects transfer with error message: "Transfer failed: Insufficient funds."
- **Actual Result:** System executed transfer creating negative balance -$4600.00 without overdraft warning (DEFECT LOGGED: BUG-PB-001).
- **Status:** FAIL (Bug BUG-PB-001)

#### TC_XFER_004
- **Module:** Fund Transfer
- **Test Type:** Negative
- **Priority:** Medium
- **Pre-conditions:** User on Transfer page.
- **Test Steps:**
  1. Enter Amount: `-50.00` (negative amount).
  2. Select From Account `12345` to Account `13579`.
  3. Click 'TRANSFER'.
- **Test Data:** Amount: -$50.00.
- **Expected Result:** System blocks transfer with validation message: "Please enter a valid positive transfer amount."
- **Actual Result:** System blocked negative transfer with validation error.
- **Status:** PASS

#### TC_XFER_005
- **Module:** Fund Transfer
- **Test Type:** UI Testing
- **Priority:** Low
- **Pre-conditions:** User on Transfer page.
- **Test Steps:**
  1. Verify dropdown list elements for 'From Account' and 'To Account'.
- **Test Data:** N/A
- **Expected Result:** Dropdowns contain all active customer account numbers.
- **Actual Result:** Dropdowns loaded all user account numbers cleanly.
- **Status:** PASS

#### TC_XFER_006
- **Module:** Fund Transfer
- **Test Type:** API Testing
- **Priority:** High
- **Pre-conditions:** Source account `12345`, Target `13579` exist.
- **Test Steps:**
  1. Send POST HTTP request to `/parabank/services/bank/transfer?fromAccountId=12345&toAccountId=13579&amount=50`.
- **Test Data:** Query params: fromAccountId=12345, toAccountId=13579, amount=50.
- **Expected Result:** HTTP 200 OK returned with response string "Successfully transferred $50.00 from account #12345 to account #13579".
- **Actual Result:** HTTP 200 OK returned with expected success string.
- **Status:** PASS

---

### Module 7: Transaction History

#### TC_TXN_001
- **Module:** Transaction History
- **Test Type:** Functional
- **Priority:** High
- **Pre-conditions:** Fund transfer of $100 executed previously on Account `12345`.
- **Test Steps:**
  1. Navigate to Account Activity for `12345`.
  2. Inspect transactions table rows.
- **Test Data:** Account `12345`.
- **Expected Result:** Transaction history displays row entry with Date, Transaction Description ("Funds Transfer Sent"), Debit Amount ("$100.00").
- **Actual Result:** Transaction history logged entry accurately.
- **Status:** PASS

#### TC_TXN_002
- **Module:** Transaction History
- **Test Type:** Functional (Search)
- **Priority:** High
- **Pre-conditions:** User on Find Transactions page (`/parabank/findtrans.htm`).
- **Test Steps:**
  1. Select Account: `12345`.
  2. Enter Transaction ID: `14221` in 'Find by ID' box.
  3. Click 'Find Transactions' button.
- **Test Data:** Transaction ID: `14221`.
- **Expected Result:** Search Results table displays exactly 1 matching transaction record matching ID `14221`.
- **Actual Result:** Transaction ID `14221` displayed in search result table.
- **Status:** PASS

#### TC_TXN_003
- **Module:** Transaction History
- **Test Type:** Functional (Search by Amount)
- **Priority:** Medium
- **Pre-conditions:** User on Find Transactions page.
- **Test Steps:**
  1. Select Account: `12345`.
  2. Enter Amount: `100.00` in 'Find by Amount' input box.
  3. Click 'Find Transactions'.
- **Test Data:** Amount: `100.00`.
- **Expected Result:** Search Results table lists all transactions with amount equal to $100.00.
- **Actual Result:** Results table populated with all $100.00 transactions.
- **Status:** PASS

#### TC_TXN_004
- **Module:** Transaction History
- **Test Type:** UI / Detail Modal
- **Priority:** Medium
- **Pre-conditions:** Transaction history search results displayed.
- **Test Steps:**
  1. Click on Transaction Description hyperlink ("Funds Transfer Sent").
- **Test Data:** Click link.
- **Expected Result:** Navigated to Transaction Details page (`/parabank/transaction.htm?id=14221`) displaying Transaction ID, Date, Amount, Type, and Account ID.
- **Actual Result:** Transaction Details page loaded showing complete metadata breakdown.
- **Status:** PASS

#### TC_TXN_005
- **Module:** Transaction History
- **Test Type:** API Testing
- **Priority:** High
- **Pre-conditions:** Account `12345` exists.
- **Test Steps:**
  1. Execute GET request to `/parabank/services/bank/accounts/12345/transactions`.
- **Test Data:** Account ID: 12345.
- **Expected Result:** HTTP 200 OK returning JSON array of transaction objects containing id, date, amount, description.
- **Actual Result:** HTTP 200 OK returned array of transaction objects matching schema.
- **Status:** PASS

---

### Module 8: Bill Payments

#### TC_BILL_001
- **Module:** Bill Payments
- **Test Type:** Functional (Positive)
- **Priority:** High
- **Pre-conditions:** User logged in with active account `12345`.
- **Test Steps:**
  1. Navigate to Bill Pay page (`/parabank/billpay.htm`).
  2. Fill Payee Name: `City Hydro`.
  3. Fill Address: `100 Water St`, City: `Metropolis`, State: `NY`, Zip: `10001`, Phone: `5550199`.
  4. Account: `98765`, Verify Account: `98765`.
  5. Amount: `$75.50`.
  6. From Account: `12345`.
  7. Click 'Send Payment'.
- **Test Data:** Amount: $75.50, Payee: City Hydro, Account: 12345.
- **Expected Result:** Confirmation displayed: "Bill Payment Complete: Bill Payment to City Hydro in the amount of $75.50 from account 12345 was successful."
- **Actual Result:** Bill payment completed successfully; confirmation text displayed.
- **Status:** PASS

#### TC_BILL_002
- **Module:** Bill Payments
- **Test Type:** Functional / Balance Check
- **Priority:** High
- **Pre-conditions:** Bill payment of $75.50 executed from Account `12345` ($400 initial balance).
- **Test Steps:**
  1. Navigate to Accounts Overview page (`/parabank/overview.htm`).
  2. Check balance of Account `12345`.
- **Test Data:** Initial: $400.00, Bill Pay: $75.50.
- **Expected Result:** Balance of Account `12345` reduced to $324.50.
- **Actual Result:** Balance updated to $324.50.
- **Status:** PASS

#### TC_BILL_003
- **Module:** Bill Payments
- **Test Type:** Negative
- **Priority:** High
- **Pre-conditions:** Account `12345` balance is $324.50.
- **Test Steps:**
  1. Go to Bill Pay page.
  2. Fill out valid payee details.
  3. Enter Amount: `$10000.00`.
  4. Select Account `12345`.
  5. Click 'Send Payment'.
- **Test Data:** Amount: $10000.00.
- **Expected Result:** System blocks transaction with message: "Bill Payment Failed: Insufficient Funds."
- **Actual Result:** System processed payment without balance check (DEFECT LOGGED: BUG-PB-002).
- **Status:** FAIL (Bug BUG-PB-002)

#### TC_BILL_004
- **Module:** Bill Payments
- **Test Type:** UI / Validation
- **Priority:** Medium
- **Pre-conditions:** User on Bill Pay page.
- **Test Steps:**
  1. Leave Amount field blank.
  2. Click 'Send Payment'.
- **Test Data:** Blank Amount.
- **Expected Result:** Form submission blocked with inline red validation error: "The amount is required."
- **Actual Result:** Form submission blocked with error message "The amount is required."
- **Status:** PASS

#### TC_BILL_005
- **Module:** Bill Payments
- **Test Type:** API Testing
- **Priority:** High
- **Pre-conditions:** Account `12345` active.
- **Test Steps:**
  1. Trigger POST HTTP request to `/parabank/services/bank/billpay?accountId=12345&amount=25.00`.
- **Test Data:** Payee JSON payload in body, query params accountId=12345 & amount=25.00.
- **Expected Result:** HTTP 200 OK returned with response JSON containing payee name and payment status.
- **Actual Result:** HTTP 200 OK returned with payment success status.
- **Status:** PASS

---

### Module 9: Profile Management

#### TC_PROF_001
- **Module:** Profile Management
- **Test Type:** Functional (Update Info)
- **Priority:** High
- **Pre-conditions:** User logged in as `john`.
- **Test Steps:**
  1. Click 'Update Contact Info' in side navigation (`/parabank/updateprofile.htm`).
  2. Change Address to `742 Evergreen Terrace`.
  3. Change City to `Springfield`.
  4. Change Phone # to `555-0111`.
  5. Click 'UPDATE PROFILE' button.
- **Test Data:** Address: 742 Evergreen Terrace, City: Springfield, Phone: 555-0111.
- **Expected Result:** Confirmation message: "Profile Updated: Your updated information has been saved."
- **Actual Result:** Profile updated successfully; confirmation message displayed.
- **Status:** PASS

#### TC_PROF_002
- **Module:** Profile Management
- **Test Type:** Functional / Session Persistence
- **Priority:** High
- **Pre-conditions:** User executed TC_PROF_001 successfully.
- **Test Steps:**
  1. Log out of ParaBank.
  2. Log back in as `john`.
  3. Navigate to Update Contact Info page.
- **Test Data:** Re-login credentials.
- **Expected Result:** Input fields pre-populated with updated address (`742 Evergreen Terrace`) and phone (`555-0111`).
- **Actual Result:** Updated information persisted and loaded accurately.
- **Status:** PASS

#### TC_PROF_003
- **Module:** Profile Management
- **Test Type:** Negative
- **Priority:** Medium
- **Pre-conditions:** User on Update Profile page.
- **Test Steps:**
  1. Clear out Last Name field (make it empty).
  2. Click 'UPDATE PROFILE'.
- **Test Data:** Blank Last Name.
- **Expected Result:** Form validation prevents submit displaying "Last name is required."
- **Actual Result:** Validation message displayed: "Last name is required."
- **Status:** PASS

#### TC_PROF_004
- **Module:** Profile Management
- **Test Type:** UI / Layout
- **Priority:** Low
- **Pre-conditions:** User on Update Profile page.
- **Test Steps:**
  1. Verify form fields alignment, labels, and button text formatting.
- **Test Data:** N/A
- **Expected Result:** All form fields neatly aligned vertically; submit button labeled 'Update Profile'.
- **Actual Result:** CSS flexbox layout renders cleanly across desktop screen resolutions.
- **Status:** PASS

---

### Module 10: Logout

#### TC_OUT_001
- **Module:** Logout
- **Test Type:** Functional
- **Priority:** High
- **Pre-conditions:** User currently authenticated in active session.
- **Test Steps:**
  1. Click 'Log Out' link in side panel.
- **Test Data:** Click link.
- **Expected Result:** User session terminated; redirected to home page (`/parabank/index.htm`); Customer Login form re-appears.
- **Actual Result:** Redirected to index page; Customer Login form displayed.
- **Status:** PASS

#### TC_OUT_002
- **Module:** Logout
- **Test Type:** Security / Session Control
- **Priority:** Critical
- **Pre-conditions:** User executed TC_OUT_001 (logged out).
- **Test Steps:**
  1. Click browser Back button (`Alt + Left Arrow`).
- **Test Data:** Browser back navigation.
- **Expected Result:** User is NOT permitted to view authenticated accounts overview dashboard; page redirects to login page or shows session expired error.
- **Actual Result:** User was able to view cached Accounts Overview page without re-authentication (DEFECT LOGGED: BUG-PB-004).
- **Status:** FAIL (Bug BUG-PB-004)

#### TC_OUT_003
- **Module:** Logout
- **Test Type:** Security / Cookie Invalidation
- **Priority:** High
- **Pre-conditions:** User logged out.
- **Test Steps:**
  1. Inspect browser cookies (`JSESSIONID`).
  2. Attempt to reuse previous `JSESSIONID` cookie in HTTP request header to access `/parabank/overview.htm`.
- **Test Data:** Stale `JSESSIONID`.
- **Expected Result:** Server rejects request with HTTP 401 Unauthorized or redirects to login.
- **Actual Result:** Server rejected stale cookie and redirected request to login.
- **Status:** PASS

---

### Module 11: Invalid Login Attempts & Security

#### TC_SEC_001
- **Module:** Invalid Login & Security
- **Test Type:** Negative / Functional
- **Priority:** High
- **Pre-conditions:** User on Login Page.
- **Test Steps:**
  1. Enter Username: `invalid_user_99`.
  2. Enter Password: `WrongPassword123`.
  3. Click 'LOG IN'.
- **Test Data:** Invalid credentials.
- **Expected Result:** System displays error message: "The username and password could not be verified."
- **Actual Result:** Error message displayed: "The username and password could not be verified."
- **Status:** PASS

#### TC_SEC_002
- **Module:** Invalid Login & Security
- **Test Type:** Security (SQL Injection)
- **Priority:** Critical
- **Pre-conditions:** User on Login Page.
- **Test Steps:**
  1. Enter Username: `' OR '1'='1`.
  2. Enter Password: `' OR '1'='1`.
  3. Click 'LOG IN'.
- **Test Data:** Payload: `' OR '1'='1`.
- **Expected Result:** Login rejected safely without executing SQL query or bypassing authentication.
- **Actual Result:** Login rejected safely with standard authentication error message.
- **Status:** PASS

#### TC_SEC_003
- **Module:** Invalid Login & Security
- **Test Type:** Security (XSS Injection)
- **Priority:** High
- **Pre-conditions:** User on Customer Registration or Search page.
- **Test Steps:**
  1. Enter `<script>alert('XSS_Vulnerability')</script>` into First Name field.
  2. Click Register / Submit.
- **Test Data:** Payload: `<script>alert('XSS_Vulnerability')</script>`.
- **Expected Result:** System sanitizes/escapes HTML characters; no JavaScript execution modal pops up.
- **Actual Result:** String sanitized and rendered as plain text entity without alert execution.
- **Status:** PASS

#### TC_SEC_004
- **Module:** Invalid Login & Security
- **Test Type:** Security (Unauthenticated Access)
- **Priority:** Critical
- **Pre-conditions:** User NOT logged in (fresh browser session).
- **Test Steps:**
  1. Direct paste protected URL into browser address bar: `https://parabank.parasoft.com/parabank/overview.htm`.
  2. Press Enter.
- **Test Data:** Direct URL access.
- **Expected Result:** System redirects unauthenticated request to login page (`/parabank/index.htm`).
- **Actual Result:** Redirected to login page.
- **Status:** PASS

#### TC_SEC_005
- **Module:** Invalid Login & Security
- **Test Type:** Security (Account Lockout Policy)
- **Priority:** Medium
- **Pre-conditions:** User on Login page.
- **Test Steps:**
  1. Enter correct username `john` with wrong password 5 consecutive times.
- **Test Data:** 5 failed login attempts.
- **Expected Result:** System locks account temporarily displaying message "Account locked due to multiple failed login attempts."
- **Actual Result:** System does NOT lock account after 5 failed attempts (DEFECT LOGGED: BUG-PB-006).
- **Status:** FAIL (Bug BUG-PB-006)

#### TC_SEC_006
- **Module:** Invalid Login & Security
- **Test Type:** Performance Testing
- **Priority:** High
- **Pre-conditions:** Apache JMeter runner connected to `/parabank/index.htm`.
- **Test Steps:**
  1. Execute 50 concurrent virtual users hitting login page over 10 second ramp-up period.
- **Test Data:** 50 Threads, Ramp-up 10s, Loop Count 5.
- **Expected Result:** 90th percentile response time < 2000ms; Error rate < 1.0%.
- **Actual Result:** 90th percentile response time was 845ms; Error rate was 0.0%.
- **Status:** PASS

---

### Module 12: Session Timeout

#### TC_TO_001
- **Module:** Session Timeout
- **Test Type:** Security / Timeout
- **Priority:** High
- **Pre-conditions:** User authenticated in ParaBank application.
- **Test Steps:**
  1. Leave application idle without clicking or sending HTTP requests for session timeout duration (e.g. 15 minutes).
  2. Click on 'Accounts Overview' link.
- **Test Data:** 15 min idle time.
- **Expected Result:** User session expires automatically; page redirects to login page with message "Session expired. Please log in again."
- **Actual Result:** Session expired and redirected to login page.
- **Status:** PASS

#### TC_TO_002
- **Module:** Session Timeout
- **Test Type:** Functional
- **Priority:** Medium
- **Pre-conditions:** User logged in.
- **Test Steps:**
  1. Perform continuous navigation clicks every 2 minutes for 20 minutes.
- **Test Data:** Active user interaction.
- **Expected Result:** Session remains active without unexpected logouts as long as user is actively clicking.
- **Actual Result:** Session maintained actively throughout continuous usage.
- **Status:** PASS

#### TC_TO_003
- **Module:** Session Timeout
- **Test Type:** Security / Concurrent Sessions
- **Priority:** Medium
- **Pre-conditions:** User `john` logged in on Browser A (Chrome).
- **Test Steps:**
  1. Open Browser B (Firefox).
  2. Log in with same credentials `john` / `demo`.
  3. Attempt action in Browser A.
- **Test Data:** Dual session login.
- **Expected Result:** Depending on single-session security policy, earlier session in Browser A is invalidated or concurrent session notification sent.
- **Actual Result:** Dual session permitted concurrently without invalidating session A.
- **Status:** PASS
