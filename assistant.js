/* assistant.js — multilingual AI assistant (detects language, replies in same language) */

const AI_SPEECH = {
  en: "en-IN", hi: "hi-IN", kn: "kn-IN", ta: "ta-IN", te: "te-IN", ml: "ml-IN",
  mr: "mr-IN", bn: "bn-IN", gu: "gu-IN", pa: "pa-IN", ur: "ur-IN",
  es: "es-ES", fr: "fr-FR", ar: "ar-SA", zh: "zh-CN"
};

const AI_T = {
  en: {
    greeting: "Hello {name}! I'm your AgriConnect AI assistant. Ask about crop prices, weather, plant disease, loans or live bids — in any language.",
    price: "Today's best market signal: {top}. Open Market Intel for the full mandi comparison.",
    weather: "Weather in {place}: {temp}°C, {cond}. {advice}",
    disease: "For disease help, open Crop Disease Detection, upload a leaf photo and tick the symptoms. I'll rank likely diseases and give organic and chemical treatment.",
    loan: "Financial support: Kisan Credit Card up to ₹3,00,000 at 4% effective interest, PM-KISAN ₹6,000/year and PMFBY crop insurance. Try the EMI calculator in Financial Support.",
    expert: "Expert Connect has agronomists, plant pathologists and market advisors who speak your language. Open Expert Connect to book a call.",
    bid: "There are {count} active bids waiting. Open Marketplace to compare offers, or Farmer Dashboard to accept the best one.",
    points: "You have {points} reward points. Earn 25 per listing and 50 per accepted deal, then redeem them in the Agri-Tools Store.",
    listing: "Listing is free: open Farmer Dashboard, add crop name, quantity, minimum price, location and a photo, then publish. You earn 25 points.",
    help: "I can help with crop prices, weather, disease screening, bidding, reward points, expert calls and farm loans. Ask me in any language — I reply in the same one."
  }
};

