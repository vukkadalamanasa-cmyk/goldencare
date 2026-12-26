/* GoldenCare Application Logic */

// Translation Dictionary for English, Telugu, Hindi
const translations = {
  en: {
    "nav-home": "Home",
    "nav-health": "Health Care",
    "nav-services": "Assistance Services",
    "nav-community": "Community",
    "nav-contact": "Family Connect",
    "welcome-title": "Caring for Every Smile and Every Memory",
    "welcome-subtitle": "Your dedicated companion for healthcare, emergencies, assistance, and warm social connections.",
    "emergency-sos-title": "EMERGENCY EMERGENCY SOS",
    "emergency-sos-desc": "Press for instant medical and family assistance. Help will be notified immediately.",
    "emergency-sos-btn": "SOS HELP",
    "quick-actions-title": "Quick Actions",
    "quick-btn-doc": "Book Doctor",
    "quick-btn-med": "Reminders",
    "quick-btn-caretaker": "Find Caretaker",
    "quick-btn-chat": "Chat Friends",
    "section-health-title": "Health Care & Monitoring",
    "bp-tracker-title": "Blood Pressure (BP) Tracker",
    "bp-systolic-label": "Systolic (Upper - mmHg)",
    "bp-diastolic-label": "Diastolic (Lower - mmHg)",
    "sugar-tracker-title": "Blood Sugar (Glucose) Tracker",
    "sugar-value-label": "Sugar Value (mg/dL)",
    "save-record-btn": "Save Record",
    "status-label": "Current Status:",
    "weekly-report-title": "Weekly Health Status",
    "booking-title": "Book a Doctor Appointment",
    "booking-btn": "Schedule Visit",
    "medicine-reminders-title": "Medicine Reminders",
    "add-reminder-btn": "Add Pill",
    "exercise-title": "Daily Simple Exercises",
    "caretaker-title": "Caretaker & Home Support",
    "community-title": "Senior Community Hub",
    "video-call-title": "Video Calling Section",
    "family-connect-title": "Family Connect & Contacts",
    "chatbot-help": "Hello! I am your GoldenCare Assistant. Ask me anything, or type a request.",
    "lang-label": "Language / భాష / भाषा:"
  },
  te: {
    "nav-home": "హోమ్",
    "nav-health": "ఆరోగ్య సంరక్షణ",
    "nav-services": "సహాయక సేవలు",
    "nav-community": "కమ్యూనిటీ",
    "nav-contact": "ఫ్యామిలీ కనెక్ట్",
    "welcome-title": "ప్రతి చిరునవ్వు మరియు ప్రతి జ్ఞాపకం కోసం శ్రద్ధ వహించడం",
    "welcome-subtitle": "ఆరోగ్య సంరక్షణ, అత్యవసర సేవలు, సహాయం మరియు ఆత్మీయ సామాజిక సంబంధాల కోసం మీ ప్రత్యేక తోడు.",
    "emergency-sos-title": "అత్యవసర SOS సహాయం",
    "emergency-sos-desc": "తక్షణ వైద్య మరియు కుటుంబ సహాయం కోసం నొక్కండి. సహాయం వెంటనే చేరుకుంటుంది.",
    "emergency-sos-btn": "SOS సహాయం",
    "quick-actions-title": "త్వరిత సేవలు",
    "quick-btn-doc": "డాక్టర్ బుకింగ్",
    "quick-btn-med": "రిమైండర్లు",
    "quick-btn-caretaker": "కేర్‌టేకర్",
    "quick-btn-chat": "మిత్రులతో చాట్",
    "section-health-title": "ఆరోగ్య సంరక్షణ & పర్యవేక్షణ",
    "bp-tracker-title": "రక్తపోటు (BP) ట్రాకర్",
    "bp-systolic-label": "సిస్టోలిక్ (పైన - mmHg)",
    "bp-diastolic-label": "డయాస్టోలిక్ (క్రింద - mmHg)",
    "sugar-tracker-title": "బ్లడ్ షుగర్ (గ్లూకోజ్) ట్రాకర్",
    "sugar-value-label": "షుగర్ విలువ (mg/dL)",
    "save-record-btn": "రికార్డ్ సేవ్ చేయి",
    "status-label": "ప్రస్తుత స్థితి:",
    "weekly-report-title": "వారపు ఆరోగ్య నివేదిక",
    "booking-title": "డాక్టర్ అపాయింట్‌మెంట్ బుకింగ్",
    "booking-btn": "అపాయింట్‌మెంట్ ఖరారు చేయి",
    "medicine-reminders-title": "మందుల రిమైండర్లు",
    "add-reminder-btn": "మందులు జోడించు",
    "exercise-title": "రోజువారీ వ్యాయామాలు",
    "caretaker-title": "కేర్‌టేకర్ & రవాణా సేవలు",
    "community-title": "సీనియర్ కమ్యూనిటీ హబ్",
    "video-call-title": "వీడియో కాలింగ్ విభాగం",
    "family-connect-title": "ఫ్యామిలీ కనెక్ట్ & అత్యవసర నంబర్లు",
    "chatbot-help": "నమస్కారం! నేను మీ గోల్డెన్‌కేర్ అసిస్టెంట్‌ని. ఏదైనా అడగండి.",
    "lang-label": "భాషను ఎంచుకోండి:"
  },
  hi: {
    "nav-home": "होम",
    "nav-health": "स्वास्थ्य देखभाल",
    "nav-services": "सहायता सेवाएं",
    "nav-community": "समुदाय",
    "nav-contact": "फैमिली कनेक्ट",
    "welcome-title": "हर मुस्कान और हर याद की देखभाल",
    "welcome-subtitle": "स्वास्थ्य देखभाल, आपातकाल, दैनिक सहायता और आत्मीय सामाजिक संबंधों के लिए आपका साथी।",
    "emergency-sos-title": "आपातकालीन एसओएस",
    "emergency-sos-desc": "तत्काल चिकित्सा और पारिवारिक सहायता के लिए दबाएं। तुरंत सूचित किया जाएगा।",
    "emergency-sos-btn": "एसओएस सहायता",
    "quick-actions-title": "त्वरित सेवाएं",
    "quick-btn-doc": "डॉक्टर बुकिंग",
    "quick-btn-med": "दवा अलर्ट",
    "quick-btn-caretaker": "केयरटेकर",
    "quick-btn-chat": "मित्रों से बात",
    "section-health-title": "स्वास्थ्य और निगरानी",
    "bp-tracker-title": "रक्तचाप (BP) ट्रैकर",
    "bp-systolic-label": "सिस्टोलिक (ऊपर - mmHg)",
    "bp-diastolic-label": "डायस्टोलिक (नीचे - mmHg)",
    "sugar-tracker-title": "ब्लड शुगर (ग्लूकोज) ट्रैकर",
    "sugar-value-label": "शुगर वैल्यू (mg/dL)",
    "save-record-btn": "रिकॉर्ड सहेजें",
    "status-label": "वर्तमान स्थिति:",
    "weekly-report-title": "साप्ताहिक स्वास्थ्य रिपोर्ट",
    "booking-title": "डॉक्टर अपॉइंटमेंट बुकिंग",
    "booking-btn": "बुकिंग तय करें",
    "medicine-reminders-title": "दवाइयां और अनुस्मारक",
    "add-reminder-btn": "दवा जोड़ें",
    "exercise-title": "दैनिक सरल व्यायाम",
    "caretaker-title": "केयरटेकर और परिवहन सहायता",
    "community-title": "सीनियर कम्युनिटी हब",
    "video-call-title": "वीडियो कॉलिंग सेक्शन",
    "family-connect-title": "फैमिली कनेक्ट और संपर्क",
    "chatbot-help": "नमस्ते! मैं आपका गोल्डनकेयर सहायक हूँ। मुझसे कुछ भी पूछें।",
    "lang-label": "भाषा चुनें:"
  }
};

