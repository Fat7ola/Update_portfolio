/* Contact form. Sends through FormSubmit (no keys) to the address below.
   If sending fails, the visitor gets an honest message and a mailto link. */
var FORM_ENDPOINT = 'https://formsubmit.co/ajax/fatydel447@gmail.com';
var TO_EMAIL = 'fatydel447@gmail.com';

(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  var msg = document.getElementById('formMsg');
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
    fetch(FORM_ENDPOINT, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name: f.name, email: f.email, _replyto: f.email,
        _subject: f.subject || ('Portfolio message from ' + f.name), message: f.message, _captcha: 'false', _template: 'table' })
    }).then(function (r) {
      if (!r.ok) throw new Error('send failed');
      return r.json();
    }).then(function (d) {
      if (!d || (d.success !== true && d.success !== 'true')) throw new Error('send failed');
      form.reset(); say('Thanks, your message was sent.', true);
    }).catch(function () {
      msg.innerHTML = ''; msg.className = 'form-msg';
      var a = document.createElement('a'); a.href = mailto(f); a.textContent = 'email me directly';
      msg.appendChild(document.createTextNode('Sorry, the message could not be sent. Please '));
      msg.appendChild(a); msg.appendChild(document.createTextNode(' at ' + TO_EMAIL + '.'));
    });
  });
})();
