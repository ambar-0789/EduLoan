let currentStep = 0;
const steps = document.querySelectorAll('.step');

function showStep(n) {
  steps.forEach((s, i) => s.classList.toggle('active', i === n));
  lucide.createIcons();
}

// Step 0: Eligibility
document.getElementById('eligibilityForm').addEventListener('submit', (e) => {
  e.preventDefault();
  currentStep = 1;
  showStep(currentStep);
});

// Step 1: Document upload
const docs = document.querySelectorAll('.doc');
const uploaded = {};
docs.forEach(doc => {
  doc.addEventListener('click', () => {
    doc.classList.add('uploaded');
    uploaded[doc.dataset.doc] = true;
    if (Object.keys(uploaded).length === docs.length)
      document.getElementById('toKYC').disabled = false;
  });
});

document.getElementById('toKYC').addEventListener('click', () => {
  currentStep = 2;
  showStep(currentStep);
});

// Step 2: KYC
document.getElementById('startKYC').addEventListener('click', () => {
  setTimeout(() => {
    currentStep = 3;
    const offerDiv = document.getElementById('loanOffer');
    const approval = Math.floor(Math.random() * 30) + 70;
    offerDiv.innerHTML = `
      <i data-lucide="check-circle" class="big-icon" style="color:#10b981"></i>
      <h2>Congratulations!</h2>
      <p>Your loan has been approved.</p>
      <p><b>Interest:</b> 8.5% | <b>Tenure:</b> 84 months</p>
      <div class="progress"><div style="width:${approval}%;background:#10b981;height:8px;border-radius:8px;"></div></div>
      <button id="acceptOffer">Accept & E-Sign</button>
    `;
    lucide.createIcons();
    document.getElementById('acceptOffer').onclick = () => {
      currentStep = 4;
      showStep(currentStep);
    };
    showStep(currentStep);
  }, 2000);
});

// Step 4: E-Sign
document.getElementById('signDoc').addEventListener('click', () => {
  setTimeout(() => {
    document.getElementById('success').classList.add('active');
    document.getElementById('step-4').classList.remove('active');
    lucide.createIcons();
  }, 1500);
});

showStep(currentStep);