// Application State
let appState = {
  language: 'en',
  theme: 'normal', // normal, dark, contrast
  fontSize: 'normal', // normal, large, xlarge
  readerActive: false,
  healthRecords: [
    { date: "May 15", bpSystolic: 120, bpDiastolic: 80, sugar: 95, bpStatus: "Normal", sugarStatus: "Normal" },
    { date: "May 17", bpSystolic: 118, bpDiastolic: 78, sugar: 110, bpStatus: "Normal", sugarStatus: "Normal" },
    { date: "May 18", bpSystolic: 135, bpDiastolic: 85, sugar: 145, bpStatus: "High", sugarStatus: "High" },
    { date: "May 19", bpSystolic: 124, bpDiastolic: 82, sugar: 105, bpStatus: "Normal", sugarStatus: "Normal" },
    { date: "May 20", bpSystolic: 122, bpDiastolic: 80, sugar: 98, bpStatus: "Normal", sugarStatus: "Normal" }
  ],
  reminders: [
    { id: 1, pillName: "Aspirin (Heart)", dosage: "75mg - 1 pill", time: "09:00 AM", taken: true },
    { id: 2, pillName: "Metformin (Sugar)", dosage: "500mg - 1 pill", time: "01:30 PM", taken: false },
    { id: 3, pillName: "Multivitamin", dosage: "1 tablet", time: "09:00 PM", taken: false }
  ],
  activeChatFriend: "Grandpa Somnath",
  chatHistory: {
    "Grandpa Somnath": [
      { sender: "friend", text: "Hello my friend! Are you coming to the yoga class tomorrow?" },
      { sender: "user", text: "Yes, I will be there! How are you?" },
      { sender: "friend", text: "I am feeling great today. See you at 8 AM!" }
    ],
    "Leela Grandma": [
      { sender: "friend", text: "Hi! Can you share the recipe for the herbal tea you made last week?" }
    ],
    "Ramesh Kumar": [
      { sender: "friend", text: "Hello! Let's play chess online this evening." }
    ]
  },
  videoCallActive: false,
  sosCountdown: 5,
  sosTimerId: null
};

// Speech utilities
const speakText = (text) => {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel(); // Stop any current speaking
  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set language based on active language selection
  if (appState.language === 'te') {
    utterance.lang = 'te-IN';
  } else if (appState.language === 'hi') {
    utterance.lang = 'hi-IN';
  } else {
    utterance.lang = 'en-US';
  }
  
  utterance.rate = 0.85; // Speak slightly slower for elderly clarity
  window.speechSynthesis.speak(utterance);
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  loadSavedSettings();
  setupNavigation();
  setupAccessibilityControls();
  setupSpeechReader();
  setupVoiceAssistant();
  setupLanguageSwitcher();
  setupHealthTrackers();
  setupDoctorBooking();
  setupMedicineReminders();
  setupAssistanceServices();
  setupCommunityFeatures();
  setupFamilyConnect();
  setupChatbot();
  setupSosWorkflow();
  
  // Draw chart initially
  drawHealthChart();
  
  // Run initial language rendering
  applyLanguage(appState.language);
});

// Load Settings from LocalStorage
function loadSavedSettings() {
  const savedLang = localStorage.getItem("gc_language");
  if (savedLang) appState.language = savedLang;
  document.getElementById("lang-select").value = appState.language;

  const savedTheme = localStorage.getItem("gc_theme");
  if (savedTheme) {
    appState.theme = savedTheme;
    applyTheme(savedTheme);
  }

  const savedFontSize = localStorage.getItem("gc_fontSize");
  if (savedFontSize) {
    appState.fontSize = savedFontSize;
    applyFontSize(savedFontSize);
  }
}

// Language Translation Application
function setupLanguageSwitcher() {
  const langSelect = document.getElementById("lang-select");
  langSelect.addEventListener("change", (e) => {
    appState.language = e.target.value;
    localStorage.setItem("gc_language", appState.language);
    applyLanguage(appState.language);
    speakText(appState.language === 'en' ? "Language changed to English" : 
              appState.language === 'te' ? "భాష తెలుగులోకి మార్చబడింది" : 
              "भाषा हिंदी में बदल दी गई है");
  });
}

function applyLanguage(lang) {
  const dict = translations[lang] || translations['en'];
  
  // Translate all tags containing data-i18n
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    if (dict[key]) {
      if (element.tagName === "INPUT" && (element.type === "text" || element.type === "submit")) {
        element.placeholder = dict[key];
      } else {
        element.textContent = dict[key];
      }
    }
  });

  // Re-translate specific states
  updateDynamicAlertMessages();
}

// Navigation Tabs
function setupNavigation() {
  const navTabs = document.querySelectorAll(".nav-tab");
  const sections = document.querySelectorAll(".app-section");

  navTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetSection = tab.getAttribute("data-section");
      
      navTabs.forEach(t => t.classList.remove("active"));
      sections.forEach(s => s.classList.remove("active"));
      
      tab.classList.add("active");
      const activeSectionEl = document.getElementById(targetSection);
      activeSectionEl.classList.add("active");
      
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // TTS narration of page switch
      const sectionName = tab.querySelector("span").textContent;
      speakText(appState.language === 'en' ? `Opening ${sectionName} page` : 
                appState.language === 'te' ? `${sectionName} పేజీ తెరిచాము` : 
                `${sectionName} पेज खोल रहे हैं`);
      
      // Auto resize charts if switching to health section
      if (targetSection === "health") {
        setTimeout(drawHealthChart, 100);
      }
    });
  });
}

// Quick Actions helper links
window.navigateToSection = function(sectionId) {
  const matchingTab = document.querySelector(`.nav-tab[data-section="${sectionId}"]`);
  if (matchingTab) {
    matchingTab.click();
  }
};

// Accessibility Toggles
function setupAccessibilityControls() {
  // Theme selectors
  const themeBtns = document.querySelectorAll("[data-theme-btn]");
  themeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      themeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const targetTheme = btn.getAttribute("data-theme-btn");
      appState.theme = targetTheme;
      localStorage.setItem("gc_theme", targetTheme);
      applyTheme(targetTheme);
      
      speakText(appState.language === 'en' ? "Contrast theme updated" : 
                appState.language === 'te' ? "రంగు థీమ్ మార్చబడింది" : 
                "कंट्रास्ट थीम बदल दी गई है");
    });
  });

  // Font Size selectors
  const fontBtns = document.querySelectorAll("[data-font-btn]");
  fontBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      fontBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const targetSize = btn.getAttribute("data-font-btn");
      appState.fontSize = targetSize;
      localStorage.setItem("gc_fontSize", targetSize);
      applyFontSize(targetSize);

      speakText(appState.language === 'en' ? "Text size updated" : 
                appState.language === 'te' ? "అక్షరాల పరిమాణం మార్చబడింది" : 
                "अक्षरों का आकार बदल दिया गया है");
    });
  });
}

function applyTheme(theme) {
  document.body.classList.remove("dark-mode", "high-contrast-mode");
  
  const normalBtn = document.querySelector("[data-theme-btn='normal']");
  const darkBtn = document.querySelector("[data-theme-btn='dark']");
  const contrastBtn = document.querySelector("[data-theme-btn='contrast']");
  
  if (normalBtn) normalBtn.classList.remove("active");
  if (darkBtn) darkBtn.classList.remove("active");
  if (contrastBtn) contrastBtn.classList.remove("active");

  if (theme === 'dark') {
    document.body.classList.add("dark-mode");
    if (darkBtn) darkBtn.classList.add("active");
  } else if (theme === 'contrast') {
    document.body.classList.add("high-contrast-mode");
    if (contrastBtn) contrastBtn.classList.add("active");
  } else {
    if (normalBtn) normalBtn.classList.add("active");
  }
}

function applyFontSize(size) {
  document.body.classList.remove("font-large", "font-xlarge");
  
  const normalBtn = document.querySelector("[data-font-btn='normal']");
  const largeBtn = document.querySelector("[data-font-btn='large']");
  const xlargeBtn = document.querySelector("[data-font-btn='xlarge']");
  
  if (normalBtn) normalBtn.classList.remove("active");
  if (largeBtn) largeBtn.classList.remove("active");
  if (xlargeBtn) xlargeBtn.classList.remove("active");

  if (size === 'large') {
    document.body.classList.add("font-large");
    if (largeBtn) largeBtn.classList.add("active");
  } else if (size === 'xlarge') {
    document.body.classList.add("font-xlarge");
    if (xlargeBtn) xlargeBtn.classList.add("active");
  } else {
    if (normalBtn) normalBtn.classList.add("active");
  }
}

