const translations = {
  en: {
    'summary.title':'Needs Collected','summary.sub':'Requirements collected successfully',
    'summary.labels.scenario':'Usage Scenario','summary.labels.installMethod':'Installation Method',
    'summary.labels.screenSize':'Screen Dimensions (W×H)','summary.labels.controlSystem':'Control System','summary.labels.connectionType':'Connection Type','summary.labels.viewingDistance':'Viewing Distance',
    'summary.requirements':'📋 Customer Requirements','summary.contact':'📞 Contact Info',
    'summary.notice':'⚡ The quote will be generated and sent to your email. Our team will follow up within 24 hours.',
    'summary.reset':'← Start New Consultation',
    'chat.online':'Online · LED Consultant','chat.step':'Step {step}/{total}',
    'contact.name':'Your Name *','contact.email':'Email Address *','contact.phone':'Phone Number *','contact.company':'Company Name',
    'contact.submit':'Submit & Get Quote →',
    'contact.errors.name':'Please enter your name.',
    'contact.errors.emailRequired':'Email is required.',
    'contact.errors.emailInvalid':'Please enter a valid email address.',
    'contact.errors.phoneRequired':'Phone number is required.',
    'contact.errors.phoneInvalid':'Please enter a valid phone number.',
    'flow.scenario.q':"Where will this screen be used?",
    'flow.scenario.o1':'🏢 Indoor','flow.scenario.o2':'🌤️ Outdoor',
    'flow.screenType.q':'Got it. What type of LED display are you looking for?',
    'flow.screenType.o1':'📺 Fixed installation (wall-mounted, embedded)',
    'flow.screenType.o2':'🎪 Rental / Staging (quick setup, frequent teardown)',
    'flow.screenType.o3':'🏟️ Outdoor billboard / Large signage',
    'flow.installMethod.q':'Great. How do you plan to install the display?',
    'flow.installMethod.o1':'🔩 Fixed installation (wall-mounted, embedded)',
    'flow.installMethod.o2':'🦶 Floor-standing (mobile stand, ground support)',
    'flow.screenSize.q':"What screen size do you need? Pick a standard size below, or choose “Custom size” to enter your own.",
    'flow.screenSize.ph':'e.g. 4m × 3m, or 6m wide × 4m high',
    'flow.screenSize.width':'Width (m)',
    'flow.screenSize.height':'Height (m)',
    'flow.screenSize.snap':'Snapped to standard size: {size}',
    'flow.screenSize.custom':'✏️ Custom size (enter W × H)',
    'flow.controlSystem.q':'Which control system do you prefer?',
    'flow.controlSystem.o1':'Novastar','flow.controlSystem.o2':'Huidu','flow.controlSystem.o3':'Colorlight',
    'flow.controlSystem.o1note':'Market leader — widest range, best for fine-pitch & rental, strong global support',
    'flow.controlSystem.o2note':'Cost-effective async controllers — popular for fixed install & signage',
    'flow.controlSystem.o3note':'Strong in rental / staging & video processing — great value',
    'flow.connection.q':'Hard-wired or soft (modular) connection?',
    'flow.connection.o1':'🔗 Hard-wired connection',
    'flow.connection.o1note':'Lower cost · very stable signal · best for fixed installations',
    'flow.connection.o2':'🔌 Soft / modular connection',
    'flow.connection.o2note':'Flexible · quick to maintain/swap · best for rental & staging',
    'flow.viewingDistance.q':"Last question — how far away will your audience typically be from the screen? This sets the optimal pixel pitch.",
    'flow.viewingDistance.o1':'🔍 Very close (< 2m) · pitch P1.2–P1.8',
    'flow.viewingDistance.o2':'📏 Close (2–5m) · pitch P1.8–P2.5',
    'flow.viewingDistance.o3':'🪟 Medium (5–10m) · pitch P2.5–P4',
    'flow.viewingDistance.o4':'🔭 Far (10–20m) · pitch P5–P8',
    'flow.viewingDistance.o5':'🏟️ Very far (20m+) · pitch P10+',
    'flow.customOption':'✍️ Other (type your answer)',
    'flow.customPlaceholder':'Type your answer here…',
    'flow.contact.q':"Perfect! I now have all the technical details I need. Could you share your contact info so I can send you the tailored quote?",
    'flow.complete':"Thank you so much! 🎉 I've gathered everything I need. I'll now prepare a tailored LED display solution and quote for you. You'll receive it shortly!",
  },
  es: {
    'summary.title':'Necesidades Recopiladas','summary.sub':'Requisitos recopilados con éxito',
    'summary.labels.scenario':'Escenario de Uso','summary.labels.installMethod':'Método de Instalación',
    'summary.labels.screenSize':'Dimensiones (An×Al)','summary.labels.controlSystem':'Sistema de Control','summary.labels.connectionType':'Conexión','summary.labels.viewingDistance':'Distancia de Visionado',
    'summary.requirements':'📋 Requisitos del Cliente','summary.contact':'📞 Información de Contacto',
    'summary.notice':'⚡ La cotización será generada y enviada a tu correo. Nuestro equipo te contactará en 24 horas.',
    'summary.reset':'← Nueva Consulta',
    'chat.online':'En línea · Consultor LED','chat.step':'Paso {step}/{total}',
    'contact.name':'Tu Nombre *','contact.email':'Correo Electrónico *','contact.phone':'Teléfono *','contact.company':'Empresa',
    'contact.submit':'Enviar y Obtener Cotización →',
    'contact.errors.name':'Por favor ingresa tu nombre.',
    'contact.errors.emailRequired':'El correo electrónico es obligatorio.',
    'contact.errors.emailInvalid':'Por favor ingresa un correo electrónico válido.',
    'contact.errors.phoneRequired':'El teléfono es obligatorio.',
    'contact.errors.phoneInvalid':'Por favor ingresa un número de teléfono válido.',
    'flow.scenario.q':'¿Dónde se usará esta pantalla?',
    'flow.scenario.o1':'🏢 Interior','flow.scenario.o2':'🌤️ Exterior','flow.screenType.q':'Entendido. ¿Qué tipo de pantalla LED buscas?','flow.screenType.o1':'📺 Instalación fija (montaje en pared, empotrado)','flow.screenType.o2':'🎪 Alquiler / Escenario (montaje rápido, desmontaje frecuente)','flow.screenType.o3':'🏟️ Valla publicitaria exterior / Gran cartel',
    'flow.installMethod.q':'Genial. ¿Cómo planeas instalar la pantalla?',
    'flow.installMethod.o1':'🔩 Instalación fija (montaje en pared, empotrado)',
    'flow.installMethod.o2':'🦶 De pie (soporte móvil, base en el suelo)',
    'flow.screenSize.q':'¿Qué tamaño de pantalla necesitas? Elige un tamaño estándar abajo, o “Tamaño personalizado” para introducir el tuyo.',
    'flow.screenSize.ph':'ej. 4m × 3m, o 6m de ancho × 4m de alto',
    'flow.screenSize.width':'Ancho (m)',
    'flow.screenSize.height':'Alto (m)',
    'flow.screenSize.snap':'Ajustado a tamaño estándar: {size}',
    'flow.screenSize.custom':'✏️ Tamaño personalizado (ancho × alto)',
    'flow.controlSystem.q':'¿Qué sistema de control prefieres?',
    'flow.controlSystem.o1':'Novastar','flow.controlSystem.o2':'Huidu','flow.controlSystem.o3':'Colorlight',
    'flow.controlSystem.o1note':'Líder de mercado — gama más amplia, ideal para paso fino y alquiler, gran soporte global',
    'flow.controlSystem.o2note':'Controladoras asíncronas económicas — populares en instalación fija y señalización',
    'flow.controlSystem.o3note':'Fuerte en alquiler / escenarios y procesamiento de vídeo — gran relación calidad-precio',
    'flow.connection.q':'¿Conexión cableada (rígida) o modular (blanda)?',
    'flow.connection.o1':'🔗 Conexión cableada (rígida)',
    'flow.connection.o1note':'Menor coste · señal muy estable · ideal para instalaciones fijas',
    'flow.connection.o2':'🔌 Conexión modular (blanda)',
    'flow.connection.o2note':'Flexible · fácil de mantener/cambiar · ideal para alquiler y escenarios',
    'flow.viewingDistance.q':'Última pregunta — ¿a qué distancia estará tu audiencia? Esto define el pixel pitch óptimo.',
    'flow.viewingDistance.o1':'🔍 Muy cerca (< 2m) · pitch P1.2–P1.8',
    'flow.viewingDistance.o2':'📏 Cerca (2-5m) · pitch P1.8–P2.5',
    'flow.viewingDistance.o3':'🪟 Medio (5-10m) · pitch P2.5–P4',
    'flow.viewingDistance.o4':'🔭 Lejos (10-20m) · pitch P5–P8',
    'flow.viewingDistance.o5':'🏟️ Muy lejos (20m+) · pitch P10+',
    'flow.contact.q':'¡Perfecto! Ya tengo todos los detalles técnicos. ¿Podrías compartir tus datos de contacto para enviarte la cotización personalizada?',
    'flow.customOption':'✍️ Otro (escribe tu respuesta)',
    'flow.customPlaceholder':'Escribe tu respuesta aquí…',
    'flow.complete':'¡Muchas gracias! 🎉 He reunido todo lo necesario. Ahora prepararé una solución LED personalizada y te la enviaré pronto.',
  },
  pt: {
    'summary.title':'Necessidades Coletadas','summary.sub':'Requisitos coletados com sucesso',
    'summary.labels.scenario':'Cenário de Uso','summary.labels.installMethod':'Método de Instalação',
    'summary.labels.screenSize':'Dimensões (L×A)','summary.labels.controlSystem':'Sistema de Controle','summary.labels.connectionType':'Conexão','summary.labels.viewingDistance':'Distância de Visualização',
    'summary.requirements':'📋 Requisitos do Cliente','summary.contact':'📞 Informações de Contato',
    'summary.notice':'⚡ O orçamento será gerado e enviado para seu e-mail. Nossa equipe fará o acompanhamento em 24 horas.',
    'summary.reset':'← Nova Consulta',
    'chat.online':'Online · Consultor LED','chat.step':'Passo {step}/{total}',
    'contact.name':'Seu Nome *','contact.email':'E-mail *','contact.phone':'Telefone *','contact.company':'Empresa',
    'contact.submit':'Enviar e Receber Orçamento →',
    'contact.errors.name':'Por favor, insira seu nome.',
    'contact.errors.emailRequired':'O e-mail é obrigatório.',
    'contact.errors.emailInvalid':'Por favor, insira um e-mail válido.',
    'contact.errors.phoneRequired':'O telefone é obrigatório.',
    'contact.errors.phoneInvalid':'Por favor, insira um telefone válido.',
    'flow.scenario.q':'Onde esta tela será usada?',
    'flow.scenario.o1':'🏢 Interior','flow.scenario.o2':'🌤️ Exterior','flow.screenType.q':'Entendi. Que tipo de tela LED você procura?','flow.screenType.o1':'📺 Instalação fixa (montagem na parede, embutida)','flow.screenType.o2':'🎪 Aluguel / Palco (montagem rápida, desmontagem frequente)','flow.screenType.o3':'🏟️ Painel publicitário externo / Grande letreiro',
    'flow.installMethod.q':'Ótimo. Como você planeja instalar o painel?',
    'flow.installMethod.o1':'🔩 Instalação fixa (montagem na parede, embutido)',
    'flow.installMethod.o2':'🦶 De chão (suporte móvel, base no solo)',
    'flow.screenSize.q':'Qual tamanho de tela você precisa? Escolha um tamanho padrão abaixo, ou “Tamanho personalizado” para inserir o seu.',
    'flow.screenSize.ph':'ex. 4m × 3m, ou 6m de largura × 4m de altura',
    'flow.screenSize.width':'Largura (m)',
    'flow.screenSize.height':'Altura (m)',
    'flow.screenSize.snap':'Ajustado ao tamanho padrão: {size}',
    'flow.screenSize.custom':'✏️ Tamanho personalizado (largura × altura)',
    'flow.controlSystem.q':'Qual sistema de controle você prefere?',
    'flow.controlSystem.o1':'Novastar','flow.controlSystem.o2':'Huidu','flow.controlSystem.o3':'Colorlight',
    'flow.controlSystem.o1note':'Líder de mercado — maior variedade, melhor para passo fino e locação, forte suporte global',
    'flow.controlSystem.o2note':'Controladoras assíncronas custo-efetivas — populares em instalação fixa e sinalização',
    'flow.controlSystem.o3note':'Forte em locação / palco e processamento de vídeo — ótimo custo-benefício',
    'flow.connection.q':'Conexão cabeada (rígida) ou modular (flexível)?',
    'flow.connection.o1':'🔗 Conexão cabeada (rígida)',
    'flow.connection.o1note':'Menor custo · sinal muito estável · ideal para instalações fixas',
    'flow.connection.o2':'🔌 Conexão modular (flexível)',
    'flow.connection.o2note':'Flexível · fácil manutenção/troca · ideal para aluguel e eventos',
    'flow.viewingDistance.q':'Última pergunta — a que distância seu público estará da tela? Isso define o pixel pitch ideal.',
    'flow.viewingDistance.o1':'🔍 Muito perto (< 2m) · pitch P1.2–P1.8',
    'flow.viewingDistance.o2':'📏 Perto (2-5m) · pitch P1.8–P2.5',
    'flow.viewingDistance.o3':'🪟 Médio (5-10m) · pitch P2.5–P4',
    'flow.viewingDistance.o4':'🔭 Longe (10-20m) · pitch P5–P8',
    'flow.viewingDistance.o5':'🏟️ Muito longe (20m+) · pitch P10+',
    'flow.contact.q':'Perfeito! Agora tenho todos os detalhes técnicos. Poderia compartilhar seus dados de contato para eu enviar o orçamento personalizado?',
    'flow.customOption':'✍️ Outro (escreva sua resposta)',
    'flow.customPlaceholder':'Escreva sua resposta aqui…',
    'flow.complete':'Muito obrigado! 🎉 Reuni tudo que preciso. Vou preparar uma solução LED personalizada e enviar para você em breve.',
  },
  fr: {
    'summary.title':'Besoins Collectés','summary.sub':'Exigences collectées avec succès',
    'summary.labels.scenario':'Scénario d\'Utilisation','summary.labels.installMethod':'Méthode d\'Installation',
    'summary.labels.screenSize':'Dimensions (L×H)','summary.labels.controlSystem':'Système de Contrôle','summary.labels.connectionType':'Connexion','summary.labels.viewingDistance':'Distance de Visionnage',
    'summary.requirements':'📋 Exigences du Client','summary.contact':'📞 Coordonnées',
    'summary.notice':'⚡ Le devis sera généré et envoyé à votre e-mail. Notre équipe vous contactera sous 24 heures.',
    'summary.reset':'← Nouvelle Consultation',
    'chat.online':'En ligne · Consultant LED','chat.step':'Étape {step}/{total}',
    'contact.name':'Votre Nom *','contact.email':'Adresse E-mail *','contact.phone':'Téléphone *','contact.company':'Entreprise',
    'contact.submit':'Envoyer et Recevoir le Devis →',
    'contact.errors.name':'Veuillez saisir votre nom.',
    'contact.errors.emailRequired':'L\'e-mail est requis.',
    'contact.errors.emailInvalid':'Veuillez saisir une adresse e-mail valide.',
    'contact.errors.phoneRequired':'Le téléphone est requis.',
    'contact.errors.phoneInvalid':'Veuillez saisir un numéro de téléphone valide.',
    'flow.scenario.q':'Où cet écran sera-t-il installé ?',
    'flow.scenario.o1':'🏢 Intérieur','flow.scenario.o2':'🌤️ Extérieur','flow.screenType.q':'Compris. Quel type d\'écran LED recherchez-vous ?','flow.screenType.o1':'📺 Installation fixe (montage mural, encastré)','flow.screenType.o2':'🎪 Location / Scène (montage rapide, démontage fréquent)','flow.screenType.o3':'🏟️ Panneau d\'affichage extérieur / Grande enseigne',
    'flow.installMethod.q':'Très bien. Comment prévoyez-vous d\'installer l\'écran ?',
    'flow.installMethod.o1':'🔩 Installation fixe (montage mural, encastré)',
    'flow.installMethod.o2':'🦶 Sur pied (support mobile, base au sol)',
    'flow.screenSize.q':'Quelle taille d\'écran faut-il ? Choisissez une taille standard ci-dessous, ou « Taille personnalisée » pour saisir la vôtre.',
    'flow.screenSize.ph':'ex. 4m × 3m, ou 6m de large × 4m de haut',
    'flow.screenSize.width':'Largeur (m)',
    'flow.screenSize.height':'Hauteur (m)',
    'flow.screenSize.snap':'Ajusté à la taille standard : {size}',
    'flow.screenSize.custom':'✏️ Taille personnalisée (largeur × hauteur)',
    'flow.controlSystem.q':'Quel système de contrôle préférez-vous ?',
    'flow.controlSystem.o1':'Novastar','flow.controlSystem.o2':'Huidu','flow.controlSystem.o3':'Colorlight',
    'flow.controlSystem.o1note':'Leader du marché — plus large gamme, idéal pour pitch fin et location, support mondial solide',
    'flow.controlSystem.o2note':'Contrôleurs asynchrones économiques — populaires en installation fixe et signalétique',
    'flow.controlSystem.o3note':'Fort en location / scène et traitement vidéo — excellent rapport qualité-prix',
    'flow.connection.q':'Connexion filaire (rigide) ou modulaire (souple) ?',
    'flow.connection.o1':'🔗 Connexion filaire (rigide)',
    'flow.connection.o1note':'Coût plus bas · signal très stable · idéal pour installations fixes',
    'flow.connection.o2':'🔌 Connexion modulaire (souple)',
    'flow.connection.o2note':'Flexible · entretien/échange rapide · idéal pour location & événements',
    'flow.viewingDistance.q':'Dernière question — à quelle distance votre public sera-t-il de l\'écran ? Cela définit le pas de pixel optimal.',
    'flow.viewingDistance.o1':'🔍 Très proche (< 2m) · pas P1.2–P1.8',
    'flow.viewingDistance.o2':'📏 Proche (2-5m) · pas P1.8–P2.5',
    'flow.viewingDistance.o3':'🪟 Moyen (5-10m) · pas P2.5–P4',
    'flow.viewingDistance.o4':'🔭 Loin (10-20m) · pas P5–P8',
    'flow.viewingDistance.o5':'🏟️ Très loin (20m+) · pas P10+',
    'flow.contact.q':'Parfait ! J\'ai maintenant tous les détails techniques. Pourriez-vous partager vos coordonnées pour que je vous envoie le devis personnalisé ?',
    'flow.customOption':'✍️ Autre (écrivez votre réponse)',
    'flow.customPlaceholder':'Écrivez votre réponse ici…',
    'flow.complete':'Merci beaucoup ! 🎉 J\'ai rassemblé tout ce dont j\'ai besoin. Je vais préparer une solution LED personnalisée et vous l\'envoyer bientôt.',
  },
};


