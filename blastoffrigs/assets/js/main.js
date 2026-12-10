(function () {
  'use strict';

  // Mobile navigation
  const menuButton = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('.primary-nav');
  if (menuButton && primaryNav) {
    menuButton.addEventListener('click', function () {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      primaryNav.classList.toggle('is-open', !isOpen);
    });
    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        primaryNav.classList.remove('is-open');
      });
    });
  }

  // Keep the copyright year current.
  document.querySelectorAll('[data-year]').forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  // Prevent selecting a meeting date in the past.
  const dateInput = document.getElementById('meeting-date');
  if (dateInput) {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateInput.min = localDate;
  }

  // The static site prepares a mail request; it does not confirm calendar availability.
  const meetingForm = document.getElementById('meeting-form');
  const status = document.getElementById('form-status');
  if (meetingForm && status) {
    meetingForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!meetingForm.reportValidity()) return;

      const data = new FormData(meetingForm);
      const fields = [
        ['Name', data.get('fullName')],
        ['Organization', data.get('organization') || 'Not provided'],
        ['Work email', data.get('email')],
        ['Phone', data.get('phone') || 'Not provided'],
        ['Preferred date', data.get('meetingDate')],
        ['Preferred time', data.get('meetingTime')],
        ['Meeting format', data.get('meetingFormat')],
        ['Topic', data.get('topic')],
        ['Additional details', data.get('message') || 'None']
      ];
      const body = fields.map(function (field) { return field[0] + ': ' + field[1]; }).join('\n');
      const subject = 'Meeting request — ' + (data.get('organization') || data.get('fullName'));
      const mailto = 'mailto:info@blastoffrigs.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      status.textContent = 'Your email application should open with the request details. Send the email to complete your request.';
      window.location.href = mailto;
    });
  }
})();