// Accessibility Screen Reader (Hover to Speak)
function setupSpeechReader() {
  const readerToggle = document.getElementById("text-reader-toggle");
  
  readerToggle.addEventListener("click", () => {
    appState.readerActive = !appState.readerActive;
    readerToggle.classList.toggle("active", appState.readerActive);
    
    if (appState.readerActive) {
      speakText(appState.language === 'en' ? "Screen reader activated. Hover over text to read it." : 
                appState.language === 'te' ? "స్క్రీన్ రీడర్ సక్రియం చేయబడింది. చదవడానికి టెక్స్ట్‌పై మౌస్ ఉంచండి." : 
                "स्क्रीन रीडर सक्रिय हो गया है। पढ़ने के लिए टेक्स्ट पर माउस लाएं।");
      enableHoverReader();
    } else {
      window.speechSynthesis.cancel();
      speakText(appState.language === 'en' ? "Screen reader deactivated." : 
                appState.language === 'te' ? "స్క్రీన్ రీడర్ నిలిపివేయబడింది." : 
                "स्क्रीन रीडर बंद कर दिया गया है।");
      disableHoverReader();
    }
  });
}

function speakElementContent(e) {
  if (!appState.readerActive) return;
  const target = e.currentTarget;
  
  // Highlight element
  target.classList.add("reader-highlight");
  
  // Retrieve text representation
  let text = target.innerText || target.getAttribute("aria-label") || target.placeholder || "";
  
  // Specific translations for status indicators inside elements
  if (target.classList.contains("sos-button-main")) {
    text = appState.language === 'en' ? "Emergency SOS button. Press to call help." : 
           appState.language === 'te' ? "అత్యవసర బటన్. సహాయం కోసం నొక్కండి." : 
           "आपातकालीन बटन। मदद के लिए दबाएं।";
  }
  
  speakText(text);
}

function removeElementHighlight(e) {
  e.currentTarget.classList.remove("reader-highlight");
}

function enableHoverReader() {
  const readableSelectors = "p, h1, h2, h3, h4, h5, button, label, .card, .nav-tab, .emergency-number-card, li";
  document.querySelectorAll(readableSelectors).forEach(el => {
    el.addEventListener("mouseenter", speakElementContent);
    el.addEventListener("mouseleave", removeElementHighlight);
  });
}

function disableHoverReader() {
  const readableSelectors = "p, h1, h2, h3, h4, h5, button, label, .card, .nav-tab, .emergency-number-card, li";
  document.querySelectorAll(readableSelectors).forEach(el => {
    el.removeEventListener("mouseenter", speakElementContent);
    el.removeEventListener("mouseleave", removeElementHighlight);
    el.classList.remove("reader-highlight");
  });
}

// Voice Assistant & Search
function setupVoiceAssistant() {
  const micBtn = document.getElementById("voice-search-btn");
  if (!micBtn) return;
  
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    micBtn.style.display = "none";
    return; // Browser does not support SpeechRecognition
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;

  micBtn.addEventListener("click", () => {
    if (micBtn.classList.contains("listening")) {
      recognition.stop();
      return;
    }

    // Set voice language based on selection
    if (appState.language === 'te') {
      recognition.lang = 'te-IN';
    } else if (appState.language === 'hi') {
      recognition.lang = 'hi-IN';
    } else {
      recognition.lang = 'en-US';
    }

    recognition.start();
  });

  recognition.onstart = () => {
    micBtn.classList.add("listening");
    speakText(appState.language === 'en' ? "Listening for command..." : 
              appState.language === 'te' ? "వినబడుతోంది, చెప్పండి..." : 
              "सुन रहा हूँ, आज्ञा दें...");
  };

  recognition.onend = () => {
    micBtn.classList.remove("listening");
  };

  recognition.onerror = () => {
    micBtn.classList.remove("listening");
    speakText(appState.language === 'en' ? "Sorry, I could not hear you. Please try again." : 
              appState.language === 'te' ? "క్షమించండి, మీ మాట వినబడలేదు. మళ్ళీ ప్రయత్నించండి." : 
              "माफ़ कीजिये, मैं सुन नहीं सका। फिर प्रयास करें।");
  };

  recognition.onresult = (event) => {
    const speechResult = event.results[0][0].transcript.toLowerCase();
    processVoiceCommand(speechResult);
  };
}

function processVoiceCommand(command) {
  console.log("Voice Command Received: ", command);
  
  // English Keywords
  const matchHome = command.includes("home") || command.includes("मुख्य") || command.includes("హోమ్") || command.includes("ఇల్లు");
  const matchHealth = command.includes("health") || command.includes("doctor") || command.includes("medicine") || command.includes("बीमारी") || command.includes("ఆరోగ్యం") || command.includes("మందులు");
  const matchServices = command.includes("service") || command.includes("caretaker") || command.includes("transport") || command.includes("मदद") || command.includes("సేవలు") || command.includes("డ్రైవర్");
  const matchCommunity = command.includes("community") || command.includes("friend") || command.includes("chat") || command.includes("मित्र") || command.includes("కమ్యూనిటీ") || command.includes("స్నేహితుడు");
  const matchFamily = command.includes("family") || command.includes("contact") || command.includes("son") || command.includes("daughter") || command.includes("परिवार") || command.includes("కుటుంబం") || command.includes("ఫోన్");
  const matchSOS = command.includes("sos") || command.includes("emergency") || command.includes("help") || command.includes("आपात") || command.includes("ప్రమాదం") || command.includes("కాపాడండి");
  
  if (matchSOS) {
    triggerSOS();
  } else if (matchHome) {
    navigateToSection("home");
  } else if (matchHealth) {
    navigateToSection("health");
  } else if (matchServices) {
    navigateToSection("services");
  } else if (matchCommunity) {
    navigateToSection("community");
  } else if (matchFamily) {
    navigateToSection("contact");
  } else {
    // If not matching nav commands, feed to the AI chatbot
    openChatbot();
    sendChatbotMessage(command);
  }
}

// Health Monitoring Functionality
function setupHealthTrackers() {
  const saveBtn = document.getElementById("save-health-btn");
  if (!saveBtn) return;

  saveBtn.addEventListener("click", () => {
    const sysInput = document.getElementById("bp-systolic");
    const diaInput = document.getElementById("bp-diastolic");
    const sugarInput = document.getElementById("sugar-value");

    const systolic = parseInt(sysInput.value);
    const diastolic = parseInt(diaInput.value);
    const sugar = parseInt(sugarInput.value);

    if (isNaN(systolic) || isNaN(diastolic) || isNaN(sugar)) {
      alert(appState.language === 'en' ? "Please enter valid numbers for health values." : 
            appState.language === 'te' ? "దయచేసి సరైన సంఖ్యలను నమోదు చేయండి." : 
            "कृपया स्वास्थ्य मूल्यों के लिए वैध संख्याएं दर्ज करें।");
      return;
    }

    // Determine Status
    const bpStatus = getBPStatus(systolic, diastolic);
    const sugarStatus = getSugarStatus(sugar);

    // Save record
    const today = new Date();
    const dateStr = today.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    
    const newRecord = {
      date: dateStr,
      bpSystolic: systolic,
      bpDiastolic: diastolic,
      sugar: sugar,
      bpStatus: bpStatus,
      sugarStatus: sugarStatus
    };

    appState.healthRecords.push(newRecord);
    
    // Limit local storage size
    if (appState.healthRecords.length > 8) {
      appState.healthRecords.shift();
    }

    // Clear inputs
    sysInput.value = "";
    diaInput.value = "";
    sugarInput.value = "";

    // Update UI
    updateHealthDashboardDisplay(newRecord);
    drawHealthChart();
    renderHealthRecordsTable();
    updateWeeklySummary();

    // Abnormal Value Alert Logic
    triggerAbnormalHealthAlerts(newRecord);
  });

  // Render initial history table
  renderHealthRecordsTable();
  updateWeeklySummary();
}

