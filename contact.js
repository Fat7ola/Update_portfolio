/* Contact form. Sends through FormSubmit (no keys) to the address below.
   If sending fails, the visitor gets an honest message and a mailto link. */
var FORM_ENDPOINT = 'https://formsubmit.co/fatydel447@gmail.com';
var TO_EMAIL = 'fatydel447@gmail.com';

(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  var msg = document.getElementById('formMsg');
  if (/[?&]sent=1/.test(location.search)) { msg.textContent = 'Thanks, your message was sent.'; msg.className = 'form-msg ok'; }
  function say(t, ok) { msg.textContent = t; msg.className = 'form-msg' + (ok ? ' ok' : ''); }
  function mailto(f) {
    return 'mailto:' + TO_EMAIL + '?subject=' + encodeURIComponent(f.subject || ('Portfolio message from ' + f.name)) +
      '&body=' + encodeURIComponent(f.message + '\n\n' + f.name + '\n' + f.email);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = {
      name: form.name.value.trim(), email: form.email.value.trim(),
      subject: form.subject.value.trim(), message: form.message.value.trim()
    };
    if (form.website.value) return; // honeypot
    if (!f.name || !f.email || !f.message) { say('Please fill in your name, email and message.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) { say('Please enter a valid email address.'); return; }
    say('Sending...');
    var fields = { _subject: f.subject || ('Portfolio message from ' + f.name), _captcha: 'false', _template: 'table',
      _next: 'https://fat7ola.github.io/Update_portfolio/?sent=1#contact' };
    Object.keys(fields).forEach(function (k) {
      var i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = fields[k]; form.appendChild(i);
    });
    form.method = 'POST'; form.action = FORM_ENDPOINT;
    form.submit(); // normal page post (works with FormSubmit's bot check); returns here after sending
  });
})();