AI_T.hi = {
  greeting: "नमस्ते {name}! मैं आपका AgriConnect AI सहायक हूँ। फसल भाव, मौसम, रोग, ऋण या बोली के बारे में किसी भी भाषा में पूछें।",
  price: "आज का सबसे अच्छा बाज़ार संकेत: {top}। पूरी मंडी तुलना के लिए बाज़ार जानकारी खोलें।",
  weather: "{place} का मौसम: {temp}°C, {cond}। {advice}",
  disease: "रोग सहायता के लिए फसल रोग पहचान खोलें, पत्ती की फोटो अपलोड करें और लक्षण चुनें। मैं संभावित रोग तथा जैविक व रासायनिक इलाज बताऊँगा।",
  loan: "वित्तीय सहायता: किसान क्रेडिट कार्ड ₹3,00,000 तक 4% प्रभावी ब्याज, PM-KISAN ₹6,000/वर्ष और PMFBY बीमा। EMI कैलकुलेटर देखें।",
  expert: "विशेषज्ञ संपर्क में कृषि विशेषज्ञ, पादप रोग विशेषज्ञ और बाज़ार सलाहकार आपकी भाषा में उपलब्ध हैं। कॉल बुक करें।",
  bid: "अभी {count} सक्रिय बोलियाँ हैं। बाज़ार में तुलना करें या किसान डैशबोर्ड में सबसे अच्छी बोली स्वीकारें।",
  points: "आपके पास {points} रिवॉर्ड अंक हैं। हर सूची पर 25 और स्वीकृत सौदे पर 50 अंक मिलते हैं, कृषि उपकरण स्टोर में भुनाएँ।",
  listing: "सूची मुफ़्त है: किसान डैशबोर्ड खोलें, फसल नाम, मात्रा, न्यूनतम मूल्य, स्थान और फोटो जोड़ें, फिर प्रकाशित करें। 25 अंक मिलेंगे।",
  help: "मैं फसल भाव, मौसम, रोग जाँच, बोली, रिवॉर्ड अंक, विशेषज्ञ कॉल और कृषि ऋण में मदद कर सकता हूँ। आप जिस भाषा में लिखेंगे, उसी में उत्तर दूँगा।"
};
AI_T.kn = {
  greeting: "ನಮಸ್ಕಾರ {name}! ನಾನು ನಿಮ್ಮ AgriConnect AI ಸಹಾಯಕ. ಬೆಳೆ ದರ, ಹವಾಮಾನ, ಸಸ್ಯ ರೋಗ, ಸಾಲ ಅಥವಾ ಬಿಡ್ ಬಗ್ಗೆ ಯಾವುದೇ ಭಾಷೆಯಲ್ಲಿ ಕೇಳಿ.",
  price: "ಇಂದಿನ ಉತ್ತಮ ಮಾರುಕಟ್ಟೆ ಸೂಚನೆ: {top}. ಪೂರ್ಣ ಮಂಡಿ ಹೋಲಿಕೆಗೆ ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ ತೆರೆಯಿರಿ.",
  weather: "{place} ಹವಾಮಾನ: {temp}°C, {cond}. {advice}",
  disease: "ರೋಗ ಸಹಾಯಕ್ಕೆ ಬೆಳೆ ರೋಗ ಪತ್ತೆ ತೆರೆಯಿರಿ, ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಲಕ್ಷಣ ಆರಿಸಿ. ಸಾಧ್ಯವಾದ ರೋಗ ಮತ್ತು ಸಾವಯವ ಹಾಗೂ ರಾಸಾಯನಿಕ ಚಿಕಿತ್ಸೆ ತಿಳಿಸುತ್ತೇನೆ.",
  loan: "ಆರ್ಥಿಕ ಸಹಾಯ: ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ₹3,00,000 ವರೆಗೆ 4% ಬಡ್ಡಿ, PM-KISAN ₹6,000/ವರ್ಷ, PMFBY ಬೆಳೆ ವಿಮೆ. EMI ಕ್ಯಾಲ್ಕುಲೇಟರ್ ನೋಡಿ.",
  expert: "ತಜ್ಞರ ಸಂಪರ್ಕದಲ್ಲಿ ಕೃಷಿ ತಜ್ಞರು, ಸಸ್ಯ ರೋಗ ತಜ್ಞರು ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಸಲಹೆಗಾರರು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಇದ್ದಾರೆ. ಕರೆ ಬುಕ್ ಮಾಡಿ.",
  bid: "ಈಗ {count} ಸಕ್ರಿಯ ಬಿಡ್‌ಗಳಿವೆ. ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಹೋಲಿಸಿ ಅಥವಾ ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಉತ್ತಮ ಬಿಡ್ ಸ್ವೀಕರಿಸಿ.",
  points: "ನಿಮಗೆ {points} ರಿವಾರ್ಡ್ ಅಂಕಗಳಿವೆ. ಪ್ರತಿ ಲಿಸ್ಟಿಂಗ್‌ಗೆ 25, ಸ್ವೀಕೃತ ಒಪ್ಪಂದಕ್ಕೆ 50 ಅಂಕ. ಕೃಷಿ ಉಪಕರಣ ಅಂಗಡಿಯಲ್ಲಿ ಬಳಸಿ.",
  listing: "ಲಿಸ್ಟಿಂಗ್ ಉಚಿತ: ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ, ಬೆಳೆ ಹೆಸರು, ಪ್ರಮಾಣ, ಕನಿಷ್ಠ ಬೆಲೆ, ಸ್ಥಳ ಮತ್ತು ಫೋಟೋ ಸೇರಿಸಿ ಪ್ರಕಟಿಸಿ. 25 ಅಂಕಗಳು.",
  help: "ಬೆಳೆ ದರ, ಹವಾಮಾನ, ರೋಗ ಪರೀಕ್ಷೆ, ಬಿಡ್, ರಿವಾರ್ಡ್ ಅಂಕ, ತಜ್ಞರ ಕರೆ ಮತ್ತು ಕೃಷಿ ಸಾಲದಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ನೀವು ಬರೆಯುವ ಭಾಷೆಯಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇನೆ."
};
AI_T.ta = {
  greeting: "வணக்கம் {name}! நான் உங்கள் AgriConnect AI உதவியாளர். பயிர் விலை, வானிலை, தாவர நோய், கடன் அல்லது ஏலம் பற்றி எந்த மொழியிலும் கேளுங்கள்.",
  price: "இன்றைய சிறந்த சந்தை சமிக்ஞை: {top}. முழு சந்தை ஒப்பீட்டுக்கு சந்தை தகவலைத் திறக்கவும்.",
  weather: "{place} வானிலை: {temp}°C, {cond}. {advice}",
  disease: "நோய் உதவிக்கு பயிர் நோய் கண்டறிதலைத் திறந்து, இலை புகைப்படத்தை பதிவேற்றி அறிகுறிகளைத் தேர்ந்தெடுக்கவும். சாத்தியமான நோய்களையும் இயற்கை, வேதியியல் சிகிச்சையையும் தருவேன்.",
  loan: "நிதி உதவி: கிசான் கிரெடிட் கார்டு ₹3,00,000 வரை 4% வட்டி, PM-KISAN ₹6,000/ஆண்டு, PMFBY பயிர் காப்பீடு. EMI கணக்கீட்டைப் பார்க்கவும்.",
  expert: "நிபுணர் தொடர்பில் வேளாண் நிபுணர்கள், தாவர நோய் நிபுணர்கள், சந்தை ஆலோசகர்கள் உங்கள் மொழியில் உள்ளனர். அழைப்பை பதிவு செய்யுங்கள்.",
  bid: "இப்போது {count} செயலில் உள்ள ஏலங்கள் உள்ளன. சந்தையில் ஒப்பிட்டு அல்லது விவசாயி டாஷ்போர்டில் சிறந்ததை ஏற்கவும்.",
  points: "உங்களிடம் {points} புள்ளிகள் உள்ளன. ஒவ்வொரு பட்டியலுக்கும் 25, ஏற்கப்பட்ட ஒப்பந்தத்திற்கு 50 புள்ளிகள். வேளாண் கருவி கடையில் பயன்படுத்துங்கள்.",
  listing: "பட்டியல் இலவசம்: விவசாயி டாஷ்போர்டைத் திறந்து பயிர் பெயர், அளவு, குறைந்த விலை, இடம் மற்றும் புகைப்படம் சேர்த்து வெளியிடுங்கள். 25 புள்ளிகள்.",
  help: "பயிர் விலை, வானிலை, நோய் பரிசோதனை, ஏலம், புள்ளிகள், நிபுணர் அழைப்பு, கடன் ஆகியவற்றில் உதவுவேன். நீங்கள் எழுதும் மொழியிலேயே பதிலளிப்பேன்."
};
AI_T.te = {
  greeting: "నమస్కారం {name}! నేను మీ AgriConnect AI సహాయకుడు. పంట ధరలు, వాతావరణం, మొక్కల వ్యాధులు, రుణాలు లేదా బిడ్‌ల గురించి ఏ భాషలోనైనా అడగండి.",
  price: "నేటి ఉత్తమ మార్కెట్ సంకేతం: {top}. పూర్తి మార్కెట్ పోలిక కోసం మార్కెట్ సమాచారం తెరవండి.",
  weather: "{place} వాతావరణం: {temp}°C, {cond}. {advice}",
  disease: "వ్యాధి సహాయం కోసం పంట వ్యాధి గుర్తింపు తెరిచి, ఆకు ఫోటో అప్‌లోడ్ చేసి లక్షణాలు ఎంచుకోండి. సాధ్యమైన వ్యాధులు, సేంద్రియ మరియు రసాయన చికిత్స చెబుతాను.",
  loan: "ఆర్థిక సహాయం: కిసాన్ క్రెడిట్ కార్డ్ ₹3,00,000 వరకు 4% వడ్డీ, PM-KISAN ₹6,000/సంవత్సరం, PMFBY పంట బీమా. EMI కాలిక్యులేటర్ చూడండి.",
  expert: "నిపుణుల సంప్రదింపులో వ్యవసాయ నిపుణులు, మొక్కల వ్యాధి నిపుణులు, మార్కెట్ సలహాదారులు మీ భాషలో ఉన్నారు. కాల్ బుక్ చేయండి.",
  bid: "ఇప్పుడు {count} క్రియాశీల బిడ్‌లు ఉన్నాయి. మార్కెట్‌లో పోల్చి లేదా రైతు డాష్‌బోర్డ్‌లో ఉత్తమది అంగీకరించండి.",
  points: "మీకు {points} రివార్డ్ పాయింట్లు ఉన్నాయి. ప్రతి లిస్టింగ్‌కు 25, అంగీకరించిన ఒప్పందానికి 50 పాయింట్లు. వ్యవసాయ పరికరాల షాప్‌లో వాడండి.",
  listing: "లిస్టింగ్ ఉచితం: రైతు డాష్‌బోర్డ్ తెరిచి పంట పేరు, పరిమాణం, కనీస ధర, ప్రాంతం, ఫోటో జోడించి ప్రచురించండి. 25 పాయింట్లు.",
  help: "పంట ధరలు, వాతావరణం, వ్యాధి పరీక్ష, బిడ్, పాయింట్లు, నిపుణుల కాల్, వ్యవసాయ రుణాలలో సహాయం చేస్తాను. మీరు రాసే భాషలోనే సమాధానం ఇస్తాను."
};
AI_T.ml = {
  greeting: "നമസ്കാരം {name}! ഞാൻ നിങ്ങളുടെ AgriConnect AI സഹായിയാണ്. വിളവില, കാലാവസ്ഥ, സസ്യരോഗം, വായ്പ അല്ലെങ്കിൽ ബിഡ് — ഏത് ഭാഷയിലും ചോദിക്കൂ.",
  price: "ഇന്നത്തെ മികച്ച വിപണി സൂചന: {top}. പൂർണ വിപണി താരതമ്യത്തിന് മാർക്കറ്റ് വിവരങ്ങൾ തുറക്കൂ.",
  weather: "{place} കാലാവസ്ഥ: {temp}°C, {cond}. {advice}",
  disease: "രോഗ സഹായത്തിന് വിള രോഗ കണ്ടെത്തൽ തുറന്ന് ഇലയുടെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്ത് ലക്ഷണങ്ങൾ തിരഞ്ഞെടുക്കൂ. സാധ്യമായ രോഗങ്ങളും ജൈവ, രാസ ചികിത്സയും നൽകാം.",
  loan: "സാമ്പത്തിക സഹായം: കിസാൻ ക്രെഡിറ്റ് കാർഡ് ₹3,00,000 വരെ 4% പലിശ, PM-KISAN ₹6,000/വർഷം, PMFBY വിള ഇൻഷുറൻസ്. EMI കാൽക്കുലേറ്റർ കാണൂ.",
  expert: "വിദഗ്ധ സംപർക്കത്തിൽ കാർഷിക വിദഗ്ധർ, സസ്യരോഗ വിദഗ്ധർ, വിപണി ഉപദേശകർ നിങ്ങളുടെ ഭാഷയിൽ ഉണ്ട്. കോൾ ബുക്ക് ചെയ്യൂ.",
  bid: "ഇപ്പോൾ {count} സജീവ ബിഡുകൾ ഉണ്ട്. മാർക്കറ്റിൽ താരതമ്യം ചെയ്യൂ അല്ലെങ്കിൽ കർഷക ഡാഷ്ബോർഡിൽ മികച്ചത് സ്വീകരിക്കൂ.",
  points: "നിങ്ങൾക്ക് {points} റിവാർഡ് പോയിന്റുകൾ ഉണ്ട്. ഓരോ ലിസ്റ്റിംഗിനും 25, സ്വീകരിച്ച കരാറിന് 50 പോയിന്റ്. ഉപകരണ സ്റ്റോറിൽ ഉപയോഗിക്കൂ.",
  listing: "ലിസ്റ്റിംഗ് സൗജന്യം: കർഷക ഡാഷ്ബോർഡ് തുറന്ന് വിള, അളവ്, കുറഞ്ഞ വില, സ്ഥലം, ഫോട്ടോ ചേർത്ത് പ്രസിദ്ധീകരിക്കൂ. 25 പോയിന്റ്.",
  help: "വിളവില, കാലാവസ്ഥ, രോഗ പരിശോധന, ബിഡ്, പോയിന്റ്, വിദഗ്ധ കോൾ, കാർഷിക വായ്പ എന്നിവയിൽ സഹായിക്കാം. നിങ്ങൾ എഴുതുന്ന ഭാഷയിൽ തന്നെ മറുപടി നൽകും."
};
AI_T.mr = {
  greeting: "नमस्कार {name}! मी तुमचा AgriConnect AI सहाय्यक आहे. पिकांचे भाव, हवामान, रोग, कर्ज किंवा बोलीबद्दल कोणत्याही भाषेत विचारा.",
  price: "आजचा सर्वोत्तम बाजार संकेत: {top}. संपूर्ण बाजार तुलनेसाठी बाजार माहिती उघडा.",
  weather: "{place} हवामान: {temp}°C, {cond}. {advice}",
  disease: "रोग मदतीसाठी पीक रोग ओळख उघडा, पानाचा फोटो अपलोड करा आणि लक्षणे निवडा. संभाव्य रोग व सेंद्रिय, रासायनिक उपचार सांगेन.",
  loan: "आर्थिक मदत: किसान क्रेडिट कार्ड ₹3,00,000 पर्यंत 4% व्याज, PM-KISAN ₹6,000/वर्ष, PMFBY विमा. EMI कॅल्क्युलेटर पहा.",
  expert: "तज्ज्ञ संपर्कात कृषी तज्ज्ञ, वनस्पती रोग तज्ज्ञ व बाजार सल्लागार तुमच्या भाषेत आहेत. कॉल बुक करा.",
  bid: "सध्या {count} सक्रिय बोली आहेत. बाजारात तुलना करा किंवा शेतकरी डॅशबोर्डवर सर्वोत्तम स्वीकारा.",
  points: "तुमच्याकडे {points} रिवॉर्ड गुण आहेत. प्रत्येक लिस्टिंगला 25, स्वीकारलेल्या सौद्याला 50 गुण. उपकरण स्टोअरमध्ये वापरा.",
  listing: "लिस्टिंग मोफत: शेतकरी डॅशबोर्ड उघडा, पीक, प्रमाण, किमान भाव, ठिकाण व फोटो जोडा, नंतर प्रकाशित करा. 25 गुण.",
  help: "पिकांचे भाव, हवामान, रोग तपासणी, बोली, गुण, तज्ज्ञ कॉल आणि कृषी कर्जात मदत करू शकतो. तुम्ही ज्या भाषेत लिहाल त्याच भाषेत उत्तर देईन."
};
AI_T.bn = {
  greeting: "নমস্কার {name}! আমি আপনার AgriConnect AI সহায়ক। ফসলের দাম, আবহাওয়া, রোগ, ঋণ বা বিড নিয়ে যেকোনো ভাষায় জিজ্ঞাসা করুন।",
  price: "আজকের সেরা বাজার সংকেত: {top}। সম্পূর্ণ বাজার তুলনার জন্য বাজার তথ্য খুলুন।",
  weather: "{place}-এর আবহাওয়া: {temp}°C, {cond}। {advice}",
  disease: "রোগ সহায়তার জন্য ফসল রোগ শনাক্তকরণ খুলুন, পাতার ছবি আপলোড করুন ও লক্ষণ বাছুন। সম্ভাব্য রোগ এবং জৈব ও রাসায়নিক চিকিৎসা জানাব।",
  loan: "আর্থিক সহায়তা: কিষাণ ক্রেডিট কার্ড ₹3,00,000 পর্যন্ত ৪% সুদ, PM-KISAN ₹6,000/বছর, PMFBY বীমা। EMI ক্যালকুলেটর দেখুন।",
  expert: "বিশেষজ্ঞ সংযোগে কৃষি বিশেষজ্ঞ, উদ্ভিদ রোগ বিশেষজ্ঞ ও বাজার উপদেষ্টা আপনার ভাষায় আছেন। কল বুক করুন।",
  bid: "এখন {count}টি সক্রিয় বিড আছে। বাজারে তুলনা করুন বা কৃষক ড্যাশবোর্ডে সেরাটি গ্রহণ করুন।",
  points: "আপনার {points} রিওয়ার্ড পয়েন্ট আছে। প্রতি লিস্টিংয়ে ২৫, গ্রহণ করা চুক্তিতে ৫০ পয়েন্ট। কৃষি সরঞ্জাম স্টোরে ব্যবহার করুন।",
  listing: "লিস্টিং বিনামূল্যে: কৃষক ড্যাশবোর্ড খুলে ফসল, পরিমাণ, সর্বনিম্ন দাম, স্থান ও ছবি যোগ করে প্রকাশ করুন। ২৫ পয়েন্ট।",
  help: "ফসলের দাম, আবহাওয়া, রোগ পরীক্ষা, বিড, পয়েন্ট, বিশেষজ্ঞ কল ও কৃষি ঋণে সাহায্য করতে পারি। আপনি যে ভাষায় লিখবেন সেই ভাষায় উত্তর দেব।"
};
AI_T.gu = {
  greeting: "નમસ્તે {name}! હું તમારો AgriConnect AI સહાયક છું. પાકના ભાવ, હવામાન, રોગ, લોન કે બોલી વિશે કોઈપણ ભાષામાં પૂછો.",
  price: "આજનો શ્રેષ્ઠ બજાર સંકેત: {top}. સંપૂર્ણ બજાર સરખામણી માટે બજાર માહિતી ખોલો.",
  weather: "{place} હવામાન: {temp}°C, {cond}. {advice}",
  disease: "રોગ સહાય માટે પાક રોગ ઓળખ ખોલો, પાનનો ફોટો અપલોડ કરો અને લક્ષણો પસંદ કરો. સંભવિત રોગ અને સેન્દ્રિય તથા રાસાયણિક સારવાર આપીશ.",
  loan: "આર્થિક સહાય: કિસાન ક્રેડિટ કાર્ડ ₹3,00,000 સુધી 4% વ્યાજ, PM-KISAN ₹6,000/વર્ષ, PMFBY વીમો. EMI કેલ્ક્યુલેટર જુઓ.",
  expert: "નિષ્ણાત સંપર્કમાં કૃષિ નિષ્ણાત, છોડ રોગ નિષ્ણાત અને બજાર સલાહકાર તમારી ભાષામાં છે. કૉલ બુક કરો.",
  bid: "હાલ {count} સક્રિય બોલી છે. બજારમાં સરખામણી કરો અથવા ખેડૂત ડેશબોર્ડમાં શ્રેષ્ઠ સ્વીકારો.",
  points: "તમારી પાસે {points} રિવોર્ડ પોઈન્ટ છે. દરેક લિસ્ટિંગ પર 25, સ્વીકૃત સોદા પર 50 પોઈન્ટ. સાધન સ્ટોરમાં વાપરો.",
  listing: "લિસ્ટિંગ મફત: ખેડૂત ડેશબોર્ડ ખોલો, પાક, જથ્થો, લઘુતમ ભાવ, સ્થળ અને ફોટો ઉમેરી પ્રકાશિત કરો. 25 પોઈન્ટ.",
  help: "પાક ભાવ, હવામાન, રોગ તપાસ, બોલી, પોઈન્ટ, નિષ્ણાત કૉલ અને કૃષિ લોનમાં મદદ કરી શકું. તમે જે ભાષામાં લખશો તેમાં જ જવાબ આપીશ."
};
AI_T.pa = {
  greeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ {name}! ਮੈਂ ਤੁਹਾਡਾ AgriConnect AI ਸਹਾਇਕ ਹਾਂ। ਫ਼ਸਲ ਭਾਅ, ਮੌਸਮ, ਰੋਗ, ਕਰਜ਼ਾ ਜਾਂ ਬੋਲੀ ਬਾਰੇ ਕਿਸੇ ਵੀ ਭਾਸ਼ਾ ਵਿੱਚ ਪੁੱਛੋ।",
  price: "ਅੱਜ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਮੰਡੀ ਸੰਕੇਤ: {top}. ਪੂਰੀ ਮੰਡੀ ਤੁਲਨਾ ਲਈ ਮੰਡੀ ਜਾਣਕਾਰੀ ਖੋਲ੍ਹੋ।",
  weather: "{place} ਮੌਸਮ: {temp}°C, {cond}. {advice}",
  disease: "ਰੋਗ ਸਹਾਇਤਾ ਲਈ ਫ਼ਸਲ ਰੋਗ ਪਛਾਣ ਖੋਲ੍ਹੋ, ਪੱਤੇ ਦੀ ਫ਼ੋਟੋ ਅੱਪਲੋਡ ਕਰੋ ਤੇ ਲੱਛਣ ਚੁਣੋ। ਸੰਭਾਵੀ ਰੋਗ ਤੇ ਜੈਵਿਕ, ਰਸਾਇਣਕ ਇਲਾਜ ਦੱਸਾਂਗਾ।",
  loan: "ਆਰਥਿਕ ਸਹਾਇਤਾ: ਕਿਸਾਨ ਕ੍ਰੈਡਿਟ ਕਾਰਡ ₹3,00,000 ਤੱਕ 4% ਵਿਆਜ, PM-KISAN ₹6,000/ਸਾਲ, PMFBY ਬੀਮਾ। EMI ਕੈਲਕੁਲੇਟਰ ਵੇਖੋ।",
  expert: "ਮਾਹਰ ਸੰਪਰਕ ਵਿੱਚ ਖੇਤੀ ਮਾਹਰ, ਪੌਦਾ ਰੋਗ ਮਾਹਰ ਤੇ ਮੰਡੀ ਸਲਾਹਕਾਰ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ ਹਨ। ਕਾਲ ਬੁੱਕ ਕਰੋ।",
  bid: "ਹੁਣ {count} ਸਰਗਰਮ ਬੋਲੀਆਂ ਹਨ। ਮੰਡੀ ਵਿੱਚ ਤੁਲਨਾ ਕਰੋ ਜਾਂ ਕਿਸਾਨ ਡੈਸ਼ਬੋਰਡ ਵਿੱਚ ਸਭ ਤੋਂ ਵਧੀਆ ਮਨਜ਼ੂਰ ਕਰੋ।",
  points: "ਤੁਹਾਡੇ ਕੋਲ {points} ਰਿਵਾਰਡ ਪੁਆਇੰਟ ਹਨ। ਹਰ ਲਿਸਟਿੰਗ ਤੇ 25, ਮਨਜ਼ੂਰ ਸੌਦੇ ਤੇ 50 ਪੁਆਇੰਟ। ਸੰਦ ਸਟੋਰ ਵਿੱਚ ਵਰਤੋ।",
  listing: "ਲਿਸਟਿੰਗ ਮੁਫ਼ਤ: ਕਿਸਾਨ ਡੈਸ਼ਬੋਰਡ ਖੋਲ੍ਹੋ, ਫ਼ਸਲ, ਮਾਤਰਾ, ਘੱਟੋ-ਘੱਟ ਭਾਅ, ਥਾਂ ਤੇ ਫ਼ੋਟੋ ਜੋੜ ਕੇ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ। 25 ਪੁਆਇੰਟ।",
  help: "ਫ਼ਸਲ ਭਾਅ, ਮੌਸਮ, ਰੋਗ ਜਾਂਚ, ਬੋਲੀ, ਪੁਆਇੰਟ, ਮਾਹਰ ਕਾਲ ਤੇ ਖੇਤੀ ਕਰਜ਼ੇ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ। ਜਿਸ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖੋਗੇ ਉਸੇ ਵਿੱਚ ਜਵਾਬ ਦੇਵਾਂਗਾ।"
};
AI_T.ur = {
  greeting: "السلام علیکم {name}! میں آپ کا AgriConnect AI معاون ہوں۔ فصل کی قیمتیں، موسم، بیماری، قرض یا بولی کے بارے میں کسی بھی زبان میں پوچھیں۔",
  price: "آج کا بہترین منڈی اشارہ: {top}۔ مکمل منڈی موازنے کے لیے مارکیٹ معلومات کھولیں۔",
  weather: "{place} کا موسم: {temp}°C، {cond}۔ {advice}",
  disease: "بیماری کی مدد کے لیے فصل بیماری کی شناخت کھولیں، پتے کی تصویر اپ لوڈ کریں اور علامات منتخب کریں۔ ممکنہ بیماری اور نامیاتی و کیمیائی علاج بتاؤں گا۔",
  loan: "مالی مدد: کسان کریڈٹ کارڈ ₹3,00,000 تک 4% مؤثر سود، PM-KISAN ₹6,000/سال اور PMFBY فصل بیمہ۔ EMI کیلکولیٹر دیکھیں۔",
  expert: "ماہر رابطے میں زرعی ماہرین، پودوں کے امراض کے ماہرین اور منڈی مشیر آپ کی زبان میں دستیاب ہیں۔ کال بک کریں۔",
  bid: "فی الحال {count} فعال بولیاں ہیں۔ مارکیٹ میں موازنہ کریں یا کسان ڈیش بورڈ میں بہترین قبول کریں۔",
  points: "آپ کے پاس {points} انعامی پوائنٹس ہیں۔ ہر لسٹنگ پر 25 اور قبول شدہ سودے پر 50 پوائنٹس۔ زرعی سامان اسٹور میں استعمال کریں۔",
  listing: "لسٹنگ مفت ہے: کسان ڈیش بورڈ کھولیں، فصل، مقدار، کم از کم قیمت، مقام اور تصویر شامل کر کے شائع کریں۔ 25 پوائنٹس۔",
  help: "میں فصل کی قیمتوں، موسم، بیماری کی جانچ، بولی، پوائنٹس، ماہر کال اور زرعی قرض میں مدد کر سکتا ہوں۔ جس زبان میں لکھیں گے اسی میں جواب دوں گا۔"
};
AI_T.es = {
  greeting: "¡Hola {name}! Soy tu asistente AgriConnect AI. Pregunta por precios de cultivos, clima, enfermedades, préstamos o pujas, en cualquier idioma.",
  price: "Mejor señal de mercado hoy: {top}. Abre Market Intel para comparar todos los mercados.",
  weather: "Clima en {place}: {temp}°C, {cond}. {advice}",
  disease: "Para enfermedades, abre Detección de Enfermedades, sube una foto de la hoja y marca los síntomas. Te daré tratamientos orgánicos y químicos.",
  loan: "Apoyo financiero: Kisan Credit Card hasta ₹3,00,000 al 4%, PM-KISAN ₹6,000/año y seguro PMFBY. Usa la calculadora de cuotas.",
  expert: "Expert Connect tiene agrónomos y asesores de mercado en tu idioma. Abre Expert Connect para reservar una llamada.",
  bid: "Hay {count} pujas activas. Abre Marketplace para comparar o la Hoja del Agricultor para aceptar la mejor.",
  points: "Tienes {points} puntos. Gana 25 por publicación y 50 por trato aceptado, y canjéalos en la tienda.",
  listing: "Publicar es gratis: abre la Hoja del Agricultor, añade cultivo, cantidad, precio mínimo, ubicación y foto, y publica. Ganas 25 puntos.",
  help: "Puedo ayudar con precios, clima, diagnóstico de enfermedades, pujas, puntos, expertos y préstamos. Respondo en el idioma en que escribas."
};
AI_T.fr = {
  greeting: "Bonjour {name} ! Je suis votre assistant AgriConnect AI. Posez vos questions sur les prix, la météo, les maladies, les prêts ou les enchères, dans n'importe quelle langue.",
  price: "Meilleur signal du marché aujourd'hui : {top}. Ouvrez Market Intel pour comparer les marchés.",
  weather: "Météo à {place} : {temp}°C, {cond}. {advice}",
  disease: "Pour les maladies, ouvrez Détection des maladies, téléversez une photo de feuille et cochez les symptômes. Je donnerai des traitements bio et chimiques.",
  loan: "Aide financière : Kisan Credit Card jusqu'à ₹3,00,000 à 4 %, PM-KISAN ₹6,000/an et assurance PMFBY. Essayez le calculateur de prêt.",
  expert: "Expert Connect propose des agronomes et conseillers de marché dans votre langue. Ouvrez Expert Connect pour réserver.",
  bid: "Il y a {count} enchères actives. Ouvrez Marketplace pour comparer ou le tableau agriculteur pour accepter la meilleure.",
  points: "Vous avez {points} points. Gagnez 25 par annonce et 50 par accord accepté, puis échangez-les dans la boutique.",
  listing: "Publier est gratuit : ouvrez le tableau agriculteur, ajoutez culture, quantité, prix minimum, lieu et photo, puis publiez. 25 points.",
  help: "Je peux aider sur les prix, la météo, les maladies, les enchères, les points, les experts et les prêts. Je réponds dans la langue où vous écrivez."
};
AI_T.ar = {
  greeting: "مرحبًا {name}! أنا مساعد AgriConnect AI. اسأل عن أسعار المحاصيل أو الطقس أو الأمراض أو القروض أو المزادات بأي لغة.",
  price: "أفضل مؤشر سوق اليوم: {top}. افتح معلومات السوق للمقارنة الكاملة.",
  weather: "الطقس في {place}: {temp}°م، {cond}. {advice}",
  disease: "لمساعدة الأمراض، افتح كشف أمراض المحاصيل وارفع صورة ورقة وحدد الأعراض. سأذكر الأمراض المحتملة والعلاج العضوي والكيميائي.",
  loan: "الدعم المالي: بطاقة كيسان الائتمانية حتى 3,00,000 روبية بفائدة 4%، وPM-KISAN 6,000 روبية سنويًا، وتأمين PMFBY. جرّب حاسبة الأقساط.",
  expert: "يضم Expert Connect خبراء زراعيين ومستشاري سوق يتحدثون لغتك. افتحه لحجز مكالمة.",
  bid: "هناك {count} مزايدة نشطة. افتح السوق للمقارنة أو لوحة المزارع لقبول الأفضل.",
  points: "لديك {points} نقطة مكافأة. اكسب 25 لكل إعلان و50 لكل صفقة مقبولة، واستبدلها في المتجر.",
  listing: "الإعلان مجاني: افتح لوحة المزارع وأضف المحصول والكمية والحد الأدنى للسعر والموقع وصورة ثم انشر. تكسب 25 نقطة.",
  help: "أستطيع المساعدة في الأسعار والطقس وتشخيص الأمراض والمزادات والنقاط والخبراء والقروض. سأجيب باللغة التي تكتب بها."
};
AI_T.zh = {
  greeting: "你好 {name}！我是你的 AgriConnect AI 助手。可以用任何语言询问作物价格、天气、病害、贷款或竞拍。",
  price: "今日最佳市场信号：{top}。打开市场情报查看完整批发市场比较。",
  weather: "{place} 天气：{temp}°C，{cond}。{advice}",
  disease: "病害帮助：打开作物病害检测，上传叶片照片并勾选症状。我会列出可能的病害以及有机和化学防治方案。",
  loan: "金融支持：Kisan 信用卡最高 ₹3,00,000，实际利率 4%；PM-KISAN 每年 ₹6,000；PMFBY 作物保险。可用贷款计算器。",
  expert: "专家连接提供农艺师和市场顾问，可用你的语言沟通。打开专家连接预约通话。",
  bid: "目前有 {count} 个有效竞价。打开市场比较报价，或在农户面板接受最佳报价。",
  points: "你有 {points} 个奖励积分。每次上架得 25 分，成交得 50 分，可在农机商店兑换。",
  listing: "上架免费：打开农户面板，填写作物、数量、最低价格、地点并上传照片，然后发布，可得 25 分。",
  help: "我可以帮助了解价格、天气、病害筛查、竞价、积分、专家咨询和农业贷款。我会用你使用的语言回答。"
};


