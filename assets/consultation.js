import { LEO_GREETING, formatSize, getFlow, optionLabel, snapSize, translate } from './consultation-flow.js';

const labels = {
  en: {
    headline: 'Let’s talk about your LED project.', request: 'Request a quote',
    subtitle: 'Project planner · Leo reviews quote requests', specialist: 'LED display specialist',
    earlier: 'Earlier messages', replay: 'Replay animation', ask: 'Ask Leo’s assistant a question…',
    continue: 'Continue', cancel: 'Back to choices', retry: 'Try sending again',
    screenType: 'Display type', noted: '{detail} noted.', contactNoted: 'Contact details noted.',
    checking: 'Let me check that.', aiError: 'I couldn’t get an answer right now. You can continue your quote request below.',
    sending: 'Preparing your quote request for Leo…', sent: 'Your request was sent to Leo for review.',
    backup: 'Your request was saved for Leo. Email delivery is pending.',
    failed: 'We couldn’t send your request. Your details are still here. You can try again.',
    uncertain: 'We couldn’t verify delivery. Please contact Leo at leo@ledovix.com before sending again.',
    complete: 'Thank you. Leo will review your project details and follow up with a quote.',
    fields: ['Name', 'Email', 'Phone', 'Company'], you: 'You',
  },
  es: {
    headline: 'Hablemos de tu proyecto LED.', request: 'Solicitar cotización',
    subtitle: 'Planificador de proyectos · Leo revisa las solicitudes', specialist: 'Especialista en pantallas LED',
    earlier: 'Mensajes anteriores', replay: 'Repetir animación', ask: 'Pregunta al asistente de Leo…',
    continue: 'Continuar', cancel: 'Volver a las opciones', retry: 'Volver a enviar',
    screenType: 'Tipo de pantalla', noted: 'Anotado: {detail}.', contactNoted: 'Datos de contacto anotados.',
    checking: 'Déjame comprobarlo.', aiError: 'No pude obtener una respuesta. Puedes continuar tu solicitud abajo.',
    sending: 'Preparando tu solicitud para Leo…', sent: 'Tu solicitud fue enviada a Leo para su revisión.',
    backup: 'Tu solicitud fue guardada para Leo. El correo está pendiente.',
    failed: 'No pudimos enviar tu solicitud. Tus datos siguen aquí. Puedes intentarlo de nuevo.',
    uncertain: 'No pudimos confirmar la entrega. Contacta con Leo en leo@ledovix.com antes de volver a enviar.',
    complete: 'Gracias. Leo revisará los datos de tu proyecto y te enviará una cotización.',
    fields: ['Nombre', 'Correo', 'Teléfono', 'Empresa'], you: 'Tú',
  },
  pt: {
    headline: 'Vamos conversar sobre seu projeto LED.', request: 'Solicitar orçamento',
    subtitle: 'Planejador de projetos · Leo revisa as solicitações', specialist: 'Especialista em painéis LED',
    earlier: 'Mensagens anteriores', replay: 'Repetir animação', ask: 'Pergunte ao assistente do Leo…',
    continue: 'Continuar', cancel: 'Voltar às opções', retry: 'Tentar enviar novamente',
    screenType: 'Tipo de painel', noted: 'Anotado: {detail}.', contactNoted: 'Dados de contato anotados.',
    checking: 'Deixe-me verificar.', aiError: 'Não consegui obter uma resposta agora. Você pode continuar sua solicitação abaixo.',
    sending: 'Preparando sua solicitação para o Leo…', sent: 'Sua solicitação foi enviada ao Leo para revisão.',
    backup: 'Sua solicitação foi salva para o Leo. O envio por e-mail está pendente.',
    failed: 'Não foi possível enviar sua solicitação. Seus dados continuam aqui. Tente novamente.',
    uncertain: 'Não confirmamos a entrega. Entre em contato com o Leo em leo@ledovix.com antes de reenviar.',
    complete: 'Obrigado. O Leo revisará os dados do seu projeto e retornará com um orçamento.',
    fields: ['Nome', 'E-mail', 'Telefone', 'Empresa'], you: 'Você',
  },
  fr: {
    headline: 'Parlons de votre projet LED.', request: 'Demander un devis',
    subtitle: 'Planificateur de projet · Leo examine les demandes', specialist: 'Spécialiste des écrans LED',
    earlier: 'Messages précédents', replay: 'Rejouer l’animation', ask: 'Posez une question à l’assistant de Leo…',
    continue: 'Continuer', cancel: 'Retour aux choix', retry: 'Réessayer l’envoi',
    screenType: 'Type d’écran', noted: 'Noté : {detail}.', contactNoted: 'Coordonnées notées.',
    checking: 'Un instant, je vérifie.', aiError: 'Je n’ai pas obtenu de réponse. Vous pouvez continuer votre demande ci-dessous.',
    sending: 'Préparation de votre demande pour Leo…', sent: 'Votre demande a été envoyée à Leo pour examen.',
    backup: 'Votre demande a été enregistrée pour Leo. Le courriel est en attente.',
    failed: 'Votre demande n’a pas pu être envoyée. Vos données sont conservées ici. Vous pouvez réessayer.',
    uncertain: 'L’envoi n’a pas pu être confirmé. Contactez Leo à leo@ledovix.com avant de renvoyer la demande.',
    complete: 'Merci. Leo examinera les détails de votre projet et vous transmettra un devis.',
    fields: ['Nom', 'Courriel', 'Téléphone', 'Entreprise'], you: 'Vous',
  },
};

