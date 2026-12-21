// Language switcher: English / தமிழ் / हिन्दी. Each row is: English|Tamil|Hindi
const ROWS = `
Home|முகப்பு|होम
About Us|எங்களைப் பற்றி|हमारे बारे में
About|எங்களைப் பற்றி|हमारे बारे में
Us|​|​
Properties|சொத்துகள்|संपत्तियाँ
Our|எங்கள்|हमारी
Buying Guide|வாங்கும் வழிகாட்டி|खरीद गाइड
Contact|தொடர்பு|संपर्क
Admin Login|நிர்வாக உள்நுழைவு|एडमिन लॉगिन
Enquire Now|விசாரிக்க|पूछताछ करें
Your Dream Property.|உங்கள் கனவு சொத்து.|आपके सपनों की संपत्ति।
Your|உங்கள்|आपका
Perfect Address.|சரியான முகவரி.|सही पता।
Buy your dream home, sell your property or find the right investment – all in one place.|கனவு வீடு வாங்க, சொத்தை விற்க, சரியான முதலீட்டைக் கண்டறிய – அனைத்தும் ஒரே இடத்தில்.|सपनों का घर खरीदें, संपत्ति बेचें या सही निवेश खोजें – सब एक ही जगह।
Explore Properties|சொத்துகளைப் பாருங்கள்|संपत्तियाँ देखें
Post Your Property – FREE|உங்கள் சொத்தை இலவசமாகப் பதிவிடுங்கள்|अपनी संपत्ति मुफ़्त में डालें
Location|இடம்|स्थान
All locations|அனைத்து இடங்கள்|सभी स्थान
Property Type|சொத்து வகை|संपत्ति का प्रकार
Any|அனைத்தும்|कोई भी
Plot|மனை|प्लॉट
Villa|வில்லா|विला
Apartment|அடுக்குமாடி|अपार्टमेंट
House|வீடு|मकान
Commercial|வணிகம்|व्यावसायिक
Search Properties|சொத்துகளைத் தேடுங்கள்|संपत्ति खोजें
Residential Plots|குடியிருப்பு மனைகள்|आवासीय प्लॉट
Modern Villas|நவீன வில்லாக்கள்|आधुनिक विला
Apartments|அடுக்குமாடி வீடுகள்|अपार्टमेंट
Independent Houses|தனி வீடுகள்|स्वतंत्र मकान
Commercial Properties|வணிகச் சொத்துகள்|व्यावसायिक संपत्तियाँ
Featured Listings|சிறப்புப் பட்டியல்கள்|विशेष संपत्तियाँ
View All Properties|அனைத்து சொத்துகளையும் காண்க|सभी संपत्तियाँ देखें
Popular Locations|பிரபலமான இடங்கள்|लोकप्रिय स्थान
Chennai|சென்னை|चेन्नई
Madurai|மதுரை|मदुरै
Salem|சேலம்|सेलम
Coimbatore|கோயம்புத்தூர்|कोयंबटूर
Tiruchirappalli|திருச்சிராப்பள்ளி|तिरुचिरापल्ली
Dindigul|திண்டுக்கல்|डिंडीगुल
Tirunelveli|திருநெல்வேலி|तिरुनेलवेली
Erode|ஈரோடு|इरोड
Have a Property to Sell or Rent?|விற்க அல்லது வாடகைக்கு விட சொத்து உள்ளதா?|बेचने या किराए पर देने के लिए संपत्ति है?
Frequently Asked Questions|அடிக்கடி கேட்கப்படும் கேள்விகள்|अक्सर पूछे जाने वाले सवाल
Real Estate Knowledge Centre|ரியல் எஸ்டேட் தகவல் மையம்|रियल एस्टेट जानकारी केंद्र
Know More About Us|எங்களைப் பற்றி மேலும் அறிய|हमारे बारे में और जानें
Plots, villas, apartments, houses and commercial spaces|மனைகள், வில்லாக்கள், அடுக்குமாடிகள், வீடுகள், வணிக இடங்கள்|प्लॉट, विला, अपार्टमेंट, मकान और व्यावसायिक स्थान
Search by title or location|பெயர் அல்லது இடத்தால் தேடுங்கள்|नाम या स्थान से खोजें
Loading...|ஏற்றப்படுகிறது...|लोड हो रहा है...
No properties match your search.|பொருந்தும் சொத்துகள் இல்லை.|कोई संपत्ति नहीं मिली।
No Image|படம் இல்லை|कोई फ़ोटो नहीं
SOLD OUT|விற்றுவிட்டது|बिक गई
Back to properties|சொத்துகளுக்குத் திரும்பு|संपत्तियों पर वापस
Description|விவரம்|विवरण
Videos|காணொளிகள்|वीडियो
Request a call back|திரும்ப அழைக்கக் கோருங்கள்|कॉल बैक का अनुरोध करें
Your name|உங்கள் பெயர்|आपका नाम
Mobile number|கைபேசி எண்|मोबाइल नंबर
Message|செய்தி|संदेश
Send on WhatsApp|வாட்ஸ்அப்பில் அனுப்பு|WhatsApp पर भेजें
Get in touch|தொடர்பு கொள்ளுங்கள்|संपर्क करें
Talk to our team about your dream property|உங்கள் கனவு சொத்து பற்றி எங்களிடம் பேசுங்கள்|अपने सपनों की संपत्ति के बारे में हमसे बात करें
Phone|தொலைபேசி|फ़ोन
Visit us|நேரில் வாருங்கள்|हमसे मिलें
Call Now|இப்போது அழைக்க|अभी कॉल करें
WhatsApp us|வாட்ஸ்அப் செய்யுங்கள்|WhatsApp करें
Quick Links|விரைவு இணைப்புகள்|त्वरित लिंक
Your destination for buying, selling and renting properties.|சொத்து வாங்க, விற்க, வாடகைக்கு ஏற்ற இடம்.|संपत्ति खरीदने, बेचने और किराए के लिए आपका ठिकाना।
Who We Are|நாங்கள் யார்|हम कौन हैं
Our Vision|எங்கள் நோக்கு|हमारा विज़न
Our Mission|எங்கள் குறிக்கோள்|हमारा मिशन
What You Can Discover|நீங்கள் கண்டறியக்கூடியவை|आप क्या खोज सकते हैं
Why Choose Us|ஏன் எங்களைத் தேர்வு செய்ய வேண்டும்|हमें क्यों चुनें
Our Commitment|எங்கள் உறுதிமொழி|हमारी प्रतिबद्धता
Contact Us|எங்களைத் தொடர்பு கொள்ள|हमसे संपर्क करें
Your Address. Your Future. Your Dreams.|உங்கள் முகவரி. உங்கள் எதிர்காலம். உங்கள் கனவுகள்.|आपका पता। आपका भविष्य। आपके सपने।
A digital real-estate platform where users explore listings, compare options and connect with interested parties.|சொத்துப் பட்டியல்களைப் பார்த்து, ஒப்பிட்டு, ஆர்வமுள்ளவர்களுடன் இணையும் டிஜிட்டல் ரியல் எஸ்டேட் தளம்.|एक डिजिटल रियल एस्टेट मंच जहाँ आप संपत्तियाँ देखें, तुलना करें और इच्छुक लोगों से जुड़ें।
Property buyers and sellers|சொத்து வாங்குவோர், விற்போர்|संपत्ति खरीदार और विक्रेता
Homeowners and tenants|வீட்டு உரிமையாளர்கள், வாடகைதாரர்கள்|मकान मालिक और किराएदार
Real-estate agents|ரியல் எஸ்டேட் முகவர்கள்|रियल एस्टेट एजेंट
Builders and developers|கட்டுநர்கள், டெவலப்பர்கள்|बिल्डर और डेवलपर
Property investors|சொத்து முதலீட்டாளர்கள்|संपत्ति निवेशक
To become a trusted destination for property discovery across India, where finding the right property is simple, transparent and accessible.|சரியான சொத்தைக் கண்டறிவது எளிதாகவும் வெளிப்படையாகவும் இருக்கும், இந்தியா முழுவதும் நம்பகமான தளமாக உருவாவது.|पूरे भारत में भरोसेमंद मंच बनना, जहाँ सही संपत्ति खोजना सरल, पारदर्शी और सुलभ हो।
Making every property search simpler and smarter.|ஒவ்வொரு சொத்துத் தேடலையும் எளிமையாகவும் புத்திசாலித்தனமாகவும் ஆக்குதல்.|हर संपत्ति खोज को आसान और समझदार बनाना।
Make property discovery easy|சொத்துத் தேடலை எளிதாக்குதல்|संपत्ति खोजना आसान बनाना
Connect buyers with sellers and owners|வாங்குவோரை விற்பவர்கள், உரிமையாளர்களுடன் இணைத்தல்|खरीदारों को विक्रेताओं और मालिकों से जोड़ना
Offer diverse property categories|பலவகைச் சொத்துப் பிரிவுகளை வழங்குதல்|विविध संपत्ति श्रेणियाँ देना
Help users explore across locations|பல இடங்களில் தேட உதவுதல்|अलग-अलग स्थानों में खोजने में मदद
Support builders and professionals|கட்டுநர்கள், தொழில்முறையாளர்களுக்கு ஆதரவு|बिल्डरों और पेशेवरों का सहयोग
Encourage transparent listings|வெளிப்படையான விளம்பரங்களை ஊக்குவித்தல்|पारदर्शी विज्ञापनों को बढ़ावा
Create a user-friendly marketplace|பயன்படுத்த எளிய சந்தையை உருவாக்குதல்|उपयोग में आसान बाज़ार बनाना
Property choices for different needs.|பல்வேறு தேவைகளுக்கான சொத்துத் தேர்வுகள்.|हर ज़रूरत के लिए संपत्ति के विकल्प।
Residential plots and land|குடியிருப்பு மனைகள், நிலம்|आवासीय प्लॉट और ज़मीन
Independent houses and villas|தனி வீடுகள், வில்லாக்கள்|स्वतंत्र मकान और विला
Apartments and flats|அடுக்குமாடி வீடுகள்|अपार्टमेंट और फ़्लैट
Commercial properties|வணிகச் சொத்துகள்|व्यावसायिक संपत्तियाँ
Agricultural land|விவசாய நிலம்|कृषि भूमि
Rental homes and commercial spaces|வாடகை வீடுகள், வணிக இடங்கள்|किराए के घर और व्यावसायिक स्थान
New residential projects|புதிய குடியிருப்புத் திட்டங்கள்|नई आवासीय परियोजनाएँ
A convenient way to explore real estate.|ரியல் எஸ்டேட்டைத் தேட வசதியான வழி.|रियल एस्टेट खोजने का सुविधाजनक तरीका।
Search by type and location|வகை, இடம் வாரியாகத் தேடல்|प्रकार और स्थान से खोजें
Explore photographs and details|படங்கள், விவரங்களைப் பாருங்கள்|फ़ोटो और विवरण देखें
Discover listings across locations|பல இடங்களின் பட்டியல்கள்|कई स्थानों की संपत्तियाँ
Connect with owners and advertisers|உரிமையாளர்கள், விளம்பரதாரர்களுடன் இணையுங்கள்|मालिकों और विज्ञापनदाताओं से जुड़ें
Submit property listings|சொத்து விவரங்களைச் சமர்ப்பிக்கவும்|अपनी संपत्ति दर्ज करें
Access property guides|சொத்து வழிகாட்டிகளைப் படியுங்கள்|संपत्ति गाइड पढ़ें
We encourage clear and accurate advertisements. Listing information and verification status should be presented honestly. Please review property documents independently and seek professional advice before any transaction.|தெளிவான, துல்லியமான விளம்பரங்களை ஊக்குவிக்கிறோம். விவரங்களும் சரிபார்ப்பு நிலையும் நேர்மையாகத் தரப்பட வேண்டும். பரிவர்த்தனைக்கு முன் ஆவணங்களை நீங்களே சரிபார்த்து, நிபுணர் ஆலோசனை பெறுங்கள்.|हम स्पष्ट और सटीक विज्ञापनों को बढ़ावा देते हैं। जानकारी और सत्यापन की स्थिति ईमानदारी से बताई जानी चाहिए। लेन-देन से पहले दस्तावेज़ खुद जाँचें और विशेषज्ञ की सलाह लें।
Find the Place|உங்கள் இல்லத்தைக்|वह जगह पाएँ
You Call Home.|கண்டறியுங்கள்.|जिसे घर कहें।
From your first plot to your family home, we help you choose with confidence.|முதல் மனை முதல் குடும்ப வீடு வரை, நம்பிக்கையுடன் தேர்வு செய்ய உதவுகிறோம்.|पहले प्लॉट से पारिवारिक घर तक, भरोसे से चुनने में हम मदद करते हैं।
Buy|வாங்க|खरीदें
Sell|விற்க|बेचें
Rent|வாடகை|किराया
Plots, homes and villas|மனை, வீடு, வில்லா|प्लॉट, घर और विला
List your property|சொத்தைப் பதிவிடுங்கள்|अपनी संपत्ति डालें
Homes and commercial spaces|வீடுகள், வணிக இடங்கள்|घर और व्यावसायिक स्थान
All types|அனைத்து வகை|सभी प्रकार
property|சொத்து|संपत्ति
properties|சொத்துகள்|संपत्तियाँ
found|கிடைத்தன|मिलीं
Call us|அழையுங்கள்|कॉल करें
WhatsApp|வாட்ஸ்அப்|व्हाट्सऐप
Send us a message|செய்தி அனுப்புங்கள்|संदेश भेजें
Property buying guide|சொத்து வாங்கும் வழிகாட்டி|संपत्ति खरीद गाइड
What to check before you buy in Tamil Nadu|தமிழ்நாட்டில் வாங்கும் முன் சரிபார்க்க வேண்டியவை|तमिलनाडु में खरीदने से पहले क्या जाँचें
Five steps to a safe purchase|பாதுகாப்பாக வாங்க ஐந்து படிகள்|सुरक्षित खरीद के पाँच कदम
Set your budget|பட்ஜெட்டைத் தீர்மானியுங்கள்|अपना बजट तय करें
Include stamp duty, registration charges, legal fees and fencing or interiors, not only the price.|விலை மட்டுமல்ல; முத்திரைத் தீர்வை, பதிவுக் கட்டணம், சட்டக் கட்டணம், வேலி அல்லது உள் அலங்காரச் செலவையும் சேர்க்கவும்.|सिर्फ़ कीमत नहीं; स्टाम्प ड्यूटी, रजिस्ट्रेशन, कानूनी फ़ीस और बाड़ या इंटीरियर का खर्च भी जोड़ें।
Visit the site|இடத்தை நேரில் பாருங்கள்|साइट पर जाएँ
Check road access, water, electricity, drainage and whether the land floods in the monsoon.|சாலை வசதி, தண்ணீர், மின்சாரம், வடிகால், மழைக்காலத்தில் வெள்ளம் தேங்குமா என்று பாருங்கள்.|सड़क, पानी, बिजली, निकासी और मानसून में जलभराव की जाँच करें।
Verify documents|ஆவணங்களைச் சரிபாருங்கள்|दस्तावेज़ जाँचें
Have a property lawyer check the title before you pay any advance.|முன்பணம் தரும் முன் சொத்து வழக்கறிஞரிடம் உரிமையைச் சரிபார்க்கவும்.|अग्रिम देने से पहले संपत्ति वकील से स्वामित्व जँचवाएँ।
Sign the sale agreement|விற்பனை ஒப்பந்தத்தில் கையெழுத்திடுங்கள்|बिक्री समझौते पर हस्ताक्षर करें
Put price, advance, timeline and refund terms in writing.|விலை, முன்பணம், காலக்கெடு, பணம் திரும்பும் விதிகளை எழுத்தில் பெறுங்கள்.|कीमत, अग्रिम, समय-सीमा और वापसी की शर्तें लिखित में रखें।
Register and transfer|பதிவு மற்றும் பெயர் மாற்றம்|रजिस्ट्री और नामांतरण
Register the sale deed at the Sub-Registrar office, then apply for patta transfer.|சார்-பதிவாளர் அலுவலகத்தில் கிரயப் பத்திரத்தைப் பதிவு செய்து, பட்டா மாற்றத்திற்கு விண்ணப்பிக்கவும்.|सब-रजिस्ट्रार कार्यालय में बिक्री विलेख दर्ज कराएँ, फिर पट्टा बदलने का आवेदन करें।
EMI calculator|EMI கணிப்பான்|EMI कैलकुलेटर
Loan amount (₹)|கடன் தொகை (₹)|ऋण राशि (₹)
Interest (% a year)|வட்டி (ஆண்டுக்கு %)|ब्याज (% सालाना)
Years|ஆண்டுகள்|वर्ष
Monthly EMI:|மாதத் தவணை:|मासिक EMI:
An estimate only. Your lender decides the actual rate and charges.|இது தோராய மதிப்பீடே. உண்மையான வட்டியையும் கட்டணத்தையும் கடன் வழங்குபவர் தீர்மானிப்பார்.|यह सिर्फ़ अनुमान है। असली दर और शुल्क ऋणदाता तय करता है।
Common questions|பொதுவான கேள்விகள்|सामान्य सवाल
What is a patta?|பட்டா என்றால் என்ன?|पट्टा क्या है?
A revenue record showing who holds the land, with survey number and extent. Check it against the sale deed.|நிலம் யாருடையது என்பதை சர்வே எண், பரப்புடன் காட்டும் வருவாய் ஆவணம். கிரயப் பத்திரத்துடன் ஒப்பிடுங்கள்.|सर्वे नंबर और क्षेत्रफल के साथ ज़मीन के धारक का राजस्व रिकॉर्ड। इसे बिक्री विलेख से मिलाएँ।
What is an Encumbrance Certificate (EC)?|வில்லங்கச் சான்றிதழ் (EC) என்றால் என்ன?|भार प्रमाणपत्र (EC) क्या है?
It lists registered transactions on a property, such as sales and mortgages, for a chosen period.|குறிப்பிட்ட காலத்தில் சொத்தில் பதிவான விற்பனை, அடமானம் போன்ற பரிவர்த்தனைகளைப் பட்டியலிடும்.|चुनी अवधि में संपत्ति पर दर्ज बिक्री, बंधक जैसे लेन-देन इसमें होते हैं।
What do DTCP and CMDA approval mean?|DTCP, CMDA அனுமதி என்றால் என்ன?|DTCP और CMDA मंज़ूरी क्या है?
They are planning approvals for layouts: CMDA for the Chennai Metropolitan Area and DTCP for most other parts of Tamil Nadu.|இவை மனைப்பிரிவு திட்ட அனுமதிகள்: சென்னைப் பெருநகரப் பகுதிக்கு CMDA, தமிழ்நாட்டின் பெரும்பாலான பிற பகுதிகளுக்கு DTCP.|ये लेआउट की योजना मंज़ूरी हैं: चेन्नई महानगर क्षेत्र के लिए CMDA, तमिलनाडु के अधिकांश अन्य हिस्सों के लिए DTCP।
When should I check TNRERA?|TNRERA-வை எப்போது பார்க்க வேண்டும்?|TNRERA कब जाँचें?
For new layouts and apartment projects, search the project on the TNRERA website to see its registration and details.|புதிய மனைப்பிரிவு, அடுக்குமாடித் திட்டங்களின் பதிவையும் விவரங்களையும் TNRERA இணையதளத்தில் தேடிப் பாருங்கள்.|नए लेआउट और अपार्टमेंट का पंजीकरण और विवरण TNRERA वेबसाइट पर देखें।
Can I get a home loan for a plot?|மனைக்கு வீட்டுக் கடன் கிடைக்குமா?|क्या प्लॉट के लिए होम लोन मिलता है?
Many lenders offer plot loans for approved layouts. Terms differ, so compare offers before you book.|அனுமதி பெற்ற மனைகளுக்குப் பல நிறுவனங்கள் கடன் தருகின்றன. விதிகள் வேறுபடும்; முன்பதிவுக்கு முன் ஒப்பிடுங்கள்.|कई ऋणदाता स्वीकृत लेआउट के प्लॉट पर ऋण देते हैं। शर्तें अलग होती हैं, बुकिंग से पहले तुलना करें।
Essential documents before buying land|நிலம் வாங்கும் முன் தேவையான ஆவணங்கள்|ज़मीन खरीदने से पहले ज़रूरी दस्तावेज़
Understanding DTCP approval|DTCP அனுமதியைப் புரிந்துகொள்வோம்|DTCP मंज़ूरी को समझें
Understanding RERA registration|RERA பதிவைப் புரிந்துகொள்வோம்|RERA पंजीकरण को समझें
Patta and Chitta information|பட்டா, சிட்டா தகவல்கள்|पट्टा और चिट्टा की जानकारी
Property registration process|சொத்துப் பதிவு நடைமுறை|संपत्ति रजिस्ट्री की प्रक्रिया
Home loan guidance|வீட்டுக் கடன் வழிகாட்டுதல்|होम लोन मार्गदर्शन
Real-estate investment tips|ரியல் எஸ்டேட் முதலீட்டுக் குறிப்புகள்|रियल एस्टेट निवेश के सुझाव
What is Naam Mugavari?|நம் முகவரி என்றால் என்ன?|Naam Mugavari क्या है?
An online platform for discovering, buying, selling and renting properties.|சொத்துகளைக் கண்டறிய, வாங்க, விற்க, வாடகைக்கு எடுக்க உதவும் இணையதளம்.|संपत्ति खोजने, खरीदने, बेचने और किराए पर लेने का ऑनलाइन मंच।
Can I post my property?|என் சொத்தைப் பதிவிடலாமா?|क्या मैं अपनी संपत्ति डाल सकता हूँ?
Yes. Contact us with your property details to submit an advertisement.|ஆம். விளம்பரம் செய்ய உங்கள் சொத்து விவரங்களுடன் எங்களைத் தொடர்பு கொள்ளுங்கள்.|हाँ। विज्ञापन के लिए संपत्ति के विवरण के साथ हमसे संपर्क करें।
What types of properties can I find?|என்னென்ன வகைச் சொத்துகள் கிடைக்கும்?|किस तरह की संपत्तियाँ मिलती हैं?
Plots, houses, apartments, villas and commercial properties.|மனைகள், வீடுகள், அடுக்குமாடிகள், வில்லாக்கள், வணிகச் சொத்துகள்.|प्लॉट, मकान, अपार्टमेंट, विला और व्यावसायिक संपत्तियाँ।
Can builders advertise their projects?|கட்டுநர்கள் தங்கள் திட்டங்களை விளம்பரப்படுத்தலாமா?|क्या बिल्डर अपनी परियोजनाओं का विज्ञापन कर सकते हैं?
Yes. Builders and developers can enquire about advertising.|ஆம். கட்டுநர்களும் டெவலப்பர்களும் விளம்பரம் பற்றி விசாரிக்கலாம்.|हाँ। बिल्डर और डेवलपर विज्ञापन के बारे में पूछताछ कर सकते हैं।
How can I contact a property owner?|சொத்து உரிமையாளரை எப்படித் தொடர்பு கொள்வது?|संपत्ति के मालिक से कैसे संपर्क करें?
Use the contact options on each property listing.|ஒவ்வொரு சொத்துப் பக்கத்திலும் உள்ள தொடர்பு வசதியைப் பயன்படுத்துங்கள்.|हर संपत्ति के पेज पर दिए संपर्क विकल्प का उपयोग करें।
Build Your Future|உங்கள் எதிர்காலத்தைக் கட்டுங்கள்|अपना भविष्य बनाएँ
Live in Luxury|சொகுசாக வாழுங்கள்|शान से रहें
Modern Living, Better Life|நவீன வாழ்க்கை, சிறந்த வாழ்வு|आधुनिक जीवन, बेहतर जीवन
Comfortable Family Homes|வசதியான குடும்ப வீடுகள்|आरामदायक पारिवारिक घर
Space for Your Business|உங்கள் தொழிலுக்கான இடம்|आपके व्यापार के लिए जगह
Easy listing with photographs, location, pricing and enquiries.|படங்கள், இடம், விலை, விசாரணைகளுடன் எளிதாகப் பதிவிடலாம்.|फ़ोटो, स्थान, कीमत और पूछताछ के साथ आसान लिस्टिंग।
About Naam Mugavari|நம் முகவரி பற்றி|Naam Mugavari के बारे में
An online real-estate marketplace connecting buyers, sellers, owners, tenants, builders and professionals.|வாங்குவோர், விற்போர், உரிமையாளர்கள், வாடகைதாரர்கள், கட்டுநர்கள், தொழில்முறையாளர்களை இணைக்கும் ஆன்லைன் ரியல் எஸ்டேட் சந்தை.|खरीदार, विक्रेता, मालिक, किराएदार, बिल्डर और पेशेवरों को जोड़ने वाला ऑनलाइन रियल एस्टेट बाज़ार।
Loading properties...|சொத்துகள் ஏற்றப்படுகின்றன...|संपत्तियाँ लोड हो रही हैं...
No properties listed yet. Please check back soon.|இன்னும் சொத்துகள் பதிவிடப்படவில்லை. விரைவில் பாருங்கள்.|अभी कोई संपत्ति नहीं है। जल्द फिर देखें।
Enquiry saved. Press Send in WhatsApp to message us.|விசாரணை சேமிக்கப்பட்டது. எங்களுக்கு அனுப்ப வாட்ஸ்அப்பில் Send அழுத்துங்கள்.|पूछताछ सहेज ली गई। हमें भेजने के लिए WhatsApp में Send दबाएँ।
Open WhatsApp|வாட்ஸ்அப்பைத் திற|WhatsApp खोलें
Trichy|திருச்சி|त्रिची
Thanjavur|தஞ்சாவூர்|तंजावुर
Vellore|வேலூர்|वेल्लोर
Tiruppur|திருப்பூர்|तिरुप्पूर
Theni|தேனி|तेनी
Karur|கரூர்|करूर
Namakkal|நாமக்கல்|नमक्कल
Hosur|ஓசூர்|होसूर
Nagercoil|நாகர்கோவில்|नागरकोइल
Virudhunagar|விருதுநகர்|विरुधुनगर
`;
const dict = {};
ROWS.trim().split('\n').forEach((row) => {
  const [en, ta, hi] = row.split('|');
  dict[en] = { ta, hi };
});
let lang = 'en';
try { lang = localStorage.getItem('lang') || 'en'; } catch (e) { /* storage blocked */ }
const seen = new WeakMap();

