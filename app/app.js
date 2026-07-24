// ApexBank Master JavaScript Engine & State Manager

const state = {
  theme: "dark",
  isAuthenticated: true, // Default logged-in demo state
  currentUser: {
    fullName: "John Doe",
    email: "demo@apexbank.com",
    mobile: "+1 (555) 019-2834",
    dob: "1992-05-14",
    address: "742 Evergreen Terrace, Springfield",
    avatar: "JD"
  },
  accounts: [
    { id: 1357, number: "•••• 1357", type: "Savings Account", balance: 18400.00, available: 18400.00, isPrimary: false },
    { id: 1234, number: "•••• 1234", type: "Current Account", balance: 6450.00, available: 6450.00, isPrimary: true },
    { id: 8842, number: "•••• 8842", type: "Credit Card Account", balance: 1250.00, available: 8750.00, limit: 10000.00 }
  ],
  beneficiaries: [
    { id: "B1", name: "Alice Smith", bank: "Chase Bank", accountNum: "9876543210", limit: 5000 },
    { id: "B2", name: "Robert Johnson", bank: "Bank of America", accountNum: "5432167890", limit: 10000 },
    { id: "B3", name: "Elena Rostova", bank: "Wells Fargo", accountNum: "1122334455", limit: 2500 },
    { id: "B4", name: "City Hydro Electric", bank: "ApexBank Utility", accountNum: "10984523", limit: 1500 }
  ],
  transactions: [
    { id: "TXN984101", date: getFormattedDateTime(-1), desc: "Salary Deposit - Apex Corp", type: "Credit", amount: 4500.00, status: "Success" },
    { id: "TXN984102", date: getFormattedDateTime(-2), desc: "Transfer to Alice Smith", type: "Debit", amount: 250.00, status: "Success" },
    { id: "TXN984103", date: getFormattedDateTime(-3), desc: "Electricity Bill Payment", type: "Debit", amount: 85.50, status: "Success" },
    { id: "TXN984104", date: getFormattedDateTime(-4), desc: "Online Merchant - Amazon", type: "Debit", amount: 142.20, status: "Success" },
    { id: "TXN984105", date: getFormattedDateTime(-5), desc: "Mobile Recharge - Verizon", type: "Debit", amount: 45.00, status: "Success" }
  ],
  cardControls: {
    isFrozen: false,
    cvvRevealed: false,
    dailyLimit: 5000,
    cardTxns: [
      { date: "Jul 22", merchant: "Starbucks Coffee", amount: 6.75 },
      { date: "Jul 21", merchant: "Uber Trip", amount: 24.50 },
      { date: "Jul 20", merchant: "Apple Store Online", amount: 129.00 }
    ]
  },
  billers: {
    "Electricity": ["City Hydro Electric", "National Power Co", "Metropolis Energy"],
    "Mobile Recharge": ["Verizon Wireless", "AT&T Mobile", "T-Mobile"],
    "Internet Broadband": ["Comcast Xfinity", "Spectrum Internet", "Google Fiber"],
    "Water Supply": ["Metropolis Water Works", "County Water Utility"],
    "Credit Card Bill": ["Apex Platinum Credit", "Chase Sapphire", "Amex Gold"]
  }
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  renderAllViews();
  switchView('view-dashboard');
});

// Helper Date Format
function getFormattedDateTime(daysOffset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().replace('T', ' ').substring(0, 16);
}

// -------------------------------------------------------------
// NAVIGATION & ROUTING
// -------------------------------------------------------------
function switchView(viewId) {
  // Authentication Guard
  if (!state.isAuthenticated && viewId !== 'view-landing' && viewId !== 'view-login' && viewId !== 'view-register') {
    showToast("Please sign in to access digital banking services.", "error");
    viewId = 'view-login';
  }

  document.querySelectorAll('.page-view').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));

  const targetPage = document.getElementById(viewId);
  if (targetPage) targetPage.classList.remove('hidden');

  const activeLink = document.querySelector(`.sidebar-link[data-view="${viewId}"]`);
  if (activeLink) activeLink.classList.add('active');

  // View-Specific Refreshes
  if (viewId === 'view-dashboard') renderDashboard();
  if (viewId === 'view-accounts') renderMyAccountsView();
  if (viewId === 'view-transfer') populateTransferForm();
  if (viewId === 'view-beneficiaries') renderBeneficiariesGrid();
  if (viewId === 'view-transactions') renderTransactionsView();
  if (viewId === 'view-billpay') selectBillerCategory('Electricity');
  if (viewId === 'view-cards') renderCardsView();
  if (viewId === 'view-profile') populateProfileForms();

  window.scrollTo(0, 0);
  closeMobileSidebar();
}

