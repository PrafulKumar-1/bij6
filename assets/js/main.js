const translations = {
  hi: {
    nav_home: "होम",
    nav_products: "उत्पाद",
    nav_sustainability: "सस्टेनेबिलिटी",
    nav_quality: "गुणवत्ता और परीक्षण",
    nav_export: "निर्यात प्रक्रिया",
    nav_countries: "निर्यात देश",
    nav_resources: "संसाधन",
    nav_contact: "संपर्क",
    cta_quote: "बल्क कोटेशन मांगें",
    footer_tagline: "भारत से जिम्मेदार स्रोत, वैश्विक खाद्य उद्योग के लिए।",
    footer_quick: "त्वरित लिंक",
    footer_contact: "संपर्क",
    footer_copy: "सभी अधिकार सुरक्षित।",
    hero_title: "प्राकृतिक रूप से संरक्षित। वैश्विक रूप से वितरित।",
    hero_desc: "जिम्मेदारी से उगाए गए मशरूम, प्याज और लहसुन को वैश्विक B2B आपूर्ति श्रृंखला के लिए सटीकता से डिहाइड्रेट किया गया है।",
    hero_badge_title: "ट्रेस करने योग्य बैच",
    hero_badge_desc: "फार्म गेट से शिपमेंट तक यूरोपीय-मानक दस्तावेज़ीकरण।",
    hero_cta_secondary: "हमारी प्रक्रिया देखें",
    journey_title: "फार्म से निर्यात तक",
    sustainability_title: "सस्टेनेबिलिटी की प्रतिबद्धता",
    certifications_title: "प्रमाणन और अनुपालन",
    countries_title: "सेवा किए गए देश",
    countries_desc: "हम EU, UK, उत्तरी अमेरिका और मध्य पूर्व में आयातकों, खाद्य निर्माताओं और निजी लेबल भागीदारों को सेवा देते हैं।",
    products_page_title: "डिहाइड्रेटेड मशरूम, प्याज और लहसुन",
    products_page_desc: "हमारी उत्पाद श्रृंखला वैश्विक खाद्य उद्योग के लिए स्थिर गुणवत्ता, ट्रेसबिलिटी और निर्यात-ग्रेड दस्तावेज़ीकरण के साथ तैयार की गई है।",
    sustainability_page_title: "जिम्मेदार कृषि में निहित",
    sustainability_page_desc: "हमारा फार्म नेटवर्क दीर्घकालिक मिट्टी स्वास्थ्य, जल दक्षता और निष्पक्ष मूल्य श्रृंखला पर आधारित है।",
    quality_page_title: "प्रयोगशाला-समर्थित गुणवत्ता और परीक्षण",
    quality_page_desc: "सप्लायर क्वालिफिकेशन, इन-प्रोसेस कंट्रोल और बैच परीक्षण के माध्यम से स्थिर वैश्विक गुणवत्ता सुनिश्चित की जाती है।",
    export_page_title: "पारदर्शी निर्यात प्रक्रिया",
    export_page_desc: "ऑर्डर कन्फर्मेशन से कस्टम क्लीयरेंस तक हम एक संरचित और भरोसेमंद प्रक्रिया चलाते हैं।",
    countries_page_title: "जिन देशों में हम निर्यात करते हैं",
    countries_page_desc: "हम आयातकों और खाद्य निर्माताओं के लिए दस्तावेज़-समर्थित और पूर्वानुमेय आपूर्ति प्रदान करते हैं।",
    resources_page_title: "आयातकों और खरीदारों के लिए संसाधन",
    resources_page_desc: "दीर्घकालिक खरीद निर्णय से पहले उत्पाद उपयुक्तता, गुणवत्ता नियंत्रण और नियम-अनुपालन का मूल्यांकन करें।",
    contact_page_title: "बल्क कोटेशन मांगें",
    contact_page_desc: "अपनी मात्रा, गंतव्य और गुणवत्ता आवश्यकताएँ साझा करें। हमारी टीम आपको अनुकूलित प्रस्ताव भेजेगी।",
    contact_submit: "पूछताछ भेजें",
    cta_band_title: "क्या आपको सुरक्षित और स्केलेबल डिहाइड्रेटेड सामग्री चाहिए?",
    cta_band_desc: "अपनी आवश्यक मात्रा, पैकिंग फॉर्मेट और कंप्लायंस जरूरतें साझा करें।"
  }
};

const defaultLang = "en";
const langStorageKey = "bij6_lang";

const captureDefaultContent = () => {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (!el.dataset.i18nDefault) {
      el.dataset.i18nDefault = el.textContent;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    if (!el.dataset.i18nPlaceholderDefault) {
      el.dataset.i18nPlaceholderDefault = el.getAttribute("placeholder") || "";
    }
  });
};

const applyTranslations = (lang) => {
  const map = translations[lang] || {};
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (lang !== defaultLang && map[key]) {
      el.textContent = map[key];
      return;
    }

    if (el.dataset.i18nDefault) {
      el.textContent = el.dataset.i18nDefault;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (lang !== defaultLang && map[key]) {
      el.setAttribute("placeholder", map[key]);
      return;
    }

    if (el.dataset.i18nPlaceholderDefault !== undefined) {
      el.setAttribute("placeholder", el.dataset.i18nPlaceholderDefault);
    }
  });

  const toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) {
    toggle.textContent = lang === "hi" ? "EN" : "हिं";
    toggle.setAttribute("aria-label", lang === "hi" ? "Switch to English" : "Switch to Hindi");
  }
};

const setActiveNav = () => {
  const page = document.body.getAttribute("data-page");
  if (!page) return;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.getAttribute("data-nav") === page) {
      link.classList.add("active");
    }
  });
};

const initMenu = () => {
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav-links]");
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
};

const initLanguage = () => {
  captureDefaultContent();
  const saved = localStorage.getItem(langStorageKey) || defaultLang;
  applyTranslations(saved);

  const toggle = document.querySelector("[data-lang-toggle]");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const current = document.documentElement.lang || defaultLang;
    const next = current === "hi" ? "en" : "hi";
    localStorage.setItem(langStorageKey, next);
    applyTranslations(next);
  });
};

const initScrollReveal = () => {
  const els = document.querySelectorAll(".fade-in");
  if (!els.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = "running";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  els.forEach((el) => {
    el.style.animationPlayState = "paused";
    observer.observe(el);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  setActiveNav();
  initMenu();
  initLanguage();
  initScrollReveal();
});
