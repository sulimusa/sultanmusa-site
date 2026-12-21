// Kit inline HTML embed with the site's own layout. Only public form settings belong here.
(() => {
  const signup = document.querySelector('#newsletter');
  if (!signup) return;
  signup.innerHTML = `
    <div class="notes-label">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="m3 7 9 6 9-6"/>
      </svg>
      Engineering notes
    </div>
    <h2 id="notes-heading">AI engineering from an SRE’s perspective</h2>
    <p>Practical lessons on building, deploying and operating reliable AI systems.</p>

    <form action="https://app.kit.com/forms/10366164/subscriptions" method="post"
          class="seva-form formkit-form" data-sv-form="10366164" data-uid="f99eb438f6"
          data-format="inline" data-version="5" aria-label="Subscribe to Engineering notes">
      <div data-style="clean">
        <ul class="formkit-alert formkit-alert-error" data-element="errors" data-group="alert" role="alert"></ul>
        <div data-element="fields" data-stacked="false" class="seva-fields formkit-fields">
          <div class="formkit-field">
            <input class="formkit-input" type="email" required autocomplete="email" name="email_address"
                   placeholder="Your email address" aria-label="Your email address" aria-describedby="notes-info">
          </div>
          <button data-element="submit" class="formkit-submit" type="submit">
            <span>Subscribe <span aria-hidden="true">→</span></span>
          </button>
        </div>
        <small id="notes-info">Free. Unsubscribe anytime.
          <a data-element="powered-by" class="formkit-powered-by-convertkit" rel="nofollow noopener"
             href="https://kit.com/features/forms?utm_campaign=poweredby&amp;utm_content=form&amp;utm_medium=referral&amp;utm_source=dynamic">Built with Kit</a>
        </small>
      </div>
    </form>`;
  const form = signup.querySelector('form');
  form.dataset.options = JSON.stringify({
    settings: {
      after_subscribe: {
        action: 'message',
        success_message: 'Check your inbox for a confirmation email. Click the link to subscribe to Engineering notes.',
        redirect_url: ''
      },
      analytics: {},
      powered_by: {show: true, url: form.querySelector('[data-element="powered-by"]').href},
      recaptcha: {enabled: false},
      return_visitor: {action: 'show', custom_content: ''}
    },
    version: '5'
  });
  signup.hidden = false;
})();