function navigateToLanding() {
  if (state.isAuthenticated) {
    switchView('view-dashboard');
  } else {
    switchView('view-landing');
  }
}

// Theme Toggle Engine
function toggleTheme() {
  const root = document.documentElement;
  state.theme = state.theme === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", state.theme);
  showToast(`Switched to ${state.theme.toUpperCase()} Theme Mode`, "info");
}

// Toast Engine
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}

// Modal Engine
function showModal(title, bodyHtml) {
  const backdrop = document.getElementById("modalBackdrop");
  const container = document.getElementById("modalContainer");
  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem;">
      <h3 style="font-size:1.4rem; font-weight:800;">${title}</h3>
      <button style="background:none; border:none; color:var(--text-sub); font-size:1.5rem; cursor:pointer;" onclick="closeActiveModal()">×</button>
    </div>
    <div>${bodyHtml}</div>
  `;
  backdrop.classList.remove("hidden");
}

function closeActiveModal(event) {
  if (event && event.target.id !== "modalBackdrop" && event.target.tagName !== "BUTTON") return;
  document.getElementById("modalBackdrop").classList.add("hidden");
}

// Render All Initial Data
function renderAllViews() {
  updateHeaderState();
}

function updateHeaderState() {
  const authSec = document.getElementById("headerAuthSection");
  const guestSec = document.getElementById("headerGuestSection");
  const sidebar = document.getElementById("sidebarNav");

  if (state.isAuthenticated) {
    authSec.classList.remove("hidden");
    guestSec.classList.add("hidden");
    sidebar.classList.remove("hidden");
    document.getElementById("headerUserName").textContent = state.currentUser.fullName;
    document.getElementById("dashUserName").textContent = state.currentUser.fullName;
  } else {
    authSec.classList.add("hidden");
    guestSec.classList.remove("hidden");
    sidebar.classList.add("hidden");
  }
}

// Mobile Navigation Drawer Toggle
function toggleMobileSidebar() {
  document.getElementById("sidebarNav").classList.toggle("mobile-open");
}

function closeMobileSidebar() {
  document.getElementById("sidebarNav").classList.remove("mobile-open");
}

// Password Visiblity Toggle
function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
    btnEl.textContent = "🙈";
  } else {
    input.type = "password";
    btnEl.textContent = "👁️";
  }
}

// -------------------------------------------------------------
// 1. AUTHENTICATION (LOGIN & REGISTER)
// -------------------------------------------------------------
function handleLoginSubmit(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const pwd = document.getElementById("loginPassword").value.trim();

  const submitBtn = document.getElementById("loginSubmitBtn");
  submitBtn.disabled = true;
  submitBtn.querySelector(".btn-text").textContent = "Authenticating...";

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.querySelector(".btn-text").textContent = "Sign In to Account";

    if (email === "demo@apexbank.com" && pwd === "Password123") {
      state.isAuthenticated = true;
      updateHeaderState();
      showToast("Authentication Successful! Welcome back.", "success");
      switchView("view-dashboard");
    } else {
      showToast("Invalid Credentials: Customer ID / Password mismatch.", "error");
    }
  }, 600);
}

function handleRegisterSubmit(event) {
  event.preventDefault();
  const name = document.getElementById("regFullName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pwd = document.getElementById("regPassword").value.trim();
  const confirmPwd = document.getElementById("regConfirmPassword").value.trim();

  if (pwd !== confirmPwd) {
    showToast("Registration Failed: Passwords do not match.", "error");
    return;
  }

  state.currentUser.fullName = name;
  state.currentUser.email = email;
  state.isAuthenticated = true;
  updateHeaderState();
  showToast(`Welcome ${name}! Your new ApexBank account is active.`, "success");
  switchView("view-dashboard");
}

function confirmLogout() {
  showModal("Confirm Logout", `
    <p style="color:var(--text-sub); margin-bottom:1.5rem;">Are you sure you want to end your current banking session?</p>
    <div style="display:flex; gap:1rem; justify-content:flex-end;">
      <button class="btn btn-outline-sm" onclick="closeActiveModal()">Cancel</button>
      <button class="btn btn-danger-sm" onclick="executeLogout()">Yes, Log Out</button>
    </div>
  `);
}

function executeLogout() {
  state.isAuthenticated = false;
  closeActiveModal();
  updateHeaderState();
  showToast("Logged Out: Session safely terminated.", "info");
  switchView("view-landing");
}

function showForgotPasswordModal() {
  showModal("Forgot Password Assistance", `
    <p style="color:var(--text-sub); margin-bottom:1rem;">Enter your registered Customer ID or Email address to receive a password reset link.</p>
    <input type="text" class="form-input" placeholder="e.g. demo@apexbank.com" style="width:100%; margin-bottom:1.5rem;">
    <button class="btn btn-primary-lg btn-block" onclick="showToast('Password reset link dispatched to your email.', 'info'); closeActiveModal();">Send Reset Link</button>
  `);
}

// -------------------------------------------------------------
// 2. BANKING DASHBOARD
// -------------------------------------------------------------
function renderDashboard() {
  const savings = state.accounts.find(a => a.id === 1357).balance;
  const current = state.accounts.find(a => a.id === 1234).balance;
  const credit = state.accounts.find(a => a.id === 8842).balance;
  const total = savings + current;

  document.getElementById("dashTotalBalance").textContent = `$${total.toLocaleString('en-US', {minimumFractionDigits:2})}`;
  document.getElementById("dashSavingsBalance").textContent = `$${savings.toLocaleString('en-US', {minimumFractionDigits:2})}`;
  document.getElementById("dashCurrentBalance").textContent = `$${current.toLocaleString('en-US', {minimumFractionDigits:2})}`;
  document.getElementById("dashCreditCardBalance").textContent = `$${credit.toLocaleString('en-US', {minimumFractionDigits:2})}`;

  renderBarChart("barChartContainer");
  renderPieChart("pieChartContainer");

  // Populate Recent Txn Table
  const tbody = document.getElementById("dashRecentTxnBody");
  tbody.innerHTML = "";
  state.transactions.slice(0, 4).forEach(t => {
    const tr = document.createElement("tr");
    const isCredit = t.type === "Credit";
    tr.innerHTML = `
      <td>${t.date}</td>
      <td style="font-weight:700;">${t.desc}</td>
      <td><span class="badge badge-info">Transfer</span></td>
      <td><span class="badge ${isCredit ? 'badge-success' : 'badge-danger'}">${t.type}</span></td>
      <td style="font-weight:700; color:${isCredit ? 'var(--teal)' : 'var(--danger)'}">${isCredit ? '+' : '-'}$${t.amount.toFixed(2)}</td>
    `;
    tbody.appendChild(tr);
  });

  // Populate Quick Transfer Select
  const quickSelect = document.getElementById("quickBeneficiarySelect");
  if (quickSelect) {
    quickSelect.innerHTML = "";
    state.beneficiaries.forEach(b => {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = `${b.name} (${b.bank})`;
      quickSelect.appendChild(opt);
    });
  }
}

function handleQuickTransferSubmit(e) {
  e.preventDefault();
  const bId = document.getElementById("quickBeneficiarySelect").value;
  const amt = parseFloat(document.getElementById("quickAmount").value);
  const ben = state.beneficiaries.find(b => b.id === bId);
  const currAcc = state.accounts.find(a => a.id === 1234);

  if (amt > currAcc.balance) {
    showToast(`Transfer Failed: Insufficient funds in Current Account ($${currAcc.balance.toFixed(2)}).`, "error");
    return;
  }

  currAcc.balance -= amt;
  state.transactions.unshift({
    id: `TXN${Math.floor(100000 + Math.random() * 900000)}`,
    date: getFormattedDateTime(0),
    desc: `Quick Transfer to ${ben.name}`,
    type: "Debit",
    amount: amt,
    status: "Success"
  });

  renderDashboard();
  showToast(`Successfully transferred $${amt.toFixed(2)} to ${ben.name}!`, "success");
  document.getElementById("quickAmount").value = "";
}

// -------------------------------------------------------------
// 3. MY ACCOUNTS VIEW
// -------------------------------------------------------------
function renderMyAccountsView() {
  const container = document.getElementById("myAccountsGridContainer");
  container.innerHTML = "";

  state.accounts.forEach(a => {
    const card = document.createElement("div");
    card.className = "acc-card";
    card.innerHTML = `
      <div class="acc-card-header">
        <h3>${a.type}</h3>
        <span class="badge ${a.isPrimary ? 'badge-success' : 'badge-info'}">${a.isPrimary ? 'Primary' : 'Active'}</span>
      </div>
      <div class="acc-number">${a.number}</div>
      <div class="acc-balance">$${a.balance.toLocaleString('en-US', {minimumFractionDigits:2})}</div>
      <div class="acc-available">Available Limit: $${a.available.toLocaleString('en-US', {minimumFractionDigits:2})}</div>
      <div style="margin-top:1.2rem; display:flex; gap:0.5rem;">
        <button class="btn btn-outline-sm" onclick="switchView('view-transfer')">Transfer</button>
        <button class="btn btn-ghost-sm" onclick="showToast('Account Statement Generated', 'info')">Statement</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function showOpenAccountModal() {
  showModal("Open New ApexBank Account", `
    <div class="form-group">
      <label>Select Account Type</label>
      <select id="modalAccType" class="form-select">
        <option value="Savings">High Yield Savings Account (4.15% APY)</option>
        <option value="Fixed">Fixed Deposit Deposit Account</option>
      </select>
    </div>
    <div class="form-group">
      <label>Initial Opening Deposit ($)</label>
      <input type="number" id="modalDeposit" class="form-input" value="500.00">
    </div>
    <button class="btn btn-primary-lg btn-block margin-top-sm" onclick="executeOpenNewAccount()">Confirm Account Creation</button>
  `);
}

function executeOpenNewAccount() {
  const type = document.getElementById("modalAccType").value;
  const dep = parseFloat(document.getElementById("modalDeposit").value);
  const newId = Math.floor(1000 + Math.random() * 9000);

  state.accounts.push({
    id: newId,
    number: `•••• ${newId}`,
    type: `${type} Account`,
    balance: dep,
    available: dep,
    isPrimary: false
  });

  closeActiveModal();
  renderMyAccountsView();
  showToast(`New ${type} Account created successfully with ID #${newId}!`, "success");
}

// -------------------------------------------------------------
// 4. FUND TRANSFER WIZARD
// -------------------------------------------------------------
function populateTransferForm() {
  const fromSelect = document.getElementById("xferFromAccount");
  const benSelect = document.getElementById("xferBeneficiary");

  fromSelect.innerHTML = "";
  state.accounts.forEach(a => {
    const opt = document.createElement("option");
    opt.value = a.id;
    opt.textContent = `${a.type} (${a.number}) - $${a.balance.toFixed(2)}`;
    fromSelect.appendChild(opt);
  });

  benSelect.innerHTML = "<option value=''>-- Select Beneficiary --</option>";
  state.beneficiaries.forEach(b => {
    const opt = document.createElement("option");
    opt.value = b.id;
    opt.textContent = `${b.name} (${b.bank})`;
    benSelect.appendChild(opt);
  });
}

function onBeneficiarySelectChange(selectEl) {
  const bId = selectEl.value;
  const ben = state.beneficiaries.find(b => b.id === bId);
  const accNumInput = document.getElementById("xferAccountNum");
  if (ben) {
    accNumInput.value = ben.accountNum;
  } else {
    accNumInput.value = "";
  }
}

function handleTransferWizardNext(e) {
  e.preventDefault();
  const fromId = parseInt(document.getElementById("xferFromAccount").value);
  const bId = document.getElementById("xferBeneficiary").value;
  const amt = parseFloat(document.getElementById("xferAmount").value);
  const mode = document.getElementById("xferTransferType").value;
  const remarks = document.getElementById("xferRemarks").value || "N/A";

  if (!bId) {
    showToast("Validation Error: Please select a valid beneficiary.", "error");
    return;
  }

  const fromAcc = state.accounts.find(a => a.id === fromId);
  const ben = state.beneficiaries.find(b => b.id === bId);

  // Insufficient Balance Check
  if (amt > fromAcc.balance) {
    showToast(`Insufficient Funds: Source account has $${fromAcc.balance.toFixed(2)} available.`, "error");
    return;
  }

  // Step 2: Show Confirmation Modal
  showModal("Confirm Transfer Details", `
    <div style="font-size:0.95rem; margin-bottom:1.5rem;">
      <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>From Account:</span><strong>${fromAcc.type} (${fromAcc.number})</strong></div>
      <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>Beneficiary:</span><strong>${ben.name} (${ben.bank})</strong></div>
      <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>Account Number:</span><code>${ben.accountNum}</code></div>
      <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>Transfer Mode:</span><span class="badge badge-info">${mode}</span></div>
      <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>Amount:</span><strong style="font-size:1.2rem; color:var(--teal);">$${amt.toFixed(2)}</strong></div>
      <div style="display:flex; justify-content:space-between;"><span>Remarks:</span><span>${remarks}</span></div>
    </div>
    <div class="form-group">
      <label>Enter Security OTP (Simulated: 123456)</label>
      <input type="text" id="transferOtpInput" class="form-input" placeholder="123456" value="123456">
    </div>
    <button class="btn btn-primary-lg btn-block" onclick="executeFinalTransfer(${fromId}, '${bId}', ${amt}, '${remarks}')">Authorize Transfer</button>
  `);
}

function executeFinalTransfer(fromId, bId, amt, remarks) {
  const otp = document.getElementById("transferOtpInput").value.trim();
  if (otp !== "123456") {
    showToast("Security Alert: Invalid OTP entered.", "error");
    return;
  }

  const fromAcc = state.accounts.find(a => a.id === fromId);
  const ben = state.beneficiaries.find(b => b.id === bId);
  const txnId = `TXN${Math.floor(100000 + Math.random() * 900000)}`;

  fromAcc.balance -= amt;
  fromAcc.available -= amt;

  state.transactions.unshift({
    id: txnId,
    date: getFormattedDateTime(0),
    desc: `Transfer to ${ben.name} (${remarks})`,
    type: "Debit",
    amount: amt,
    status: "Success"
  });

  closeActiveModal();
  showToast(`Transfer Receipt ${txnId} Generated Successfully!`, "success");
  
  // Render Step 3 Success Screen
  const form = document.getElementById("transferWizardForm");
  form.innerHTML = `
    <div style="text-align:center; padding:2rem 0;">
      <div style="font-size:3.5rem; margin-bottom:1rem;">🎉</div>
      <h2 style="font-size:1.8rem; font-weight:800;">Transfer Successful!</h2>
      <p style="color:var(--text-sub); margin-bottom:1.5rem;">Your transaction has been processed safely.</p>
      
      <div style="background:var(--bg-surface-elevated); padding:1.5rem; border-radius:16px; max-width:400px; margin:0 auto 2rem; text-align:left; font-size:0.9rem;">
        <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>Txn ID:</span><code>${txnId}</code></div>
        <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>Beneficiary:</span><strong>${ben.name}</strong></div>
        <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>Amount:</span><strong style="color:var(--teal); font-size:1.1rem;">$${amt.toFixed(2)}</strong></div>
        <div style="display:flex; justify-content:space-between;"><span>Date:</span><span>${getFormattedDateTime(0)}</span></div>
      </div>

      <button class="btn btn-primary-lg" onclick="switchView('view-dashboard')">Return to Dashboard</button>
    </div>
  `;
}

// -------------------------------------------------------------
// 5. BENEFICIARY MANAGEMENT
// -------------------------------------------------------------
function renderBeneficiariesGrid() {
  const container = document.getElementById("beneficiariesGridContainer");
  container.innerHTML = "";

  state.beneficiaries.forEach(b => {
    const card = document.createElement("div");
    card.className = "ben-card";
    card.innerHTML = `
      <div class="ben-header">
        <div class="ben-avatar">${b.name.split(' ').map(n=>n[0]).join('')}</div>
        <div>
          <div class="ben-name">${b.name}</div>
          <div class="ben-bank">${b.bank}</div>
        </div>
      </div>
      <div class="ben-acc-num">Acc: ${b.accountNum}</div>
      <div style="font-size:0.8rem; color:var(--text-sub);">Transfer Limit: $${b.limit.toLocaleString()}</div>
      <div class="ben-actions">
        <button class="btn btn-outline-sm" style="flex:1;" onclick="quickTransferToBen('${b.id}')">Pay</button>
        <button class="btn btn-ghost-sm" onclick="deleteBeneficiary('${b.id}')">Delete</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function filterBeneficiariesList() {
  const query = document.getElementById("beneficiarySearch").value.toLowerCase();
  document.querySelectorAll(".ben-card").forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(query) ? "flex" : "none";
  });
}

function showAddBeneficiaryModal() {
  showModal("Add New Beneficiary", `
    <div class="form-group">
      <label>Payee Full Name *</label>
      <input type="text" id="addBenName" class="form-input" placeholder="e.g. Sarah Jenkins">
    </div>
    <div class="form-group">
      <label>Bank Name *</label>
      <input type="text" id="addBenBank" class="form-input" placeholder="e.g. CitiBank">
    </div>
    <div class="form-group">
      <label>Account Number *</label>
      <input type="text" id="addBenAcc" class="form-input" placeholder="10-digit account number">
    </div>
    <button class="btn btn-primary-lg btn-block margin-top-sm" onclick="executeAddBeneficiary()">Save Beneficiary</button>
  `);
}

function executeAddBeneficiary() {
  const name = document.getElementById("addBenName").value.trim();
  const bank = document.getElementById("addBenBank").value.trim();
  const acc = document.getElementById("addBenAcc").value.trim();

  if (!name || !bank || !acc) {
    showToast("Please fill in all mandatory beneficiary fields.", "error");
    return;
  }

  state.beneficiaries.push({
    id: `B${state.beneficiaries.length + 1}`,
    name, bank, accountNum: acc, limit: 5000
  });

  closeActiveModal();
  renderBeneficiariesGrid();
  showToast(`Beneficiary ${name} added successfully!`, "success");
}

function deleteBeneficiary(bId) {
  state.beneficiaries = state.beneficiaries.filter(b => b.id !== bId);
  renderBeneficiariesGrid();
  showToast("Beneficiary deleted from registered payees.", "info");
}

function quickTransferToBen(bId) {
  switchView('view-transfer');
  setTimeout(() => {
    document.getElementById("xferBeneficiary").value = bId;
    onBeneficiarySelectChange(document.getElementById("xferBeneficiary"));
  }, 100);
}

// -------------------------------------------------------------
// 6. TRANSACTIONS & STATEMENTS
// -------------------------------------------------------------
function renderTransactionsView() {
  const tbody = document.getElementById("fullTxnTableBody");
  tbody.innerHTML = "";

  state.transactions.forEach(t => {
    const tr = document.createElement("tr");
    const isCredit = t.type === "Credit";
    tr.innerHTML = `
      <td>${t.date}</td>
      <td><code>${t.id}</code></td>
      <td style="font-weight:700;">${t.desc}</td>
      <td><span class="badge ${isCredit ? 'badge-success' : 'badge-danger'}">${t.type}</span></td>
      <td style="font-weight:700; color:${isCredit ? 'var(--teal)' : 'var(--danger)'}">${isCredit ? '+' : '-'}$${t.amount.toFixed(2)}</td>
      <td><span class="badge badge-success">${t.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function filterTransactionsList() {
  const query = document.getElementById("txnSearchInput").value.toLowerCase();
  const type = document.getElementById("txnTypeFilter").value;
  const status = document.getElementById("txnStatusFilter").value;

  const rows = document.querySelectorAll("#fullTxnTableBody tr");
  rows.forEach(tr => {
    const text = tr.textContent.toLowerCase();
    const typeMatch = (type === "ALL" || text.includes(type.toLowerCase()));
    const statusMatch = (status === "ALL" || text.includes(status.toLowerCase()));
    const queryMatch = text.includes(query);

    tr.style.display = (typeMatch && statusMatch && queryMatch) ? "" : "none";
  });
}

function downloadStatementCSV() {
  let csv = "Date,Txn ID,Description,Type,Amount,Status\n";
  state.transactions.forEach(t => {
    csv += `"${t.date}","${t.id}","${t.desc}","${t.type}","${t.amount}","${t.status}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ApexBank_Account_Statement_July_2026.csv";
  a.click();
  showToast("Account Statement CSV file downloaded successfully!", "success");
}

// -------------------------------------------------------------
// 7. BILL PAYMENTS
// -------------------------------------------------------------
function selectBillerCategory(cat, el) {
  if (el) {
    document.querySelectorAll(".biller-cat-card").forEach(c => c.classList.remove("active"));
    el.classList.add("active");
  }

  document.getElementById("billerFormTitle").textContent = `Pay ${cat} Bill`;
  const billerSelect = document.getElementById("billerSelect");
  billerSelect.innerHTML = "";

  const providers = state.billers[cat] || ["Standard Utility Provider"];
  providers.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    billerSelect.appendChild(opt);
  });

  const sourceSelect = document.getElementById("billPaySourceAccount");
  sourceSelect.innerHTML = "";
  state.accounts.forEach(a => {
    const opt = document.createElement("option");
    opt.value = a.id;
    opt.textContent = `${a.type} (${a.number}) - $${a.balance.toFixed(2)}`;
    sourceSelect.appendChild(opt);
  });
}

function handleBillPaySubmit(e) {
  e.preventDefault();
  const provider = document.getElementById("billerSelect").value;
  const amt = parseFloat(document.getElementById("billPayAmount").value);
  const accId = parseInt(document.getElementById("billPaySourceAccount").value);

  const acc = state.accounts.find(a => a.id === accId);
  if (amt > acc.balance) {
    showToast(`Bill Payment Failed: Insufficient funds in selected source account.`, "error");
    return;
  }

  acc.balance -= amt;
  state.transactions.unshift({
    id: `TXN${Math.floor(100000 + Math.random() * 900000)}`,
    date: getFormattedDateTime(0),
    desc: `Bill Payment to ${provider}`,
    type: "Debit",
    amount: amt,
    status: "Success"
  });

  showToast(`Bill Payment of $${amt.toFixed(2)} to ${provider} executed successfully!`, "success");
  switchView("view-dashboard");
}

// -------------------------------------------------------------
// 8. VIRTUAL CARDS MANAGEMENT
// -------------------------------------------------------------
function renderCardsView() {
  document.getElementById("cardHolderDisplay").textContent = state.currentUser.fullName.toUpperCase();
  document.getElementById("cardFreezeToggle").checked = state.cardControls.isFrozen;
  document.getElementById("limitSlider").value = state.cardControls.dailyLimit;
  document.getElementById("limitDisplayVal").textContent = `$${state.cardControls.dailyLimit.toLocaleString('en-US', {minimumFractionDigits:2})}`;

  const list = document.getElementById("cardTxnList");
  list.innerHTML = "";
  state.cardControls.cardTxns.forEach(t => {
    const li = document.createElement("li");
    li.style.cssText = "display:flex; justify-content:space-between; padding:0.5rem 0; border-bottom:1px solid var(--border-color); font-size:0.85rem;";
    li.innerHTML = `<span>${t.merchant} (${t.date})</span><strong style="color:var(--danger)">-$${t.amount.toFixed(2)}</strong>`;
    list.appendChild(li);
  });
}

function handleCardFreezeToggle(inputEl) {
  state.cardControls.isFrozen = inputEl.checked;
  const cardVisual = document.getElementById("cardVisual");
  if (state.cardControls.isFrozen) {
    cardVisual.style.filter = "grayscale(100%) opacity(0.7)";
    showToast("Card Status: Card FROZEN for security.", "warning");
  } else {
    cardVisual.style.filter = "none";
    showToast("Card Status: Card UNFREEZED & Active.", "success");
  }
}

function toggleCvvReveal() {
  state.cardControls.cvvRevealed = !state.cardControls.cvvRevealed;
  document.getElementById("cardCvvDisplay").textContent = state.cardControls.cvvRevealed ? "842" : "•••";
}

function updateLimitDisplay(val) {
  state.cardControls.dailyLimit = parseInt(val);
  document.getElementById("limitDisplayVal").textContent = `$${state.cardControls.dailyLimit.toLocaleString('en-US', {minimumFractionDigits:2})}`;
}

// -------------------------------------------------------------
// 9. PROFILE & SETTINGS
// -------------------------------------------------------------
function populateProfileForms() {
  document.getElementById("profFullName").value = state.currentUser.fullName;
  document.getElementById("profEmail").value = state.currentUser.email;
  document.getElementById("profMobile").value = state.currentUser.mobile;
  document.getElementById("profAddress").value = state.currentUser.address;
}

function handleProfileInfoSubmit(e) {
  e.preventDefault();
  state.currentUser.fullName = document.getElementById("profFullName").value.trim();
  state.currentUser.email = document.getElementById("profEmail").value.trim();
  state.currentUser.mobile = document.getElementById("profMobile").value.trim();
  state.currentUser.address = document.getElementById("profAddress").value.trim();

  updateHeaderState();
  showToast("Personal Profile updated successfully!", "success");
}

function handleChangePasswordSubmit(e) {
  e.preventDefault();
  const curr = document.getElementById("currPassword").value;
  const newP = document.getElementById("newPassword").value;
  const confP = document.getElementById("confirmNewPassword").value;

  if (newP !== confP) {
    showToast("Password Change Failed: New passwords mismatch.", "error");
    return;
  }

  showToast("Security Update: Account password updated successfully!", "success");
  document.getElementById("changePasswordForm").reset();
}

function switchSettingsTab(tabId, el) {
  document.querySelectorAll(".settings-tabs .tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".settings-panel").forEach(p => p.classList.add("hidden"));

  el.classList.add("active");
  document.getElementById(tabId).classList.remove("hidden");
}

// -------------------------------------------------------------
// QA HELPER SCENARIO TRIGGERS
// -------------------------------------------------------------
function toggleQaPanel() {
  const body = document.getElementById("qaPanelBody");
  const icon = document.getElementById("qaPanelToggleIcon");
  body.classList.toggle("hidden");
  icon.textContent = body.classList.contains("hidden") ? "▲" : "▼";
}

function testValidLoginScenario() {
  switchView('view-login');
  document.getElementById("loginEmail").value = "demo@apexbank.com";
  document.getElementById("loginPassword").value = "Password123";
  showToast("QA Scenario 1: Pre-filled valid credentials (demo@apexbank.com / Password123).", "info");
}

function testInvalidPasswordScenario() {
  switchView('view-login');
  document.getElementById("loginEmail").value = "demo@apexbank.com";
  document.getElementById("loginPassword").value = "WrongPassword999";
  showToast("QA Scenario 2: Pre-filled invalid password. Click Sign In to verify error handler.", "warning");
}

function testEmptyFieldsScenario() {
  switchView('view-login');
  document.getElementById("loginEmail").value = "";
  document.getElementById("loginPassword").value = "";
  showToast("QA Scenario 3: Fields cleared for empty form validation testing.", "warning");
}

function testOverdraftTransferScenario() {
  switchView('view-transfer');
  setTimeout(() => {
    document.getElementById("xferAmount").value = "50000.00";
    showToast("QA Scenario 4: Overdraft transfer ($50,000) filled to test insufficient balance error.", "error");
  }, 100);
}

function testFailedTransactionScenario() {
  showToast("QA Scenario 5: Simulated Transaction Failure (Error Code: ERR_GATEWAY_TIMEOUT).", "error");
}

function testSessionTimeoutScenario() {
  showModal("Session Security Timeout", `
    <div style="text-align:center; padding:1rem 0;">
      <div style="font-size:3rem; margin-bottom:1rem;">⏱️</div>
      <h3>Session Expired</h3>
      <p style="color:var(--text-sub); margin-bottom:1.5rem;">Your session has timed out due to 15 minutes of inactivity. Please log in again.</p>
      <button class="btn btn-primary-lg btn-block" onclick="executeLogout();">Log In Again</button>
    </div>
  `);
}
