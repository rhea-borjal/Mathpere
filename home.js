// Language translations
const translations = {
    english: {
        // Form / hero
        welcomeTitle: "Welcome to Mathpere!",
        welcomeSubtitle: "Enter your username and choose your preferred language",
        usernameLabel: "Username:",
        languageLabel: "Language:",
        submitBtn: "Continue",
        infoTitle: "Player Profile",
        displayUsernameLabel: "Username:",
        displayLanguageLabel: "Language:",
        changeBtn: "Change",
        usernamePlaceholder: "Enter your username",

        // Header + navigation
        navHome: "Home",
        navAbout: "About",
        navFeatures: "Features",
        navResearchers: "Researchers",

        // Scroll indicator
        scrollText: "Scroll Down",

        // About section
        aboutTitle: "About Mathpere",
        aboutSubtitle: "What is Mathpere?",
        aboutParagraph1: "Mathpere is an innovative educational gaming platform designed to make learning mathematics fun and engaging. Our interactive games combine entertainment with education, helping students of all ages improve their math skills while enjoying an immersive gaming experience.",
        aboutParagraph2: "Whether you're practicing basic arithmetic or tackling complex problem-solving, Mathpere adapts to your skill level and provides personalized challenges to help you grow.",

        // Features section
        featuresTitle: "Game Features",
        feature1Title: "Auditory Learning",
        feature1Desc: "Listen to questions and choices with text-to-speech. Perfect for learners who absorb best by hearing—audio quizzes, sequence memory, and spoken feedback.",
        feature2Title: "Visual Learning",
        feature2Desc: "Drag-and-drop matching, sorting, and grid selection. Match concepts to definitions, sort distributions, and tap correct answers in interactive visual games.",
        feature3Title: "Logic & Problem-Solving",
        feature3Desc: "Solve z-scores, order hypothesis-test steps, and decide with p-value vs α. Type answers and reorder steps for statistics and probability.",
        feature4Title: "Probability & Statistics",
        feature4Desc: "Content aligned with Senior High School topics: random variables, normal distribution, sampling, confidence intervals, and hypothesis testing.",
        feature5Title: "Bilingual (EN / Filipino)",
        feature5Desc: "Play and read all content in English or Filipino. Toggle language from the homepage and see the whole site translate.",
        feature6Title: "Scores & Feedback",
        feature6Desc: "Live score during play, final score at the end, and clear Right/Wrong feedback with correct answers shown. Best scores saved per game.",

        // Researchers section
        researchersTitle: "Meet the Researchers",
        researchersIntro: "Mathpere was developed by a dedicated team of Grade 12 students passionate about combining education with technology.",

        // Footer
        footerTitle: "Mathpere",
        footerTagline: "Learn Math, Play Games, Have Fun!",
        footerLine1: "© 2026 Mathpere - All rights reserved",
        footerLine2: "Making Math Education Fun and Interactive",

        // Username modal
        usernameModalTitle: "Username Required",
        usernameModalText: "Please enter your username before continuing.",
        usernameModalOk: "OK",

        // Mode selection modal (legacy) + inline choose path
        modeModalTitle: "Choose Your Game Mode",
        notesModeTitle: "Input Your Own Notes",
        notesModeText: "Enter your topic or notes and let the system create games for you.",
        directModeTitle: "Go Directly to Games",
        directModeText: "Play pre-made games instantly—full-page, no popups. Auditory, Visual & Logic!",
        chooseModeHeading: "Choose Your Path",
        chooseModeSubtitle: "Pick how you want to play—same engaging full-page games as on the Games page."
    },
    filipino: {
        // Form / hero
        welcomeTitle: "Maligayang pagdating sa Mathpere!",
        welcomeSubtitle: "Ilagay ang iyong username at piliin ang iyong wika",
        usernameLabel: "Username:",
        languageLabel: "Wika:",
        submitBtn: "Magpatuloy",
        infoTitle: "Profile ng Player",
        displayUsernameLabel: "Username:",
        displayLanguageLabel: "Wika:",
        changeBtn: "Palitan",
        usernamePlaceholder: "Ilagay ang iyong username",

        // Header + navigation
        navHome: "Home",
        navAbout: "Tungkol",
        navFeatures: "Mga Tampok",
        navResearchers: "Mga Mananaliksik",

        // Scroll indicator
        scrollText: "Mag-scroll Pababa",

        // About section
        aboutTitle: "Tungkol sa Mathpere",
        aboutSubtitle: "Ano ang Mathpere?",
        aboutParagraph1: "Ang Mathpere ay isang makabagong educational gaming platform na idinisenyo upang gawing masaya at kapana-panabik ang pag-aaral ng matematika. Pinagsasama ng aming mga laro ang aliw at edukasyon upang matulungan ang mga mag-aaral na mapaunlad ang kanilang kasanayan sa math habang nasisiyahan sa isang immersive na karanasan sa laro.",
        aboutParagraph2: "Kung nag-eensayo ka man ng mga batayang operasyon o humaharap sa mas komplikadong problem-solving, umaangkop ang Mathpere sa iyong antas at nagbibigay ng mga personalisadong hamon upang higit kang umunlad.",

        // Features section
        featuresTitle: "Mga Tampok ng Laro",
        feature1Title: "Auditory Learning",
        feature1Desc: "Makinig sa mga tanong at pagpipilian gamit ang text-to-speech. Para sa mga learner na mas natututo sa pakikinig—audio quiz, sequence memory, at spoken feedback.",
        feature2Title: "Visual Learning",
        feature2Desc: "Drag-and-drop na pag-match, pag-sort, at grid selection. Ipares ang mga konsepto sa depinisyon, i-sort ang distributions, at i-tap ang tamang sagot sa interactive na visual games.",
        feature3Title: "Logic at Problem-Solving",
        feature3Desc: "Lutasin ang z-scores, ayusin ang mga hakbang sa hypothesis test, at magdesisyon gamit ang p-value vs α. I-type ang sagot at ayusin ang mga hakbang para sa statistics at probability.",
        feature4Title: "Probability at Statistics",
        feature4Desc: "Nilalaman na nakahanay sa mga paksa ng Senior High School: random variables, normal distribution, sampling, confidence intervals, at hypothesis testing.",
        feature5Title: "Bilingual (EN / Filipino)",
        feature5Desc: "Maglaro at basahin ang lahat ng content sa English o Filipino. Palitan ang wika mula sa homepage at makita ang buong site na naka-translate.",
        feature6Title: "Scores at Feedback",
        feature6Desc: "Live score habang naglalaro, final score sa dulo, at malinaw na Right/Wrong feedback na may tamang sagot. Naka-save ang best score bawat laro.",

        // Researchers section
        researchersTitle: "Kilalanin ang mga Mananaliksik",
        researchersIntro: "Ang Mathpere ay binuo ng isang dedikadong grupo ng mga Grade 12 na mag-aaral na may hilig sa pagsasama ng edukasyon at teknolohiya.",

        // Footer
        footerTitle: "Mathpere",
        footerTagline: "Matuto ng Math, Maglaro, Mag-enjoy!",
        footerLine1: "© 2026 Mathpere - All rights reserved",
        footerLine2: "Ginagawang Mas Masaya at Interaktibo ang Math Education",

        // Username modal
        usernameModalTitle: "Kinakailangan ang Username",
        usernameModalText: "Mangyaring ilagay muna ang iyong username bago magpatuloy.",
        usernameModalOk: "OK",

        // Mode selection modal (legacy) + inline choose path
        modeModalTitle: "Pumili ng Game Mode",
        notesModeTitle: "Maglagay ng Sariling Notes",
        notesModeText: "Ilagay ang iyong paksa o notes at hayaang ang sistema ang gumawa ng mga laro para sa iyo.",
        directModeTitle: "Diretso sa mga Laro",
        directModeText: "Maglaro kaagad ng mga handang laro—full-page, walang popup. Auditory, Visual at Logic!",
        chooseModeHeading: "Piliin ang Iyong Landas",
        chooseModeSubtitle: "Piliin kung paano mo gustong maglaro—parehong engaging na full-page games tulad sa Games page."
    }
};

