/* Contact form. Sends through FormSubmit to the address below (activated for this site).
   FormSubmit takes about 20 seconds to answer, so the thank-you page appears as soon as the
   request is sent. If the request fails to leave the browser, the visitor sees an honest error. */
var FORM_ENDPOINT = 'https://formsubmit.co/fatydel447@gmail.com';
var TO_EMAIL = 'fatydel447@gmail.com';

(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  var msg = document.getElementById('formMsg');
  var btn = form.querySelector('.submit-button');
  var thanks = document.getElementById('thanks');
  function say(t, ok) { msg.textContent = t; msg.className = 'form-msg' + (ok ? ' ok' : ''); }
  function mailto(f) {
    return 'mailto:' + TO_EMAIL + '?subject=' + encodeURIComponent(f.subject || ('Portfolio message from ' + f.name)) +
      '&body=' + encodeURIComponent(f.message + '\n\n' + f.name + '\n' + f.email);
  }
  function showThanks(name) {
    document.getElementById('thanksName').textContent = name ? ', ' + name.split(' ')[0] : '';
    thanks.hidden = false; document.body.classList.add('stop-scroll');
    document.getElementById('thanksClose').focus();
  }
  function hideThanks() { thanks.hidden = true; document.body.classList.remove('stop-scroll'); }
  document.getElementById('thanksClose').addEventListener('click', hideThanks);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !thanks.hidden) hideThanks(); });
  function failed(f) {
    hideThanks();
    msg.innerHTML = ''; msg.className = 'form-msg';
    var a = document.createElement('a'); a.href = mailto(f); a.textContent = 'email me directly';
    msg.appendChild(document.createTextNode('Sorry, the message could not be sent. Please '));
    msg.appendChild(a); msg.appendChild(document.createTextNode(' at ' + TO_EMAIL + '.'));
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
    var body = new URLSearchParams({ name: f.name, email: f.email,
      _subject: f.subject || ('Portfolio message from ' + f.name), message: f.message, _captcha: 'false', _template: 'table' });
    btn.disabled = true; say('');
    // simple cross-site post (no preflight); the reply is opaque and slow, so we do not wait for it
    fetch(FORM_ENDPOINT, { method: 'POST', mode: 'no-cors', body: body, keepalive: true })
      .then(function () { btn.disabled = false; })
      .catch(function () { btn.disabled = false; failed(f); });
    form.reset(); showThanks(f.name);
  });
})();