const AI_KEYWORDS = {
  price: ["price", "rate", "mandi", "market", "cost", "भाव", "दाम", "कीमत", "बाजार", "ಮಾರುಕಟ್ಟೆ", "ದರ", "விலை", "సంత", "ధర", "വില", "দাম", "ભાવ", "ਕੀਮਤ", "قیمت", "precio", "prix", "سعر", "价格"],
  weather: ["weather", "rain", "temperature", "मौसम", "बारिश", "ಹವಾಮಾನ", "மழை", "వాతావరణం", "കാലാവസ്ഥ", "আবহাওয়া", "હવામાન", "ਮੌਸਮ", "موسم", "clima", "météo", "طقس", "天气"],
  disease: ["disease", "pest", "leaf", "spot", "रोग", "कीट", "पत्ती", "ರೋಗ", "நோய்", "వ్యాధి", "രോഗം", "রোগ", "રોગ", "ਰੋਗ", "بیماری", "enfermedad", "maladie", "مرض", "病害"],
  loan: ["loan", "credit", "scheme", "subsidy", "kcc", "ऋण", "लोन", "योजना", "सब्सिडी", "ಸಾಲ", "கடன்", "రుణం", "വായ്പ", "ঋণ", "લોન", "ਕਰਜ਼ਾ", "قرض", "préstamo", "prêt", "贷款"],
  expert: ["expert", "agronomist", "consult", "विशेषज्ञ", "ತಜ್ಞ", "நிபுணர்", "నిపుణుడు", "വിദഗ്ധ", "বিশেষজ্ঞ", "નિષ્ણાત", "ਮਾਹਰ", "ماہر", "experto", "专家"],
  bid: ["bid", "auction", "offer", "बोली", "ಬಿಡ್", "ஏலம்", "బిడ్", "ലേലം", "বিড", "બોલી", "ਬੋਲੀ", "بولی", "enchère", "مزاد", "竞拍"],
  points: ["point", "reward", "loyalty", "अंक", "पॉइंट", "ರಿವಾರ್ಡ್", "புள்ளி", "పాయింట్", "പോയിന്റ്", "পয়েন্ট", "પોઈન્ટ", "ਪੁਆਇੰਟ", "پوائنٹس", "puntos", "نقاط", "积分"],
  listing: ["list", "sell", "upload", "photo", "बेच", "ಸೂಚಿ", "விற்பனை", "అమ్మకం", "വിൽക്ക", "বিক্রি", "વેચાણ", "ਵੇਚ", "بیچ", "vender", "vendre", "بيع", "上架"],
  greeting: ["hello", "hi", "hey", "namaste", "namaskara", "vanakkam", "नमस्ते", "नमस्कार", "ನಮಸ್ಕಾರ", "வணக்கம்", "నమస్కారం", "നമസ്കാരം", "নমস্কার", "નમસ્તે", "ਸਤ ਸ੍ਰੀ", "السلام", "hola", "bonjour", "مرحبا", "你好"]
};

