# Selenium IDE UI Automation Execution Guide

**File Name:** `ParaBank_Online_Banking_Tests.side`  
**Tool Required:** Selenium IDE (Chrome / Firefox Extension or Command Line Runner `selenium-side-runner`)  

---

## 1. Overview

The Selenium IDE test suite contains automated record-and-playback test cases for end-to-end user workflows on the **ParaBank Online Banking Application** (`https://parabank.parasoft.com`).

### Automated Test Cases Included:
1. `TC_REG_001_User_Registration_Success`: Customer registration form submission & validation.
2. `TC_LOG_001_User_Login_Success`: Customer authentication and dashboard redirect.
3. `TC_XFER_001_Fund_Transfer_Execution`: Internal account transfer between checking and savings.
4. `TC_BILL_001_Bill_Payment_Execution`: Utility bill payment workflow execution.
5. `TC_SEC_001_Invalid_Login_Validation`: Negative authentication test with assertions.
6. `TC_OUT_001_User_Logout_Execution`: Secure session termination verification.

---

## 2. How to Run in Browser (UI Extension)

1. Open Google Chrome or Mozilla Firefox.
2. Install the **Selenium IDE** browser extension from Chrome Web Store or Firefox Add-ons.
3. Open the Selenium IDE extension window.
4. Click **Open an existing project**.
5. Select the project file: `automation/selenium_ide/ParaBank_Online_Banking_Tests.side`.
6. Ensure the **Base URL** is set to `https://parabank.parasoft.com`.
7. Click **Run all tests** (Play button with double arrows) or select a specific test and click **Run current test**.
8. Observe live playback in browser and inspect green pass checkmarks in the Selenium IDE execution log console.

---

## 3. How to Run via Command Line (`selenium-side-runner`)

To integrate into CI/CD pipelines or headless browser environments:

```bash
# 1. Install Node.js & selenium-side-runner globally
npm install -g selenium-side-runner chromedriver

# 2. Execute the .side project in headless Chrome
selenium-side-runner automation/selenium_ide/ParaBank_Online_Banking_Tests.side

# 3. Run in parallel across 4 threads
selenium-side-runner -w 4 automation/selenium_ide/ParaBank_Online_Banking_Tests.side
```

---

## 4. Key Assertions Used

- `assertText`: Verifies exact message match (e.g. `Transfer Complete!`, `Your account was created successfully.`).
- `assertElementPresent`: Confirms rendering of critical UI components (dashboard widgets, error banners).
- `type`: Simulates keyboard keystrokes into form inputs.
- `click`: Triggers DOM click events on buttons and hyperlinks.