const LEO_GREETING = {
  en:"Hi there! 👋 I'm Leo, your LED display consultant at LEDOVIX. I'll help you choose the right screen — size, pixel pitch, installation — and put together a quick quote.",
  es:"¡Hola! 👋 Soy Leo, tu consultor de pantallas LED en LEDOVIX. Te ayudo a elegir la pantalla ideal y a preparar una cotización rápida.",
  pt:"Olá! 👋 Sou o Leo, seu consultor de telas LED na LEDOVIX. Ajudo você a escolher a tela ideal e a preparar um orçamento rápido.",
  fr:"Bonjour ! 👋 Je suis Leo, votre consultant en écrans LED chez LEDOVIX. Je vous aide à choisir la bonne solution et à faire un devis rapide."
};


export { LEO_GREETING };

export function translate(language, key, params = {}) {
  let text = translations[language]?.[key] ?? translations.en[key] ?? key;
  for (const [name, value] of Object.entries(params)) text = text.replace(`{${name}}`, value);
  return text;
}

export function formatSize(width, height) {
  return `${width.toFixed(1)}m × ${height.toFixed(1)}m`;
}

export function snapSize(value) {
  return Math.max(0.5, Math.round(value * 2) / 2);
}

export function optionLabel(value) {
  return value && typeof value === 'object' ? value.display ?? value.label : value;
}