const AI_SCRIPTS = [
  [/[\u0C80-\u0CFF]/, "kn"], [/[\u0B80-\u0BFF]/, "ta"], [/[\u0C00-\u0C7F]/, "te"],
  [/[\u0D00-\u0D7F]/, "ml"], [/[\u0980-\u09FF]/, "bn"], [/[\u0A80-\u0AFF]/, "gu"],
  [/[\u0A00-\u0A7F]/, "pa"], [/[\u4E00-\u9FFF]/, "zh"], [/[\u0679\u0688\u0691\u06BA\u06D2\u06BE]/, "ur"]
];

let aiVoiceOn = false;
let aiGreeted = false;
let lastAILang = "en";

function detectLanguage(text) {
  const s = String(text || "");
  for (const pair of AI_SCRIPTS) if (pair[0].test(s)) return pair[1];
  if (/[\u0600-\u06FF]/.test(s)) return "ar";
  if (/[\u0900-\u097F]/.test(s)) return /(आहे|नाही|काय|मला|तुम्ही)/.test(s) ? "mr" : "hi";
  const low = s.toLowerCase();
  if (/[áéíóúñ¿¡]|precio|clima|hola|gracias/.test(low)) return "es";
  if (/[àâçèêëîïôûù]|prix|météo|bonjour|merci/.test(low)) return "fr";
  return ["en", "es", "fr"].includes(LANG) ? LANG : "en";
}

