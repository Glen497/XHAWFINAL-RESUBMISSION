document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? '×' : '☰';
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
        toggle.textContent = '☰';
      }
    });
  }

  const filter = document.getElementById('courseFilter');
  const search = document.getElementById('courseSearch');
  const cards = [...document.querySelectorAll('.course-card')];
  function filterCourses() {
    const type = filter?.value || 'all';
    const term = (search?.value || '').trim().toLowerCase();
    cards.forEach(card => {
      card.hidden = !((type === 'all' || card.dataset.type === type) && card.textContent.toLowerCase().includes(term));
    });
  }
  filter?.addEventListener('change', filterCourses);
  search?.addEventListener('input', filterCourses);

  const feeForm = document.getElementById('feeForm');
  if (feeForm) {
    const catalog = [
      { id: 'obedience', name: 'Canine Obedience Training', duration: 'Six months', price: 1500 },
      { id: 'grooming', name: 'Pet Grooming', duration: 'Six months', price: 1500 },
      { id: 'behaviour', name: 'Animal Behaviour', duration: 'Six months', price: 1500 },
      { id: 'business', name: 'Pet Business Management', duration: 'Six months', price: 1500 },
      { id: 'puppy', name: 'Puppy Care', duration: 'Six weeks', price: 750 },
      { id: 'firstaid', name: 'Pet First Aid', duration: 'Six weeks', price: 750 },
      { id: 'walking', name: 'Basic Dog Walking', duration: 'Six weeks', price: 750 }
    ];
    const vatRate = 0.15;
    const money = amount => new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount);
    const selected = [];
    const select = document.getElementById('courseSelect');
    const tbody = document.getElementById('selectionsBody');
    const error = document.getElementById('feeError');
    const invoiceSection = document.getElementById('invoiceSection');
    const printButton = document.getElementById('printInvoice');
    let totals = { subtotal: 0, rate: 0, discount: 0, afterDiscount: 0, vat: 0, total: 0 };

    function discountRate(count) {
      if (count > 3) return 0.15;
      if (count === 3) return 0.10;
      if (count === 2) return 0.05;
      return 0;
    }

    function invalidateInvoice() {
      invoiceSection.hidden = true;
      printButton.disabled = true;
    }

    function updateTotals() {
      const subtotal = selected.reduce((sum, course) => sum + course.price, 0);
      const rate = discountRate(selected.length);
      const discount = subtotal * rate;
      const afterDiscount = subtotal - discount;
      const vat = afterDiscount * vatRate;
      totals = { subtotal, rate, discount, afterDiscount, vat, total: afterDiscount + vat };

      document.getElementById('summaryCount').textContent = `${selected.length} course${selected.length === 1 ? '' : 's'} selected`;
      document.getElementById('subtotal').textContent = money(totals.subtotal);
      document.getElementById('discountRate').textContent = `(${rate * 100}%)`;
      document.getElementById('discount').textContent = money(totals.discount);
      document.getElementById('afterDiscount').textContent = money(totals.afterDiscount);
      document.getElementById('vat').textContent = money(totals.vat);
      document.getElementById('total').textContent = money(totals.total);

      tbody.replaceChildren();
      if (!selected.length) {
        const row = tbody.insertRow();
        row.className = 'empty-row';
        const cell = row.insertCell();
        cell.colSpan = 4;
        cell.textContent = 'No courses selected yet.';
        return;
      }
      selected.forEach(course => {
        const row = tbody.insertRow();
        [course.name, course.duration, money(course.price)].forEach(value => {
          const cell = row.insertCell();
          cell.textContent = value;
        });
        const actionCell = row.insertCell();
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'remove-course';
        remove.dataset.removeCourse = course.id;
        remove.textContent = 'Remove';
        remove.setAttribute('aria-label', `Remove ${course.name}`);
        actionCell.append(remove);
      });
    }

    function addCourse(courseId) {
      const course = catalog.find(item => item.id === courseId);
      if (!course) return;
      if (selected.some(item => item.id === course.id)) {
        error.textContent = 'That course is already in your selection.';
        return;
      }
      selected.push(course);
      error.textContent = '';
      invalidateInvoice();
      updateTotals();
    }

    function validateCustomer() {
      const name = document.getElementById('studentName');
      const email = document.getElementById('studentEmail');
      const phone = document.getElementById('studentPhone');
      const invalid = [name, email, phone].find(field => !field.value.trim() || !field.checkValidity());
      if (invalid) {
        error.textContent = 'Enter a full name, a valid email address and a contact number with at least seven characters.';
        invalid.focus();
        return false;
      }
      if (!selected.length) {
        error.textContent = 'Please add at least one course before continuing.';
        select.focus();
        return false;
      }
      error.textContent = '';
      return true;
    }

    function createInvoice() {
      const now = new Date();
      document.getElementById('invoiceNumber').textContent = `Invoice PPA-${now.getFullYear()}-${String(now.getTime()).slice(-6)}`;
      document.getElementById('invoiceDate').textContent = now.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });
      document.getElementById('invoiceCustomerName').textContent = document.getElementById('studentName').value.trim();
      document.getElementById('invoiceCustomerEmail').textContent = document.getElementById('studentEmail').value.trim();
      document.getElementById('invoiceCustomerPhone').textContent = document.getElementById('studentPhone').value.trim();
      const invoiceRows = document.getElementById('invoiceCourses');
      invoiceRows.replaceChildren();
      selected.forEach(course => {
        const row = invoiceRows.insertRow();
        [course.name, course.duration, money(course.price)].forEach(value => {
          const cell = row.insertCell();
          cell.textContent = value;
        });
      });
      document.getElementById('invoiceSubtotal').textContent = money(totals.subtotal);
      document.getElementById('invoiceDiscount').textContent = `${money(totals.discount)} (${totals.rate * 100}%)`;
      document.getElementById('invoiceAfterDiscount').textContent = money(totals.afterDiscount);
      document.getElementById('invoiceVat').textContent = money(totals.vat);
      document.getElementById('invoiceTotal').textContent = money(totals.total);
      invoiceSection.hidden = false;
      printButton.disabled = false;
      invoiceSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    document.getElementById('addCourse').addEventListener('click', () => {
      if (!select.value) {
        error.textContent = 'Choose a course from the dropdown first.';
        select.focus();
        return;
      }
      addCourse(select.value);
      select.value = '';
    });
    tbody.addEventListener('click', event => {
      const removeButton = event.target.closest('[data-remove-course]');
      if (!removeButton) return;
      const index = selected.findIndex(course => course.id === removeButton.dataset.removeCourse);
      if (index >= 0) selected.splice(index, 1);
      error.textContent = '';
      invalidateInvoice();
      updateTotals();
    });
    feeForm.addEventListener('submit', event => {
      event.preventDefault();
      if (validateCustomer()) updateTotals();
    });
    document.getElementById('generateInvoice').addEventListener('click', () => {
      if (validateCustomer()) createInvoice();
    });
    document.getElementById('clearFees').addEventListener('click', () => {
      feeForm.reset();
      selected.splice(0, selected.length);
      error.textContent = '';
      invalidateInvoice();
      updateTotals();
    });
    feeForm.addEventListener('input', event => {
      if (event.target.matches('input')) {
        error.textContent = '';
        invalidateInvoice();
      }
    });
    printButton.addEventListener('click', () => window.print());

    const requestedCourse = new URLSearchParams(window.location.search).get('course');
    if (catalog.some(course => course.id === requestedCourse)) addCourse(requestedCourse);
    updateTotals();
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const error = document.getElementById('contactError');
    const success = document.getElementById('contactSuccess');
    error.textContent = '';
    success.textContent = '';
    const invalid = [...contactForm.elements].find(field => field.willValidate && (!field.value.trim() && field.required || !field.checkValidity()));
    if (invalid) {
      error.textContent = 'Please complete all required fields using a valid email address and phone number.';
      invalid.focus();
      return;
    }
    success.textContent = 'Your enquiry passed the front-end validation demo. No message has been sent because this website has no connected backend.';
    contactForm.reset();
  });
});