function getBPStatus(sys, dia) {
  if (sys < 90 || dia < 60) return "Low";
  if (sys >= 130 || dia >= 80) return "High";
  return "Normal";
}

function getSugarStatus(value) {
  if (value < 70) return "Low";
  if (value > 140) return "High";
  return "Normal";
}

function updateHealthDashboardDisplay(record) {
  // Update BP Displays
  const bpBadge = document.getElementById("bp-status-badge");
  bpBadge.className = "health-status-badge status-" + record.bpStatus.toLowerCase();
  
  if (appState.language === 'en') {
    bpBadge.textContent = record.bpStatus;
  } else if (appState.language === 'te') {
    bpBadge.textContent = record.bpStatus === 'Normal' ? 'సాధారణం' : record.bpStatus === 'High' ? 'ఎక్కువ' : 'తక్కువ';
  } else {
    bpBadge.textContent = record.bpStatus === 'Normal' ? 'सामान्य' : record.bpStatus === 'High' ? 'उच्च' : 'निम्न';
  }

  // Update Sugar Displays
  const sugarBadge = document.getElementById("sugar-status-badge");
  sugarBadge.className = "health-status-badge status-" + record.sugarStatus.toLowerCase();
  
  if (appState.language === 'en') {
    sugarBadge.textContent = record.sugarStatus;
  } else if (appState.language === 'te') {
    sugarBadge.textContent = record.sugarStatus === 'Normal' ? 'సాధారణం' : record.sugarStatus === 'High' ? 'ఎక్కువ' : 'తక్కువ';
  } else {
    sugarBadge.textContent = record.sugarStatus === 'Normal' ? 'सामान्य' : record.sugarStatus === 'High' ? 'उच्च' : 'निम्न';
  }
}

function renderHealthRecordsTable() {
  const tbody = document.getElementById("records-tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  // Show last 5 records
  const displayRecords = appState.healthRecords.slice(-5).reverse();

  displayRecords.forEach(rec => {
    const row = document.createElement("tr");
    
    // Status translation helpers
    let bpTransStatus = rec.bpStatus;
    let sugarTransStatus = rec.sugarStatus;
    if (appState.language === 'te') {
      bpTransStatus = rec.bpStatus === 'Normal' ? 'సాధారణం' : rec.bpStatus === 'High' ? 'ఎక్కువ' : 'తక్కువ';
      sugarTransStatus = rec.sugarStatus === 'Normal' ? 'సాధారణం' : rec.sugarStatus === 'High' ? 'ఎక్కువ' : 'తక్కువ';
    } else if (appState.language === 'hi') {
      bpTransStatus = rec.bpStatus === 'Normal' ? 'सामान्य' : rec.bpStatus === 'High' ? 'उच्च' : 'निम्न';
      sugarTransStatus = rec.sugarStatus === 'Normal' ? 'सामान्य' : rec.sugarStatus === 'High' ? 'उच्च' : 'निम्न';
    }

    row.innerHTML = `
      <td>${rec.date}</td>
      <td>${rec.bpSystolic}/${rec.bpDiastolic} mmHg</td>
      <td><span class="health-status-badge status-${rec.bpStatus.toLowerCase()}" style="font-size: 14px; padding: 4px 8px; margin: 0;">${bpTransStatus}</span></td>
      <td>${rec.sugar} mg/dL</td>
      <td><span class="health-status-badge status-${rec.sugarStatus.toLowerCase()}" style="font-size: 14px; padding: 4px 8px; margin: 0;">${sugarTransStatus}</span></td>
    `;
    tbody.appendChild(row);
  });
}

function triggerAbnormalHealthAlerts(record) {
  const alertCard = document.getElementById("health-alert-box");
  const alertText = document.getElementById("health-alert-text");
  
  let isAbnormal = record.bpStatus !== "Normal" || record.sugarStatus !== "Normal";
  
  if (isAbnormal) {
    alertCard.classList.add("active");
    
    let warningMsgEn = "Notice: ";
    let warningMsgTe = "గమనిక: ";
    let warningMsgHi = "सूचना: ";
    
    if (record.bpStatus === "High") {
      warningMsgEn += "High Blood Pressure detected. Please rest, sit down, and drink water. ";
      warningMsgTe += "రక్తపోటు ఎక్కువగా ఉంది. దయచేసి విశ్రాంతి తీసుకోండి, మంచి నీరు తాగండి. ";
      warningMsgHi += "उच्च रक्तचाप दर्ज किया गया है। कृपया विश्राम करें, पानी पिएं। ";
    } else if (record.bpStatus === "Low") {
      warningMsgEn += "Low Blood Pressure detected. Please eat something salty or drink juice. ";
      warningMsgTe += "రక్తపోటు తక్కువగా ఉంది. కాస్త ఉప్పు నీరు కానీ జ్యూస్ కానీ తీసుకోండి. ";
      warningMsgHi += "निम्न रक्तचाप दर्ज किया गया है। कृपया कुछ नमकीन खाएं या जूस पिएं। ";
    }

    if (record.sugarStatus === "High") {
      warningMsgEn += "High Glucose levels. Avoid sugary snacks and take your insulin/medicine. ";
      warningMsgTe += "షుగర్ లెవల్స్ ఎక్కువగా ఉన్నాయి. తీపి వస్తువులు తినకండి, మందులు తీసుకోండి. ";
      warningMsgHi += "ब्लड शुगर स्तर अधिक है। मीठी चीजें खाने से बचें, डॉक्टर की दवा लें। ";
    } else if (record.sugarStatus === "Low") {
      warningMsgEn += "Sugar levels are low. Please eat glucose tablets, candy, or honey immediately. ";
      warningMsgTe += "షుగర్ లెవల్స్ తక్కువగా ఉన్నాయి. వెంటనే తీపి చాక్లెట్ లేదా తేనె తీసుకోండి. ";
      warningMsgHi += "ब्लड शुगर स्तर कम है। कृपया तुरंत कुछ मीठा या चॉकलेट खाएं। ";
    }

    if (appState.language === 'en') {
      alertText.textContent = warningMsgEn;
      speakText(warningMsgEn);
    } else if (appState.language === 'te') {
      alertText.textContent = warningMsgTe;
      speakText(warningMsgTe);
    } else {
      alertText.textContent = warningMsgHi;
      speakText(warningMsgHi);
    }
  } else {
    alertCard.classList.remove("active");
    speakText(appState.language === 'en' ? "Health records are normal. Good job!" :
              appState.language === 'te' ? "ఆరోగ్య రికార్డులు సాధారణంగా ఉన్నాయి. చాలా మంచిది!" :
              "स्वास्थ्य रिकॉर्ड सामान्य हैं। बहुत अच्छे!");
  }
}

function updateDynamicAlertMessages() {
  // Re-runs the warning alert if active when language flips
  const alertCard = document.getElementById("health-alert-box");
  if (alertCard && alertCard.classList.contains("active") && appState.healthRecords.length > 0) {
    triggerAbnormalHealthAlerts(appState.healthRecords[appState.healthRecords.length - 1]);
  }
}

function updateWeeklySummary() {
  const summaryBox = document.getElementById("weekly-report-summary");
  if (!summaryBox) return;

  const total = appState.healthRecords.length;
  if (total === 0) {
    summaryBox.innerHTML = "<p>No data recorded yet.</p>";
    return;
  }

  let highBPCount = 0;
  let highSugarCount = 0;
  
  appState.healthRecords.forEach(r => {
    if (r.bpStatus === 'High') highBPCount++;
    if (r.sugarStatus === 'High') highSugarCount++;
  });

  if (appState.language === 'en') {
    summaryBox.innerHTML = `
      <p><strong>Total Days Logged:</strong> ${total} days</p>
      <p><strong>Alert Events:</strong> ${highBPCount} High BP, ${highSugarCount} High Sugar readings</p>
      <p style="color: ${highBPCount + highSugarCount > 1 ? 'var(--danger-color)' : 'var(--secondary-color)'}; font-weight: bold;">
        ${highBPCount + highSugarCount > 1 ? '⚠️ Suggest sharing details with your primary caretaker.' : '✅ Your values are overall stable this week.'}
      </p>
    `;
  } else if (appState.language === 'te') {
    summaryBox.innerHTML = `
      <p><strong>మొత్తం నమోదు చేసిన రోజులు:</strong> ${total} రోజులు</p>
      <p><strong>హెచ్చరికలు:</strong> ${highBPCount} సార్లు అధిక BP, ${highSugarCount} సార్లు అధిక షుగర్</p>
      <p style="color: ${highBPCount + highSugarCount > 1 ? 'var(--danger-color)' : 'var(--secondary-color)'}; font-weight: bold;">
        ${highBPCount + highSugarCount > 1 ? '⚠️ దయచేసి ఈ నివేదికను మీ కేర్‌టేకర్‌తో పంచుకోండి.' : '✅ ఈ వారం మీ ఆరోగ్య విలువలు స్థిరంగా ఉన్నాయి.'}
      </p>
    `;
  } else {
    summaryBox.innerHTML = `
      <p><strong>कुल दर्ज किए गए दिन:</strong> ${total} दिन</p>
      <p><strong>अलर्ट संख्या:</strong> ${highBPCount} उच्च रक्तचाप, ${highSugarCount} उच्च शुगर</p>
      <p style="color: ${highBPCount + highSugarCount > 1 ? 'var(--danger-color)' : 'var(--secondary-color)'}; font-weight: bold;">
        ${highBPCount + highSugarCount > 1 ? '⚠️ कृपया इस विवरण को अपने केयरटेकर के साथ साझा करें।' : '✅ इस सप्ताह आपके स्वास्थ्य मूल्य सामान्य और स्थिर रहे हैं।'}
      </p>
    `;
  }
}

// Custom Draw Chart using simple HTML bar scaling
function drawHealthChart() {
  const container = document.getElementById("health-chart");
  if (!container) return;

  container.innerHTML = `
    <div class="chart-y-axis">
      <span>160</span>
      <span>120</span>
      <span>80</span>
      <span>40</span>
      <span>0</span>
    </div>
  `;

  const chartRecords = appState.healthRecords.slice(-5); // take last 5 records
  
  chartRecords.forEach(rec => {
    const barGroup = document.createElement("div");
    barGroup.className = "chart-bar-group";

    // Systolic scale (max 180 mmHg = 100% height)
    const sysHeight = Math.min((rec.bpSystolic / 180) * 100, 100);
    // Diastolic scale (max 180 mmHg)
    const diaHeight = Math.min((rec.bpDiastolic / 180) * 100, 100);
    // Sugar scale (max 250 mg/dL = 100% height)
    const sugarHeight = Math.min((rec.sugar / 250) * 100, 100);

    barGroup.innerHTML = `
      <div class="chart-bars">
        <div class="chart-bar bar-bp-systolic" style="height: ${sysHeight}%;" data-value="BP Sys: ${rec.bpSystolic}"></div>
        <div class="chart-bar bar-bp-diastolic" style="height: ${diaHeight}%;" data-value="BP Dia: ${rec.bpDiastolic}"></div>
        <div class="chart-bar bar-sugar" style="height: ${sugarHeight}%;" data-value="Sugar: ${rec.sugar}"></div>
      </div>
      <div class="chart-label">${rec.date}</div>
    `;

    container.appendChild(barGroup);
  });
}

// Doctor Appointment Booking Interaction
function setupDoctorBooking() {
  const form = document.getElementById("appointment-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const docSelect = document.getElementById("doc-specialty");
    const dateInput = document.getElementById("appt-date");
    const timeInput = document.getElementById("appt-time");

    const doctorName = docSelect.options[docSelect.selectedIndex].text;
    const dateVal = dateInput.value;
    const timeVal = timeInput.value;

    if (!dateVal || !timeVal) {
      alert(appState.language === 'en' ? "Please choose a date and time." : 
            appState.language === 'te' ? "దయచేసి తేదీ మరియు సమయం ఎంచుకోండి." : 
            "कृपया तिथि और समय चुनें।");
      return;
    }

    // Modal Confirmation display
    const alertMsg = appState.language === 'en' ? `Success! Your appointment with ${doctorName} is confirmed for ${dateVal} at ${timeVal}. We will notify your family member.` :
                     appState.language === 'te' ? `విజయం! ${doctorName} తో మీ అపాయింట్‌మెంట్ ${dateVal} నాడు ${timeVal} కు ఖరారైంది. మీ కుటుంబ సభ్యునికి సమాచారం పంపాము.` :
                     `सफलता! ${doctorName} के साथ आपका अपॉइंटमेंट ${dateVal} को ${timeVal} बजे तय हो गया है। आपके परिवार को सूचित कर दिया गया है।`;
    
    showCustomModal("success", alertMsg);
    speakText(alertMsg);

    // Reset Form
    form.reset();
  });
}