function detectIntent(text) {
  const low = String(text || "").toLowerCase();
  let best = "help", bestHits = 0;
  Object.keys(AI_KEYWORDS).forEach(intent => {
    let hits = 0;
    AI_KEYWORDS[intent].forEach(k => { if (low.includes(k.toLowerCase())) hits++; });
    if (hits > bestHits) { bestHits = hits; best = intent; }
  });
  return best;
}

function topSignal() {
  let best = { crop: "Tomato", price: 0, market: "Bengaluru" };
  MANDI.forEach(row => Object.keys(row.prices).forEach(m => {
    if (row.prices[m] > best.price) best = { crop: row.crop, price: row.prices[m], market: m };
  }));
  return best.crop + " ₹" + best.price + "/kg in " + best.market;
}

function aiReplyFor(intent, lang) {
  const pack = AI_T[lang] || AI_T.en;
  const w = state.weather;
  const vars = {
    name: session && session.name ? session.name.split(" ")[0] : state.farmerName,
    top: topSignal(),
    place: w ? w.place : state.weatherPlace,
    temp: w ? Math.round(w.temp) : "—",
    cond: w ? t(weatherKey(w.code)) : "—",
    advice: w && w.rain >= 50 ? "Postpone spraying and irrigation." : w && w.temp >= 34 ? "Irrigate early morning or evening." : "Good conditions for field work.",
    count: state.bids.filter(b => b.status === "pending").length,
    points: state.farmerPoints
  };
  const template = pack[intent] || pack.help;
  return template.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
}

