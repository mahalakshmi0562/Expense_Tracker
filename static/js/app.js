
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. PASSWORD VISIBILITY
    // ==========================================

    document.querySelectorAll("[data-toggle-password]").forEach(button => {
        button.addEventListener("click", () => {
            const input = document.getElementById(button.dataset.togglePassword);

            if (!input) return;

            input.type = input.type === "password" ? "text" : "password";

            button.classList.toggle("visible", input.type === "text");

            button.setAttribute(
                "aria-label",
                input.type === "text"
                    ? translateLabel("Hide password")
                    : translateLabel("Show password")
            );
        });
    });


    // ==========================================
    // 2. MOBILE SIDEBAR
    // ==========================================

    const toggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    if (toggle && sidebar) {
        toggle.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
    }


    // ==========================================
    // 3. CURRENCY CONVERSION
    // Original amounts are stored in INR
    // ==========================================

    const currency = document.body.dataset.currency || "INR";

    const rates = {
        INR: 1,
        USD: 0.012,
        AED: 0.044,
        EUR: 0.011,
        GBP: 0.0094,
        SGD: 0.016,
        CAD: 0.016,
        AUD: 0.018
    };

    const symbols = {
        INR: "₹",
        USD: "$",
        AED: "د.إ ",
        EUR: "€",
        GBP: "£",
        SGD: "S$",
        CAD: "C$",
        AUD: "A$"
    };

    const creditCurrencySymbol = document.getElementById(
        "creditCurrencySymbol"
    );

    if (creditCurrencySymbol) {
        creditCurrencySymbol.textContent = (symbols[currency] || "₹").trim();
    }

    document.querySelectorAll(".money[data-inr]").forEach(element => {
        const amount =
            Number(element.dataset.inr || 0) * (rates[currency] || 1);

        element.textContent =
            (symbols[currency] || "₹") +
            amount.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
    });


    // ==========================================
    // 4. SELECT LANGUAGE
    // ==========================================

    const rawLanguage = (
        document.body.dataset.language ||
        document.documentElement.lang ||
        "en"
    ).toLowerCase();

    const language = rawLanguage.startsWith("ta")
        ? "ta"
        : rawLanguage.startsWith("hi")
            ? "hi"
            : "en";


    // ==========================================
    // 5. TRANSLATION DICTIONARY
    // ==========================================

    const translations = {

        // --------------------------------------
        // TAMIL
        // --------------------------------------

        ta: {

            "Dashboard": "முகப்புப் பலகை",
            "Expenses": "செலவுகள்",
            "Expense": "செலவு",
            "All Expenses": "அனைத்து செலவுகள்",
            "My Projects": "எனது திட்டங்கள்",
            "Projects": "திட்டங்கள்",
            "Add Credit": "வரவு சேர்",
            "Credits": "வரவுகள்",
            "Budget": "பட்ஜெட்",
            "Monthly Budget": "மாதாந்திர பட்ஜெட்",
            "Settings": "அமைப்புகள்",
            "Logout": "வெளியேறு",
            "MENU": "பட்டியல்",
            "PAGES": "பக்கங்கள்",
            "MANAGE": "நிர்வகி",
            "PROJECTS": "திட்டங்கள்",
            "OVERVIEW": "மேலோட்டம்",

            "Here is your financial snapshot for this month.":
                "இந்த மாதத்திற்கான உங்கள் நிதி நிலவரம் இதோ.",

            "Manage your money": "உங்கள் பணத்தை நிர்வகிக்கவும்",
            "with confidence.": "நம்பிக்கையுடன்.",

            "See all expenses": "அனைத்து செலவுகளையும் பார்க்க",
            "See all credits": "அனைத்து வரவுகளையும் பார்க்க",
            "Manage budget": "பட்ஜெட்டை நிர்வகிக்க",
            "View budget": "பட்ஜெட்டைப் பார்க்க",

            "Add Expense": "செலவு சேர்க்க",
            "Add Transaction": "பரிவர்த்தனை சேர்க்க",
            "Edit Transaction": "பரிவர்த்தனையைத் திருத்து",

            "Monthly Trend": "மாதாந்திர செலவு போக்கு",
            "Expense overview across the year":
                "ஆண்டு முழுவதுமான செலவு விவரம்",

            "Category Spend": "வகை வாரியான செலவுகள்",
            "Where your money goes": "உங்கள் பணம் எங்கே செலவாகிறது",

            "Expense Category": "செலவு வகை",
            "Monthly category breakdown": "மாதாந்திர வகை வாரியான விவரம்",

            "Largest Expenses": "அதிக செலவுகள்",
            "Your highest spending this month":
                "இந்த மாதத்தின் அதிகபட்ச செலவுகள்",

            "No expenses recorded this month.":
                "இந்த மாதம் செலவுகள் எதுவும் பதிவு செய்யப்படவில்லை.",

            "View all": "அனைத்தையும் பார்க்க",
            "See all": "அனைத்தையும் பார்க்க",

            "Remaining Balance": "மீதமுள்ள இருப்பு",
            "Remaining": "மீதம்",

            "Category": "வகை",
            "Amount": "தொகை",
            "Date": "தேதி",
            "Description": "விளக்கம்",
            "Title": "தலைப்பு",
            "Actions": "செயல்கள்",

            "This month": "இந்த மாதம்",
            "Budget left": "மீதமுள்ள பட்ஜெட்",

            "Housing": "வீட்டுச் செலவு",
            "Transportation": "போக்குவரத்து",
            "Dine Out": "வெளியே உணவருந்துதல்",
            "Healthcare": "மருத்துவம்",
            "Entertainment": "பொழுதுபோக்கு",
            "Shopping": "ஷாப்பிங்",
            "Education": "கல்வி",
            "Other": "மற்றவை",

            "Add expenses to see your category breakdown.":
                "வகை வாரியான விவரங்களைப் பார்க்க செலவுகளைச் சேர்க்கவும்.",

            "Save": "சேமி",
            "Save Changes": "மாற்றங்களைச் சேமி",
            "Cancel": "ரத்து செய்",
            "Delete": "நீக்கு",
            "Edit": "திருத்து",
            "Update": "புதுப்பி",
            "Submit": "சமர்ப்பி",
            "Search": "தேடு",
            "Filter": "வடிகட்டு",
            "All": "அனைத்தும்",

            "Income": "வருமானம்",
            "Credit": "வரவு",

            "Select Category": "வகையைத் தேர்ந்தெடுக்கவும்",
            "Select Date": "தேதியைத் தேர்ந்தெடுக்கவும்",
            "Enter Amount": "தொகையை உள்ளிடவும்",
            "Enter Description": "விளக்கத்தை உள்ளிடவும்",
            "Enter Title": "தலைப்பை உள்ளிடவும்",

            "Add Project": "திட்டத்தைச் சேர்",
            "Project Name": "திட்டத்தின் பெயர்",
            "Target Amount": "இலக்கு தொகை",

            "Language": "மொழி",
            "Currency": "நாணயம்",
            "Display currency": "காண்பிக்கும் நாணயம்",
            "English": "ஆங்கிலம்",
            "Tamil": "தமிழ்",
            "Hindi": "இந்தி",
            "Choose Language": "மொழியைத் தேர்ந்தெடுக்கவும்",
            "Choose Currency": "நாணயத்தைத் தேர்ந்தெடுக்கவும்",
            "Save Settings": "அமைப்புகளைச் சேமி",
            "Save preferences": "விருப்பங்களைச் சேமி",
            "Preferences": "விருப்பத்தேர்வுகள்",
            "Settings": "அமைப்புகள்",
            "Choose your preferred language and display currency.":
                "உங்களுக்கு விருப்பமான மொழி மற்றும் நாணயத்தைத் தேர்ந்தெடுக்கவும்.",

            "Remember me": "என்னை நினைவில் கொள்",
            "Forgot Password?": "கடவுச்சொல் மறந்துவிட்டதா?",
            "Sign In": "உள்நுழை",
            "Create account": "கணக்கை உருவாக்கு",
            "Username or email": "பயனர்பெயர் அல்லது மின்னஞ்சல்",
            "Password": "கடவுச்சொல்",
            "Confirm Password": "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
            "Welcome back": "மீண்டும் வரவேற்கிறோம்",
            "Register": "பதிவு செய்",
            "Login": "உள்நுழை",
            "Forgot Password": "கடவுச்சொல் மறந்துவிட்டதா?",
            "Send OTP": "OTP அனுப்பு",
            "Verify OTP": "OTP சரிபார்க்கவும்",
            "Enter OTP": "OTP உள்ளிடவும்",
            "Reset Password": "கடவுச்சொல்லை மாற்றவும்",
            "New Password": "புதிய கடவுச்சொல்",
            "Confirm New Password": "புதிய கடவுச்சொல்லை உறுதிப்படுத்தவும்",
            "Didn't receive OTP?": "OTP கிடைக்கவில்லையா?",
            "OTP expires in": "OTP காலாவதியாகும் நேரம்",
            "Please verify before the timer ends.":
                "நேரம் முடிவதற்கு முன் சரிபார்க்கவும்.",
            "OTP expired! Please request a new OTP.":
                "OTP காலாவதியாகிவிட்டது! புதிய OTP கோரவும்.",

            "Show password": "கடவுச்சொல்லைக் காட்டு",
            "Hide password": "கடவுச்சொல்லை மறை",

            "Expense Assistant": "செலவு உதவியாளர்",
            "Ask me about your expenses!":
                "உங்கள் செலவுகள் பற்றி என்னிடம் கேளுங்கள்!",
            "Type your message...": "உங்கள் செய்தியை உள்ளிடவும்...",
            "AI is typing...": "AI பதிலளிக்கிறது...",
            "Hello! 👋 Welcome to Expense Tracker. How can I help you today?":
                "வணக்கம்! 👋 Expense Tracker-க்கு வரவேற்கிறோம். இன்று நான் உங்களுக்கு எப்படி உதவலாம்?",

            "First Name": "முதல் பெயர்",
            "Email Address": "மின்னஞ்சல் முகவரி",
            "Username": "பயனர்பெயர்",
            "Transaction Type": "பரிவர்த்தனை வகை",
            "Month": "மாதம்",
            "Budget Amount": "பட்ஜெட் தொகை",

            "An account with this email already exists.":
                "இந்த மின்னஞ்சலில் ஏற்கனவே கணக்கு உள்ளது.",
            "This field is required.": "இந்தப் புலம் கட்டாயமானது.",
            "Enter a valid email address.":
                "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.",
            "The two password fields didn't match.":
                "இரண்டு கடவுச்சொற்களும் பொருந்தவில்லை.",

            "Add expenses to see your category breakdown.":
                "வகை வாரியான விவரங்களைப் பார்க்க செலவுகளைச் சேர்க்கவும்.",

            "Open chatbot": "உரையாடல் உதவியாளரைத் திற",
            "Close chatbot": "உரையாடல் உதவியாளரை மூடு",

            "No answer received.": "பதில் கிடைக்கவில்லை.",
            "Request timed out. Please try again.":
                "கோரிக்கைக்கான நேரம் முடிந்தது. மீண்டும் முயற்சிக்கவும்.",
            "Server error": "சர்வர் பிழை"
        },


        // --------------------------------------
        // HINDI
        // --------------------------------------

        hi: {

            "Dashboard": "डैशबोर्ड",
            "Expenses": "खर्च",
            "Expense": "खर्च",
            "All Expenses": "सभी खर्च",
            "My Projects": "मेरी परियोजनाएँ",
            "Projects": "परियोजनाएँ",
            "Add Credit": "आय जोड़ें",
            "Credits": "आय",
            "Budget": "बजट",
            "Monthly Budget": "मासिक बजट",
            "Settings": "सेटिंग्स",
            "Logout": "लॉग आउट",
            "MENU": "मेन्यू",
            "PAGES": "पेज",
            "MANAGE": "प्रबंधन",
            "PROJECTS": "परियोजनाएँ",
            "OVERVIEW": "अवलोकन",

            "Here is your financial snapshot for this month.":
                "इस महीने की आपकी वित्तीय जानकारी यहाँ है।",

            "Manage your money": "अपने पैसे का प्रबंधन करें",
            "with confidence.": "आत्मविश्वास के साथ।",

            "See all expenses": "सभी खर्च देखें",
            "See all credits": "सभी जमा राशि देखें",
            "Manage budget": "बजट प्रबंधित करें",
            "View budget": "बजट देखें",

            "Add Expense": "खर्च जोड़ें",
            "Add Transaction": "लेनदेन जोड़ें",
            "Edit Transaction": "लेनदेन संपादित करें",

            "Monthly Trend": "मासिक रुझान",
            "Expense overview across the year":
                "पूरे वर्ष के खर्च का विवरण",

            "Category Spend": "श्रेणी के अनुसार खर्च",
            "Where your money goes": "आपका पैसा कहाँ खर्च होता है",

            "Expense Category": "खर्च की श्रेणी",
            "Monthly category breakdown": "मासिक श्रेणीवार विवरण",

            "Largest Expenses": "सबसे बड़े खर्च",
            "Your highest spending this month":
                "इस महीने के सबसे अधिक खर्च",

            "No expenses recorded this month.":
                "इस महीने कोई खर्च दर्ज नहीं किया गया है।",

            "View all": "सभी देखें",
            "See all": "सभी देखें",

            "Remaining Balance": "शेष राशि",
            "Remaining": "शेष",

            "Category": "श्रेणी",
            "Amount": "राशि",
            "Date": "तारीख",
            "Description": "विवरण",
            "Title": "शीर्षक",
            "Actions": "कार्य",

            "This month": "इस महीने",
            "Budget left": "शेष बजट",

            "Housing": "आवास",
            "Transportation": "यातायात",
            "Dine Out": "बाहर खाना",
            "Healthcare": "स्वास्थ्य सेवा",
            "Entertainment": "मनोरंजन",
            "Shopping": "खरीदारी",
            "Education": "शिक्षा",
            "Other": "अन्य",

            "Add expenses to see your category breakdown.":
                "श्रेणीवार विवरण देखने के लिए खर्च जोड़ें।",

            "Save": "सहेजें",
            "Save Changes": "बदलाव सहेजें",
            "Cancel": "रद्द करें",
            "Delete": "हटाएँ",
            "Edit": "संपादित करें",
            "Update": "अपडेट करें",
            "Submit": "जमा करें",
            "Search": "खोजें",
            "Filter": "फ़िल्टर",
            "All": "सभी",

            "Income": "आय",
            "Credit": "जमा",

            "Select Category": "श्रेणी चुनें",
            "Select Date": "तारीख चुनें",
            "Enter Amount": "राशि दर्ज करें",
            "Enter Description": "विवरण दर्ज करें",
            "Enter Title": "शीर्षक दर्ज करें",

            "Add Project": "परियोजना जोड़ें",
            "Project Name": "परियोजना का नाम",
            "Target Amount": "लक्ष्य राशि",

            "Language": "भाषा",
            "Currency": "मुद्रा",
            "Display currency": "प्रदर्शित मुद्रा",
            "English": "अंग्रेज़ी",
            "Tamil": "तमिल",
            "Hindi": "हिंदी",
            "Choose Language": "भाषा चुनें",
            "Choose Currency": "मुद्रा चुनें",
            "Save Settings": "सेटिंग्स सहेजें",
            "Save preferences": "प्राथमिकताएँ सहेजें",
            "Preferences": "प्राथमिकताएँ",
            "Choose your preferred language and display currency.":
                "अपनी पसंदीदा भाषा और मुद्रा चुनें।",

            "Remember me": "मुझे याद रखें",
            "Forgot Password?": "पासवर्ड भूल गए?",
            "Sign In": "साइन इन करें",
            "Create account": "खाता बनाएँ",
            "Username or email": "यूज़रनेम या ईमेल",
            "Password": "पासवर्ड",
            "Confirm Password": "पासवर्ड की पुष्टि करें",
            "Welcome back": "वापसी पर स्वागत है",
            "Register": "रजिस्टर करें",
            "Login": "लॉगिन",
            "Forgot Password": "पासवर्ड भूल गए?",
            "Send OTP": "OTP भेजें",
            "Verify OTP": "OTP सत्यापित करें",
            "Enter OTP": "OTP दर्ज करें",
            "Reset Password": "पासवर्ड रीसेट करें",
            "New Password": "नया पासवर्ड",
            "Confirm New Password": "नए पासवर्ड की पुष्टि करें",
            "Didn't receive OTP?": "OTP नहीं मिला?",
            "OTP expires in": "OTP समाप्त होने में",
            "Please verify before the timer ends.":
                "समय समाप्त होने से पहले सत्यापित करें।",
            "OTP expired! Please request a new OTP.":
                "OTP समाप्त हो गया! नया OTP माँगें।",

            "Show password": "पासवर्ड दिखाएँ",
            "Hide password": "पासवर्ड छिपाएँ",

            "Expense Assistant": "खर्च सहायक",
            "Ask me about your expenses!":
                "अपने खर्चों के बारे में मुझसे पूछें!",
            "Type your message...": "अपना संदेश लिखें...",
            "AI is typing...": "AI लिख रहा है...",

            "First Name": "पहला नाम",
            "Email Address": "ईमेल पता",
            "Username": "यूज़रनेम",
            "Transaction Type": "लेनदेन का प्रकार",
            "Month": "महीना",
            "Budget Amount": "बजट राशि",

            "An account with this email already exists.":
                "इस ईमेल से पहले से ही खाता मौजूद है।",
            "This field is required.": "यह फ़ील्ड आवश्यक है।",
            "Enter a valid email address.":
                "मान्य ईमेल पता दर्ज करें।",
            "The two password fields didn't match.":
                "दोनों पासवर्ड मेल नहीं खाते।",

            "Open chatbot": "चैटबॉट खोलें",
            "Close chatbot": "चैटबॉट बंद करें",

            "No answer received.": "कोई जवाब नहीं मिला।",
            "Request timed out. Please try again.":
                "अनुरोध का समय समाप्त हो गया। कृपया फिर से प्रयास करें।",
            "Server error": "सर्वर त्रुटि"
        }

    };


    // ==========================================
    // 6. TRANSLATION FUNCTIONS
    // ==========================================

    const dictionary = translations[language] || {};

    function translateValue(value) {

        if (!value || typeof value !== "string") {
            return value;
        }

        const trimmed = value.trim();

        if (!trimmed) {
            return value;
        }

        // Translate complete phrase first.
        if (Object.prototype.hasOwnProperty.call(dictionary, trimmed)) {
            return value.replace(trimmed, dictionary[trimmed]);
        }

        // Translate matching words and phrases.
        let result = value;

        const keys = Object.keys(dictionary).sort(
            (a, b) => b.length - a.length
        );

        keys.forEach(key => {

            const escaped = key.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            const pattern = new RegExp(
                "(^|[^\\p{L}\\p{N}])(" +
                escaped +
                ")(?=$|[^\\p{L}\\p{N}])",
                "giu"
            );

            result = result.replace(pattern, (match, before) => {
                return before + dictionary[key];
            });

        });

        return result;
    }


    // Helper for chart labels and other JavaScript text.
    function translateLabel(value) {
        return translateValueForApp(value);
    }

    function translateValueForApp(value) {

        const activeDictionary = translations[language] || {};

        if (
            Object.prototype.hasOwnProperty.call(
                activeDictionary,
                value
            )
        ) {
            return activeDictionary[value];
        }

        return value;
    }


    // ==========================================
    // 7. TRANSLATE PAGE TEXT
    // ==========================================

    function translateText(root = document.body) {

        if (!root || language === "en") return;

        // Translate text nodes.
        const walker = document.createTreeWalker(
            root,
            NodeFilter.SHOW_TEXT
        );

        const nodes = [];

        while (walker.nextNode()) {
            nodes.push(walker.currentNode);
        }

        nodes.forEach(node => {

            const parent = node.parentElement;

            if (!parent) return;

            if (
                [
                    "SCRIPT",
                    "STYLE",
                    "TEXTAREA",
                    "INPUT",
                    "NOSCRIPT"
                ].includes(parent.tagName)
            ) {
                return;
            }

            // Do not translate user-entered content.
            if (parent.isContentEditable) return;

            const translated = translateValue(node.nodeValue);

            if (translated !== node.nodeValue) {
                node.nodeValue = translated;
            }

        });


        // Translate placeholders, labels and accessibility text.
        root.querySelectorAll(
            "input, textarea, button, select, option, img, [aria-label], [title]"
        ).forEach(element => {

            ["placeholder", "title", "aria-label", "alt"].forEach(attribute => {

                const value = element.getAttribute(attribute);

                if (value) {

                    const translated = translateValue(value);

                    if (translated !== value) {
                        element.setAttribute(attribute, translated);
                    }

                }

            });

            // Translate option text.
            if (element.tagName === "OPTION") {

                const translated = translateValue(element.textContent);

                if (translated !== element.textContent) {
                    element.textContent = translated;
                }

            }

        });


        // Translate selected attributes from data-i18n-attr.
        root.querySelectorAll("[data-i18n-attr]").forEach(element => {

            const items = element.dataset.i18nAttr.split("|");

            items.forEach(item => {

                const separator = item.indexOf(":");

                if (separator === -1) return;

                const attribute = item.slice(0, separator).trim();
                const originalText = item.slice(separator + 1).trim();

                if (!attribute || !originalText) return;

                const translated = translateValue(originalText);

                element.setAttribute(attribute, translated);

            });

        });

    }


    // Run translation on initial page.
    translateText();


    // ==========================================
    // 8. TRANSLATE DYNAMICALLY CREATED ELEMENTS
    // ==========================================

    const translationObserver = new MutationObserver(records => {

        records.forEach(record => {

            record.addedNodes.forEach(node => {

                if (node.nodeType === Node.ELEMENT_NODE) {

                    translateText(node);

                } else if (
                    node.nodeType === Node.TEXT_NODE &&
                    node.parentElement
                ) {

                    translateText(node.parentElement);

                }

            });

        });

    });

    translationObserver.observe(document.body, {
        childList: true,
        subtree: true
    });


    // ==========================================
    // 9. CHARTS
    // ==========================================

    const trendNode = document.getElementById("trendChart");
    const categoryNode = document.getElementById("categoryChart");

    const monthTranslations = {

        en: [
            "Jan", "Feb", "Mar", "Apr",
            "May", "Jun", "Jul", "Aug",
            "Sep", "Oct", "Nov", "Dec"
        ],

        ta: [
            "ஜன", "பிப்", "மார்", "ஏப்",
            "மே", "ஜூன்", "ஜூலை", "ஆக",
            "செப்", "அக்", "நவ", "டிச"
        ],

        hi: [
            "जन", "फ़र", "मार्च", "अप्रै",
            "मई", "जून", "जुल", "अग",
            "सित", "अक्टू", "नव", "दिस"
        ]

    };

    const months = monthTranslations[language] || monthTranslations.en;


    // Monthly trend chart.
    if (trendNode && window.Chart) {

        const monthlyDataElement = document.getElementById("monthly-data");

        if (monthlyDataElement) {

            const values = JSON.parse(monthlyDataElement.textContent);

            new Chart(trendNode, {

                type: "bar",

                data: {

                    labels: months,

                    datasets: [
                        {
                            label: translateLabel("Expenses"),
                            data: values,
                            backgroundColor: "#6da8f5",
                            borderRadius: 5,
                            maxBarThickness: 22
                        }
                    ]

                },

                options: {

                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {
                        legend: {
                            display: false
                        }
                    },

                    scales: {

                        y: {
                            beginAtZero: true,
                            grid: {
                                color: "#edf0f5"
                            }
                        },

                        x: {
                            grid: {
                                display: false
                            }
                        }

                    }

                }

            });

        }

    }


    // Category doughnut chart.
    if (categoryNode && window.Chart) {

        const categoryDataElement = document.getElementById("category-data");

        if (categoryDataElement) {

            const rows = JSON.parse(categoryDataElement.textContent);

            const colors = [
                "#6da8f5",
                "#f47d85",
                "#f4bd68",
                "#8c82e8",
                "#65c9b5",
                "#e7a2ce",
                "#9ba9bc",
                "#b9c5d6"
            ];

            const values = rows.map(row => row.amount);

            new Chart(categoryNode, {

                type: "doughnut",

                data: {

                    labels: rows.map(row => translateLabel(row.name)),

                    datasets: [
                        {
                            data: values,
                            backgroundColor: colors,
                            borderWidth: 0,
                            hoverOffset: 5
                        }
                    ]

                },

                options: {

                    cutout: "68%",
                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {
                        legend: {
                            display: false
                        }
                    }

                }

            });


            // Category legend.
            const legend = document.getElementById("categoryLegend");

            if (legend) {

                rows.forEach((row, index) => {

                    const line = document.createElement("div");
                    line.className = "legend-row";

                    const labelContainer = document.createElement("span");

                    const colorIcon = document.createElement("i");
                    colorIcon.style.background = colors[index % colors.length];

                    const labelText = document.createTextNode(
                        translateLabel(row.name)
                    );

                    labelContainer.appendChild(colorIcon);
                    labelContainer.appendChild(labelText);

                    const amountElement = document.createElement("b");

                    const convertedAmount =
                        Number(row.amount) * (rates[currency] || 1);

                    amountElement.textContent =
                        (symbols[currency] || "₹") +
                        convertedAmount.toLocaleString(undefined, {
                            maximumFractionDigits: 2
                        });

                    line.appendChild(labelContainer);
                    line.appendChild(amountElement);

                    legend.appendChild(line);

                });

            }

        }

    }


    // ==========================================
    // 10. FLOATING CHATBOT
    // ==========================================

    const chatToggle = document.getElementById("chatbot-toggle");
    const chatWindow = document.getElementById("chatbot-window");
    const chatClose = document.getElementById("chatbot-close");
    const chatForm = document.getElementById("chatbot-form");
    const chatInput = document.getElementById("chatbot-input");
    const chatMessages = document.getElementById("chatbot-messages");


    if (chatToggle && chatWindow && chatClose && chatForm) {

        // Open chatbot.
        chatToggle.addEventListener("click", () => {

            chatWindow.classList.toggle("active");

            if (chatWindow.classList.contains("active") && chatInput) {
                chatInput.focus();
            }

        });


        // Close chatbot.
        chatClose.addEventListener("click", () => {
            chatWindow.classList.remove("active");
        });


        // Add message.
        function addChatMessage(message, className) {

            const messageElement = document.createElement("div");

            messageElement.className = className;
            messageElement.textContent = message;

            chatMessages.appendChild(messageElement);

            chatMessages.scrollTop = chatMessages.scrollHeight;

        }


        // Get CSRF token.
        function getCookie(name) {

            let cookieValue = null;

            if (document.cookie) {

                const cookies = document.cookie.split(";");

                for (let cookie of cookies) {

                    cookie = cookie.trim();

                    if (cookie.startsWith(name + "=")) {

                        cookieValue = decodeURIComponent(
                            cookie.substring(name.length + 1)
                        );

                        break;

                    }

                }

            }

            return cookieValue;

        }


        // Send message to chatbot.
        chatForm.addEventListener("submit", async event => {

            event.preventDefault();

            const message = chatInput.value.trim();

            if (!message) return;

            addChatMessage(message, "user-message");

            chatInput.value = "";

            const loadingMessage = document.createElement("div");

            loadingMessage.className = "bot-message";
            loadingMessage.textContent = translateLabel("AI is typing...");

            chatMessages.appendChild(loadingMessage);

            chatInput.disabled = true;

            try {

                const controller = new AbortController();

                const timeout = setTimeout(
                    () => controller.abort(),
                    35000
                );

                const response = await fetch("/chatbot/", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": getCookie("csrftoken")
                    },

                    body: JSON.stringify({
                        message: message,
                        language: language
                    }),

                    signal: controller.signal

                });

                clearTimeout(timeout);

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.reply || "Server error: " + response.status
                    );
                }

                loadingMessage.textContent =
                    data.reply || translateLabel("No answer received.");

            } catch (error) {

                console.error("Chatbot error:", error);

                loadingMessage.textContent =
                    error.name === "AbortError"
                        ? translateLabel("Request timed out. Please try again.")
                        : error.message;

            } finally {

                chatInput.disabled = false;
                chatInput.focus();

                chatMessages.scrollTop = chatMessages.scrollHeight;

            }

        });

    }


    // ==========================================
    // 11. DELETE CONFIRMATION POPUP
    // ==========================================

    const deleteModal = document.getElementById("deleteConfirmModal");
    const deleteForm = document.getElementById("confirmDeleteForm");
    const deleteItemName = document.getElementById("deleteItemName");
    const cancelDelete = document.getElementById("cancelDelete");

    const deleteButtons = document.querySelectorAll(".delete-link");

    deleteButtons.forEach(button => {

        button.addEventListener("click", function () {

            if (!deleteModal || !deleteForm) {
                console.error("Delete modal or form not found!");
                return;
            }

            const deleteUrl = this.getAttribute("data-delete-url");
            const itemName = this.getAttribute("data-delete-title");

            if (!deleteUrl) {
                console.error("Delete URL is missing!");
                return;
            }

            deleteForm.setAttribute("action", deleteUrl);

            if (deleteItemName) {
                deleteItemName.textContent = itemName || "";
            }

            deleteModal.showModal();

        });

    });


    if (cancelDelete && deleteModal) {

        cancelDelete.addEventListener("click", () => {
            deleteModal.close();
        });

    }


    if (deleteModal) {

        deleteModal.addEventListener("click", event => {

            if (event.target === deleteModal) {
                deleteModal.close();
            }

        });

    }

});