export function getFlow(language, collectedNeeds = {}) {
  const t = (key) => translate(language, key);
  return [
    {id:'scenario',question:t('flow.scenario.q'),field:'scenario',options:[t('flow.scenario.o1'),t('flow.scenario.o2')]},
    {id:'screenType',question:t('flow.screenType.q'),field:'screenType',options:[t('flow.screenType.o1'),t('flow.screenType.o2'),t('flow.screenType.o3')]},
    {id:'installMethod',question:t('flow.installMethod.q'),field:'installMethod',options:[t('flow.installMethod.o1'),t('flow.installMethod.o2')],skip: isRentalScenario(collectedNeeds)},
    // Screen size: standard presets as buttons; the last "custom" option opens the
    // W×H input (customAction) — keeps the original free-size box, button-primary.
    {id:'screenSize',question:t('flow.screenSize.q'),field:'screenSize',
      options:[
        {label:'2.0m × 1.5m', w:2, h:1.5},
        {label:'3.0m × 2.0m', w:3, h:2},
        {label:'4.0m × 3.0m', w:4, h:3},
        {label:'5.0m × 3.0m', w:5, h:3},
        {label:'6.0m × 4.0m', w:6, h:4},
        {label:'8.0m × 4.0m', w:8, h:4},
        {label:'10.0m × 5.0m', w:10, h:5},
      ],
      customAction:'showScreenSizeInput', customLabel:t('flow.screenSize.custom')},
    {id:'controlSystem',question:t('flow.controlSystem.q'),field:'controlSystem',options:[
      {label:t('flow.controlSystem.o1'), brand:'诺瓦 Novastar', note:t('flow.controlSystem.o1note')},
      {label:t('flow.controlSystem.o2'), brand:'灰度 Huidu', note:t('flow.controlSystem.o2note')},
      {label:t('flow.controlSystem.o3'), brand:'卡莱特 Colorlight', note:t('flow.controlSystem.o3note')},
    ]},
    {id:'connectionType',question:t('flow.connection.q'),field:'connectionType',options:[
      {label:t('flow.connection.o1'), note:t('flow.connection.o1note'), kind:'hard'},
      {label:t('flow.connection.o2'), note:t('flow.connection.o2note'), kind:'soft'},
    ]},
    {id:'viewingDistance',question:t('flow.viewingDistance.q'),field:'viewingDistance',options:[t('flow.viewingDistance.o1'),t('flow.viewingDistance.o2'),t('flow.viewingDistance.o3'),t('flow.viewingDistance.o4'),t('flow.viewingDistance.o5')],skip: isOutdoorBillboard(collectedNeeds)},
    {id:'contact',question:t('flow.contact.q'),field:'contact',isContact:true},
  ].filter(step => !step.skip);
}

// Branches use English backend values even when the customer changes language.
function isRentalScenario(needs) {
  return /rental|租赁|舞台|演出|活动|event|concert|stage|festival|touring|roadshow/i.test(
    [needs.scenario, needs.screenType].join(' ')
  );
}

function isOutdoorBillboard(needs) {
  return /outdoor|户外|室外|广告|billboard/i.test([needs.scenario, needs.screenType].join(' ')) &&
    !isRentalScenario(needs);
}