// Wait for DOM to be ready
let form, usernameInput, languageSelect, displaySection, displayUsername, displayLanguage;
let currentLanguage = 'english';

// Username required modal
let usernameModal, modalOkBtn, modalText;

// Mode selection modal (game mode interface)
let modeModal, notesModeCard, directModeCard;

// Initialize DOM elements when page loads
function initElements() {
    form = document.getElementById('user-form');
    usernameInput = document.getElementById('username');
    languageSelect = document.getElementById('language');
    displaySection = document.getElementById('display-section');
    displayUsername = document.getElementById('display-username');
    displayLanguage = document.getElementById('display-language');
    changeBtn = document.getElementById('change-btn');

    usernameModal = document.getElementById('username-modal');
    modalOkBtn = document.getElementById('modal-ok-btn');
    modalText = document.getElementById('username-modal-text');

    // Mode modal elements
    modeModal = document.getElementById('mode-modal');
    notesModeCard = document.getElementById('notes-mode');
    directModeCard = document.getElementById('direct-mode');
    
    if (!form || !usernameInput || !languageSelect || !displaySection || !displayUsername || !displayLanguage) {
        console.error('Some DOM elements are missing');
        return false;
    }
    return true;
}

function openUsernameModal(message) {
    if (!initElements()) return;
    if (!usernameModal) return;
    if (modalText && message) modalText.textContent = message;
    usernameModal.classList.remove('hidden');
    if (modalOkBtn) modalOkBtn.focus();
}