// titles and descriptions that the admin typed in Tamil and Hindi
const typed = {};
export function learn(data) {
  [].concat(data).forEach((p) => {
    ['title', 'description'].forEach((k) => {
      if (p && p[k]) typed[p[k].trim()] = { ta: p[`${k}Ta`], hi: p[`${k}Hi`] };
    });
  });
  return data;
}

// places typed in the admin panel may be in any letter case, such as "madurai" or "Vilangudi, MADURAI"
const CITIES = ['Chennai', 'Madurai', 'Salem', 'Coimbatore', 'Tiruchirappalli', 'Trichy', 'Dindigul', 'Tirunelveli', 'Erode',
  'Thanjavur', 'Vellore', 'Tiruppur', 'Theni', 'Karur', 'Namakkal', 'Hosur', 'Nagercoil', 'Virudhunagar'];
function city(part) {
  const name = CITIES.find((c) => c.toLowerCase() === part.trim().toLowerCase());
  return name && lang !== 'en' ? part.replace(part.trim(), dict[name][lang]) : part;
}

function convert(node, key, value, write) {
  const rec = seen.get(node) || {};
  const old = rec[key];
  const source = old && old.shown === value ? old.source : value;
  const text = source.trim();
  const found = (dict[text] || typed[text] || {})[lang];
  // full addresses (with numbers) are left as written
  const place = /\d/.test(source) ? source : source.split(',').map(city).join(',');
  const shown = found ? source.replace(text, found) : place;
  rec[key] = { source, shown };
  seen.set(node, rec);
  if (shown !== value) write(shown);
}

