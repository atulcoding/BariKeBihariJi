// Translations object
const translations = {
    hi: {
        logo: "श्री बिहारी जी मंदिर",
        nav: {
            home: "Home",
            history: "History",
            events: "Annual Events",
            updates: "Latest Updates",
            sevak: "Temple Sevak",
            donate: "Donate"
        },
        home: {
            title: "श्री बिहारी जी मंदिर",
            subtitle: "Bari Mahatain Village",
            tagline: "भगवान कृष्ण की कृपा से सभी को आशीर्वाद"
        },
        history: {
            title: "मंदिर का इतिहास",
            intro: "200 वर्षों से अधिक की पवित्र परंपरा",
            para1: "श्री बिहारी जी मंदिर लगभग 200 वर्षों से बारी महतैन गाँव की आस्था और भक्ति का केंद्र रहा है। यह मंदिर भगवान कृष्ण को समर्पित है और गाँव के लोगों की अटूट आस्था का प्रतीक है।",
            para2: "इस मंदिर की स्थापना के बाद से, बारी महतैन के लोगों ने इसे अपने परिवार के सदस्य की तरह संभाला है। पीढ़ी दर पीढ़ी, गाँव के लोगों ने इस मंदिर की देखभाल की है, इसे सजाया है, और भगवान बिहारी जी की सेवा में अपना जीवन समर्पित किया है।",
            para3: "मंदिर की दीवारों पर जो पुराने निशान हैं, वे सदियों की भक्ति की कहानी कहते हैं। हर सुबह और शाम, मंदिर में आरती की आवाज़ गूंजती है, और भक्तों की भीड़ भगवान के दर्शन के लिए आती है।",
            para4: "आज भी, बारी महतैन के लोग इस मंदिर को अपनी सबसे बड़ी धरोहर मानते हैं और भगवान बिहारी जी की कृपा से सभी को आशीर्वाद मिलता रहता है।"
        },
        events: {
            title: "वार्षिक कार्यक्रम",
            date: "तिथि:",
            priest: "पुजारी:",
            description: "विवरण:",
            history: {
                title: "वार्षिक कार्यक्रमों का इतिहास",
                para1: "लगभग 45 साल पहले, भगवान बिहारी जी की कृपा से, बारी महताईन गांव में वार्षिक कार्यक्रम शुरू हुए। यह परंपरा आज भी जारी है, और मंदिर सेवकों के अथक प्रयासों के साथ, ये कार्यक्रम हर साल बड़े हर्षोल्लास के साथ मनाए जाते हैं। ये उत्सव बसंत पंचमी से प्रारंभ होकर सात दिनों तक चलते हैं, जिससे यह भक्ति और सामुदायिक एकता का एक सप्ताह लंबा उत्सव बन जाता है।",
                para2: "तीन मुख्य कार्यक्रम - महा यज्ञ, भागवत कथा, और रास लीला - मंदिर के वार्षिक कैलेंडर का महत्वपूर्ण हिस्सा हैं। इन कार्यक्रमों में गाँव और आसपास के क्षेत्रों से हजारों भक्त भाग लेते हैं।"
            },
            "2025": {
                title: "इस वर्ष 2025 के कार्यक्रम",
                date: "तिथि: 2nd February 2025 - 9th February 2025"
            },
            yagya: {
                title: "महा यज्ञ",
                date: "हर वर्ष फाल्गुन मास में",
                priest: "पंडित जी का नाम",
                desc: "पवित्र अग्नि में हवन करके भगवान की आराधना की जाती है। यह कार्यक्रम 3 दिनों तक चलता है और हजारों भक्तों की उपस्थिति में संपन्न होता है।"
            },
            bhagwat: {
                title: "भागवत कथा",
                date: "हर वर्ष कार्तिक मास में",
                priest: "पंडित जी का नाम",
                desc: "श्रीमद्भागवत महापुराण की कथा सुनाई जाती है। यह कथा 7 दिनों तक चलती है और भक्तों को भगवान कृष्ण की लीलाओं का दर्शन कराती है।"
            },
            raas: {
                title: "रास लीला",
                date: "हर वर्ष शरद पूर्णिमा के समय",
                priest: "पंडित जी का नाम",
                desc: "भगवान कृष्ण और राधा जी की रास लीला का मंचन किया जाता है। यह कार्यक्रम रात्रि में आयोजित होता है और भक्तों को भगवान की दिव्य लीलाओं का दर्शन कराता है।"
            }
        },
        sevak: {
            title: "मंदिर सेवक",
            subtitle: "मंदिर के प्रबंधन समिति के सदस्य",
            president: {
                title: "अध्यक्ष",
                name: "Rajesh Kaka",
                role: "मंदिर समिति के अध्यक्ष"
            },
            secretary: {
                title: "सचिव",
                name: "Secretary",
                role: "मंदिर के दस्तावेज और रिकॉर्ड का प्रबंधन"
            },
            treasurer: {
                title: "कोषाध्यक्ष",
                name: "Koshadhyakhya",
                role: "मंदिर के वित्तीय मामलों का प्रबंधन"
            },
            coordinator: {
                title: "कार्यक्रम समन्वयक",
                name: "Program Coordinator",
                role: "वार्षिक कार्यक्रमों का आयोजन और समन्वय"
            },
            sevak4: {
                title: "सेवक 4",
                name: "Sevak 4",
                role: "मंदिर सेवा में योगदान"
            },
            sevak5: {
                title: "सेवक 5",
                name: "Sevak 5",
                role: "मंदिर सेवा में योगदान"
            },
            sevak6: {
                title: "सेवक 6",
                name: "Sevak 6",
                role: "मंदिर सेवा में योगदान"
            },
            sevak7: {
                title: "सेवक 7",
                name: "Sevak 7",
                role: "मंदिर सेवा में योगदान"
            },
            sevak8: {
                title: "सेवक 8",
                name: "Sevak 8",
                role: "मंदिर सेवा में योगदान"
            }
        },
        updates: {
            title: "मंदिर की नवीनतम जानकारी",
            subtitle: "मंदिर में होने वाली गतिविधियों और अपडेट के बारे में जानें",
            latest: {
                date: "[तारीख जोड़ें]",
                text: "यहाँ आप मंदिर की नवीनतम जानकारी और अपडेट जोड़ सकते हैं। समय-समय पर इस जगह को अपडेट करें ताकि भक्तों को मंदिर की गतिविधियों के बारे में पता चलता रहे।"
            }
        },
        donate: {
            title: "दान करें",
            subtitle: "मंदिर और कार्यक्रमों के लिए अपना योगदान दें",
            info: {
                title: "आपका दान मंदिर के लिए महत्वपूर्ण है",
                para: "मंदिर के रखरखाव, वार्षिक कार्यक्रमों के आयोजन, और भगवान बिहारी जी की सेवा के लिए आपका दान अत्यंत महत्वपूर्ण है। आपका हर योगदान मंदिर की सेवा में लगाया जाता है।"
            },
            option1: {
                title: "🏛️ मंदिर रखरखाव",
                desc: "मंदिर की मरम्मत और सुधार के लिए"
            },
            option2: {
                title: "🎉 वार्षिक कार्यक्रम",
                desc: "महा यज्ञ, भागवत कथा, और रास लीला के लिए"
            },
            option3: {
                title: "🕉️ दैनिक सेवा",
                desc: "आरती, पूजा, और प्रसाद के लिए"
            },
            contact: {
                title: "दान करने के लिए संपर्क करें",
                phone: "📞 फोन:",
                email: "📧 ईमेल:",
                bank: "🏦 बैंक खाता:",
                address: "📍 पता:",
                addressValue: "श्री बिहारी जी मंदिर, बारी महतैन"
            },
            qr: {
                title: "QR कोड से दान करें",
                placeholder: "QR कोड यहाँ जोड़ें",
                instruction: "images/donation-qr-code.jpg फ़ाइल को अपने QR कोड से बदलें"
            },
            note: "💚 आपका दान मंदिर की सेवा में उपयोग किया जाएगा"
        },
        footer: {
            copyright: "श्री बिहारी जी मंदिर, बारी महतैन | सभी अधिकार सुरक्षित",
            blessing: "भगवान बिहारी जी की कृपा से"
        }
    },
    en: {
        logo: "Shri Bihari Ji Temple",
        nav: {
            home: "Home",
            history: "History",
            events: "Annual Events",
            updates: "Latest Updates",
            sevak: "Temple Sevak",
            donate: "Donate"
        },
        home: {
            title: "Shri Bihari Ji Temple",
            subtitle: "Bari Mahatain Village , Ghatampur, Kanpur",
            tagline: "Blessings to all by the grace of Lord Krishna"
        },
        history: {
            title: "Temple History",
            intro: "A Sacred Tradition of Over 200 Years",
            para1: "Shri Bihari Ji Temple has been the center of faith and devotion for Bari Mahatain village for nearly 200 years. This temple is dedicated to Lord Krishna and symbolizes the unwavering faith of the village people.",
            para2: "Since the establishment of this temple, the people of Bari Mahatain have cared for it like a family member. Generation after generation, the villagers have maintained this temple, decorated it, and dedicated their lives to the service of Lord Bihari Ji.",
            para3: "The old marks on the temple walls tell the story of centuries of devotion. Every morning and evening, the sound of aarti echoes in the temple, and crowds of devotees come to have darshan of the Lord.",
            para4: "Even today, the people of Bari Mahatain consider this temple their greatest heritage, and blessings continue to flow to all by the grace of Lord Bihari Ji."
        },
        events: {
            title: "Annual Events",
            date: "Date:",
            priest: "Priest:",
            description: "Description:",
            history: {
                title: "Annual Event History",
                para1: "About 45 years ago, with the grace of Lord Bihari Ji, annual events began in Bari Mahatain village. This tradition continues today, and with the tireless efforts of the temple sevaks, these events are celebrated with great joy every year. The festivities begin on Basant Panchami and continue for seven days, making it a week-long celebration of devotion and community",
                para2: "Three main events - Maha Yagya, Bhagwat Katha, and Raas Leela - are an important part of the temple's annual calendar. Thousands of devotees from the village and surrounding areas participate in these events."
            },
            "2025": {
                title: "This Year 2025 Events",
                date: "Date: 2nd February 2025 - 9th February 2025"
            },
            yagya: {
                title: "Maha Yagya",
                date: "Every year in the month of Phalguna",
                priest: "Priest Name",
                desc: "Worship of the Lord is performed through havan in the sacred fire. This event lasts for 3 days and is completed in the presence of thousands of devotees."
            },
            bhagwat: {
                title: "Bhagwat Katha",
                date: "Every year in the month of Kartik",
                priest: "Priest Name",
                desc: "The story of Shrimad Bhagwat Mahapurana is narrated. This katha runs for 7 days and gives devotees a glimpse of Lord Krishna's divine pastimes."
            },
            raas: {
                title: "Raas Leela",
                date: "Every year during Sharad Purnima",
                priest: "Priest Name",
                desc: "The Raas Leela of Lord Krishna and Radha Ji is performed. This event is held at night and gives devotees a glimpse of the Lord's divine pastimes."
            }
        },
        sevak: {
            title: "Temple Sevak",
            subtitle: "Members of the Temple Management Committee",
            president: {
                title: "President",
                name: "Rajesh Kaka",
                role: "President of the Temple Committee"
            },
            secretary: {
                title: "Secretary",
                name: "Secretary",
                role: "Management of temple documents and records"
            },
            treasurer: {
                title: "Treasurer",
                name: "Koshadhyakhya",
                role: "Management of temple financial matters"
            },
            coordinator: {
                title: "Program Coordinator",
                name: "Program Coordinator",
                role: "Organization and coordination of annual events"
            },
            sevak4: {
                title: "Sevak 4",
                name: "Sevak 4",
                role: "Contribution to temple service"
            },
            sevak5: {
                title: "Sevak 5",
                name: "Sevak 5",
                role: "Contribution to temple service"
            },
            sevak6: {
                title: "Sevak 6",
                name: "Sevak 6",
                role: "Contribution to temple service"
            },
            sevak7: {
                title: "Sevak 7",
                name: "Sevak 7",
                role: "Contribution to temple service"
            },
            sevak8: {
                title: "Sevak 8",
                name: "Sevak 8",
                role: "Contribution to temple service"
            }
        },
        updates: {
            title: "Latest Updates on Temple",
            subtitle: "Know about the activities and updates happening in the temple",
            latest: {
                date: "[Add Date]",
                text: "You can add the latest information and updates about the temple here. Update this space from time to time so that devotees can stay informed about temple activities."
            }
        },
        donate: {
            title: "Donate",
            subtitle: "Contribute to the temple and events",
            info: {
                title: "Your donation is important for the temple",
                para: "Your donation is extremely important for the maintenance of the temple, organization of annual events, and service to Lord Bihari Ji. Every contribution you make is used in the service of the temple."
            },
            option1: {
                title: "🏛️ Temple Maintenance",
                desc: "For temple repairs and improvements"
            },
            option2: {
                title: "🎉 Annual Events",
                desc: "For Maha Yagya, Bhagwat Katha, and Raas Leela"
            },
            option3: {
                title: "🕉️ Daily Service",
                desc: "For aarti, puja, and prasad"
            },
            contact: {
                title: "Contact to Donate",
                phone: "📞 Phone:",
                email: "📧 Email:",
                bank: "🏦 Bank Account:",
                address: "📍 Address:",
                addressValue: "Shri Bihari Ji Temple, Bari Mahatain"
            },
            qr: {
                title: "Donate via QR Code",
                placeholder: "Add QR Code here",
                instruction: "Replace images/donation-qr-code.jpg file with your QR code"
            },
            note: "💚 Your donation will be used in the service of the temple"
        },
        footer: {
            copyright: "Shri Bihari Ji Temple, Bari Mahatain | All Rights Reserved",
            blessing: "By the grace of Lord Bihari Ji"
        }
    }
};

// Get current language from localStorage or default to Hindi
let currentLang = localStorage.getItem('language') || 'hi';

// Function to get nested translation value
function getTranslation(key, lang) {
    const keys = key.split('.');
    let value = translations[lang];
    for (const k of keys) {
        if (value && value[k] !== undefined) {
            value = value[k];
        } else {
            return key; // Return key if translation not found
        }
    }
    return value;
}

// Function to update page content based on language
function updateLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    
    // Update page title
    const title = lang === 'hi' ? 'श्री बिहारी जी मंदिर - Bari Mahatain' : 'Shri Bihari Ji Temple - Bari Mahatain';
    document.title = title;
    
    // Update language selector
    document.getElementById('languageSelect').value = lang;
    
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const translation = getTranslation(key, lang);
        
        if (translation && translation !== key) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
}

// Language selector event listener
document.addEventListener('DOMContentLoaded', () => {
    const languageSelect = document.getElementById('languageSelect');
    
    // Set initial language
    updateLanguage(currentLang);
    
    // Handle language change
    languageSelect.addEventListener('change', (e) => {
        updateLanguage(e.target.value);
    });
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Fade in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});