function closeUsernameModal() {
    if (!initElements()) return;
    if (!usernameModal) return;
    usernameModal.classList.add('hidden');
    if (usernameInput) usernameInput.focus();
}

// Open / close mode selection modal
function openModeModal() {
    if (!initElements()) return;
    if (!modeModal) return;
    modeModal.classList.remove('hidden');
}

function closeModeModal() {
    if (!initElements()) return;
    if (!modeModal) return;
    modeModal.classList.add('hidden');
}

// Function to update UI text based on selected language
function updateLanguage(lang) {
    if (!initElements()) return;
    
    currentLanguage = lang;
    const texts = translations[lang];
    try {
        localStorage.setItem('mathpereLanguage', lang);
    } catch {}
    
    // Update form labels and placeholders
    const welcomeTitle = document.getElementById('welcome-title');
    const welcomeSubtitle = document.getElementById('welcome-subtitle');
    const submitBtn = document.getElementById('submit-btn');
    const submitBtnText = submitBtn ? submitBtn.querySelector('.button-text') : null;
    
    if (welcomeTitle) welcomeTitle.textContent = texts.welcomeTitle;
    if (welcomeSubtitle) welcomeSubtitle.textContent = texts.welcomeSubtitle;
    
    const usernameLabel = document.getElementById('username-label');
    if (usernameLabel) {
        const icon = usernameLabel.querySelector('.label-icon');
        if (icon) {
            usernameLabel.innerHTML = `<span class="label-icon">👤</span> ${texts.usernameLabel}`;
        } else {
            usernameLabel.textContent = texts.usernameLabel;
        }
    }
    
    const languageLabel = document.getElementById('language-label');
    if (languageLabel) {
        const icon = languageLabel.querySelector('.label-icon');
        if (icon) {
            languageLabel.innerHTML = `<span class="label-icon">🌐</span> ${texts.languageLabel}`;
        } else {
            languageLabel.textContent = texts.languageLabel;
        }
    }
    if (submitBtnText) {
        submitBtnText.textContent = texts.submitBtn;
    } else if (submitBtn) {
        submitBtn.textContent = texts.submitBtn;
    }
    
    if (usernameInput) usernameInput.placeholder = texts.usernamePlaceholder;

    // Header navigation
    const navHome = document.getElementById('nav-home');
    const navAbout = document.getElementById('nav-about');
    const navFeatures = document.getElementById('nav-features');
    const navResearchers = document.getElementById('nav-researchers');
    const mHome = document.getElementById('mobile-nav-home');
    const mAbout = document.getElementById('mobile-nav-about');
    const mFeatures = document.getElementById('mobile-nav-features');
    const mResearchers = document.getElementById('mobile-nav-researchers');

    if (navHome) navHome.textContent = texts.navHome;
    if (navAbout) navAbout.textContent = texts.navAbout;
    if (navFeatures) navFeatures.textContent = texts.navFeatures;
    if (navResearchers) navResearchers.textContent = texts.navResearchers;
    if (mHome) mHome.textContent = texts.navHome;
    if (mAbout) mAbout.textContent = texts.navAbout;
    if (mFeatures) mFeatures.textContent = texts.navFeatures;
    if (mResearchers) mResearchers.textContent = texts.navResearchers;

    // Scroll indicator
    const scrollText = document.getElementById('scroll-text');
    if (scrollText) scrollText.textContent = texts.scrollText;

    // About section
    const aboutTitle = document.getElementById('about-title');
    const aboutSubtitle = document.getElementById('about-subtitle');
    const aboutP1 = document.getElementById('about-paragraph-1');
    const aboutP2 = document.getElementById('about-paragraph-2');

    if (aboutTitle) aboutTitle.textContent = texts.aboutTitle;
    if (aboutSubtitle) aboutSubtitle.textContent = texts.aboutSubtitle;
    if (aboutP1) aboutP1.textContent = texts.aboutParagraph1;
    if (aboutP2) aboutP2.textContent = texts.aboutParagraph2;

    // Features section
    const featuresTitle = document.getElementById('features-title');
    const f1Title = document.getElementById('feature-1-title');
    const f1Desc = document.getElementById('feature-1-desc');
    const f2Title = document.getElementById('feature-2-title');
    const f2Desc = document.getElementById('feature-2-desc');
    const f3Title = document.getElementById('feature-3-title');
    const f3Desc = document.getElementById('feature-3-desc');
    const f4Title = document.getElementById('feature-4-title');
    const f4Desc = document.getElementById('feature-4-desc');
    const f5Title = document.getElementById('feature-5-title');
    const f5Desc = document.getElementById('feature-5-desc');
    const f6Title = document.getElementById('feature-6-title');
    const f6Desc = document.getElementById('feature-6-desc');

    if (featuresTitle) featuresTitle.textContent = texts.featuresTitle;
    if (f1Title) f1Title.textContent = texts.feature1Title;
    if (f1Desc) f1Desc.textContent = texts.feature1Desc;
    if (f2Title) f2Title.textContent = texts.feature2Title;
    if (f2Desc) f2Desc.textContent = texts.feature2Desc;
    if (f3Title) f3Title.textContent = texts.feature3Title;
    if (f3Desc) f3Desc.textContent = texts.feature3Desc;
    if (f4Title) f4Title.textContent = texts.feature4Title;
    if (f4Desc) f4Desc.textContent = texts.feature4Desc;
    if (f5Title) f5Title.textContent = texts.feature5Title;
    if (f5Desc) f5Desc.textContent = texts.feature5Desc;
    if (f6Title) f6Title.textContent = texts.feature6Title;
    if (f6Desc) f6Desc.textContent = texts.feature6Desc;

    // Researchers section (names only; no roles)
    const researchersTitle = document.getElementById('researchers-title');
    const researchersIntro = document.getElementById('researchers-intro');

    if (researchersTitle) researchersTitle.textContent = texts.researchersTitle;
    if (researchersIntro) researchersIntro.textContent = texts.researchersIntro;

    // Footer
    const footerTitle = document.getElementById('footer-title');
    const footerTagline = document.getElementById('footer-tagline');
    const footerLine1 = document.getElementById('footer-line-1');
    const footerLine2 = document.getElementById('footer-line-2');

    if (footerTitle) footerTitle.textContent = texts.footerTitle;
    if (footerTagline) footerTagline.textContent = texts.footerTagline;
    if (footerLine1) footerLine1.textContent = texts.footerLine1;
    if (footerLine2) footerLine2.textContent = texts.footerLine2;

    // Username modal
    const usernameModalTitle = document.getElementById('username-modal-title');
    const usernameModalText = document.getElementById('username-modal-text');
    const modalOkBtnEl = document.getElementById('modal-ok-btn');
    const modalOkText = modalOkBtnEl ? modalOkBtnEl.querySelector('.button-text') : null;

    if (usernameModalTitle) usernameModalTitle.textContent = texts.usernameModalTitle;
    if (usernameModalText) usernameModalText.textContent = texts.usernameModalText;
    if (modalOkText) {
        modalOkText.textContent = texts.usernameModalOk;
    } else if (modalOkBtnEl) {
        modalOkBtnEl.textContent = texts.usernameModalOk;
    }

    // Mode selection modal
    const modeModalTitle = document.getElementById('mode-modal-title');
    const notesModeTitle = document.getElementById('notes-mode-title');
    const notesModeText = document.getElementById('notes-mode-text');
    const directModeTitle = document.getElementById('direct-mode-title');
    const directModeText = document.getElementById('direct-mode-text');

    if (modeModalTitle) modeModalTitle.textContent = texts.modeModalTitle;
    if (notesModeTitle) notesModeTitle.textContent = texts.notesModeTitle;
    if (notesModeText) notesModeText.textContent = texts.notesModeText;
    if (directModeTitle) directModeTitle.textContent = texts.directModeTitle;
    if (directModeText) directModeText.textContent = texts.directModeText;

    // Inline choose path section (like games.html)
    const chooseHeading = document.getElementById('choose-mode-heading');
    const chooseSubtitle = document.getElementById('choose-mode-subtitle');
    const homeNotesTitle = document.getElementById('home-notes-mode-title');
    const homeNotesText = document.getElementById('home-notes-mode-text');
    const homeDirectTitle = document.getElementById('home-direct-mode-title');
    const homeDirectText = document.getElementById('home-direct-mode-text');
    if (chooseHeading) chooseHeading.textContent = texts.chooseModeHeading;
    if (chooseSubtitle) chooseSubtitle.textContent = texts.chooseModeSubtitle;
    if (homeNotesTitle) homeNotesTitle.textContent = texts.notesModeTitle;
    if (homeNotesText) homeNotesText.textContent = texts.notesModeText;
    if (homeDirectTitle) homeDirectTitle.textContent = texts.directModeTitle;
    if (homeDirectText) homeDirectText.textContent = texts.directModeText;
    
    // Update display section if visible
    if (displaySection && !displaySection.classList.contains('hidden')) {
        const infoTitle = document.getElementById('info-title');
        const displayUsernameLabel = document.getElementById('display-username-label');
        const displayLanguageLabel = document.getElementById('display-language-label');
        const changeBtnEl = document.getElementById('change-btn');
        const changeBtnText = changeBtnEl ? changeBtnEl.querySelector('.button-text') : null;
        if (infoTitle) infoTitle.textContent = texts.infoTitle;
        if (displayUsernameLabel) displayUsernameLabel.textContent = texts.displayUsernameLabel;
        if (displayLanguageLabel) displayLanguageLabel.textContent = texts.displayLanguageLabel;
        if (changeBtnText) changeBtnText.textContent = texts.changeBtn;
        else if (changeBtnEl) changeBtnEl.textContent = texts.changeBtn;
    }
}