// Medicine Reminder Interaction
function setupMedicineReminders() {
  const pillForm = document.getElementById("pill-form");
  if (!pillForm) return;

  pillForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const pillNameInput = document.getElementById("pill-name");
    const pillDoseInput = document.getElementById("pill-dose");
    const pillTimeInput = document.getElementById("pill-time");

    const name = pillNameInput.value.trim();
    const dose = pillDoseInput.value.trim();
    const time = pillTimeInput.value;

    if (!name || !time) {
      alert("Please enter pill details");
      return;
    }

    const newReminder = {
      id: Date.now(),
      pillName: name,
      dosage: dose || "1 dose",
      time: formatTimeForDisplay(time),
      taken: false
    };

    appState.reminders.push(newReminder);
    renderRemindersList();
    
    // Speak Confirmation
    speakText(appState.language === 'en' ? `Added medicine alarm for ${name}` : 
              appState.language === 'te' ? `${name} కోసం మందుల అలారం చేర్చబడింది` : 
              `${name} के लिए दवा का अनुस्मारक जोड़ दिया गया है`);

    // Reset Form
    pillNameInput.value = "";
    pillDoseInput.value = "";
    pillTimeInput.value = "";
  });

  renderRemindersList();
}

function formatTimeForDisplay(timeStr) {
  // Converts 14:30 to 02:30 PM
  const [hrs, mins] = timeStr.split(":");
  let hours = parseInt(hrs);
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 should be 12
  const formattedHours = hours < 10 ? '0' + hours : hours;
  return `${formattedHours}:${mins} ${ampm}`;
}

function renderRemindersList() {
  const container = document.getElementById("reminders-list");
  if (!container) return;
  container.innerHTML = "";

  if (appState.reminders.length === 0) {
    container.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 15px;">No active reminders.</p>`;
    return;
  }

  appState.reminders.forEach(rem => {
    const item = document.createElement("div");
    item.className = `reminder-item ${rem.taken ? 'completed' : ''}`;
    
    const labelText = `${rem.pillName} - ${rem.dosage} at ${rem.time}`;
    
    item.innerHTML = `
      <div>
        <strong style="font-size: 18px;">${rem.pillName}</strong>
        <div style="font-size: 15px; color: var(--text-muted);">${rem.dosage} &bull; <i class="far fa-clock"></i> ${rem.time}</div>
      </div>
      <div class="reminder-actions">
        <button class="btn-sm btn-secondary" onclick="toggleReminderTaken(${rem.id})" aria-label="Mark ${rem.pillName} taken">
          <i class="fas ${rem.taken ? 'fa-undo' : 'fa-check'}"></i> ${rem.taken ? (appState.language === 'en' ? 'Undo' : appState.language === 'te' ? 'తిరిగి చేయి' : 'पूर्ववत करें') : (appState.language === 'en' ? 'Taken' : appState.language === 'te' ? 'వేసుకున్నాను' : 'ले ली')}
        </button>
        <button class="btn-sm btn-danger" onclick="deleteReminder(${rem.id})" aria-label="Delete ${rem.pillName} reminder">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    `;
    container.appendChild(item);
  });
}

