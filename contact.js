/* Contact form. EmailJS keys are NOT stored here; fill them in locally before deploying.
   Until all three are set, the form opens the visitor's email app instead and says so. */
var EMAILJS = { serviceId: '', templateId: '', publicKey: '' };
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
    if (!(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey)) {
      msg.innerHTML = '';
      var a = document.createElement('a'); a.href = mailto(f); a.textContent = 'Click here to send it from your email app';
      msg.className = 'form-msg';
      msg.appendChild(document.createTextNode('The form cannot send directly yet. '));
      msg.appendChild(a); msg.appendChild(document.createTextNode(', or write to ' + TO_EMAIL + '.'));
      return;
    }
    say('Sending...');
    fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ service_id: EMAILJS.serviceId, template_id: EMAILJS.templateId, user_id: EMAILJS.publicKey,
        template_params: { from_name: f.name, reply_to: f.email, subject: f.subject, message: f.message } })
    }).then(function (r) {
      if (!r.ok) throw new Error('send failed');
      form.reset(); say('Thanks, your message was sent.', true);
    }).catch(function () {
      msg.innerHTML = ''; msg.className = 'form-msg';
      var a = document.createElement('a'); a.href = mailto(f); a.textContent = 'email me directly';
      msg.appendChild(document.createTextNode('Sorry, the message could not be sent. Please '));
      msg.appendChild(a); msg.appendChild(document.createTextNode(' at ' + TO_EMAIL + '.'));
    });
  });
})();