// the ready-filled enquiry message, changed only while the visitor has not edited it
const messages = {
  en: (n) => `I am interested in "${n}".`,
  ta: (n) => `"${n}" சொத்தை வாங்க எனக்கு விருப்பம் உள்ளது.`,
  hi: (n) => `मुझे "${n}" में रुचि है।`,
};
const patterns = [/^I am interested in "(.*)"\.$/, /^"(.*)" சொத்தை வாங்க எனக்கு விருப்பம் உள்ளது\.$/, /^मुझे "(.*)" में रुचि है।$/];

function fillMessage(box) {
  const match = patterns.map((p) => box.value.match(p)).find(Boolean);
  if (!match) return;
  const text = messages[lang](match[1]);
  if (box.value === text) return;
  // set it the way typing would, so React sends the same text to WhatsApp
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(box, text);
  box.dispatchEvent(new Event('input', { bubbles: true }));
}

function walk(node) {
  if (node.nodeType === 3) {
    convert(node, 'text', node.nodeValue, (v) => { node.nodeValue = v; });
    return;
  }
  if (node.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(node.tagName) || node.id === 'lang-switch') return;
  // keep the English value of options, so search and filters still work
  if (node.tagName === 'OPTION' && !node.hasAttribute('value')) node.setAttribute('value', node.textContent);
  ['placeholder', 'aria-label'].forEach((a) => {
    if (node.hasAttribute(a)) convert(node, a, node.getAttribute(a), (v) => node.setAttribute(a, v));
  });
  if (node.tagName === 'TEXTAREA') fillMessage(node);
  else node.childNodes.forEach(walk);
}