window.toggleReminderTaken = function(id) {
  const rem = appState.reminders.find(r => r.id === id);
  if (rem) {
    rem.taken = !rem.taken;
    renderRemindersList();
    if (rem.taken) {
      speakText(appState.language === 'en' ? `Good job! You marked ${rem.pillName} as taken.` : 
                appState.language === 'te' ? `చాలా మంచిది! మీరు ${rem.pillName} వేసుకున్నట్లు గుర్తించారు.` : 
                `बहुत बढ़िया! आपने ${rem.pillName} को 'ले ली' के रूप में चिह्नित किया है।`);
    }
  }
};

window.deleteReminder = function(id) {
  appState.reminders = appState.reminders.filter(r => r.id !== id);
  renderRemindersList();
  speakText(appState.language === 'en' ? "Reminder removed" : 
            appState.language === 'te' ? "రిమైండర్ తొలగించబడింది" : 
            "अनुस्मारक हटा दिया गया");
};

// Help accordion controls in Health Care Section
window.toggleAccordion = function(element) {
  const header = element;
  const content = header.nextElementSibling;
  
  const isActive = header.classList.contains("active");
  
  // Close all other accordions
  document.querySelectorAll(".tip-accordion-header").forEach(h => {
    h.classList.remove("active");
    h.nextElementSibling.style.display = "none";
  });

  if (!isActive) {
    header.classList.add("active");
    content.style.display = "block";
    
    // TTS Read content when opened
    speakText(header.innerText + ". " + content.innerText);
  } else {
    window.speechSynthesis.cancel();
  }
};

// Assistance Services Booking Simulator
function setupAssistanceServices() {
  window.bookService = function(serviceType) {
    let serviceName = "";
    let providerName = "";
    let providerPhoto = "";
    let timeEst = "12 mins";
    
    if (serviceType === 'caretaker') {
      serviceName = appState.language === 'en' ? "Caretaker Booking" : appState.language === 'te' ? "కేర్‌టేకర్ సేవ" : "केयरटेकर सेवा";
      providerName = "Ramu K. (Verified Partner)";
      providerPhoto = "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=150&q=80";
      timeEst = "15 mins";
    } else if (serviceType === 'transport') {
      serviceName = appState.language === 'en' ? "Safe Transportation Ride" : appState.language === 'te' ? "సురక్షిత రవాణా వాహనం" : "सुरक्षित परिवहन वाहन";
      providerName = "Mohan Rao (Certified Driver)";
      providerPhoto = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80";
      timeEst = "8 mins";
    } else {
      serviceName = appState.language === 'en' ? "Emergency Support Dispatch" : appState.language === 'te' ? "అత్యవసర రక్షణ బృందం" : "आपातकालीन सहायता दल";
      providerName = "GoldenCare Safety Squad";
      providerPhoto = "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=150&q=80";
      timeEst = "5 mins";
    }

    const modalHTML = `
      <div style="text-align: center; padding: 10px;">
        <i class="fas fa-check-circle" style="font-size: 60px; color: var(--secondary-color); margin-bottom: 20px;"></i>
        <h3 style="font-size: 26px; font-weight: 800; color: var(--primary-color); margin-bottom: 10px;">${serviceName}</h3>
        <p style="font-size: 18px; margin-bottom: 20px;">
          ${appState.language === 'en' ? 'Support has been successfully scheduled! Your assigned helper is:' : 
            appState.language === 'te' ? 'సహాయం విజయవంతంగా షెడ్యూల్ చేయబడింది! మీ సహాయకుడు వివరాలు:' : 
            'सहायता सफलतापूर्वक शेड्यूल हो गई है! आपके सहायक हैं:'}
        </p>
        <div style="display: flex; align-items: center; justify-content: center; gap: 15px; border: 2px solid var(--border-color); border-radius: var(--border-radius-sm); padding: 15px; background-color: var(--primary-light); margin-bottom: 20px;">
          <img src="${providerPhoto}" alt="${providerName}" style="width: 70px; height: 70px; border-radius: 50%; border: 3px solid var(--primary-color); object-fit: cover;">
          <div style="text-align: left;">
            <h4 style="font-weight: 800; font-size: 18px; color: var(--text-color);">${providerName}</h4>
            <p style="font-size: 14px; color: var(--text-muted);"><i class="fas fa-star" style="color: #ffaa00;"></i> 4.9 Rating &bull; ${timeEst} away</p>
          </div>
        </div>
        <p style="font-size: 16px; color: var(--text-muted);">
          ${appState.language === 'en' ? 'We have sent live tracking info to your family contacts.' : 
            appState.language === 'te' ? 'లైవ్ ట్రాకింగ్ సమాచారాన్ని మీ కుటుంబ సభ్యులకు పంపించాము.' : 
            'लाइव ट्रैकिंग जानकारी आपके परिवार को भेज दी गई है।'}
        </p>
      </div>
    `;

    showCustomModal("success", modalHTML, true);
    
    // Speak Confirmation
    speakText(appState.language === 'en' ? `Booking scheduled. ${providerName} is on the way.` : 
              appState.language === 'te' ? `బుకింగ్ పూర్తయింది. ${providerName} మార్గంలో ఉన్నారు.` : 
              `बुकिंग पूरी हो गई है। ${providerName} रास्ते में हैं।`);
  };
}

// Community & Live Chat Simulator
function setupCommunityFeatures() {
  // Friend list clicking triggers chat switch
  const friendItems = document.querySelectorAll(".friend-item");
  friendItems.forEach(item => {
    item.addEventListener("click", () => {
      friendItems.forEach(i => i.classList.remove("active-friend"));
      item.classList.add("active-friend");
      
      const friendName = item.getAttribute("data-friend");
      appState.activeChatFriend = friendName;
      
      document.getElementById("active-chat-name").textContent = friendName;
      renderChatMessages();
      
      speakText(appState.language === 'en' ? `Chatting with ${friendName}` : 
                appState.language === 'te' ? `${friendName} తో చాట్` : 
                `${friendName} से बात कर रहे हैं`);
    });
  });

  // Sending a chat message
  const sendBtn = document.getElementById("send-chat-msg");
  const chatInput = document.getElementById("chat-msg-input");

  if (sendBtn && chatInput) {
    const triggerSend = () => {
      const text = chatInput.value.trim();
      if (!text) return;

      // Append user message
      appState.chatHistory[appState.activeChatFriend].push({
        sender: "user",
        text: text
      });

      chatInput.value = "";
      renderChatMessages();

      // Trigger automatic senior response mock
      setTimeout(() => {
        let friendReply = "";
        if (appState.language === 'en') {
          const replies = [
            "That sounds lovely! Let's talk more soon.",
            "Yes, I completely agree. Hope you are keeping healthy!",
            "Thank you for checking in on me. Speak to you later!",
            "Haha, that is true! Let's arrange a video call."
          ];
          friendReply = replies[Math.floor(Math.random() * replies.length)];
        } else if (appState.language === 'te') {
          const replies = [
            "చాలా సంతోషం! త్వరలోనే మళ్లీ మాట్లాడుకుందాం.",
            "అవును, నేను అంగీకరిస్తున్నాను. ఆరోగ్యం జాగ్రత్తగా చూసుకోండి!",
            "నన్ను పలకరించినందుకు చాలా ధన్యవాదాలు. బాయ్!",
            "హాహా, నిజమే! రేపు వీడియో కాల్ చేసుకుందాం."
          ];
          friendReply = replies[Math.floor(Math.random() * replies.length)];
        } else {
          const replies = [
            "यह बहुत अच्छा है! जल्द ही फिर बात करते हैं।",
            "हाँ, मैं पूरी तरह सहमत हूँ। स्वास्थ्य का ध्यान रखें!",
            "मुझसे बात करने के लिए धन्यवाद। बाद में मिलते हैं!",
            "हाहा, सही कहा! कल वीडियो कॉल पर बात करते हैं।"
          ];
          friendReply = replies[Math.floor(Math.random() * replies.length)];
        }

        appState.chatHistory[appState.activeChatFriend].push({
          sender: "friend",
          text: friendReply
        });

        renderChatMessages();
        
        // Speak incoming message if screen reader is on
        if (appState.readerActive) {
          speakText(`${appState.activeChatFriend} says: ${friendReply}`);
        }
      }, 1500);
    };

    sendBtn.addEventListener("click", triggerSend);
    chatInput.addEventListener("keypress", (e) => {
      if (e.key === 'Enter') triggerSend();
    });
  }

  // Video Call buttons click
  const startCallBtn = document.getElementById("start-video-call-btn");
  const videoCallOverlay = document.getElementById("video-call-overlay-section");
  const callSubtitles = document.getElementById("video-call-subtitles");

  if (startCallBtn && videoCallOverlay) {
    startCallBtn.addEventListener("click", () => {
      videoCallOverlay.style.display = "block";
      appState.videoCallActive = true;
      speakText(appState.language === 'en' ? "Connecting video call to your friends..." : 
                appState.language === 'te' ? "మీ మిత్రులతో వీడియో కాల్ కలుపుతున్నాము..." : 
                "मित्रों के साथ वीडियो कॉल कनेक्ट किया जा रहा है...");
      
      // Simulation of connection and talk
      setTimeout(() => {
        if (!appState.videoCallActive) return;
        callSubtitles.style.display = "block";
        callSubtitles.textContent = appState.language === 'en' ? "Grandpa Somnath: Hello! It is so good to see you! How are you?" :
                                    appState.language === 'te' ? "తాత సోమనాథ్: నమస్కారం! నిన్ను చూడటం చాలా ఆనందంగా ఉంది! ఎలా ఉన్నావు?" :
                                    "दादा सोमनाथ: नमस्ते! आपको देखकर बहुत अच्छा लगा! आप कैसे हैं?";
        
        speakText(callSubtitles.textContent);
      }, 3000);
    });
  }

  // Hangup call
  window.hangupVideoCall = function() {
    if (videoCallOverlay) {
      videoCallOverlay.style.display = "none";
      callSubtitles.style.display = "none";
      appState.videoCallActive = false;
      speakText(appState.language === 'en' ? "Video call disconnected" : 
                appState.language === 'te' ? "వీడియో కాల్ నిలిపివేయబడింది" : 
                "वीडियो कॉल काट दिया गया है");
    }
  };
}

