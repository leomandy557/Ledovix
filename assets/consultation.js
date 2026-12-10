import {
  LEO_GREETING, firstAdviceSentence, formatSize, getFlow, isAdviceQuestion, optionLabel, readTypedAnswer, snapSize, translate,
} from './consultation-flow.js';

const labels = {
  zh: {
    headline: '聊聊你的 LED 显示屏项目', request: '申请报价',
    subtitle: '项目咨询 · 由 Leo 审核报价申请', specialist: 'LED 显示屏顾问', assistant: 'Leo 的助手',
    earlier: '更早的消息', replay: '重播动画', ask: '描述你的项目，或输入这一步的答案…',
    continue: '继续', cancel: '返回选项', retry: '重新提交',
    screenType: '屏幕类型', noted: '记下了：{detail}。', contactNoted: '联系方式已记下。',
    checking: '我来确认一下。', contextNoted: '收到，我先记下这个需求。',
    aiError: '这个细节可以请 Leo 帮你确认。',
    sending: '正在为 Leo 准备你的报价申请…', sent: '你的申请已提交审核。',
    backup: '申请已保存，邮件尚待投递。',
    failed: '申请发送失败。你的信息还在这里，可以重试。',
    uncertain: '暂时无法确认是否送达，请先联系 leo@ledovix.com 核实。',
    complete: '谢谢。Leo 会审核项目需求后与你联系。',
    fields: ['姓名', '邮箱', '电话', '公司'], you: '你',
    stadium: '收到，你想做球场屏。球场在室内还是户外？',
  },
  en: {
    headline: 'Let’s talk about your LED project.', request: 'Request a quote', assistant: 'Leo’s assistant',
    subtitle: 'Project planner · Leo reviews quote requests', specialist: 'LED display specialist',
    earlier: 'Earlier messages', replay: 'Replay animation', ask: 'Describe your project or type your answer…', contextNoted: 'Got it. I’ve noted that for your project.',
    continue: 'Continue', cancel: 'Back to choices', retry: 'Try sending again',
    screenType: 'Display type', noted: '{detail} noted.', contactNoted: 'Contact details noted.',
    checking: 'Let me check that.', aiError: 'I couldn’t get an answer right now. You can continue your quote request below.',
    sending: 'Preparing your quote request for Leo…', sent: 'Your request was sent for review.',
    backup: 'Your request was saved for review. Email delivery is pending.',
    failed: 'We couldn’t send your request. Your details are still here. You can try again.',
    uncertain: 'We couldn’t verify delivery. Please contact Leo at leo@ledovix.com before sending again.',
    complete: 'Thank you. Leo will review your project details and follow up with a quote.',
    fields: ['Name', 'Email', 'Phone', 'Company'], you: 'You',
  },
  es: {
    headline: 'Hablemos de tu proyecto LED.', request: 'Solicitar cotización',
    subtitle: 'Planificador de proyectos · Leo revisa las solicitudes', specialist: 'Especialista en pantallas LED',
    earlier: 'Mensajes anteriores', replay: 'Repetir animación', ask: 'Describe tu proyecto o escribe tu respuesta…', contextNoted: 'Entendido. Lo he anotado para tu proyecto.',
    continue: 'Continuar', cancel: 'Volver a las opciones', retry: 'Volver a enviar',
    screenType: 'Tipo de pantalla', noted: 'Anotado: {detail}.', contactNoted: 'Datos de contacto anotados.',
    checking: 'Déjame comprobarlo.', aiError: 'No pude obtener una respuesta. Puedes continuar tu solicitud abajo.',
    sending: 'Preparando tu solicitud para Leo…', sent: 'Tu solicitud fue enviada para su revisión.',
    backup: 'Tu solicitud fue guardada para su revisión. El correo está pendiente.',
    failed: 'No pudimos enviar tu solicitud. Tus datos siguen aquí. Puedes intentarlo de nuevo.',
    uncertain: 'No pudimos confirmar la entrega. Contacta con Leo en leo@ledovix.com antes de volver a enviar.',
    complete: 'Gracias. Leo revisará los datos de tu proyecto y te enviará una cotización.',
    fields: ['Nombre', 'Correo', 'Teléfono', 'Empresa'], you: 'Tú',
  },
  pt: {
    headline: 'Vamos conversar sobre seu projeto LED.', request: 'Solicitar orçamento',
    subtitle: 'Planejador de projetos · Leo revisa as solicitações', specialist: 'Especialista em painéis LED',
    earlier: 'Mensagens anteriores', replay: 'Repetir animação', ask: 'Descreva seu projeto ou digite sua resposta…', contextNoted: 'Entendi. Anotei esse detalhe para seu projeto.',
    continue: 'Continuar', cancel: 'Voltar às opções', retry: 'Tentar enviar novamente',
    screenType: 'Tipo de painel', noted: 'Anotado: {detail}.', contactNoted: 'Dados de contato anotados.',
    checking: 'Deixe-me verificar.', aiError: 'Não consegui obter uma resposta agora. Você pode continuar sua solicitação abaixo.',
    sending: 'Preparando sua solicitação para o Leo…', sent: 'Sua solicitação foi enviada para revisão.',
    backup: 'Sua solicitação foi salva para revisão. O envio por e-mail está pendente.',
    failed: 'Não foi possível enviar sua solicitação. Seus dados continuam aqui. Tente novamente.',
    uncertain: 'Não confirmamos a entrega. Entre em contato com o Leo em leo@ledovix.com antes de reenviar.',
    complete: 'Obrigado. O Leo revisará os dados do seu projeto e retornará com um orçamento.',
    fields: ['Nome', 'E-mail', 'Telefone', 'Empresa'], you: 'Você',
  },
  fr: {
    headline: 'Parlons de votre projet LED.', request: 'Demander un devis',
    subtitle: 'Planificateur de projet · Leo examine les demandes', specialist: 'Spécialiste des écrans LED',
    earlier: 'Messages précédents', replay: 'Rejouer l’animation', ask: 'Décrivez votre projet ou saisissez votre réponse…', contextNoted: 'Compris. J’ai noté ce détail pour votre projet.',
    continue: 'Continuer', cancel: 'Retour aux choix', retry: 'Réessayer l’envoi',
    screenType: 'Type d’écran', noted: 'Noté : {detail}.', contactNoted: 'Coordonnées notées.',
    checking: 'Un instant, je vérifie.', aiError: 'Je n’ai pas obtenu de réponse. Vous pouvez continuer votre demande ci-dessous.',
    sending: 'Préparation de votre demande pour Leo…', sent: 'Votre demande a été envoyée pour examen.',
    backup: 'Votre demande a été enregistrée pour examen. Le courriel est en attente.',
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
const languageNames = { en: 'English', es: 'Spanish', pt: 'Portuguese', fr: 'French', zh: 'Simplified Chinese' };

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
  const ui = (key) => labels[language][key] ?? labels.en[key] ?? t(key);
  const currentFlow = () => getFlow(language, needs);
  const currentStep = () => currentFlow()[activeIndex];
  const getStep = (id) => getFlow(language).find((step) => step.id === id);
  const scroll = () => { chatArea.scrollTop = chatArea.scrollHeight; };
  const focus = (target) => target?.focus({ preventScroll: true });

  function addMessage(speaker, value, { localize, privateContact = false } = {}) {
    const bubble = document.createElement('p');
    bubble.className = 'll-message';
    bubble.dataset.speaker = speaker;
    bubble.setAttribute('aria-label', speaker === 'you' ? ui('you') : ui('assistant'));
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
      choice.addEventListener('click', () => void chooseOption(index));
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

  function chooseOption(index, raw) {
    const step = currentStep();
    const choice = getFlow('en', needs)[activeIndex].options[index];
    const value = choice.w === undefined ? choice :
      { width: choice.w, height: choice.h, display: choice.label };
    selections[step.id] = index;
    return answer(value, () => optionLabel(getStep(step.id).options[index]), raw);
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
        void handleTypedInput(data.answer, true);
      }
    });
    intake.append(form);
  }

  async function writeNote(noteText, short) {
    lastNote = noteText;
    await motion.playMotion(noteText, short);
    replay.dataset.available = 'true';
  }

  async function answer(value, localize, raw) {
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
      addMessage('you', raw ?? valueLabel, { localize: raw === undefined ? localize : undefined });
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

  function detectLanguage(text) {
    const han = text.match(/\p{Script=Han}/gu);
    if (language === 'zh' || !han || han.length < 2) return;
    language = 'zh';
    select.value = language;
    updateLanguage();
  }

  function rememberNote(text) {
    needs.projectNotes ??= [];
    if (!needs.projectNotes.includes(text) && needs.projectNotes.length < 8) needs.projectNotes.push(text);
  }

  function currentPrompt(step, stadium) {
    return stadium && language === 'zh' ? ui('stadium') : getStep(step.id).question;
  }

  async function handleTypedInput(text, custom = false) {
    if (busy || complete || !text) return;
    detectLanguage(text);
    const step = currentStep();
    const asking = isAdviceQuestion(text);
    const recognized = asking ? null : readTypedAnswer(text, step);
    if (!asking) {
      rememberNote(text);
      if (recognized?.selected !== undefined) return chooseOption(recognized.selected, text);
      if (recognized) return answer(recognized.value, undefined, text);
      if (custom && step.id !== 'scenario') return answer(text);
    }

    // Free text and quick replies share the same step. The model answers side questions,
    // while the application owns the current question and the matching quick replies.
    const stadium = step.id === 'scenario' && /球[场場]|體育場|体育场/.test(text);
    mode = '';
    addMessage('you', text);
    setBusy(true);
    try {
      if (asking) {
        const [result] = await Promise.allSettled([answerSideQuestion(text, step), writeNote(ui('checking'), true)]);
        const advice = result.status === 'fulfilled' ? firstAdviceSentence(result.value, language) : '';
        addMessage('assistant', '', { localize: () => `${advice || ui('aiError')}
${currentPrompt(step, false)}` });
      } else {
        await writeNote(ui('contextNoted'), true);
        addMessage('assistant', '', { localize: () => stadium && language === 'zh' ? currentPrompt(step, true) :
          `${ui('contextNoted')}
${currentPrompt(step, false)}` });
      }
    } finally {
      setBusy(false);
      focus(input);
    }
  }

  function answerSideQuestion(text, step) {
    const context = Object.fromEntries(projectFields.filter((key) => needs[key])
      .map((key) => [key, optionLabel(needs[key])]));
    const instructions = [
      'You are the AI assistant of Leo, a senior LED display consultant at LEDOVIX.',
      `Answer in ${languageNames[language]} with one short factual sentence in plain text.`,
      'Address only the customer’s specific question. Do not ask a question, list requirements, use Markdown, or guess specifications or prices.',
      'The website will ask the next intake question itself.',
    ].join(' ');
    const request = {
      currentTopic: step.id,
      confirmed: context,
      projectNotes: needs.projectNotes?.slice(-3) ?? [],
      question: text,
    };
    return askAssistant([
      { role: 'system', content: instructions },
      { role: 'user', content: JSON.stringify(request) },
    ], 150);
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
      record.bubble.setAttribute('aria-label', ui(record.speaker === 'you' ? 'you' : 'assistant'));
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
    void handleTypedInput(text);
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
