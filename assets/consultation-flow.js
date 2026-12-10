const translations = {
  zh: {
    'chat.step': '第 {step}/{total} 步',
    'summary.title': '项目需求已收集',
    'summary.labels.scenario': '使用场景',
    'summary.labels.installMethod': '安装方式',
    'summary.labels.screenSize': '屏幕尺寸',
    'summary.labels.controlSystem': '控制系统',
    'summary.labels.connectionType': '接线方式',
    'summary.labels.viewingDistance': '观看距离',
    'summary.reset': '开始新的咨询',
    'contact.name': '姓名 *', 'contact.email': '邮箱 *',
    'contact.phone': '电话号码 *', 'contact.company': '公司名称（可选）',
    'contact.submit': '提交报价申请',
    'contact.errors.name': '请输入姓名。',
    'contact.errors.emailInvalid': '请输入有效的邮箱地址。',
    'contact.errors.phoneInvalid': '请输入有效的电话号码。',
    'flow.scenario.q': '这块显示屏会用在室内还是户外？',
    'flow.scenario.o1': '🏢 室内', 'flow.scenario.o2': '🌤️ 户外',
    'flow.screenType.q': '你想做哪种类型的 LED 显示屏？',
    'flow.screenType.o1': '📺 固定安装（壁挂或嵌入）',
    'flow.screenType.o2': '🎪 租赁或舞台屏（经常拆装）',
    'flow.screenType.o3': '🏟️ 户外广告屏或大型标牌',
    'flow.installMethod.q': '你打算怎么安装这块显示屏？',
    'flow.installMethod.o1': '🔩 固定安装（壁挂或嵌入）',
    'flow.installMethod.o2': '🦶 落地安装（移动支架或地面支撑）',
    'flow.screenSize.q': '你需要多大的显示屏？可以选常用尺寸，也可以输入宽和高。',
    'flow.screenSize.width': '宽度（米）',
    'flow.screenSize.height': '高度（米）',
    'flow.screenSize.snap': '按标准箱体取整后为 {size}',
    'flow.screenSize.custom': '✏️ 自定义尺寸',
    'flow.controlSystem.q': '你偏好哪一种控制系统？',
    'flow.controlSystem.o1': '诺瓦 Novastar',
    'flow.controlSystem.o2': '灰度 Huidu',
    'flow.controlSystem.o3': '卡莱特 Colorlight',
    'flow.controlSystem.o1note': '产品线较全，常用于小间距和租赁项目',
    'flow.controlSystem.o2note': '常用于固定安装和标牌，较经济',
    'flow.controlSystem.o3note': '常用于租赁演出和视频处理',
    'flow.connection.q': '你希望用硬连接，还是软连接？',
    'flow.connection.o1': '🔗 硬连接',
    'flow.connection.o1note': '结构稳定，适合固定安装',
    'flow.connection.o2': '🔌 软连接（模块化）',
    'flow.connection.o2note': '拆换灵活，适合租赁和舞台',
    'flow.viewingDistance.q': '观众通常离屏幕多远？',
    'flow.viewingDistance.o1': '🔍 很近（不到 2 米）· P1.2–P1.8',
    'flow.viewingDistance.o2': '📏 较近（2–5 米）· P1.8–P2.5',
    'flow.viewingDistance.o3': '🪟 中等（5–10 米）· P2.5–P4',
    'flow.viewingDistance.o4': '🔭 较远（10–20 米）· P5–P8',
    'flow.viewingDistance.o5': '🏟️ 很远（20 米及以上）· P10+',
    'flow.customOption': '✍️ 其他（自己填写）',
    'flow.customPlaceholder': '请输入你的答案…',
    'flow.contact.q': '项目需求已记下。你方便留下联系方式，让 Leo 审核报价后联系你吗？',
  },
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
  zh: '你好，我是 Leo 的助手。我会一步一步了解你的显示屏需求，让 Leo 审核后为你准备报价。',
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

// Recognize what the visitor explicitly answered for the current step.
// Ambiguous descriptions stay in the conversation and lead back to that same question.
const choiceAliases = {
  scenario: [
    /\bindoor(s)?\b|\binterior\b|en intérieur|室内|戶內|户内/i,
    /\boutdoor(s)?\b|open[ -]air|\bexterior\b|ao ar livre|extérieur|户外|戶外|室外|露天/i,
  ],
  screenType: [
    /\bfixed\b|\bfij[oa]\b|\bfix[oa]\b|\bfixe\b|permanent|固定/i,
    /\brental\b|\bstaging\b|alquiler|locação|location|租赁|租賃|舞台|演出/i,
    /\bbillboard\b|large signage|panel publicitario|panneau publicitaire|广告屏|廣告屏|大型标牌/i,
  ],
  installMethod: [
    /\bfixed\b|wall[ -]mount|wall hanging|mural|encastr|parede|壁挂|挂墙|固定安装|嵌入/i,
    /floor[ -]standing|ground support|mobile stand|soporte móvil|chão|autoportant|落地|移动支架/i,
  ],
  controlSystem: [/nova\s*star|诺瓦|諾瓦/i, /hui\s*du|灰度/i, /color\s*light|卡莱特|卡萊特/i],
  connectionType: [/hard[ -]wired|rígida|filaire|硬连接|硬連接/i, /\bsoft\b|modular|souple|软连接|軟連接/i],
};

const normalizeLabel = (text) => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const toNumber = (text) => Number(text.replace(',', '.'));

export function isAdviceQuestion(text) {
  return /[?？]\s*$|^(?:(?:what|how|why|which|can you|could you|is it|do i|does it)\b|[¿¡]|(?:请问|請問|什么是|什麼是|为什么|為什麼|能不能|能否|怎么算|怎麼算|怎么选|怎麼選|多少钱)|(?:qué|cómo|qual|quanto|pourquoi|comment|combien)\b)/iu.test(text.trim());
}

export function readTypedAnswer(text, step) {
  const normalized = text.normalize('NFKC');
  const label = normalizeLabel(text);
  const selected = step.options.findIndex((item) => normalizeLabel(optionLabel(item)) === label);
  if (selected !== -1) return { selected };

  if (step.id === 'screenSize') {
    const pair = normalized.match(/(\d+(?:[.,]\d+)?)\s*(?:m\b|米)?\s*(?:[x×*]|\bby\b)\s*(\d+(?:[.,]\d+)?)(?![\d.,]|\s*(?:mm|cm|ft|feet|inch|inches|pixels?\b|px\b|像素|厘米|毫米|英尺))/i) ??
      normalized.match(/宽(?:度)?\s*(\d+(?:[.,]\d+)?)\s*(?:m\b|米)?\s*[,，、]?\s*高(?:度)?\s*(\d+(?:[.,]\d+)?)(?![\d.,]|\s*(?:mm|cm|ft|feet|inch|inches|pixels?\b|px\b|像素|厘米|毫米|英尺))/i);
    if (!pair) return null;
    const width = toNumber(pair[1]);
    const height = toNumber(pair[2]);
    if (!(width > 0 && height > 0 && Number.isFinite(width) && Number.isFinite(height))) return null;
    return { value: { width: snapSize(width), height: snapSize(height), display: formatSize(snapSize(width), snapSize(height)) } };
  }

  if (step.id === 'viewingDistance') {
    const ranges = ['2-5', '5-10', '10-20'];
    const range = normalized.match(/(\d+)\s*[-–—~至到]\s*(\d+)/u);
    if (range) {
      const index = ranges.indexOf(`${range[1]}-${range[2]}`);
      return index === -1 ? null : { selected: index + 1 };
    }
    if (/(?:under|less than|不到|小于|少于)\s*2\s*(?:m\b|米)|^\s*<\s*2/.test(normalized.toLowerCase())) return { selected: 0 };
    const meters = normalized.match(/(?:^|\D)(\d+(?:[.,]\d+)?)\s*(?:m\b|meters?\b|metres?\b|metros?\b|米)(?!\s*[²2])/i) ??
      normalized.match(/^\s*(\d+(?:[.,]\d+)?)\s*$/);
    if (meters && Number.isFinite(toNumber(meters[1])) && toNumber(meters[1]) > 0) {
      // Keep the actual distance for review instead of replacing it with a range label.
      return { value: `${toNumber(meters[1])} m` };
    }
  }

  if (/\b(?:not|unsure|undecided)\b|不确定|不確定|不在|不是|还没定|尚未/.test(normalized.toLowerCase())) return null;
  const matches = (choiceAliases[step.id] ?? []).map((pattern, index) => pattern.test(normalized) ? index : -1)
    .filter((index) => index >= 0);
  return matches.length === 1 ? { selected: matches[0] } : null;
}

export function firstAdviceSentence(text, language) {
  const plain = text.replace(/\*\*|__/g, '').replace(/^\s*(?:[-*•]|\d+[.)])\s+/gm, '').trim();
  const sentences = new Intl.Segmenter(language, { granularity: 'sentence' }).segment(plain);
  for (const { segment } of sentences) {
    const statement = segment.trim();
    if (statement.length >= 10 && statement.length <= 280 && !/[?？:：\n]/.test(statement) && !isAdviceQuestion(statement)) {
      return statement;
    }
  }
  return '';
}
