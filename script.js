/* ==========================================================================
   FOLJ HYDERABAD — BILINGUAL INTERACTIVE CHRISTMAS INVITATION
   Central Configuration, Natural Hindi/English Dictionary & Controller
   ========================================================================== */

const INVITATION_CONFIG = {
  eventName: 'Carols Under the Christmas Lights',
  organisation: 'FOLJ Hyderabad',
  ministry: 'Ankit Sajwan Ministries',
  tagline: 'One Family. One Faith. One Celebration.',
  dateDisplay: 'Friday, 18 December 2026',
  timeDisplay: '5:00 PM – 8:00 PM IST',
  venueName: 'Chirag Cafe, Secunderabad',
  startISO: '2026-12-18T17:00:00+05:30',
  endISO: '2026-12-18T20:00:00+05:30',
  // Exact Google Maps link for Chirag Cafe, Secunderabad
  mapsUrl: 'https://maps.app.goo.gl/BdQ8XVxsZjSqipYJ6',
  // Contact WhatsApp number (international format without +)
  contactPhone: '919623229245',
  // Optional: set your hosted HTTPS URL here (e.g. 'https://godsrighteousness.github.io/christmascarolinvitation/')
  // Leave empty to automatically use the live hosted URL.
  publicWebsiteUrl: '',
  posterDownloadFilename: 'FOLJ-Hyderabad-Christmas-Carols-2026.jpg',
  assets: {
    logo: 'logo.png',
    founders: 'founders.jpg',
    christmasBg: 'christmas.jpg',
    bethlehemBg: 'bethlehem.jpg',
    poster: 'poster.jpg',
    music: 'music.mp3'
  }
};