const contactFields = [
  { name: 'name', type: 'text', autocomplete: 'name', maxLength: 100, required: true },
  { name: 'email', type: 'email', autocomplete: 'email', maxLength: 200, required: true },
  { name: 'phone', type: 'tel', autocomplete: 'tel', maxLength: 40, required: true },
  { name: 'company', type: 'text', autocomplete: 'organization', maxLength: 150, required: false },
];
const projectFields = ['scenario', 'screenType', 'installMethod', 'screenSize', 'controlSystem', 'connectionType', 'viewingDistance'];
const languageNames = { en: 'English', es: 'Spanish', pt: 'Portuguese', fr: 'French' };

async function askAssistant(messages, maxTokens = 360) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'qwen-plus', messages, stream: false, temperature: 0.25, max_tokens: maxTokens }),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error('Chat unavailable');
  const packet = await response.json();
  const text = packet.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error('Empty reply');
  return text;
}

export function initConsultation(root, motion) {
  const query = (selector) => root.querySelector(selector);
  const select = query('.ll-lang');
  const log = query('.ll-log');
  const history = query('.ll-history');
  const earlier = query('.ll-earlier');
  const chatArea = query('.ll-message-area');
  const typing = query('.ll-typing');
  const choices = query('.ll-choices');
  const intake = query('.ll-intake-area');
  const composer = query('.ll-composer');
  const input = composer.querySelector('input');
  const progress = query('.ll-progress');
  const stepLabel = query('.ll-step');
  const brief = query('.ll-brief');
  const status = query('.ll-lead-status');
  const retry = query('.ll-retry');
  const replay = query('.ll-replay');
  const restart = query('.ll-restart');

  let language = 'en';
  let activeIndex = 0;
  let needs = {};
  let selections = {};
  let messages = [];
  let lastNote = '';
  let busy = false;
  let complete = false;
  let mode = '';
  let outgoing;

  const t = (key, params) => translate(language, key, params);
  const ui = (key) => labels[language][key] ?? t(key);
  const currentFlow = () => getFlow(language, needs);
  const currentStep = () => currentFlow()[activeIndex];
  const getStep = (id) => getFlow(language).find((step) => step.id === id);
  const scroll = () => { chatArea.scrollTop = chatArea.scrollHeight; };
  const focus = (target) => target?.focus({ preventScroll: true });

  function addMessage(speaker, value, { localize, privateContact = false } = {}) {
    const bubble = document.createElement('p');
    bubble.className = 'll-message';
    bubble.dataset.speaker = speaker;
    bubble.setAttribute('aria-label', speaker === 'you' ? ui('you') : 'Leo’s assistant');
    bubble.textContent = localize ? localize() : value;
    messages.push({ bubble, speaker, value, localize, privateContact, language });
    if (log.children.length >= 5) {
      earlier.append(log.firstElementChild);
      history.hidden = false;
    }
    log.append(bubble);
    motion.animateIn(bubble);
    scroll();
  }

  function stepTitle(id) {
    return id === 'screenType' ? ui('screenType') : t(`summary.labels.${id}`);
  }

  function syncControls() {
    const step = currentStep();
    choices.hidden = busy || complete || !!mode || !step;
    intake.hidden = busy || complete || !mode;
    composer.hidden = complete || !!mode;
    input.disabled = busy;
    composer.querySelector('button').disabled = busy;
    replay.disabled = busy || !lastNote;
    select.disabled = busy;
    retry.disabled = busy;
    restart.disabled = busy;
    root.dataset.writing = String(busy);
    if (!complete) {
      progress.value = Math.round((activeIndex + 1) / currentFlow().length * 100);
      stepLabel.textContent = t('chat.step', { step: activeIndex + 1, total: currentFlow().length });
    } else {
      progress.value = 100;
    }
  }

  function setBusy(value, showDots = value) {
    busy = value;
    typing.hidden = !showDots;
    syncControls();
    scroll();
  }

  function button(text, classes = '') {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = classes;
    node.textContent = text;
    return node;
  }

  function showQuestion() {
    const step = currentStep();
    mode = step.isContact ? 'contact' : '';
    addMessage('assistant', '', { localize: () => getStep(step.id).question });
    renderIntake();
    renderChoices();
    syncControls();
    if (mode) focus(intake.querySelector('input'));
  }

  function renderChoices() {
    const step = currentStep();
    choices.replaceChildren();
    if (!step?.options) return;
    step.options.forEach((option, index) => {
      const choice = button(optionLabel(option));
      if (option.note) {
        const note = document.createElement('span');
        note.className = 'll-choice-note';
        note.textContent = option.note;
        choice.append(note);
      }
      choice.addEventListener('click', () => {
        const canonical = getFlow('en', needs)[activeIndex].options[index];
        const value = canonical.w === undefined ? canonical :
          { width: canonical.w, height: canonical.h, display: canonical.label };
        selections[step.id] = index;
        void answer(value, () => optionLabel(getStep(step.id).options[index]));
      });
      choices.append(choice);
    });
    const other = button(step.customLabel ?? t('flow.customOption'));
    other.addEventListener('click', () => {
      mode = step.customAction ? 'size' : 'other';
      renderIntake();
      syncControls();
      focus(intake.querySelector('input'));
    });
    choices.append(other);
  }

  function field(form, config, caption, values) {
    const label = document.createElement('label');
    label.className = 'll-intake-label';
    const control = document.createElement('input');
    Object.assign(control, config);
    control.value = values[config.name] ?? '';
    control.addEventListener('input', () => control.setCustomValidity(''));
    label.append(caption, control);
    form.append(label);
    return control;
  }

  function renderIntake(values = {}) {
    intake.replaceChildren();
    if (!mode) return;
    const form = document.createElement('form');
    const actions = document.createElement('div');
    form.className = 'll-intake';
    actions.className = 'll-intake-row';
    const submit = button(mode === 'contact' ? t('contact.submit') : ui('continue'), 'll-quote-link');
    submit.type = 'submit';
    actions.append(submit);
    if (mode !== 'contact') {
      const cancel = button(ui('cancel'), 'll-restart');
      cancel.addEventListener('click', () => {
        mode = '';
        renderIntake();
        syncControls();
        focus(choices.lastElementChild);
      });
      actions.append(cancel);
    }
    if (mode === 'size') {
      const width = field(form, { name: 'width', type: 'number', min: '0.1', step: 'any', required: true },
        t('flow.screenSize.width'), values);
      const height = field(form, { name: 'height', type: 'number', min: '0.1', step: 'any', required: true },
        t('flow.screenSize.height'), values);
      const snap = document.createElement('output');
      const showSnap = () => {
        const w = width.valueAsNumber;
        const h = height.valueAsNumber;
        snap.textContent = w > 0 && h > 0 && (w !== snapSize(w) || h !== snapSize(h))
          ? t('flow.screenSize.snap', { size: formatSize(snapSize(w), snapSize(h)) }) : '';
      };
      width.addEventListener('input', showSnap);
      height.addEventListener('input', showSnap);
      showSnap();
      actions.append(snap);
    } else if (mode === 'contact') {
      for (const config of contactFields) field(form, config, t(`contact.${config.name}`), values);
    } else {
      field(form, { name: 'answer', type: 'text', maxLength: 500, required: true },
        t('flow.customPlaceholder'), values);
    }
    form.append(actions);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (busy) return;
      const data = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, value.trim()]));
      if (mode === 'size') {
        const width = snapSize(Number(data.width));
        const height = snapSize(Number(data.height));
        const display = formatSize(width, height);
        void answer({ width, height, display });
      } else if (mode === 'contact') {
        const phone = form.elements.namedItem('phone');
        const name = form.elements.namedItem('name');
        const email = form.elements.namedItem('email');
        if (!data.name) name.setCustomValidity(t('contact.errors.name'));
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) email.setCustomValidity(t('contact.errors.emailInvalid'));
        if (!/^[\d\s+()-]+$/.test(data.phone) || data.phone.replace(/\D/g, '').length < 8) {
          phone.setCustomValidity(t('contact.errors.phoneInvalid'));
        }
        if (form.reportValidity()) void answer(data);
      } else if (data.answer) {
        void answer(data.answer);
      }
    });
    intake.append(form);
  }

  async function writeNote(noteText, short) {
    lastNote = noteText;
    await motion.playMotion(noteText, short);
    replay.dataset.available = 'true';
  }

  async function answer(value, localize) {
    if (busy || complete) return;
    const step = currentStep();
    const responseMode = mode;
    const contact = step.isContact;
    const valueLabel = optionLabel(value);
    if (contact) {
      Object.assign(needs, value);
      const contactText = () => contactFields
        .map(({ name }, index) => value[name] ? `${labels[language].fields[index]}: ${value[name]}` : '')
        .filter(Boolean).join('\n');
      addMessage('you', '', { localize: contactText, privateContact: true });
    } else {
      needs[step.field] = value;
      addMessage('you', valueLabel, { localize });
    }
    mode = '';
    setBusy(true);
    const detail = contact ? ui('contactNoted') :
      ui('noted').replace('{detail}', step.id === 'screenSize' ? value.display : stepTitle(step.id));
    try {
      await writeNote(detail, step.id !== 'screenSize' && activeIndex !== 0 && responseMode !== 'other');
      if (contact) {
        complete = true;
        showBrief();
        await sendLead();
      } else {
        activeIndex += 1;
        showQuestion();
      }
    } finally {
      setBusy(false);
      if (complete) focus(restart);
    }
  }

  function statusText(state) {
    status.dataset.state = state;
    status.textContent = state ? ui(state) : '';
    retry.hidden = state !== 'failed';
  }

  function showBrief() {
    const table = brief.querySelector('dl');
    table.replaceChildren();
    for (const field of [...projectFields, ...contactFields.map(({ name }) => name)]) {
      if (!needs[field]) continue;
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const definition = document.createElement('dd');
      const index = selections[field];
      term.textContent = projectFields.includes(field) ? stepTitle(field) :
        labels[language].fields[contactFields.findIndex(({ name }) => name === field)];
      definition.textContent = index === undefined ? optionLabel(needs[field]) : optionLabel(getStep(field).options[index]);
      row.append(term, definition);
      table.append(row);
    }
    brief.hidden = false;
  }

  async function sendLead() {
    statusText('sending');
    scroll();
    if (!outgoing) {
      const result = window.generateQuote?.(needs, { lang: 'en' });
      if (!result?.ok) {
        statusText('failed');
        return;
      }
      outgoing = { needs, quoteText: result.text, quote: result.quote, rec: result.rec };
    }
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(outgoing),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json();
      if (response.ok && result.ok) {
        statusText(result.via === 'backup' ? 'backup' : 'sent');
        addMessage('assistant', '', { localize: () => ui('complete') });
      } else {
        statusText(result.ok === false ? 'failed' : 'uncertain');
      }
    } catch {
      statusText('uncertain');
    }
  }

  async function askQuestion(text) {
    if (busy || complete || !text) return;
    addMessage('you', text);
    setBusy(true);
    const context = Object.fromEntries(projectFields.filter((key) => needs[key])
      .map((key) => [key, optionLabel(needs[key])]));
    const instructions = [
      'You are the AI assistant of Leo, a senior LED display consultant at LEDOVIX.',
      `Answer in ${languageNames[language]} with concise, practical LED display advice.`,
      'The guided questions collect the information for a quote. Do not collect contact details or claim a quote was sent.',
      'Do not invent prices or specifications. Acknowledge uncertainty and let Leo confirm the recommendation.',
      `Here are the project details recorded so far: ${JSON.stringify(context)}`,
    ].join(' ');
    const transcript = messages.filter((record) => !record.privateContact).slice(-12)
      .map(({ speaker, bubble }) => ({ role: speaker === 'you' ? 'user' : 'assistant', content: bubble.textContent }));
    try {
      const [reply] = await Promise.allSettled([
        askAssistant([{ role: 'system', content: instructions }, ...transcript]),
        writeNote(ui('checking'), true),
      ]);
      if (reply.status === 'fulfilled') addMessage('assistant', reply.value);
      else addMessage('assistant', '', { localize: () => ui('aiError') });
    } finally {
      setBusy(false);
      focus(input);
    }
  }

  function updateLanguage() {
    document.documentElement.lang = language;
    for (const node of root.querySelectorAll('[data-copy]')) {
      node.textContent = ui(node.dataset.copy);
    }
    input.placeholder = ui('ask');
    input.setAttribute('aria-label', ui('ask'));
    for (const record of messages) {
      if (record.localize) record.bubble.textContent = record.localize();
      if (record.speaker === 'you') record.bubble.setAttribute('aria-label', ui('you'));
    }
    const form = intake.querySelector('form');
    renderIntake(form ? Object.fromEntries(new FormData(form)) : {});
    renderChoices();
    if (complete) {
      showBrief();
      statusText(status.dataset.state);
    }
    syncControls();
  }

  async function translateHistory() {
    const untranslated = messages.filter((record) => !record.localize && record.language !== language).slice(-12);
    if (!untranslated.length) return;
    setBusy(true, false);
    try {
      const result = await askAssistant([
        { role: 'system', content: `Translate each item into ${languageNames[language]}. Preserve numbers, dimensions and LED brand names. Output a JSON array of strings only, preserving the item count and order.` },
        { role: 'user', content: JSON.stringify(untranslated.map(({ value }) => value)) },
      ], 1200);
      const translated = JSON.parse(result.match(/\[[\s\S]*\]/)?.[0]);
      if (translated.length === untranslated.length && translated.every((item) => typeof item === 'string')) {
        untranslated.forEach((record, index) => { record.bubble.textContent = translated[index]; });
      }
    } catch {
      // Scripted questions and choices are translated locally and remain usable.
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    activeIndex = 0;
    needs = {};
    selections = {};
    messages = [];
    lastNote = '';
    outgoing = undefined;
    complete = false;
    mode = '';
    brief.hidden = true;
    statusText('');
    replay.dataset.available = 'false';
    input.value = '';
    log.replaceChildren();
    earlier.replaceChildren();
    history.hidden = true;
    history.open = false;
    motion.resetMotion();
    addMessage('assistant', '', { localize: () => LEO_GREETING[language] });
    showQuestion();
  }

  select.addEventListener('change', () => {
    language = select.value;
    for (const record of messages) if (!record.localize) record.bubble.textContent = record.value;
    updateLanguage();
    void translateHistory();
  });
  composer.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    input.value = '';
    void askQuestion(text);
  });
  replay.addEventListener('click', async () => {
    if (busy || !lastNote) return;
    setBusy(true, false);
    try { await motion.playMotion(lastNote); }
    finally { setBusy(false); }
  });
  retry.addEventListener('click', async () => {
    if (busy || !complete) return;
    setBusy(true, false);
    try { await sendLead(); }
    finally { setBusy(false); }
  });
  restart.addEventListener('click', reset);
  query('.ll-nav .ll-quote-link').addEventListener('click', () => {
    focus(intake.querySelector('input') ?? choices.querySelector('button'));
  });

  updateLanguage();
  reset();
}