const select = document.createElement('select');
select.id = 'lang-switch';
select.setAttribute('aria-label', 'Language');
select.style.cssText = 'position:fixed;right:14px;top:17px;z-index:90;height:38px;padding:0 8px;border-radius:30px;border:2px solid #c8962e;background:#0b2a5b;color:#fff;font-size:15px;cursor:pointer';
[['en', 'English'], ['ta', 'தமிழ்'], ['hi', 'हिन्दी']].forEach(([v, label]) => select.add(new Option(label, v)));
select.value = lang;
select.onchange = () => {
  lang = select.value;
  try { localStorage.setItem('lang', lang); } catch (e) { /* storage blocked */ }
  document.documentElement.lang = lang;
  walk(document.body);
};
document.documentElement.lang = lang;
document.body.appendChild(select);
// leave room in the top bar so the button does not cover the menu
const room = document.createElement('style');
room.textContent = '.navbar .nav-inner { padding-right: 136px !important; }';
document.head.appendChild(room);
new MutationObserver((list) => list.forEach((m) => (m.type === 'childList' ? m.addedNodes.forEach(walk) : walk(m.target))))
  .observe(document.body, { subtree: true, childList: true, characterData: true });
walk(document.body);

// on small screens the button sits inside the slide menu, otherwise in the top bar
const barStyle = select.style.cssText;
const menuStyle = barStyle + ';position:static;width:100%;height:46px;flex-shrink:0;margin-bottom:10px';
let inMenu = false;
function place() {
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.nav-links');
  const small = !!(menu && burger && getComputedStyle(burger).display !== 'none');
  const target = small ? menu : document.body;
  if (select.parentNode !== target) target.prepend(select);
  if (small !== inMenu) {
    inMenu = small;
    select.style.cssText = small ? menuStyle : barStyle;
  }
  room.disabled = small;
}
new MutationObserver(place).observe(document.body, { subtree: true, childList: true });
window.addEventListener('resize', place);
place();

// Tamil and Hindi words are longer and taller than English, so adjust small screens
const fit = document.createElement('style');
fit.textContent = `@media (max-width: 900px) {
  html:not([lang="en"]) body { overflow-wrap: break-word; }
  html:not([lang="en"]) h1 { font-size: clamp(22px, 7vw, 32px) !important; line-height: 1.4 !important; }
  html:not([lang="en"]) h2 { font-size: 21px !important; line-height: 1.4 !important; }
  html:not([lang="en"]) h3 { font-size: 18px !important; line-height: 1.4; }
  html:not([lang="en"]) p { line-height: 1.7; }
  html:not([lang="en"]) .btn { white-space: normal; height: auto; max-width: 100%; justify-content: center; text-align: center; line-height: 1.5; font-size: 14px; }
  html:not([lang="en"]) .nav-links a { font-size: 15px; line-height: 1.5; }
  html:not([lang="en"]) input, html:not([lang="en"]) select { max-width: 100%; min-width: 0; }
}`;
document.head.appendChild(fit);