const TRANSLATIONS = {
  en: {
    docTitle: 'Carols Under the Christmas Lights | FOLJ Hyderabad',
    chapters: [
      'The Sealed Invitation',
      'The Grand Christmas Reveal',
      'The Reason for the Season',
      'Celebrating as One Family',
      'Save the Date',
      'Your Invitation and Christmas Blessing'
    ],
    env: {
      org: 'FOLJ HYDERABAD',
      lead: 'Something beautiful awaits you this Christmas.',
      invited: 'You are warmly invited.',
      cardKicker: 'FOLJ HYDERABAD',
      cardTitle: 'Carols Under the<br />Christmas Lights',
      cardDate: '18 December 2026',
      tapPrompt: 'Tap to open your invitation',
      opening: 'Opening your invitation…',
      skip: 'Skip opening animation',
      ariaOpen: 'Tap to open your invitation'
    },
    reveal: {
      presents: 'FOLJ HYDERABAD PRESENTS',
      titleLine1: 'Carols',
      titleLine2: 'Under the',
      titleLine3: 'Christmas Lights',
      tagline: 'One Family. One Faith. One Celebration.',
      date: '18 December 2026',
      subtitle: 'An evening of worship, joy and the wonder of Christmas.',
      cta: 'Discover the Celebration',
      swipeHint: 'Swipe to discover more.'
    },
    scripture: {
      eyebrow: 'THE REASON FOR THE SEASON',
      heading: 'The Light of the World',
      quote1: '“For unto us a child is born, unto us a son is given.”',
      ref1: '— Isaiah 9:6, KJV',
      body: 'Christmas is the celebration of the greatest gift ever given — Jesus Christ, our Saviour, our hope and the light of the world.',
      quote2: '“For unto you is born this day in the city of David a Saviour, which is Christ the Lord.”',
      ref2: '— Luke 2:11, KJV'
    },
    founders: {
      eyebrow: 'CELEBRATING AS ONE FAMILY',
      heading: 'One Family. One Faith. One Celebration.',
      name1: 'APOSTLE ANKIT SAJWAN',
      name2: '& PASTOR MONIKA SAJWAN',
      role: 'Founders — Ankit Sajwan Ministries',
      message: 'This Christmas, let us come together as one family to celebrate the birth of our Lord Jesus Christ, rejoice in His goodness and share the beauty of fellowship.',
      fallbackTitle: 'Ankit Sajwan Ministries',
      fallbackSub: 'FOLJ Hyderabad',
      photoAlt: 'Apostle Ankit Sajwan and Pastor Monika Sajwan'
    },
    details: {
      eyebrow: 'SAVE THE DATE',
      heading: 'An Evening to Remember',
      day: 'FRIDAY',
      dateNum: '18',
      monthYear: 'DECEMBER 2026',
      time: '5:00 PM — 8:00 PM',
      tz: 'IST',
      venue: 'Chirag Cafe, Secunderabad',
      cdDays: 'Days',
      cdHours: 'Hours',
      cdMinutes: 'Minutes',
      cdSeconds: 'Seconds',
      liveNow: 'The celebration is happening now — welcome!',
      ended: 'Thank you for celebrating Christmas with FOLJ Hyderabad.',
      act1: 'Christmas Carols',
      act2: 'Joyful Fellowship',
      act3: 'Exciting Games, Gifts & Rewards',
      act4: 'Tea, Coffee & Snacks',
      googleCal: 'Google Calendar',
      directions: 'Get Directions',
      queryPrompt: 'Have any questions or need help?',
      contactBtn: 'WhatsApp Us: +91 96232 29245',
      contactMsg: 'Hello FOLJ Hyderabad! I have a question regarding the Christmas Carols celebration on 18 December 2026.'
    },
    blessing: {
      heading: 'There Is a Place for You',
      invite: 'Bring your family, invite your friends, and join us for a beautiful evening of Christmas carols, exciting games with gifts, joyful fellowship and the celebration of our Saviour.',
      quote: '“Glory to God in the highest, and on earth peace, good will toward men.”',
      ref: '— Luke 2:14, KJV',
      wish: 'May the joy of Christ fill your heart, your home and your Christmas.',
      merry: 'Merry Christmas',
      withLove: 'With love,',
      org: 'FOLJ HYDERABAD'
    },
    poster: {
      tapToView: 'Tap to view full poster',
      modalTitle: 'Official Event Poster',
      ariaPreview: 'View full invitation poster',
      ariaZoomIn: 'Zoom in poster',
      ariaZoomOut: 'Zoom out poster',
      ariaClose: 'Close poster'
    },
    actions: {
      shareWhatsApp: 'Share on WhatsApp (Poster + Invite)',
      shareLiveLink: 'Share Live Invitation Link',
      viewPoster: 'View Poster',
      savePoster: 'Save Poster',
      copyLink: 'Copy Link',
      experienceAgain: 'Experience Again'
    },
    music: {
      idle: 'Carol',
      playing: 'Playing',
      ariaPlay: 'Play background music',
      ariaPause: 'Pause background music',
      ariaMute: 'Mute background music',
      ariaUnmute: 'Unmute background music'
    },
    nav: {
      ariaPrev: 'Previous page',
      ariaNext: 'Next page',
      ariaNav: 'Invitation pages navigation',
      pageLabel: 'Page'
    },
    share: {
      websiteText:
        'You are warmly invited to *Carols Under the Christmas Lights* by FOLJ Hyderabad — Ankit Sajwan Ministries.\n\n' +
        'One Family. One Faith. One Celebration.\n\n' +
        'Date: Friday, 18 December 2026\n' +
        'Time: 5:00 PM – 8:00 PM IST\n' +
        'Venue: Chirag Cafe, Secunderabad\n' +
        'Highlights: Christmas Carols, Exciting Games with Gifts, Fellowship & Refreshments\n\n' +
        'Open the interactive invitation:',
      calendarDesc:
        'One Family. One Faith. One Celebration.\nPresented by FOLJ Hyderabad — Ankit Sajwan Ministries.\nChristmas Carols, Joyful Fellowship, Exciting Games, Gifts & Rewards, Tea, Coffee & Snacks.'
    },
    toasts: {
      hostRequired: 'Please host this invitation online first before sharing the public link.',
      linkCopied: 'Invitation link copied.',
      copyFailed: 'Could not copy automatically. Please copy the link from your browser.',
      sharedSuccess: 'Invitation shared.',
      posterShared: 'Invitation poster shared.',
      posterFallbackDownload: 'Poster saved. Please attach the saved image in WhatsApp to share it.',
      posterSaved: 'Event poster downloaded.',
      posterOpenedTab: 'Poster opened in a new tab — long-press or save it to your device.',
      musicTapAgain: 'Tap again to start the background carol.',
      musicUnsupported: 'Background music could not be played on this device.'
    }
  },

  hi: {
    docTitle: 'क्रिसमस की रोशनी के साथ क्रिसमस कैरोल्स | FOLJ हैदराबाद',
    chapters: [
      'मुहरबंद निमंत्रण',
      'भव्य क्रिसमस निमंत्रण',
      'क्रिसमस का सच्चा अर्थ',
      'एक परिवार के रूप में उत्सव',
      'तारीख़ याद रखें',
      'आपका निमंत्रण और क्रिसमस आशीष'
    ],
    env: {
      org: 'FOLJ हैदराबाद',
      lead: 'इस क्रिसमस, कुछ बेहद ख़ास आपका इंतज़ार कर रहा है।',
      invited: 'आप सपरिवार सादर आमंत्रित हैं।',
      cardKicker: 'FOLJ हैदराबाद',
      cardTitle: 'क्रिसमस की रोशनी के साथ<br />क्रिसमस कैरोल्स',
      cardDate: '18 दिसंबर 2026',
      tapPrompt: 'निमंत्रण खोलने के लिए दबाएँ',
      opening: 'आपका निमंत्रण खुल रहा है…',
      skip: 'सीधा आगे बढ़ें',
      ariaOpen: 'निमंत्रण खोलने के लिए दबाएँ'
    },
    reveal: {
      presents: 'FOLJ हैदराबाद प्रस्तुत करता है',
      titleLine1: 'क्रिसमस कैरोल्स',
      titleLine2: 'क्रिसमस की रोशनी',
      titleLine3: 'के साथ',
      tagline: 'एक परिवार। एक विश्वास। एक उत्सव।',
      date: '18 दिसंबर 2026',
      subtitle: 'आराधना, आनंद और क्रिसमस की रौनक से भरी एक ख़ास शाम।',
      cta: 'उत्सव की झलक देखें',
      swipeHint: 'आगे देखने के लिए स्वाइप करें'
    },
    scripture: {
      eyebrow: 'क्रिसमस का सच्चा अर्थ',
      heading: 'जगत की ज्योति',
      quote1: '“क्योंकि हमारे लिये एक बालक उत्पन्न हुआ, हमें एक पुत्र दिया गया है।”',
      ref1: '— यशायाह 9:6 (पवित्र बाइबिल)',
      body: 'क्रिसमस उस सबसे अनमोल उपहार का जश्न है जो दुनिया को मिला — हमारे उद्धारकर्ता प्रभु यीशु मसीह, जो हमारी आशा और जगत की ज्योति हैं।',
      quote2: '“कि आज दाऊद के नगर में तुम्हारे लिये एक उद्धारकर्ता जन्मा है, और यही मसीह प्रभु है।”',
      ref2: '— लूका 2:11 (पवित्र बाइबिल)'
    },
    founders: {
      eyebrow: 'एक परिवार के रूप में उत्सव',
      heading: 'एक परिवार। एक विश्वास। एक उत्सव।',
      name1: 'अपोस्टल अंकित सजवान',
      name2: 'एवं पास्टर मोनिका सजवान',
      role: 'संस्थापक — अंकित सजवान मिनिस्ट्रीज़',
      message: 'आइए, इस क्रिसमस हम सब एक परिवार की तरह मिलें, प्रभु यीशु मसीह के जन्म का आनंद मनाएँ, उनकी भलाई का धन्यवाद करें और प्यारी संगति का हिस्सा बनें।',
      fallbackTitle: 'अंकित सजवान मिनिस्ट्रीज़',
      fallbackSub: 'FOLJ हैदराबाद',
      photoAlt: 'अपोस्टल अंकित सजवान एवं पास्टर मोनिका सजवान'
    },
    details: {
      eyebrow: 'तारीख़ याद रखें',
      heading: 'एक यादगार शाम',
      day: 'शुक्रवार',
      dateNum: '18',
      monthYear: 'दिसंबर 2026',
      time: 'शाम 5:00 — 8:00 बजे',
      tz: 'IST',
      venue: 'चिराग कैफ़े, सिकंदराबाद',
      cdDays: 'दिन',
      cdHours: 'घंटे',
      cdMinutes: 'मिनट',
      cdSeconds: 'सेकंड',
      liveNow: 'उत्सव अभी चल रहा है — आपका हार्दिक स्वागत है!',
      ended: 'FOLJ हैदराबाद के साथ क्रिसमस मनाने के लिए हृदय से धन्यवाद।',
      act1: 'क्रिसमस कैरोल्स',
      act2: 'आनंदमय संगति',
      act3: 'मज़ेदार खेल, उपहार और इनाम',
      act4: 'चाय, कॉफ़ी और स्नैक्स',
      googleCal: 'गूगल कैलेंडर में जोड़ें',
      directions: 'लोकेशन देखें',
      queryPrompt: 'किसी भी जानकारी या सहायता के लिए संपर्क करें:',
      contactBtn: 'WhatsApp करें: +91 96232 29245',
      contactMsg: 'नमस्ते FOLJ हैदराबाद! मुझे 18 दिसंबर 2026 के क्रिसमस कैरोल्स कार्यक्रम के बारे में जानकारी चाहिए।'
    },
    blessing: {
      heading: 'आपके लिए एक ख़ास जगह है',
      invite: 'अपने परिवार और दोस्तों के साथ ज़रूर आइए — क्रिसमस कैरोल्स, मज़ेदार खेल, उपहारों, प्यारी संगति और हमारे उद्धारकर्ता के उत्सव की इस खूबसूरत शाम में शामिल हों।',
      quote: '“आकाश में परमेश्वर की महिमा और पृथ्वी पर उन मनुष्यों में जिनसे वह प्रसन्न है, शान्ति हो।”',
      ref: '— लूका 2:14 (पवित्र बाइबिल)',
      wish: 'प्रभु यीशु का आनंद आपके दिल, आपके घर और आपके इस क्रिसमस को खुशियों से भर दे।',
      merry: 'क्रिसमस की ढेर सारी शुभकामनाएँ',
      withLove: 'सप्रेम,',
      org: 'FOLJ हैदराबाद'
    },
    poster: {
      tapToView: 'पूरा पोस्टर देखने के लिए दबाएँ',
      modalTitle: 'आधिकारिक निमंत्रण पोस्टर',
      ariaPreview: 'पूरा निमंत्रण पोस्टर देखें',
      ariaZoomIn: 'पोस्टर बड़ा करें',
      ariaZoomOut: 'पोस्टर छोटा करें',
      ariaClose: 'पोस्टर बंद करें'
    },
    actions: {
      shareWhatsApp: 'WhatsApp पर साझा करें (पोस्टर + निमंत्रण)',
      shareLiveLink: 'लाइव लिंक साझा करें',
      viewPoster: 'पोस्टर देखें',
      savePoster: 'पोस्टर सेव करें',
      copyLink: 'लिंक कॉपी करें',
      experienceAgain: 'फिर से देखें'
    },
    music: {
      idle: 'कैरोल',
      playing: 'बज रहा है',
      ariaPlay: 'पृष्ठभूमि संगीत चलाएँ',
      ariaPause: 'पृष्ठभूमि संगीत रोकें',
      ariaMute: 'संगीत म्यूट करें',
      ariaUnmute: 'संगीत अनम्यूट करें'
    },
    nav: {
      ariaPrev: 'पिछला पृष्ठ',
      ariaNext: 'अगला पृष्ठ',
      ariaNav: 'निमंत्रण पृष्ठ नेविगेशन',
      pageLabel: 'पृष्ठ'
    },
    share: {
      websiteText:
        'आप *क्रिसमस की रोशनी के साथ क्रिसमस कैरोल्स* (FOLJ हैदराबाद — अंकित सजवान मिनिस्ट्रीज़) में सपरिवार सादर आमंत्रित हैं।\n\n' +
        'एक परिवार। एक विश्वास। एक उत्सव।\n\n' +
        'तिथि: शुक्रवार, 18 दिसंबर 2026\n' +
        'समय: शाम 5:00 – 8:00 बजे (IST)\n' +
        'स्थान: चिराग कैफ़े, सिकंदराबाद\n' +
        'विशेष: क्रिसमस कैरोल्स, मज़ेदार खेल, उपहार व इनाम, संगति एवं चाय-नाश्ता\n\n' +
        'इंटरैक्टिव निमंत्रण खोलें:',
      calendarDesc:
        'एक परिवार। एक विश्वास। एक उत्सव।\nFOLJ हैदराबाद — अंकित सजवान मिनिस्ट्रीज़ की प्रस्तुति।\nक्रिसमस कैरोल्स, आनंदमय संगति, मज़ेदार खेल, उपहार और इनाम, चाय, कॉफ़ी और स्नैक्स।'
    },
    toasts: {
      hostRequired: 'सार्वजनिक लिंक साझा करने से पहले कृपया इस निमंत्रण को ऑनलाइन होस्ट करें।',
      linkCopied: 'निमंत्रण लिंक कॉपी हो गया।',
      copyFailed: 'लिंक कॉपी नहीं हो सका। कृपया ब्राउज़र से लिंक कॉपी करें।',
      sharedSuccess: 'निमंत्रण साझा किया गया।',
      posterShared: 'निमंत्रण पोस्टर साझा किया गया।',
      posterFallbackDownload: 'पोस्टर सेव हो गया। कृपया इसे WhatsApp में अटैच करके साझा करें।',
      posterSaved: 'निमंत्रण पोस्टर डाउनलोड हो गया।',
      posterOpenedTab: 'पोस्टर नए टैब में खुला है — इसे अपने डिवाइस में सेव करें।',
      musicTapAgain: 'संगीत चलाने के लिए कृपया फिर से दबाएँ।',
      musicUnsupported: 'इस डिवाइस पर पृष्ठभूमि संगीत नहीं चल सका।'
    }
  }
};

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LANG_STORAGE_KEY = 'folj_christmas_lang';

  const state = {
    lang: 'en',
    currentChapter: 0,
    totalChapters: 6,
    isEnvelopeOpened: false,
    isOpeningAnimationRunning: false,
    posterAvailable: false,
    musicAvailable: false,
    userPausedMusic: false,
    countdownState: 'upcoming'
  };

  let envelopeTimers = [];
  let toastTimer = null;

  const topControls = document.querySelector('.top-controls');
  const langEnBtn = document.getElementById('lang-en-btn');
  const langHiBtn = document.getElementById('lang-hi-btn');

  const chapters = Array.from(document.querySelectorAll('.chapter'));
  const chapterNav = document.getElementById('chapter-nav');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const progressDots = Array.from(document.querySelectorAll('.progress-dot'));
  const pageCounter = document.getElementById('page-counter');

  const envelopeBtn = document.getElementById('envelope-trigger');
  const skipIntroBtn = document.getElementById('skip-intro-btn');
  const goldenBloom = document.getElementById('golden-bloom');
  const tapPrompt = document.getElementById('tap-prompt');

  const googleCalendarBtn = document.getElementById('google-calendar-btn');
  const contactWhatsAppBtn = document.getElementById('contact-whatsapp-btn');
  const shareWhatsAppBtn = document.getElementById('share-whatsapp-btn');
  const shareLiveLinkBtn = document.getElementById('share-live-link-btn');
  const viewPosterBtn = document.getElementById('view-poster-btn');
  const savePosterBtn = document.getElementById('save-poster-btn');
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const replayBtn = document.getElementById('replay-btn');

  const posterPreviewCard = document.getElementById('poster-preview-card');
  const posterPreviewTrigger = document.getElementById('poster-preview-trigger');
  const posterModal = document.getElementById('poster-modal');
  const posterBackdrop = document.getElementById('poster-backdrop');
  const posterCloseBtn = document.getElementById('poster-close-btn');
  const posterZoomBtn = document.getElementById('poster-zoom-btn');
  const posterModalBody = document.getElementById('poster-modal-body');
  const posterModalImg = document.getElementById('poster-modal-img');
  const toastEl = document.getElementById('toast');

  const audioEl = document.getElementById('bg-music');
  const musicPlayBtn = document.getElementById('music-play-btn');
  const musicMuteBtn = document.getElementById('music-mute-btn');
  const musicStatusLabel = document.getElementById('music-status-label');

  function t(path) {
    const parts = path.split('.');
    let node = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
    for (let i = 0; i < parts.length; i++) {
      if (node == null) return '';
      node = node[parts[i]];
    }
    return node == null ? '' : node;
  }

  function showToast(message) {
    if (!toastEl || !message) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3400);
  }

  function probeImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = src;
    });
  }

  function clearEnvelopeTimers() {
    envelopeTimers.forEach((id) => clearTimeout(id));
    envelopeTimers = [];
  }

  function detectInitialLanguage() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get('lang') || '').toLowerCase();
      if (urlLang === 'hi' || urlLang === 'en') return urlLang;
    } catch {}

    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'hi' || saved === 'en') return saved;
    } catch {}

    return 'en';
  }

  function updateContactLink() {
    if (!contactWhatsAppBtn) return;
    contactWhatsAppBtn.href = `https://wa.me/${INVITATION_CONFIG.contactPhone}?text=${encodeURIComponent(t('details.contactMsg'))}`;
  }

  function applyLanguage(lang, persist) {
    const normalized = lang === 'hi' ? 'hi' : 'en';
    state.lang = normalized;

    document.documentElement.setAttribute('lang', normalized);
    document.title = t('docTitle');

    langEnBtn.classList.toggle('is-active', normalized === 'en');
    langEnBtn.setAttribute('aria-pressed', String(normalized === 'en'));
    langHiBtn.classList.toggle('is-active', normalized === 'hi');
    langHiBtn.setAttribute('aria-pressed', String(normalized === 'hi'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      if (value) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const value = t(key);
      if (value) el.innerHTML = value;
    });

    if (state.isOpeningAnimationRunning && tapPrompt) {
      tapPrompt.textContent = t('env.opening');
    }

    const chapterLabels = TRANSLATIONS[normalized].chapters;
    chapters.forEach((sec, idx) => {
      if (chapterLabels[idx]) sec.setAttribute('aria-label', chapterLabels[idx]);
    });

    envelopeBtn.setAttribute('aria-label', t('env.ariaOpen'));
    prevBtn.setAttribute('aria-label', t('nav.ariaPrev'));
    nextBtn.setAttribute('aria-label', t('nav.ariaNext'));
    chapterNav.setAttribute('aria-label', t('nav.ariaNav'));

    progressDots.forEach((dot, idx) => {
      dot.setAttribute('aria-label', `${t('nav.pageLabel')} ${idx + 1}: ${chapterLabels[idx] || ''}`);
    });

    const foundersPhoto = document.getElementById('founders-photo');
    if (foundersPhoto) foundersPhoto.alt = t('founders.photoAlt');

    if (posterPreviewTrigger) posterPreviewTrigger.setAttribute('aria-label', t('poster.ariaPreview'));
    if (posterCloseBtn) posterCloseBtn.setAttribute('aria-label', t('poster.ariaClose'));

    updatePosterZoomAria();
    updateMusicLabels();
    updateCountdownStatusText();
    updateGoogleCalendarLink();
    updateContactLink();

    if (persist) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
      } catch {}
    }
  }

  function initLanguageSwitcher() {
    applyLanguage(detectInitialLanguage(), false);
    langEnBtn.addEventListener('click', () => applyLanguage('en', true));
    langHiBtn.addEventListener('click', () => applyLanguage('hi', true));
  }

  function initOptionalAssets() {
    document.querySelectorAll('[data-optional-img="logo"]').forEach((img) => {
      img.addEventListener('error', () => img.classList.add('is-hidden'));
      if (img.complete && img.naturalWidth === 0) img.classList.add('is-hidden');
    });

    document.querySelectorAll('.optional-photo-layer').forEach((layer) => {
      const src = layer.getAttribute('data-bg-src');
      if (!src) return;
      probeImage(src).then((exists) => {
        if (exists) {
          layer.style.backgroundImage = `url("${src}")`;
          layer.classList.add('is-loaded');
        }
      });
    });

    const foundersPhoto = document.getElementById('founders-photo');
    const foundersFallback = document.getElementById('founders-fallback');
    if (foundersPhoto && foundersFallback) {
      const showFallback = () => {
        foundersPhoto.classList.add('is-hidden');
        foundersFallback.classList.add('is-visible');
      };
      foundersPhoto.addEventListener('error', showFallback);
      if (foundersPhoto.complete && foundersPhoto.naturalWidth === 0) showFallback();
    }

    probeImage(INVITATION_CONFIG.assets.poster).then((exists) => {
      state.posterAvailable = exists;
      if (exists) {
        if (posterPreviewCard) posterPreviewCard.classList.remove('is-hidden');
        if (viewPosterBtn) viewPosterBtn.classList.remove('is-hidden');
        if (savePosterBtn) savePosterBtn.classList.remove('is-hidden');
      }
    });

    document.querySelectorAll('[data-directions-link]').forEach((link) => {
      link.href = INVITATION_CONFIG.mapsUrl;
    });
  }

  function formatPageNumber(num) {
    return String(num).padStart(2, '0');
  }

  function goToChapter(index) {
    if (index < 0 || index >= state.totalChapters) return;

    clearEnvelopeTimers();
    state.isOpeningAnimationRunning = false;
    goldenBloom.classList.remove('is-active');

    chapters.forEach((chapter, i) => {
      const isActive = i === index;
      chapter.classList.toggle('is-active', isActive);
      chapter.setAttribute('aria-hidden', String(!isActive));
      if (isActive) {
        const scroller = chapter.querySelector('.chapter-scroll');
        if (scroller) scroller.scrollTop = 0;
      }
    });

    state.currentChapter = index;

    const showNav = index > 0 || state.isEnvelopeOpened;
    chapterNav.classList.toggle('is-hidden', !showNav);

    const isLightPage = index === 3;
    chapterNav.classList.toggle('is-light-page', isLightPage);
    if (topControls) topControls.classList.toggle('is-light-page', isLightPage);

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === state.totalChapters - 1;

    progressDots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });

    if (pageCounter) {
      pageCounter.textContent = `${formatPageNumber(index + 1)} / ${formatPageNumber(state.totalChapters)}`;
    }
  }

  function openEnvelopeSequence() {
    if (state.isOpeningAnimationRunning) return;
    clearEnvelopeTimers();

    state.isOpeningAnimationRunning = true;
    state.isEnvelopeOpened = true;

    if (prefersReducedMotion) {
      state.isOpeningAnimationRunning = false;
      goToChapter(1);
      return;
    }

    envelopeBtn.classList.add('is-opening');
    if (tapPrompt) tapPrompt.textContent = t('env.opening');

    envelopeTimers.push(setTimeout(() => goldenBloom.classList.add('is-active'), 1100));
    envelopeTimers.push(setTimeout(() => goToChapter(1), 1620));
  }

  function resetEnvelopeExperience() {
    clearEnvelopeTimers();
    state.isEnvelopeOpened = false;
    state.isOpeningAnimationRunning = false;
    envelopeBtn.classList.remove('is-opening');
    goldenBloom.classList.remove('is-active');
    if (tapPrompt) tapPrompt.textContent = t('env.tapPrompt');
    goToChapter(0);
  }

  function initNavigation() {
    envelopeBtn.addEventListener('click', openEnvelopeSequence);

    skipIntroBtn.addEventListener('click', () => {
      clearEnvelopeTimers();
      state.isEnvelopeOpened = true;
      state.isOpeningAnimationRunning = false;
      envelopeBtn.classList.remove('is-opening');
      goldenBloom.classList.remove('is-active');
      goToChapter(1);
    });

    prevBtn.addEventListener('click', () => goToChapter(state.currentChapter - 1));
    nextBtn.addEventListener('click', () => goToChapter(state.currentChapter + 1));

    document.querySelectorAll('[data-goto]').forEach((el) => {
      el.addEventListener('click', () => {
        const target = parseInt(el.getAttribute('data-goto'), 10);
        if (!Number.isNaN(target)) {
          if (target > 0) state.isEnvelopeOpened = true;
          goToChapter(target);
        }
      });
    });

    replayBtn.addEventListener('click', resetEnvelopeExperience);

    document.addEventListener('keydown', (e) => {
      if (!posterModal.hidden) {
        if (e.key === 'Escape') closePosterModal();
        return;
      }
      if (e.key === 'ArrowRight') {
        if (state.currentChapter === 0 && !state.isEnvelopeOpened) openEnvelopeSequence();
        else goToChapter(state.currentChapter + 1);
      } else if (e.key === 'ArrowLeft') {
        goToChapter(state.currentChapter - 1);
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    let isSwiping = false;
    const deck = document.getElementById('invitation-deck');

    deck.addEventListener('touchstart', (e) => {
      if (!posterModal.hidden || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      isSwiping = true;
    }, { passive: true });

    deck.addEventListener('touchend', (e) => {
      if (!isSwiping || !posterModal.hidden) return;
      isSwiping = false;

      const touch = e.changedTouches[0];
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;

      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.45) {
        if (dx < 0) {
          if (state.currentChapter === 0 && !state.isEnvelopeOpened) openEnvelopeSequence();
          else goToChapter(state.currentChapter + 1);
        } else if (dx > 0) {
          goToChapter(state.currentChapter - 1);
        }
      }
    }, { passive: true });
  }

  function updateCountdownStatusText() {
    const statusEl = document.getElementById('countdown-status');
    if (!statusEl) return;
    if (state.countdownState === 'live') statusEl.textContent = t('details.liveNow');
    else if (state.countdownState === 'ended') statusEl.textContent = t('details.ended');
  }

  function initCountdown() {
    const targetStart = new Date(INVITATION_CONFIG.startISO).getTime();
    const targetEnd = new Date(INVITATION_CONFIG.endISO).getTime();

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');
    const gridEl = document.getElementById('countdown-grid');
    const statusEl = document.getElementById('countdown-status');

    const pad = (num) => String(num).padStart(2, '0');

    function update() {
      const now = Date.now();
      const diff = targetStart - now;

      if (diff <= 0) {
        gridEl.classList.add('is-hidden');
        statusEl.classList.remove('is-hidden');
        state.countdownState = now <= targetEnd ? 'live' : 'ended';
        updateCountdownStatusText();
        return;
      }

      state.countdownState = 'upcoming';
      gridEl.classList.remove('is-hidden');
      statusEl.classList.add('is-hidden');

      daysEl.textContent = pad(Math.floor(diff / (1000 * 60 * 60 * 24)));
      hoursEl.textContent = pad(Math.floor((diff / (1000 * 60 * 60)) % 24));
      minutesEl.textContent = pad(Math.floor((diff / (1000 * 60)) % 60));
      secondsEl.textContent = pad(Math.floor((diff / 1000) % 60));
    }

    update();
    setInterval(update, 1000);
  }

  function toCalendarUTC(isoString) {
    const d = new Date(isoString);
    const pad = (n) => String(n).padStart(2, '0');
    return (
      d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
      'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z'
    );
  }

  function updateGoogleCalendarLink() {
    if (!googleCalendarBtn) return;
    const dates = `${toCalendarUTC(INVITATION_CONFIG.startISO)}/${toCalendarUTC(INVITATION_CONFIG.endISO)}`;
    const title = `${INVITATION_CONFIG.eventName} — ${INVITATION_CONFIG.organisation}`;
    const details = `${t('share.calendarDesc')}\n\nDirections: ${INVITATION_CONFIG.mapsUrl}`;
    googleCalendarBtn.href =
      'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      `&text=${encodeURIComponent(title)}` +
      `&dates=${encodeURIComponent(dates)}` +
      `&location=${encodeURIComponent(INVITATION_CONFIG.venueName)}` +
      `&details=${encodeURIComponent(details)}`;
  }

  function getPublicShareUrl() {
    let base = '';
    const configured = (INVITATION_CONFIG.publicWebsiteUrl || '').trim();

    if (/^https?:\/\//i.test(configured)) {
      base = configured;
    } else if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      base = window.location.origin + window.location.pathname;
    } else {
      return null;
    }

    try {
      const urlObj = new URL(base);
      if (state.lang === 'hi') urlObj.searchParams.set('lang', 'hi');
      else urlObj.searchParams.delete('lang');
      return urlObj.toString();
    } catch {
      return state.lang === 'hi' ? `${base}?lang=hi` : base;
    }
  }

  function buildFullWhatsAppInvitation() {
    const publicUrl = getPublicShareUrl();
    if (state.lang === 'hi') {
      let msg =
        '✨ *क्रिसमस की रोशनी के साथ क्रिसमस कैरोल्स* ✨\n' +
        'FOLJ हैदराबाद — अंकित सजवान मिनिस्ट्रीज़\n\n' +
        'एक परिवार। एक विश्वास। एक उत्सव।\n\n' +
        '📅 तिथि: शुक्रवार, 18 दिसंबर 2026\n' +
        '🕔 समय: शाम 5:00 – 8:00 बजे (IST)\n' +
        '📍 स्थान: चिराग कैफ़े, सिकंदराबाद\n' +
        '🎁 विशेष: क्रिसमस कैरोल्स, मज़ेदार खेल, उपहार व इनाम, संगति एवं चाय-नाश्ता\n' +
        `🗺️ लोकेशन: ${INVITATION_CONFIG.mapsUrl}\n` +
        '📞 संपर्क: +91 96232 29245\n\n' +
        'अपने परिवार और दोस्तों के साथ ज़रूर आइए!';
      if (publicUrl) msg += `\n\n💌 इंटरैक्टिव निमंत्रण: ${publicUrl}`;
      return msg;
    }

    let msg =
      '✨ *Carols Under the Christmas Lights* ✨\n' +
      'FOLJ Hyderabad — Ankit Sajwan Ministries\n\n' +
      'One Family. One Faith. One Celebration.\n\n' +
      '📅 Date: Friday, 18 December 2026\n' +
      '🕔 Time: 5:00 PM – 8:00 PM IST\n' +
      '📍 Venue: Chirag Cafe, Secunderabad\n' +
      '🎁 Highlights: Christmas Carols, Exciting Games with Gifts & Rewards, Fellowship & Refreshments\n' +
      `🗺️ Directions: ${INVITATION_CONFIG.mapsUrl}\n` +
      '📞 Contact: +91 96232 29245\n\n' +
      'Bring your family and friends — there is a place for you!';
    if (publicUrl) msg += `\n\n💌 Interactive Invitation: ${publicUrl}`;
    return msg;
  }

  async function downloadPosterImage(isShareFallback) {
    const posterSrc = INVITATION_CONFIG.assets.poster;
    const filename = INVITATION_CONFIG.posterDownloadFilename;

    try {
      const response = await fetch(posterSrc);
      if (!response.ok) throw new Error('Poster fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);

      showToast(isShareFallback ? t('toasts.posterFallbackDownload') : t('toasts.posterSaved'));
    } catch {
      const directLink = document.createElement('a');
      directLink.href = posterSrc;
      directLink.download = filename;
      directLink.target = '_blank';
      directLink.rel = 'noopener noreferrer';
      document.body.appendChild(directLink);
      directLink.click();
      document.body.removeChild(directLink);

      showToast(isShareFallback ? t('toasts.posterFallbackDownload') : t('toasts.posterOpenedTab'));
    }
  }

  async function shareDirectWhatsApp() {
    const fullMessage = buildFullWhatsAppInvitation();

    if (state.posterAvailable && typeof navigator.share === 'function' && typeof navigator.canShare === 'function') {
      try {
        const response = await fetch(INVITATION_CONFIG.assets.poster);
        if (!response.ok) throw new Error('Poster fetch failed');
        const blob = await response.blob();
        const mimeType = blob.type && blob.type.startsWith('image/') ? blob.type : 'image/jpeg';
        const file = new File([blob], INVITATION_CONFIG.posterDownloadFilename, { type: mimeType });

        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: t('docTitle'),
            text: fullMessage
          });
          showToast(t('toasts.posterShared'));
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    const waUrl = `https://wa.me/?text=${encodeURIComponent(fullMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  async function shareLiveLink() {
    const publicUrl = getPublicShareUrl();
    if (!publicUrl) {
      showToast(t('toasts.hostRequired'));
      return;
    }

    const message = `${t('share.websiteText')}\n${publicUrl}`;

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: t('docTitle'),
          text: t('share.websiteText'),
          url: publicUrl
        });
        showToast(t('toasts.sharedSuccess'));
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  async function copyInvitationLink() {
    const publicUrl = getPublicShareUrl();
    if (!publicUrl) {
      showToast(t('toasts.hostRequired'));
      return;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(publicUrl);
        showToast(t('toasts.linkCopied'));
        return;
      }

      const tempInput = document.createElement('textarea');
      tempInput.value = publicUrl;
      tempInput.setAttribute('readonly', '');
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(tempInput);

      showToast(copied ? t('toasts.linkCopied') : t('toasts.copyFailed'));
    } catch {
      showToast(t('toasts.copyFailed'));
    }
  }

  function initSharing() {
    if (shareWhatsAppBtn) shareWhatsAppBtn.addEventListener('click', shareDirectWhatsApp);
    if (shareLiveLinkBtn) shareLiveLinkBtn.addEventListener('click', shareLiveLink);
    copyLinkBtn.addEventListener('click', copyInvitationLink);
    if (savePosterBtn) savePosterBtn.addEventListener('click', () => downloadPosterImage(false));
  }

  let isPosterZoomed = false;

  function updatePosterZoomAria() {
    if (!posterZoomBtn) return;
    posterZoomBtn.classList.toggle('is-zoomed', isPosterZoomed);
    posterZoomBtn.setAttribute('aria-pressed', String(isPosterZoomed));
    posterZoomBtn.setAttribute('aria-label', isPosterZoomed ? t('poster.ariaZoomOut') : t('poster.ariaZoomIn'));
  }

  function togglePosterZoom() {
    isPosterZoomed = !isPosterZoomed;
    posterModalBody.classList.toggle('is-zoomed', isPosterZoomed);
    updatePosterZoomAria();
  }

  function openPosterModal() {
    if (!state.posterAvailable) return;
    isPosterZoomed = false;
    posterModalBody.classList.remove('is-zoomed');
    posterModalBody.scrollTop = 0;
    posterModalBody.scrollLeft = 0;
    updatePosterZoomAria();
    posterModal.hidden = false;
    posterCloseBtn.focus();
  }

  function closePosterModal() {
    posterModal.hidden = true;
    isPosterZoomed = false;
    posterModalBody.classList.remove('is-zoomed');
    updatePosterZoomAria();
    if (viewPosterBtn && !viewPosterBtn.classList.contains('is-hidden')) viewPosterBtn.focus();
  }

  function initPosterModal() {
    if (viewPosterBtn) viewPosterBtn.addEventListener('click', openPosterModal);
    if (posterPreviewTrigger) posterPreviewTrigger.addEventListener('click', openPosterModal);
    if (posterCloseBtn) posterCloseBtn.addEventListener('click', closePosterModal);
    if (posterBackdrop) posterBackdrop.addEventListener('click', closePosterModal);
    if (posterZoomBtn) posterZoomBtn.addEventListener('click', togglePosterZoom);
    if (posterModalImg) posterModalImg.addEventListener('click', togglePosterZoom);
  }

  function updateMusicLabels() {
    if (!audioEl || !musicPlayBtn || !musicMuteBtn || !musicStatusLabel) return;
    const isPlaying = !audioEl.paused;
    musicStatusLabel.textContent = isPlaying ? t('music.playing') : t('music.idle');
    musicPlayBtn.setAttribute('aria-label', isPlaying ? t('music.ariaPause') : t('music.ariaPlay'));
    musicMuteBtn.setAttribute('aria-label', audioEl.muted ? t('music.ariaUnmute') : t('music.ariaMute'));
  }

  function initMusic() {
    const control = document.getElementById('music-control');
    if (!audioEl || !control || !musicPlayBtn || !musicMuteBtn) return;

    let fadeInterval = null;
    const TARGET_VOLUME = 0.42;

    function stopFade() {
      if (fadeInterval !== null) {
        clearInterval(fadeInterval);
        fadeInterval = null;
      }
    }

    function fadeVolume(to, onComplete) {
      stopFade();
      const step = 0.03;
      fadeInterval = setInterval(() => {
        const current = audioEl.volume;
        if (Math.abs(current - to) <= step) {
          audioEl.volume = to;
          stopFade();
          if (onComplete) onComplete();
        } else {
          audioEl.volume = current < to ? Math.min(1, current + step) : Math.max(0, current - step);
        }
      }, 45);
    }

    const revealControl = () => {
      if (!state.musicAvailable) {
        state.musicAvailable = true;
        control.classList.remove('is-hidden');
        updateMusicLabels();
      }
      if (audioEl.paused && !state.userPausedMusic) {
        startPlayback(true);
      }
    };

    const hideControl = () => {
      stopFade();
      state.musicAvailable = false;
      control.classList.add('is-hidden');
    };

    audioEl.addEventListener('loadedmetadata', revealControl);
    audioEl.addEventListener('canplay', revealControl);
    audioEl.addEventListener('error', hideControl);

    const sourceEl = audioEl.querySelector('source');
    if (sourceEl) sourceEl.addEventListener('error', hideControl);

    const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];

    function removeUnlockListeners() {
      unlockEvents.forEach((evt) => {
        document.removeEventListener(evt, handleFirstInteraction, true);
      });
    }

    function startPlayback(isAutomatic) {
      if (!audioEl.paused || state.userPausedMusic) return;

      stopFade();
      audioEl.volume = 0;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            revealControl();
            musicPlayBtn.classList.add('is-playing');
            musicPlayBtn.setAttribute('aria-pressed', 'true');
            updateMusicLabels();
            fadeVolume(audioEl.muted ? 0 : TARGET_VOLUME);
            removeUnlockListeners();
          })
          .catch((err) => {
            if (!isAutomatic) {
              showToast(err && err.name === 'NotSupportedError' ? t('toasts.musicUnsupported') : t('toasts.musicTapAgain'));
            }
          });
      }
    }

    function handleFirstInteraction(e) {
      // Let dedicated music buttons handle their own clicks
      if (control.contains(e.target)) return;
      startPlayback(true);
    }

    // 1. Try starting immediately when the website opens and once buffered
    startPlayback(true);
    window.addEventListener('load', () => startPlayback(true), { once: true });

    // 2. If the browser requires a tap first (standard on iOS/Android), start seamlessly on the very first touch anywhere (including tapping the envelope)
    unlockEvents.forEach((evt) => {
      document.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true });
    });

    musicPlayBtn.addEventListener('click', () => {
      if (audioEl.paused) {
        state.userPausedMusic = false;
        startPlayback(false);
      } else {
        state.userPausedMusic = true;
        removeUnlockListeners();
        fadeVolume(0, () => {
          audioEl.pause();
          musicPlayBtn.classList.remove('is-playing');
          musicPlayBtn.setAttribute('aria-pressed', 'false');
          updateMusicLabels();
        });
      }
    });

    musicMuteBtn.addEventListener('click', () => {
      audioEl.muted = !audioEl.muted;
      musicMuteBtn.classList.toggle('is-muted', audioEl.muted);
      musicMuteBtn.setAttribute('aria-pressed', String(audioEl.muted));
      updateMusicLabels();
      if (!audioEl.paused && !audioEl.muted) fadeVolume(TARGET_VOLUME);
    });
  }

  function initAmbientParticles() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;

    const particleCount = window.innerWidth < 768 ? 20 : 34;
    const particles = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -(Math.random() * 0.24 + 0.07),
        alpha: Math.random() * 0.48 + 0.14,
        phase: Math.random() * Math.PI * 2
      };
    }

    resize();
    for (let i = 0; i < particleCount; i++) particles.push(createParticle());

    function render() {
      ctx.clearRect(0, 0, width, height);
      const chapterFactor = state.currentChapter === 3 ? 0.3 : 1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.014;

        if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = (Math.sin(p.phase) * 0.35 + 0.65) * p.alpha * chapterFactor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(228, 201, 154, ${twinkle.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else rafId = requestAnimationFrame(render);
    });

    render();
  }

  initLanguageSwitcher();
  initOptionalAssets();
  initNavigation();
  initCountdown();
  initSharing();
  initPosterModal();
  initMusic();
  initAmbientParticles();
  goToChapter(0);
})();
