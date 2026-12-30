export const LANGUAGES = [
  { code: 'hinglish', label: 'Hinglish' },
  { code: 'english', label: 'English' },
  { code: 'hindi', label: 'हिंदी' }
];

export const CONTENT = {
  hinglish: {
    brand: {
      nameFirst: 'Padhai',
      nameSecond: 'Sabke Liye',
      tagline: 'FREE LEARNING'
    },
    nav: {
      home: 'Home',
      subjects: 'Subjects',
      why: 'Why Us',
      mission: 'Aim',
      story: 'Story',
      videos: 'Videos',
      notes: 'Notes',
      more: 'More'
    },
    hero: {
      badge: 'FREE NOTES • CLASS 6 TO 10',
      titleLine1: 'Padhai',
      titleAccent: 'Sabke',
      titleEnd: 'Liye.',
      quote: 'Hardship tumhari kamzori nahi, tumhari ',
      quoteAccent: 'strength banegi.',
      desc: 'CBSE se ICSE aaye ho aur kuch samajh nahi aa raha? Ghabrao mat, jo beech me chhoot gaya woh yahan aasan bhasha me milega.',
      pill: 'Paise ki chinta mat karo, kyunki hausla sabse badi fee hai.',
      ctaPrimary: 'Start Learning',
      ctaSecondary: 'Our Aim',
      stat1Value: '100%',
      stat1Label: 'Free Forever',
      stat2Value: '6–10',
      stat2Label: 'CBSE to ICSE',
      stat3Value: '3',
      stat3Label: 'Languages'
    },
    search: {
      placeholder: 'Search topics, chapters, subjects...',
      noResults: 'Koi topic nahi mila — kuch aur try karo.',
      quickLabel: 'Quick:',
      quickTags: ['Algebra', 'Physics', 'Grammar', 'History'],
      chaptersFound: 'chapters available'
    },
    subjects: {
      titleStart: 'Explore',
      titleAccent: 'Subjects',
      sub: 'Jo padhna hai, woh chuno — har chapter aasan bhasha me.',
      openLabel: 'View Chapters',
      modalChapters: 'Included Chapters & Notes',
      modalNote: 'Coming soon: downloadable PDFs, animated diagrams aur short video explainers — bilkul free.',
      modalBadge: 'Free Study Track',
      items: [
        {
          id: 'maths',
          name: 'Maths',
          desc: 'Numbers, Algebra, Geometry',
          badge: '24+ Notes',
          chapters: ['Integers & Rational Numbers', 'Algebraic Expressions', 'Linear Equations', 'Triangles & Geometry', 'Mensuration Basics']
        },
        {
          id: 'science',
          name: 'Science',
          desc: 'Physics, Chemistry, Biology',
          badge: 'Diagrams',
          chapters: ['Force, Motion & Energy', 'Light & Reflection', 'Atoms, Molecules & Acids', 'Cell Structure & Tissues', 'Human Body Systems']
        },
        {
          id: 'english',
          name: 'English',
          desc: 'Grammar, Writing, Literature',
          badge: 'Easy Guide',
          chapters: ['Tenses Made Simple', 'Active & Passive Voice', 'Letter & Essay Writing', 'Comprehension Skills', 'Poetry & Prose Summary']
        },
        {
          id: 'social',
          name: 'Social Science',
          desc: 'History, Geography, Civics',
          badge: 'Maps + Facts',
          chapters: ['Ancient & Medieval India', 'Our Constitution & Civics', 'Latitudes, Longitudes & Maps', 'Climate & Natural Resources', 'Freedom Struggle Highlights']
        }
      ]
    },
    why: {
      titleStart: 'Why',
      titleAccent: 'Padhai Sabke Liye?',
      sub: 'Kyunki har student deserve karta hai quality education, chahe paisa kam ho ya resources kam.',
      items: [
        {
          id: 'free',
          title: '100% Free Education',
          desc: 'Koi hidden charges nahi. Saara content bilkul free — notes, videos aur PDFs.'
        },
        {
          id: 'everyone',
          title: 'Padhai Har Student Ke Liye',
          desc: 'Gaon ho ya sheher, har bacche tak pahunchne wala aasan content.'
        },
        {
          id: 'bilingual',
          title: 'Simple Hindi + English',
          desc: 'Complex topics ko aasan bhasha mein step-by-step samjhaya gaya hai.'
        },
        {
          id: 'practice',
          title: 'Notes + Videos + Practice',
          desc: 'Chapter-wise notes, MCQs aur previous year questions ke saath.'
        }
      ]
    },
    popular: {
      titleStart: 'Popular',
      titleAccent: 'This Week',
      sub: 'Sabse zyada padha ja raha hai',
      trendingLabel: 'Trending',
      items: [
        {
          id: 'maths',
          title: 'Maths',
          desc: 'Algebra aur Geometry',
          progress: 92,
          reads: '1.2k students'
        },
        {
          id: 'science',
          title: 'Science',
          desc: 'Diagram ke saath',
          progress: 86,
          reads: '980 students'
        },
        {
          id: 'english',
          title: 'English',
          desc: 'Grammar asaan me',
          progress: 78,
          reads: '840 students'
        }
      ]
    },
    mission: {
      tag: 'PREFACE',
      title: 'Our Aim',
      p1: 'Har bachcha mehngi coaching aur moti moti kitaabein nahi le sakta. Par iska matlab yeh nahi ki woh peeche reh jaye.',
      p2: 'Yeh website unhi bachcho ke liye hai. Yahan har topic asaan bhasha me milega, bilkul free, bina kisi shart ke.',
      quote: '“Education har kisi ka haq hai, privilege nahi.”',
      p3: 'Agar tum CBSE se ICSE aaye ho aur sab kuch naya aur mushkil lag raha hai, toh tum sahi jagah par ho. Yahi dikkat meri bhi thi.',
      bannerHighlight1: 'Paisa kam hai, ',
      bannerHighlight2: 'hausla nahi.',
      bannerTeam: '— Team Padhai Sabke Liye',
      bannerCta: 'Read Our Story'
    },
    story: {
      titleStart: 'Our',
      titleAccent: 'Story',
      sub: 'Meri kahani',
      founderRole: 'Founder, Padhai Sabke Liye',
      founderName: 'Tanishka Gangwar',
      body: 'Mera naam Tanishka Gangwar hai. Yeh website maine un bachchon ke liye banayi hai jinke sapne bade hain, par haalaat chhote pad jaate hain. Jinke paas mahengi fees, kitaabein aur resources nahi hain, par aankhon me padhne ki chamak hai. Mera maanna hai ki shiksha kisi ki jaagir nahi, yeh har bacche ka haq hai. Haalaat kamzori nahi hote, wahi ek din sabse badi taakat bante hain. Paisa kam ho sakta hai, hausla kabhi kam nahi hona chahiye.'
    },
    footer: {
      desc: 'Har ghar tak quality education, bina kisi rukaawat ke.',
      last: 'Paisa kam hai, hausla kam nahi.',
      madeWith: 'Made with hope & dedication by Tanishka Gangwar'
    }
  },

  english: {
    brand: {
      nameFirst: 'Padhai',
      nameSecond: 'Sabke Liye',
      tagline: 'FREE LEARNING'
    },
    nav: {
      home: 'Home',
      subjects: 'Subjects',
      why: 'Why Us',
      mission: 'Mission',
      story: 'Story',
      videos: 'Videos',
      notes: 'Notes',
      more: 'More'
    },
    hero: {
      badge: 'FREE NOTES • CLASS 6 TO 10',
      titleLine1: 'Padhai',
      titleAccent: 'Sabke',
      titleEnd: 'Liye.',
      quote: 'Hardship is not your weakness, it will become your ',
      quoteAccent: 'greatest strength.',
      desc: 'Moved from CBSE to ICSE and feeling overwhelmed? Do not worry — everything you missed is explained here in simple, clear language.',
      pill: 'Do not worry about money, because courage is the biggest fee.',
      ctaPrimary: 'Start Learning',
      ctaSecondary: 'Our Mission',
      stat1Value: '100%',
      stat1Label: 'Free Forever',
      stat2Value: '6–10',
      stat2Label: 'CBSE to ICSE',
      stat3Value: '3',
      stat3Label: 'Languages'
    },
    search: {
      placeholder: 'Search topics, chapters, subjects...',
      noResults: 'No matching topics found — try another keyword.',
      quickLabel: 'Quick:',
      quickTags: ['Algebra', 'Physics', 'Grammar', 'History'],
      chaptersFound: 'chapters available'
    },
    subjects: {
      titleStart: 'Explore',
      titleAccent: 'Subjects',
      sub: 'Choose what you want to study — every chapter simplified.',
      openLabel: 'View Chapters',
      modalChapters: 'Included Chapters & Notes',
      modalNote: 'Coming soon: downloadable PDFs, animated diagrams, and bite-sized video explainers — completely free.',
      modalBadge: 'Free Study Track',
      items: [
        {
          id: 'maths',
          name: 'Maths',
          desc: 'Numbers, Algebra, Geometry',
          badge: '24+ Notes',
          chapters: ['Integers & Rational Numbers', 'Algebraic Expressions', 'Linear Equations', 'Triangles & Geometry', 'Mensuration Basics']
        },
        {
          id: 'science',
          name: 'Science',
          desc: 'Physics, Chemistry, Biology',
          badge: 'Diagrams',
          chapters: ['Force, Motion & Energy', 'Light & Reflection', 'Atoms, Molecules & Acids', 'Cell Structure & Tissues', 'Human Body Systems']
        },
        {
          id: 'english',
          name: 'English',
          desc: 'Grammar, Writing, Literature',
          badge: 'Easy Guide',
          chapters: ['Tenses Made Simple', 'Active & Passive Voice', 'Letter & Essay Writing', 'Comprehension Skills', 'Poetry & Prose Summary']
        },
        {
          id: 'social',
          name: 'Social Science',
          desc: 'History, Geography, Civics',
          badge: 'Maps + Facts',
          chapters: ['Ancient & Medieval India', 'Our Constitution & Civics', 'Latitudes, Longitudes & Maps', 'Climate & Natural Resources', 'Freedom Struggle Highlights']
        }
      ]
    },
    why: {
      titleStart: 'Why',
      titleAccent: 'Padhai Sabke Liye?',
      sub: 'Because every student deserves quality education, no matter how limited their money or resources are.',
      items: [
        {
          id: 'free',
          title: '100% Free Education',
          desc: 'Zero hidden charges. All content is completely free: notes, videos, and PDFs.'
        },
        {
          id: 'everyone',
          title: 'Education for Every Student',
          desc: 'Village or city, thoughtfully crafted content that reaches every child.'
        },
        {
          id: 'bilingual',
          title: 'Simple Hindi + English',
          desc: 'Complex topics broken down step-by-step in clear, everyday language.'
        },
        {
          id: 'practice',
          title: 'Notes + Videos + Practice',
          desc: 'Chapter-wise notes paired with MCQs and previous year questions.'
        }
      ]
    },
    popular: {
      titleStart: 'Popular',
      titleAccent: 'This Week',
      sub: 'Most read by students right now',
      trendingLabel: 'Trending',
      items: [
        {
          id: 'maths',
          title: 'Maths',
          desc: 'Algebra and Geometry',
          progress: 92,
          reads: '1.2k students'
        },
        {
          id: 'science',
          title: 'Science',
          desc: 'With visual diagrams',
          progress: 86,
          reads: '980 students'
        },
        {
          id: 'english',
          title: 'English',
          desc: 'Grammar made easy',
          progress: 78,
          reads: '840 students'
        }
      ]
    },
    mission: {
      tag: 'PREFACE',
      title: 'Our Mission',
      p1: 'Not every child can afford expensive coaching and thick textbooks. But that does not mean they should ever be left behind.',
      p2: 'This website is built for those children. Every topic here is explained in simple language, completely free, with no conditions.',
      quote: '“Education is everyone’s right, not a privilege.”',
      p3: 'If you have moved from CBSE to ICSE and everything feels new and difficult, you are in the right place. I faced the very same challenge.',
      bannerHighlight1: 'Money may be less, ',
      bannerHighlight2: 'courage is not.',
      bannerTeam: '— Team Padhai Sabke Liye',
      bannerCta: 'Read Our Story'
    },
    story: {
      titleStart: 'Our',
      titleAccent: 'Story',
      sub: 'My story',
      founderRole: 'Founder, Padhai Sabke Liye',
      founderName: 'Tanishka Gangwar',
      body: 'My name is Tanishka Gangwar. I built this website for children who carry big dreams even when circumstances fall short — those who may not have expensive fees, books, or resources, yet have a bright spark to learn in their eyes. I believe education is nobody’s monopoly; it is every child’s right. Hardships are never a weakness — one day they become your greatest strength. Money may be less, but courage must never fade.'
    },
    footer: {
      desc: 'Quality education for every home, without any barrier.',
      last: 'Money is less, courage is not.',
      madeWith: 'Made with hope & dedication by Tanishka Gangwar'
    }
  },

  hindi: {
    brand: {
      nameFirst: 'पढ़ाई',
      nameSecond: 'सबके लिए',
      tagline: 'मुफ़्त पढ़ाई'
    },
    nav: {
      home: 'होम',
      subjects: 'विषय',
      why: 'क्यों चुनें',
      mission: 'मक़सद',
      story: 'कहानी',
      videos: 'वीडियो',
      notes: 'नोट्स',
      more: 'और'
    },
    hero: {
      badge: 'मुफ़्त नोट्स • कक्षा 6 से 10',
      titleLine1: 'पढ़ाई',
      titleAccent: 'सबके',
      titleEnd: 'लिए।',
      quote: 'मुश्किल तुम्हारी कमज़ोरी नहीं, तुम्हारी ',
      quoteAccent: 'ताक़त बनेगी।',
      desc: 'CBSE से ICSE आए हो और कुछ समझ नहीं आ रहा? घबराओ मत, जो बीच में छूट गया वह यहाँ आसान भाषा में मिलेगा।',
      pill: 'पैसे की चिंता मत करो, क्योंकि हौसला सबसे बड़ी फ़ीस है।',
      ctaPrimary: 'पढ़ना शुरू करो',
      ctaSecondary: 'हमारा मक़सद',
      stat1Value: '100%',
      stat1Label: 'हमेशा मुफ़्त',
      stat2Value: '6–10',
      stat2Label: 'CBSE से ICSE',
      stat3Value: '3',
      stat3Label: 'भाषाएँ'
    },
    search: {
      placeholder: 'विषय, अध्याय, टॉपिक खोजो...',
      noResults: 'कोई टॉपिक नहीं मिला — कोई दूसरा शब्द खोजो।',
      quickLabel: 'जल्दी खोजें:',
      quickTags: ['बीजगणित', 'भौतिकी', 'व्याकरण', 'इतिहास'],
      chaptersFound: 'अध्याय उपलब्ध'
    },
    subjects: {
      titleStart: 'चुनो',
      titleAccent: 'विषय',
      sub: 'जो पढ़ना है, वह चुनो — हर अध्याय आसान भाषा में।',
      openLabel: 'अध्याय देखें',
      modalChapters: 'शामिल अध्याय और नोट्स',
      modalNote: 'जल्द आ रहे हैं: डाउनलोड PDF, चित्रों के साथ नोट्स और छोटे वीडियो — बिल्कुल मुफ़्त।',
      modalBadge: 'मुफ़्त अध्ययन',
      items: [
        {
          id: 'maths',
          name: 'गणित (Maths)',
          desc: 'संख्या, बीजगणित, ज्यामिति',
          badge: '24+ नोट्स',
          chapters: ['पूर्णांक और परिमेय संख्याएँ', 'बीजगणितीय व्यंजक', 'रैखिक समीकरण', 'त्रिभुज और ज्यामिति', 'क्षेत्रमिति के मूल सिद्धांत']
        },
        {
          id: 'science',
          name: 'विज्ञान (Science)',
          desc: 'भौतिकी, रसायन, जीव विज्ञान',
          badge: 'चित्रों सहित',
          chapters: ['बल, गति और ऊर्जा', 'प्रकाश और परावर्तन', 'परमाणु, अणु और अम्ल', 'कोशिका संरचना और ऊतक', 'मानव शरीर प्रणाली']
        },
        {
          id: 'english',
          name: 'अंग्रेज़ी (English)',
          desc: 'व्याकरण, लेखन, साहित्य',
          badge: 'आसान गाइड',
          chapters: ['काल (Tenses) आसान तरीके से', 'Active और Passive Voice', 'पत्र और निबंध लेखन', 'पठन कौशल (Comprehension)', 'कविता और गद्य सारांश']
        },
        {
          id: 'social',
          name: 'सामाजिक विज्ञान',
          desc: 'इतिहास, भूगोल, नागरिक शास्त्र',
          badge: 'मानचित्र + तथ्य',
          chapters: ['प्राचीन और मध्यकालीन भारत', 'हमारा संविधान और नागरिक शास्त्र', 'अक्षांश, देशांतर और मानचित्र', 'जलवायु और प्राकृतिक संसाधन', 'स्वतंत्रता संग्राम के मुख्य बिंदु']
        }
      ]
    },
    why: {
      titleStart: 'क्यों',
      titleAccent: 'पढ़ाई सबके लिए?',
      sub: 'क्योंकि हर छात्र अच्छी शिक्षा का हक़दार है, चाहे पैसा कम हो या साधन कम।',
      items: [
        {
          id: 'free',
          title: '100% मुफ़्त शिक्षा',
          desc: 'कोई छिपा शुल्क नहीं। सारा कंटेंट बिल्कुल मुफ़्त है: नोट्स, वीडियो और PDF।'
        },
        {
          id: 'everyone',
          title: 'पढ़ाई हर छात्र के लिए',
          desc: 'गाँव हो या शहर, हर बच्चे तक पहुँचने वाला आसान कंटेंट।'
        },
        {
          id: 'bilingual',
          title: 'आसान हिंदी + अंग्रेज़ी',
          desc: 'कठिन विषयों को आसान भाषा में चरण-दर-चरण समझाया गया है।'
        },
        {
          id: 'practice',
          title: 'नोट्स + वीडियो + अभ्यास',
          desc: 'अध्याय के हिसाब से नोट्स, MCQ और पिछले साल के प्रश्न।'
        }
      ]
    },
    popular: {
      titleStart: 'लोकप्रिय',
      titleAccent: 'इस हफ़्ते',
      sub: 'सबसे ज़्यादा पढ़ा जा रहा है',
      trendingLabel: 'लोकप्रिय',
      items: [
        {
          id: 'maths',
          title: 'गणित',
          desc: 'बीजगणित और ज्यामिति',
          progress: 92,
          reads: '1.2k छात्र'
        },
        {
          id: 'science',
          title: 'विज्ञान',
          desc: 'चित्रों के साथ',
          progress: 86,
          reads: '980 छात्र'
        },
        {
          id: 'english',
          title: 'अंग्रेज़ी',
          desc: 'आसान व्याकरण',
          progress: 78,
          reads: '840 छात्र'
        }
      ]
    },
    mission: {
      tag: 'प्रस्तावना',
      title: 'हमारा मक़सद',
      p1: 'हर बच्चा महँगी कोचिंग और मोटी-मोटी किताबें नहीं ले सकता। पर इसका मतलब यह नहीं कि वह पीछे रह जाए।',
      p2: 'यह वेबसाइट उन्हीं बच्चों के लिए है। यहाँ हर विषय आसान भाषा में मिलेगा, बिल्कुल मुफ़्त, बिना किसी शर्त के।',
      quote: '“शिक्षा हर किसी का हक़ है, विशेषाधिकार नहीं।”',
      p3: 'अगर तुम CBSE से ICSE आए हो और सब कुछ नया और मुश्किल लग रहा है, तो तुम सही जगह पर हो। यही दिक्कत मेरी भी थी।',
      bannerHighlight1: 'पैसा कम है, ',
      bannerHighlight2: 'हौसला नहीं।',
      bannerTeam: '— टीम पढ़ाई सबके लिए',
      bannerCta: 'हमारी कहानी पढ़ो'
    },
    story: {
      titleStart: 'हमारी',
      titleAccent: 'कहानी',
      sub: 'मेरी कहानी',
      founderRole: 'संस्थापक, पढ़ाई सबके लिए',
      founderName: 'तनिष्का गंगवार',
      body: 'मेरा नाम तनिष्का गंगवार है। यह वेबसाइट मैंने उन बच्चों के लिए बनाई है जिनके सपने बड़े हैं, पर हालात छोटे पड़ जाते हैं। जिनके पास महँगी फ़ीस, किताबें और संसाधन नहीं हैं, पर आँखों में पढ़ने की चमक है। मेरा मानना है कि शिक्षा किसी की जागीर नहीं, यह हर बच्चे का हक़ है। हालात कमज़ोरी नहीं होते, वही एक दिन सबसे बड़ी ताक़त बनते हैं। पैसा कम हो सकता है, हौसला कभी कम नहीं होना चाहिए।'
    },
    footer: {
      desc: 'हर घर तक अच्छी शिक्षा, बिना किसी रुकावट के।',
      last: 'पैसा कम है, हौसला कम नहीं।',
      madeWith: 'तनिष्का गंगवार द्वारा आशा और समर्पण के साथ निर्मित'
    }
  }
};