function addMsg(text, who, lang) {
  const box = document.getElementById("aiMessages");
  const el = document.createElement("div");
  el.className = "msg " + who;
  el.dir = "auto";
  el.textContent = text;
  if (who === "bot" && lang) {
    const tag = document.createElement("small");
    tag.textContent = String(lang).toUpperCase() + " · " + new Date().toLocaleTimeString(LANG, { hour: "2-digit", minute: "2-digit" });
    el.appendChild(tag);
  }
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
  return el;
}

function sendAI(preset) {
  const input = document.getElementById("aiUserInput");
  const q = String(preset != null ? preset : input.value).trim();
  if (!q) return;
  if (preset == null) input.value = "";
  addMsg(q, "user");
  const lang = detectLanguage(q);
  lastAILang = lang;
  const reply = aiReplyFor(detectIntent(q), lang);
  setTimeout(() => {
    addMsg(reply, "bot", lang);
    if (aiVoiceOn) speak(reply, lang);
  }, 200);
}

function pickVoice(langCode) {
  const synth = window.speechSynthesis;
  if (!synth) return null;
  const want = String(AI_SPEECH[langCode] || AI_SPEECH[LANG] || "en-IN").replace("_", "-").toLowerCase();
  const voices = synth.getVoices() || [];
  const base = want.slice(0, 2);
  return voices.find(v => String(v.lang || "").replace("_", "-").toLowerCase() === want)
    || voices.find(v => String(v.lang || "").toLowerCase().startsWith(base))
    || voices.find(v => v.default)
    || voices[0] || null;
}

