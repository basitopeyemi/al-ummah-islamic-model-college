/**
 * Al-Ummah Islamic Model College — Interactive Scripts
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Sticky header elevation on scroll
  const header = document.getElementById('site-header');
  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. Mobile navigation drawer
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Academic Programs interactive tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((panel) => {
        panel.classList.remove('active');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // 5. Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3000);
  }

  // 6. Copy campus address button
  const copyAddressBtn = document.getElementById('copy-address-btn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', async () => {
      const address = 'Al-Ummah Islamic Model College, Opposite Eterna Oil Filling Station, Zango, Lokoja, Kogi State.';
      try {
        await navigator.clipboard.writeText(address);
        showToast('Campus address copied to clipboard.');
      } catch {
        showToast('Address: Opposite Eterna Oil Filling Station, Zango, Lokoja.');
      }
    });
  }

  // 7. Admission Inquiry Form & WhatsApp forwarding
  const inquiryForm = document.getElementById('inquiry-form');
  const formStatus = document.getElementById('form-status');
  const whatsappBtn = document.getElementById('whatsapp-btn');

  function getFormData() {
    return {
      parentName: document.getElementById('parent-name')?.value.trim() || '',
      phone: document.getElementById('phone')?.value.trim() || '',
      studentName: document.getElementById('student-name')?.value.trim() || '',
      classLevel: document.getElementById('class-level')?.value.trim() || '',
      message: document.getElementById('message')?.value.trim() || ''
    };
  }

  function validateForm(data) {
    if (!data.parentName) return 'Please enter the Parent or Guardian name.';
    if (!data.phone || data.phone.replace(/\D/g, '').length < 10) {
      return 'Please enter a valid phone number.';
    }
    if (!data.classLevel) return 'Please select a class or inquiry type.';
    if (!data.message) return 'Please enter your message or question.';
    return null;
  }

  function setStatus(type, text) {
    if (!formStatus) return;
    formStatus.className = `form-status ${type}`;
    formStatus.textContent = text;
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getFormData();
      const error = validateForm(data);
      if (error) {
        setStatus('error', error);
        return;
      }

      setStatus(
        'success',
        `Thank you, ${data.parentName}. Your inquiry for ${data.classLevel} has been recorded. For immediate assistance, please message our Admissions Office on WhatsApp at 08059371002.`
      );
      showToast('Inquiry submitted successfully.');
      inquiryForm.reset();
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const data = getFormData();
      const error = validateForm(data);
      if (error) {
        setStatus('error', error);
        return;
      }

      const lines = [
        'Assalamu Alaikum, Al-Ummah Islamic Model College Admissions.',
        `Parent/Guardian: ${data.parentName}`,
        `Phone: ${data.phone}`,
        data.studentName ? `Student Name: ${data.studentName}` : null,
        `Class / Inquiry: ${data.classLevel}`,
        `Message: ${data.message}`
      ].filter(Boolean);

      // Nigerian phone 08059371002 -> international format 2348059371002
      const waUrl = `https://wa.me/2348059371002?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setStatus('success', 'Opening WhatsApp with your pre-filled inquiry to 08059371002.');
    });
  }
});