// Function to display user information
function displayUserInfo(username, language) {
    if (!initElements()) return;
    
    if (displayUsername) displayUsername.textContent = username;
    if (displayLanguage) displayLanguage.textContent = language === 'english' ? 'English' : 'Filipino';
    
    // Update display labels
    const texts = translations[language];
    const infoTitle = document.getElementById('info-title');
    const displayUsernameLabel = document.getElementById('display-username-label');
    const displayLanguageLabel = document.getElementById('display-language-label');
    const changeBtnEl = document.getElementById('change-btn');
    const changeBtnText = changeBtnEl ? changeBtnEl.querySelector('.button-text') : null;
    if (infoTitle) infoTitle.textContent = texts.infoTitle;
    if (displayUsernameLabel) displayUsernameLabel.textContent = texts.displayUsernameLabel;
    if (displayLanguageLabel) displayLanguageLabel.textContent = texts.displayLanguageLabel;
    if (changeBtnText) changeBtnText.textContent = texts.changeBtn;
    else if (changeBtnEl) changeBtnEl.textContent = texts.changeBtn;

    // Show display section and switch interface
    if (displaySection) displaySection.classList.remove('hidden');
    const panelContent = form ? form.closest('.panel-content') : null;
    if (panelContent) panelContent.classList.add('interface-switching');
    if (form) form.classList.add('hidden');
    
    // Add game-style sound effect simulation (visual feedback)
    const infoItems = document.querySelectorAll('.info-item');
    infoItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.animation = 'none';
            setTimeout(() => {
                item.style.animation = 'fadeIn 0.5s ease-out';
            }, 10);
        }, index * 200);
    });
}