function speak(text, langCode, attempt) {
  const synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") return;
  const tries = attempt || 0;
  /* Windows voices load lazily: speak only once the list is ready */
  if (!synth.getVoices().length && tries < 15) {
    setTimeout(() => speak(text, langCode, tries + 1), 200);
    return;
  }
  const u = new SpeechSynthesisUtterance(String(text).replace(/[₹*#_]/g, " "));
  const voice = pickVoice(langCode);
  if (voice) { u.voice = voice; u.lang = voice.lang; }
  else u.lang = AI_SPEECH[langCode] || AI_SPEECH[LANG] || "en-IN";
  u.rate = 0.95;
  u.pitch = 1;
  u.volume = 1;
  u.onerror = ev => {
    if (ev && ev.error === "not-allowed") showToast("Voice output is blocked by this app window — replies stay on screen.");
  };
  synth.cancel();
  /* Chrome/Electron drop an utterance queued in the same tick as cancel() */
  setTimeout(() => { try { synth.speak(u); } catch (e) { /* speech unavailable */ } }, 80);
}

function toggleAI(force) {
  const panel = document.getElementById("aiPanel");
  const open = typeof force === "boolean" ? force : !panel.classList.contains("open");
  panel.classList.toggle("open", open);
  if (open) {
    if (!aiGreeted) { aiGreeted = true; addMsg(aiReplyFor("greeting", LANG), "bot", LANG); }
    setTimeout(() => document.getElementById("aiUserInput").focus(), 150);
  }
}

function toggleVoice() {
  aiVoiceOn = !aiVoiceOn;
  const btn = document.getElementById("aiVoice");
  if (btn) { btn.style.opacity = aiVoiceOn ? "1" : ".65"; btn.textContent = aiVoiceOn ? "🔊" : "🔇"; }
  if (aiVoiceOn) speak(aiReplyFor("help", LANG), LANG);
  showToast(aiVoiceOn ? "Voice replies on — matching your language." : "Voice replies off.");
}

function renderAIChips() {
  const chips = document.getElementById("aiChips");
  if (!chips) return;
  const items = [
    { label: "🛒 " + t("marketplace"), text: t("marketplace") + " price" },
    { label: "🌦️ " + t("weather"), text: t("weather") },
    { label: "🍃 " + t("disease"), text: t("disease") },
    { label: "💰 " + t("finance"), text: t("finance") }
  ];
  chips.innerHTML = items.map(i => `<button type="button" data-text="${esc(i.text)}">${esc(i.label)}</button>`).join("");
  chips.querySelectorAll("button").forEach(b => b.addEventListener("click", () => sendAI(b.dataset.text)));
}

function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const mic = document.getElementById("aiMic");
  const stop = () => { if (mic) mic.classList.remove("live"); };
  if (typeof SR !== "function") {
    showToast("Voice input needs Chrome or Edge. Please type your question.");
    return;
  }
  let rec;
  try { rec = new SR(); } catch (e) {
    showToast("Voice input is unavailable in this window — please type your question.");
    return;
  }
  rec.lang = AI_SPEECH[LANG] || "en-IN";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  if (mic) mic.classList.add("live");
  showToast("Listening… speak your question.");
  let settled = false;
  const finish = message => {
    if (settled) return;
    settled = true;
    clearTimeout(watchdog);
    try { rec.abort(); } catch (e) { /* already stopped */ }
    stop();
    if (message) showToast(message);
  };
  /* This desktop window has no speech service, so never wait forever */
  const watchdog = setTimeout(() => finish("Voice input isn't available in this app window. Open the site in Chrome or Edge, or press Win+H to dictate."), 9000);
  rec.onresult = ev => {
    const text = ev.results[0][0].transcript;
    document.getElementById("aiUserInput").value = text;
    finish();
    sendAI(text);
  };
  rec.onerror = ev => {
    const err = (ev && ev.error) || "";
    const messages = {
      network: "Voice input is blocked in this app window. Open the site in Chrome or Edge, or press Win+H to dictate.",
      "not-allowed": "Microphone access denied — allow the mic in your browser settings, then try again.",
      "service-not-allowed": "This app blocks the mic — open the site in Chrome or Edge for voice input.",
      "audio-capture": "No microphone found. Connect one and try again.",
      "no-speech": "I didn't catch that — tap the mic and speak again.",
      aborted: ""
    };
    const message = messages[err];
    finish(message === "" ? "" : (message || "Voice input failed — please type your question."));
  };
  rec.onend = () => finish();
  try { rec.start(); } catch (e) { finish("Voice input could not start — please type your question."); }
}

document.addEventListener("DOMContentLoaded", () => {
  renderAIChips();
  const btn = document.getElementById("aiVoice");
  if (btn) btn.addEventListener("click", toggleVoice);
  /* Warm the voice list so the first 🔊 click is not swallowed */
  if (window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener("voiceschanged", () => window.speechSynthesis.getVoices());
  }
});