function renderChatMessages() {
  const container = document.getElementById("chat-messages-container");
  if (!container) return;
  container.innerHTML = "";

  const messages = appState.chatHistory[appState.activeChatFriend] || [];
  messages.forEach(msg => {
    const bubble = document.createElement("div");
    bubble.className = `message-bubble ${msg.sender === 'user' ? 'outgoing' : 'incoming'}`;
    bubble.textContent = msg.text;
    container.appendChild(bubble);
  });

  // Scroll to bottom of chat
  container.scrollTop = container.scrollHeight;
}

// Contact / Family Connect Map Pin Animation
function setupFamilyConnect() {
  const mapBox = document.getElementById("family-map-box");
  if (!mapBox) return;

  // Slowly nudge map grid over time to simulate a real map
  let posX = 0;
  let posY = 0;
  setInterval(() => {
    posX = (posX + 0.3) % 40;
    posY = (posY + 0.2) % 40;
    const grid = mapBox.querySelector(".map-simulation-grid");
    if (grid) {
      grid.style.backgroundPosition = `${posX}px ${posY}px`;
    }
  }, 100);

  // Speed Dial triggers
  window.triggerSpeedDial = function(relation, phone) {
    const alertMsg = appState.language === 'en' ? `Calling your ${relation} at ${phone}...` :
                     appState.language === 'te' ? `మీ ${relation} కు ${phone} లో కాల్ కలుపుతున్నాము...` :
                     `आपके ${relation} को ${phone} पर कॉल मिलाया जा रहा है...`;
    
    showCustomModal("success", alertMsg);
    speakText(alertMsg);
  };

  // General Form submission
  const contactForm = document.getElementById("family-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("c-name").value;
      const msg = document.getElementById("c-message").value;

      if (!name || !msg) {
        alert("Please fill in form details");
        return;
      }

      const alertMsg = appState.language === 'en' ? `Thank you ${name}. Your message has been sent to your family circle and support desk.` :
                       appState.language === 'te' ? `ధన్యవాదాలు ${name}. మీ సందేశం కుటుంబ సభ్యులకు మరియు సహాయ డెస్క్‌కు పంపబడింది.` :
                       `धन्यवाद ${name}। आपका संदेश परिवार और सहायता केंद्र को भेज दिया गया है।`;
      
      showCustomModal("success", alertMsg);
      speakText(alertMsg);
      contactForm.reset();
    });
  }
}

// SOS Emergency Countdown & Alarm Workflow
function setupSosWorkflow() {
  // Bind all buttons with data-sos-btn
  document.querySelectorAll("[data-sos-btn]").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerSOS();
    });
  });
}

function triggerSOS() {
  const modal = document.getElementById("sos-modal");
  const countEl = document.getElementById("sos-countdown-text");
  
  if (!modal) return;
  
  appState.sosCountdown = 5;
  countEl.textContent = appState.sosCountdown;
  modal.classList.add("active");

  const voiceAlertMsg = appState.language === 'en' ? "Emergency SOS triggered. Notifying family in 5 seconds. Press cancel to abort." :
                        appState.language === 'te' ? "అత్యవసర SOS ప్రారంభించబడింది. 5 సెకన్లలో సమాచారం వెళుతుంది. ఆపడానికి రద్దు నొక్కండి." :
                        "आपातकालीन एसओएस शुरू। 5 सेकंड में परिवार को सूचना जाएगी। रद्द करने के लिए दबाएं।";
  speakText(voiceAlertMsg);

  // Clear any running timers
  if (appState.sosTimerId) clearInterval(appState.sosTimerId);

  // Play a mock beep tone if browser supports oscillator
  playBeepSound();

  appState.sosTimerId = setInterval(() => {
    appState.sosCountdown--;
    countEl.textContent = appState.sosCountdown;
    
    if (appState.sosCountdown > 0) {
      playBeepSound();
    }

    if (appState.sosCountdown <= 0) {
      clearInterval(appState.sosTimerId);
      
      // Trigger Final Alert
      const finalMsg = appState.language === 'en' ? "SOS Active! Ambulance dispatched and emergency location coordinates sent to your daughter Sneha and son Ramesh." :
                       appState.language === 'te' ? "SOS సహాయం సక్రియం చేయబడింది! అంబులెన్స్ బయలుదేరింది మరియు మీ లైవ్ లొకేషన్ మీ పిల్లలకు పంపబడింది." :
                       "एसओएस सक्रिय! एम्बुलेंस रवाना हो गई है और आपकी लाइव लोकेशन बच्चों को भेज दी गई है।";
      
      countEl.style.fontSize = "32px";
      countEl.style.color = "var(--secondary-color)";
      countEl.textContent = "ALERTS DISPATCHED";
      speakText(finalMsg);
      
      // Play continuous alert tone
      playAlarmSuccessSound();
    }
  }, 1000);
}

window.cancelSOS = function() {
  const modal = document.getElementById("sos-modal");
  if (modal) {
    modal.classList.remove("active");
  }
  if (appState.sosTimerId) {
    clearInterval(appState.sosTimerId);
  }
  window.speechSynthesis.cancel();
  speakText(appState.language === 'en' ? "SOS Cancelled. You are safe." : 
            appState.language === 'te' ? "SOS రద్దు చేయబడింది. మీరు క్షేమంగా ఉన్నారు." : 
            "एसओएस रद्द कर दिया गया है। आप सुरक्षित हैं।");
};

// Sound Generation (Web Audio API)
function playBeepSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.setValueAtTime(880, ctx.currentTime); // high pitched beep
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.15); // play for 0.15s
  } catch (e) {
    console.log("Audio not allowed by policy yet: ", e);
  }
}

function playAlarmSuccessSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5 note
    osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.5); // slide up
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  } catch (e) {
    console.log(e);
  }
}