// Show inline "Choose your path" section (like games.html cards, no modal)
function showChooseModeSection() {
    const section = document.getElementById('choose-mode-section');
    if (section) {
        section.classList.remove('hidden');
        section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Hide inline choose path (when user clicks Change)
function hideChooseModeSection() {
    const section = document.getElementById('choose-mode-section');
    if (section) section.classList.add('hidden');
}

// Function to show form again
function showForm() {
    if (!initElements()) return;
    
    hideChooseModeSection();
    if (displaySection) displaySection.classList.add('hidden');
    if (form) {
        form.classList.remove('hidden');
        form.style.display = 'flex';
        form.style.flexDirection = 'column';
        form.style.gap = '30px';
        form.style.animation = 'fadeInUp 0.5s ease-out';
    }

    const panelContent = form ? form.closest('.panel-content') : null;
    if (panelContent) panelContent.classList.remove('interface-switching');
}

// Initialize event listeners
function initEventListeners() {
    if (!initElements()) {
        // Retry after a short delay if elements aren't ready
        setTimeout(initEventListeners, 100);
        return;
    }
    
    // Handle form submission
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = usernameInput ? usernameInput.value.trim() : '';
            const language = languageSelect ? languageSelect.value : 'english';
            
            if (!username) {
                openUsernameModal('You must input your username before continuing.');
                return;
            }

            if (username) {
                // Add button click effect
                const submitBtn = document.getElementById('submit-btn');
                if (submitBtn) {
                    submitBtn.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        submitBtn.style.transform = '';
                    }, 150);
                }

                // Persist basic player info so other interfaces/pages can use it
                try {
                    localStorage.setItem('mathperePlayer', JSON.stringify({ username, language }));
                } catch (e) {
                    console.warn('Unable to store player info in localStorage', e);
                }
                
                // Small delay for better UX, then show profile + inline choose path (no popup)
                setTimeout(() => {
                    displayUserInfo(username, language);
                    currentLanguage = language;
                    showChooseModeSection();
                }, 200);
            }
        });
    }

    // Username modal events
    if (modalOkBtn) {
        modalOkBtn.addEventListener('click', closeUsernameModal);
    }
    if (usernameModal) {
        usernameModal.addEventListener('click', (e) => {
            if (e.target === usernameModal) closeUsernameModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (usernameModal && !usernameModal.classList.contains('hidden') && e.key === 'Escape') {
            closeUsernameModal();
        }
        if (modeModal && !modeModal.classList.contains('hidden') && e.key === 'Escape') {
            closeModeModal();
        }
    });

    // Change button: go back to form to edit username/language (hides choose path)
    if (changeBtn) {
        changeBtn.addEventListener('click', () => {
            showForm();
            if (languageSelect) {
                languageSelect.value = currentLanguage;
                updateLanguage(currentLanguage);
            }
        });
    }

    // Mode selection modal events
    if (modeModal) {
        modeModal.addEventListener('click', (e) => {
            if (e.target === modeModal) {
                closeModeModal();
            }
        });
    }

    if (notesModeCard) {
        notesModeCard.addEventListener('click', () => {
            // Close popup and go to notes/topic interface (separate page/interface)
            closeModeModal();
            // TODO: update target URL if your notes interface uses a different filename
            window.location.href = 'notes.html';
        });
    }

    if (directModeCard) {
        directModeCard.addEventListener('click', () => {
            // Close popup and go directly to games interface
            closeModeModal();
            // TODO: update target URL if your games interface uses a different filename
            window.location.href = 'games.html';
        });
    }
    
    // Handle language change in select dropdown
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            const selectedLang = e.target.value;
            updateLanguage(selectedLang);
        });
    }
    
    // Initialize with stored or default language
    let initialLang = 'english';
    try {
        const storedLang = localStorage.getItem('mathpereLanguage');
        if (storedLang === 'filipino' || storedLang === 'english') {
            initialLang = storedLang;
        }
    } catch {}

    if (languageSelect) {
        languageSelect.value = initialLang;
    }
    updateLanguage(initialLang);
}

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEventListeners);
} else {
    // DOM is already loaded
    initEventListeners();
}

