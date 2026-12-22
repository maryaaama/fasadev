import { useRef, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { EnvelopeIcon } from '@heroicons/react/24/outline';
import { WhatsAppIcon } from './SocialIcons';
import agency from '../data/agency';

// The site has no database or mail service yet: the form turns the answers into a ready-to-send
// email or WhatsApp message. To deliver them automatically, replace `openMessage` with a POST request.
const FIELDS = ['first_name', 'last_name', 'email', 'phone', 'country', 'company', 'website', 'company_size', 'services', 'budget', 'timeline', 'contact_method', 'message'];

export default function DiscoveryForm() {
  const { t } = useTranslation('common');
  const formRef = useRef(null);
  const [opened, setOpened] = useState(false);
  const f = (key) => t(`form.${key}`);
  const list = (key) => t(`form.${key}`, { returnObjects: true });

  // Checkbox groups have no native "at least one" rule, so it is set on the first box.
  const checkServices = () => {
    const boxes = formRef.current.querySelectorAll('input[name="services"]');
    const ok = [...boxes].some((b) => b.checked);
    boxes[0].setCustomValidity(ok ? '' : f('services_error'));
  };

  const openMessage = (channel) => {
    const form = formRef.current;
    checkServices();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const lines = FIELDS
      .map((key) => [f(key), data.getAll(key).filter(Boolean).join(', ')])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`);
    lines.push(`${f('timezone')}: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
    const body = lines.join('\n');

    if (channel === 'whatsapp') {
      window.open(`https://wa.me/${agency.whatsappNumber}?text=${encodeURIComponent(`${f('subject')}\n\n${body}`)}`, '_blank', 'noopener');
    } else {
      const subject = `${f('subject')} – ${data.get('company')}`;
      window.location.href = `mailto:${agency.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;
    }
    setOpened(true);
  };

  const label = (key, required) => (
    <label htmlFor={`f-${key}`} className="field-label">
      {f(key)}{' '}
      {required
        ? <span className="text-primary" aria-hidden="true">*</span>
        : <span className="font-normal text-on-surface-variant">({f('optional')})</span>}
    </label>
  );
  const input = (key, { required = false, ...props } = {}) => (
    <div>
      {label(key, required)}
      <input id={`f-${key}`} name={key} required={required} maxLength={150} className="field" {...props} />
    </div>
  );
  const select = (key, optionsKey, required = false) => (
    <div>
      {label(key, required)}
      <select id={`f-${key}`} name={key} required={required} defaultValue="" className="field">
        <option value="">{f('select')}</option>
        {list(optionsKey).map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
  const legend = 'mb-4 text-xs font-bold uppercase tracking-[.14em] text-tertiary';

  return (
    <form
      ref={formRef}
      onSubmit={(e) => { e.preventDefault(); openMessage('email'); }}
      className="space-y-9 rounded-xl border border-outline-variant bg-surface-container-low p-5 sm:p-8"
    >
      <fieldset className="min-w-0">
        <legend className={legend}>{f('about_you')}</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {input('first_name', { required: true, autoComplete: 'given-name' })}
          {input('last_name', { required: true, autoComplete: 'family-name' })}
          {input('email', { required: true, type: 'email', autoComplete: 'email' })}
          {input('phone', { type: 'tel', autoComplete: 'tel' })}
          {input('country', { required: true, autoComplete: 'country-name' })}
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className={legend}>{f('company_group')}</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {input('company', { required: true, autoComplete: 'organization' })}
          {input('website', { autoComplete: 'url', inputMode: 'url' })}
          {select('company_size', 'company_sizes')}
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className={legend}>{f('project_group')}</legend>
        <fieldset className="min-w-0">
          <legend className="field-label">{f('services')} <span className="text-primary" aria-hidden="true">*</span></legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {list('services_options').map((o) => (
              <label key={o} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-outline-variant bg-surface px-4 py-2 text-sm text-on-surface transition-colors hover:border-outline has-[:checked]:border-primary has-[:checked]:bg-primary-container has-[:checked]:text-on-primary-container">
                <input type="checkbox" name="services" value={o} onChange={checkServices} className="h-5 w-5 shrink-0 accent-[#8750f7]" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {select('budget', 'budgets', true)}
          {select('timeline', 'timelines', true)}
          {select('contact_method', 'contact_methods')}
        </div>
        <div className="mt-4">
          {label('message', true)}
          {/* the limit keeps the mailto: link short enough for every email app */}
          <textarea id="f-message" name="message" required rows={5} maxLength={1000} className="field py-3" />
        </div>
      </fieldset>

      <div>
        <label className="flex min-h-10 cursor-pointer items-center gap-3 text-sm text-on-surface-variant">
          <input type="checkbox" required className="h-5 w-5 shrink-0 accent-[#8750f7]" />
          {f('consent')}
        </label>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button type="submit" className="btn btn-filled h-12 px-7 sm:flex-1">
            <EnvelopeIcon className="h-5 w-5" />
            {f('submit')}
          </button>
          <button type="button" onClick={() => openMessage('whatsapp')} className="btn btn-outlined h-12 px-7 sm:flex-1">
            <WhatsAppIcon className="h-5 w-5" />
            {f('submit_whatsapp')}
          </button>
        </div>
        <p role="status" className="mt-4 text-sm leading-relaxed text-on-surface-variant">
          {opened
            ? <>{f('opened')} <a href={`mailto:${agency.email}`} className="break-all font-semibold text-primary hover:underline">{agency.email}</a></>
            : f('note')}
        </p>
      </div>
    </form>
  );
}