// AI Chatbot Assistant for Elderly support
function setupChatbot() {
  const trigger = document.getElementById("chatbot-trigger");
  const panel = document.getElementById("chatbot-panel");
  const close = document.getElementById("close-chatbot");
  const send = document.getElementById("send-chatbot-msg");
  const input = document.getElementById("chatbot-msg-input");

  if (!trigger || !panel) return;

  trigger.addEventListener("click", () => {
    panel.classList.toggle("active");
    if (panel.classList.contains("active")) {
      speakText(appState.language === 'en' ? "Hello! How can I help you today? You can select a quick action below or type any question." : 
                appState.language === 'te' ? "నమస్కారం! నేను మీకు ఎలా సహాయపడగలను? కింద ఉన్న బటన్లు నొక్కండి లేదా మీ ప్రశ్నను టైప్ చేయండి." : 
                "नमस्ते! मैं आपकी क्या सहायता कर सकता हूँ? नीचे दिए गए बटनों को दबाएं या अपना प्रश्न लिखें।");
    }
  });

  if (close) {
    close.addEventListener("click", () => {
      panel.classList.remove("active");
    });
  }

  window.openChatbot = function() {
    panel.classList.add("active");
  };

  const processSend = () => {
    const text = input.value.trim();
    if (!text) return;

    // Append user bubble
    appendChatbotMessage("user", text);
    input.value = "";

    // Generate response
    setTimeout(() => {
      generateChatbotReply(text);
    }, 1000);
  };

  if (send && input) {
    send.addEventListener("click", processSend);
    input.addEventListener("keypress", (e) => {
      if (e.key === 'Enter') processSend();
    });
  }

  // Quick Chips Buttons
  window.sendQuickChatbotMsg = function(text, label) {
    appendChatbotMessage("user", label);
    setTimeout(() => {
      generateChatbotReply(text);
    }, 800);
  };
}

function appendChatbotMessage(sender, text) {
  const container = document.getElementById("chatbot-messages-container");
  if (!container) return;

  const bubble = document.createElement("div");
  bubble.className = sender === 'user' ? 'user-msg' : 'bot-msg';
  bubble.textContent = text;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function generateChatbotReply(text) {
  const lower = text.toLowerCase();
  let reply = "";

  if (appState.language === 'en') {
    if (lower.includes("bp") || lower.includes("blood pressure")) {
      reply = "Normal Blood Pressure is usually between 90/60 and 120/80. If yours is higher than 130/80, please rest, avoid salty foods, and check in with your doctor.";
    } else if (lower.includes("sugar") || lower.includes("glucose")) {
      reply = "Normal fasting blood sugar is between 70 to 100 mg/dL. After food, it should be below 140 mg/dL. If you feel dizzy, please eat a piece of candy.";
    } else if (lower.includes("caretaker") || lower.includes("nurse") || lower.includes("help")) {
      reply = "You can book a verified caretaker instantly in the 'Assistance Services' tab. They will help you with bathing, eating, or medical checkups.";
    } else if (lower.includes("pill") || lower.includes("remind") || lower.includes("medicine")) {
      reply = "You can set pill alerts in the 'Health Care' tab. Add your medication name and time, and we will ring a bell when it is time to take it.";
    } else if (lower.includes("joke") || lower.includes("laugh")) {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything!",
        "What do you call a fake noodle? An impasta!",
        "Why did the golfer bring two pairs of pants? In case he got a hole in one!"
      ];
      reply = jokes[Math.floor(Math.random() * jokes.length)];
    } else if (lower.includes("exercise") || lower.includes("walk")) {
      reply = "Daily 20-minute slow walking, chair stretches, and deep breathing are highly recommended for good circulation and mental happiness.";
    } else {
      reply = "I understand. GoldenCare is always here to keep you safe. You can check your health parameters in the Health dashboard or press the red SOS button in case of any discomfort.";
    }
  } else if (appState.language === 'te') {
    if (lower.includes("bp") || lower.includes("రక్తపోటు")) {
      reply = "సాధారణ రక్తపోటు 120/80 ఉండాలి. 130 దాటితే కాస్త విశ్రాంతి తీసుకోండి, ఉప్పు తగ్గించండి మరియు డాక్టర్‌ను సంప్రదించండి.";
    } else if (lower.includes("షుగర్") || lower.includes("గ్లూకోజ్")) {
      reply = "సాధారణ షుగర్ స్థాయి పరగడుపున 70-100 ఉండాలి. కళ్ళు తిరిగినట్లు అనిపిస్తే వెంటనే చిన్న చాక్లెట్ లేదా గ్లూకోజ్ తీసుకోండి.";
    } else if (lower.includes("కేర్‌టేకర్") || lower.includes("సహాయం")) {
      reply = "మీరు 'సహాయక సేవలు' విభాగం నుండి కేర్‌టేకర్‌ను బుక్ చేసుకోవచ్చు. వారు మీకు సహాయం చేయడానికి వెంటనే వస్తారు.";
    } else if (lower.includes("మందులు") || lower.includes("రిమైండర్")) {
      reply = "మీరు 'ఆరోగ్య రక్షణ' విభాగంలో మీ మందుల వేళలను నమోదు చేసుకోవచ్చు, సమయం కాగానే మేము అలారం మోగిస్తాము.";
    } else if (lower.includes("జోక్") || lower.includes("హాస్యం")) {
      reply = "ఒక అబ్బాయి: నాన్నగారూ, మా క్లాస్ టీచర్ నన్ను రోజూ కొడుతున్నారు. నాన్న: ఎందుకురా? అబ్బాయి: నేనేమో చదువుతాను, వాళ్ళేమో నన్ను కొడతారు!";
    } else {
      reply = "నేను అర్థం చేసుకున్నాను. మీ భద్రతే మా ప్రాధాన్యత. ఏదైనా అత్యవసర పరిస్థితి వస్తే ఎర్రటి SOS బటన్‌ను నొక్కండి.";
    }
  } else { // Hindi
    if (lower.includes("bp") || lower.includes("रक्तचाप")) {
      reply = "सामान्य बीपी 120/80 होना चाहिए। यदि यह 130 से अधिक है, तो कृपया शांत बैठें, गुनगुना पानी पिएं और डॉक्टर से बात करें।";
    } else if (lower.includes("शुगर") || lower.includes("ग्लूकोज")) {
      reply = "खाली पेट सामान्य शुगर 70-100 होना चाहिए। यदि शुगर कम महसूस हो और कमजोरी लगे, तो तुरंत कुछ मीठा खाएं।";
    } else if (lower.includes("केयरटेकर") || lower.includes("मदद")) {
      reply = "आप 'सहायता सेवाएं' टैब में जाकर केयरटेकर की बुकिंग कर सकते हैं। वे आपकी हर संभव मदद के लिए उपलब्ध रहेंगे।";
    } else if (lower.includes("दवा") || lower.includes("अलर्ट")) {
      reply = "आप 'स्वास्थ्य देखभाल' सेक्शन में अपनी दवाओं के लिए अलार्म सेट कर सकते हैं। समय होने पर हम आपको याद दिलाएंगे।";
    } else if (lower.includes("मजाक") || lower.includes("चुटकुला")) {
      reply = "टीचर: बिजली कहाँ से आती है? छात्र: सर, मामाजी के घर से! टीचर: वो कैसे? छात्र: जब भी बिजली जाती है, पिताजी कहते हैं - साले ने फिर काट दी!";
    } else {
      reply = "मैं समझ सकता हूँ। आपकी सुरक्षा हमारी प्राथमिकता है। किसी भी असुविधा या संकट में तुरंत लाल रंग का SOS बटन दबाएं।";
    }
  }

  appendChatbotMessage("bot", reply);
  speakText(reply);
}

// Custom Modal Utility
function showCustomModal(type, contentHTML, isRaw = false) {
  const modal = document.getElementById("app-modal");
  const modalBody = document.getElementById("app-modal-body");
  
  if (!modal || !modalBody) return;
  
  modalBody.innerHTML = isRaw ? contentHTML : `<p style="font-size: 22px; font-weight: bold; margin: 15px 0;">${contentHTML}</p>`;
  
  const contentContainer = modal.querySelector(".modal-content");
  if (type === 'danger') {
    contentContainer.classList.add("danger-border");
  } else {
    contentContainer.classList.remove("danger-border");
  }
  
  modal.classList.add("active");
}

window.closeCustomModal = function() {
  const modal = document.getElementById("app-modal");
  if (modal) modal.classList.remove("active");
};