// Scroll Animation Observer
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Re-trigger animations for cards
                if (entry.target.classList.contains('feature-card') || 
                    entry.target.classList.contains('researcher-card')) {
                    entry.target.style.animation = 'none';
                    setTimeout(() => {
                        entry.target.style.animation = '';
                    }, 10);
                }
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .feature-card, .researcher-card');
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Smooth scroll for navigation
function smoothScroll(target) {
    if (typeof event !== 'undefined' && event) event.preventDefault();
    const element = document.querySelector(target);
    if (element) {
        const headerHeight = document.querySelector('.main-header').offsetHeight;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });

        // Force-trigger animations when navigating to a section
        setTimeout(() => {
            const revealTargets = element.querySelectorAll('.animate-on-scroll');
            revealTargets.forEach(el => el.classList.add('visible'));
        }, 350);
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.classList.toggle('active');
        mobileNav.classList.toggle('active');
    }
}

// Close mobile menu
function closeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.classList.remove('active');
        mobileNav.classList.remove('active');
    }
}

// Header scroll effect and active nav link
function initHeaderEffects() {
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const sections = document.querySelectorAll('section[id], .container[id]');
    
    // Mobile menu button click
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Scroll event listener
    window.addEventListener('scroll', () => {
        // Header background on scroll
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        // Active nav link based on scroll position
        let current = 'home';
        const headerHeight = header ? header.offsetHeight : 70;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        // Update nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
        
        // Update mobile nav links
        mobileNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize scroll animations when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initScrollAnimations();
        initHeaderEffects();
    });
} else {
    initScrollAnimations();
    initHeaderEffects();
}