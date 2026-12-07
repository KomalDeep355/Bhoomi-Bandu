(() => {
  const strings = {
    hi: {
      "Home": "होम",
      "Crop & Claims": "फसल और दावा",
      "Loans & Ledger": "ऋण और खाता",
      "Documents & Evidence": "दस्तावेज़ और प्रमाण",
      "Case & Approvals": "मामला और अनुमोदन",
      "Namaste 🙏": "नमस्ते 🙏",
      "Welcome to your Krishi Saathi": "आपके कृषि साथी में स्वागत है",
      "Take one step at a time. Your records stay in this app.": "एक-एक कदम आगे बढ़ें। आपके रिकॉर्ड इसी ऐप में रहते हैं।",
      "🌿 खेती · सहायता": "🌿 भाषा",
      "Ask Bhoomi": "भूमि से पूछें",
      "Your trusted farming companion": "आपका भरोसेमंद कृषि साथी",
      "Har khet ki baat,": "हर खेत की बात,",
      "ab aasaan.": "अब आसान।",
      "Crop concerns, loan notices, khata records and important papers—all together, in one friendly place.": "फसल की समस्या, ऋण नोटिस, खाते और ज़रूरी कागज़—सब एक ही आसान जगह पर।",
      "🌾 Fasal ki madad": "🌾 फसल सहायता",
      "What would you like help with?": "आपको किस काम में मदद चाहिए?",
      "Choose a task. You can come back whenever you need.": "कोई काम चुनें। ज़रूरत पड़ने पर फिर लौटें।",
      "Crop loss & claim": "फसल नुकसान और दावा",
      "Check dates, land details and claim documents.": "तारीखें, ज़मीन की जानकारी और दावे के दस्तावेज़ जाँचें।",
      "Loan notice or call": "ऋण नोटिस या कॉल",
      "Review a recovery message and understand concerns.": "वसूली संदेश की समीक्षा करें और चिंता के कारण समझें।",
      "My khata / payments": "मेरा खाता / भुगतान",
      "Compare dues, payments and bank entries.": "बकाया, भुगतान और बैंक प्रविष्टियों का मिलान करें।",
      "Read my documents": "मेरे दस्तावेज़ पढ़ें",
      "Upload a notice or policy and find the relevant lines.": "नोटिस या पॉलिसी जोड़ें और संबंधित पंक्तियाँ खोजें।",
      "Understand a message": "संदेश समझें",
      "Pull dates, amounts, crop and names from a message.": "संदेश से तारीख, रकम, फसल और नाम निकालें।",
      "Review my case": "मेरा मामला देखें",
      "See checks, approvals and the audit record.": "जाँच, अनुमोदन और गतिविधि रिकॉर्ड देखें।",
      "Bhoomi Bandhu supports your preparation and record-keeping. It does not replace an official authority, insurer, bank or legal adviser.": "भूमि बंधु तैयारी और रिकॉर्ड रखने में मदद करता है। यह सरकारी संस्था, बीमा कंपनी, बैंक या कानूनी सलाहकार का विकल्प नहीं है।",
      "Crop & Claims": "फसल और दावा",
      "Keep crop-related checks and field observations together. Use your own details or load a sample to explore.": "फसल की जाँच और खेत की जानकारी एक जगह रखें। अपनी जानकारी भरें या नमूना देखें।",
      "🌾 Crop claim check": "🌾 फसल दावा जाँच",
      "🛰️ Field health": "🛰️ खेत की स्थिति",
      "Crop claim check": "फसल दावा जाँच",
      "Describe the crop loss and dates. The app checks the details you provide and flags missing information.": "फसल नुकसान और तारीखें बताएँ। ऐप दी गई जानकारी जाँचेगा और कमी बताएगा।",
      "What happened?": "क्या हुआ?",
      "For example: hail damaged my wheat crop…": "उदाहरण: ओलों से मेरी गेहूँ की फसल खराब हुई…",
      "Date of loss (YYYY-MM-DD)": "नुकसान की तारीख (YYYY-MM-DD)",
      "Date reported": "रिपोर्ट की तारीख",
      "Land / village / crop details": "ज़मीन / गाँव / फसल की जानकारी",
      "Village, parcel hint, crop": "गाँव, खेत का संकेत, फसल",
      "Check details": "जानकारी जाँचें",
      "Load sample": "नमूना भरें",
      "Field health comparison": "खेत की स्थिति की तुलना",
      "Enter NDVI values if you already have them. This is only a greenness consistency signal—not proof of crop loss or a live satellite reading.": "यदि NDVI मान उपलब्ध हों तो भरें। यह केवल हरियाली का संकेत है—फसल नुकसान का प्रमाण या लाइव सैटेलाइट रीडिंग नहीं।",
      "NDVI before": "पहले का NDVI",
      "NDVI after": "बाद का NDVI",
      "Compare values": "मानों की तुलना करें",
      "Enter valid NDVI values between 0 and 1.": "0 से 1 के बीच सही NDVI मान भरें।",
      "Change:": "बदलाव:",
      "The drop may be consistent with stress or damage. Use only as supporting context.": "यह गिरावट तनाव या नुकसान का संकेत हो सकती है। इसे केवल सहायक जानकारी मानें।",
      "No strong drop in these entered values. Do not use this alone to assess crop loss.": "दिए गए मानों में बड़ी गिरावट नहीं है। केवल इसके आधार पर नुकसान का आकलन न करें।",
      "These values were entered manually. Bhoomi Bandhu has not fetched satellite imagery.": "ये मान हाथ से भरे गए हैं। भूमि बंधु ने सैटेलाइट चित्र नहीं लिए हैं।",
      "Loans & Ledger": "ऋण और खाता",
      "Review recovery communication and keep a clearer picture of dues and payments.": "वसूली संदेश की समीक्षा करें और बकाया व भुगतान समझें।",
      "🛡️ Loan notice check": "🛡️ ऋण नोटिस जाँच",
      "📒 Khata & bank match": "📒 खाते और बैंक का मिलान",
      "Loan notice & recovery call": "ऋण नोटिस और वसूली कॉल",
      "Paste a notice or call summary. This check highlights wording and timing concerns; it cannot decide legal rights.": "नोटिस या कॉल का सार यहाँ डालें। यह भाषा और समय से जुड़ी चिंताएँ दिखाता है, कानूनी अधिकार तय नहीं करता।",
      "Notice or call text": "नोटिस या कॉल का संदेश",
      "Paste the message here…": "संदेश यहाँ डालें…",
      "Contact time (HH:MM, if known)": "संपर्क का समय (HH:MM, यदि पता हो)",
      "Review notice": "नोटिस की समीक्षा करें",
      "Khata & bank entries": "खाता और बैंक प्रविष्टियाँ",
      "Compare your written khata with bank entries. Check names and amounts before acting.": "लिखित खाते का बैंक प्रविष्टियों से मिलान करें। कार्रवाई से पहले नाम और रकम जाँचें।",
      "Khata lines": "खाते की पंक्तियाँ",
      "Name, amount, due or paid…": "नाम, रकम, बकाया या भुगतान…",
      "Bank entries": "बैंक प्रविष्टियाँ",
      "Date, name, amount…": "तारीख, नाम, रकम…",
      "Compare entries": "प्रविष्टियों का मिलान करें",
      "Documents & Evidence": "दस्तावेज़ और प्रमाण",
      "Bring your papers and everyday messages into one place, then find the details you need.": "अपने कागज़ और रोज़मर्रा के संदेश एक जगह रखें और ज़रूरी जानकारी खोजें।",
      "📄 Upload & search": "📄 जोड़ें और खोजें",
      "🧾 Read a message": "🧾 संदेश पढ़ें",
      "Upload & find evidence": "दस्तावेज़ जोड़ें और प्रमाण खोजें",
      "Upload a policy, bank file or notice, then ask a question. Supported types depend on your server configuration.": "पॉलिसी, बैंक फ़ाइल या नोटिस चुनें। पहले निकाला गया पाठ देखें, फिर पुष्टि करके सेव करें।",
      "Upload documents": "दस्तावेज़ सेव करें",
      "Loading your uploaded documents…": "दस्तावेज़ लोड हो रहे हैं…",
      "What would you like to find?": "आप क्या खोजना चाहते हैं?",
      "e.g. What deadline is mentioned in my notice?": "उदाहरण: मेरे नोटिस में कौन-सी अंतिम तारीख है?",
      "Find evidence": "प्रमाण खोजें",
      "Make sense of a message": "संदेश का अर्थ समझें",
      "Paste a WhatsApp-style note. The app attempts to extract amounts, dates, crops and names for you to review.": "WhatsApp जैसा संदेश डालें। सेव करने से पहले निकाली गई रकम, तारीख, फसल और नाम की समीक्षा करें।",
      "Message or note": "संदेश या नोट",
      "Paste your message…": "अपना संदेश डालें…",
      "Extract details": "जानकारी निकालें",
      "Case & Approvals": "मामला और अनुमोदन",
      "See what was checked, what is waiting for your approval and what was recorded.": "देखें क्या जाँचा गया, किसकी मंज़ूरी बाकी है और क्या दर्ज हुआ।",
      "📋 Approvals": "📋 अनुमोदन",
      "🧭 Audit history": "🧭 गतिविधि इतिहास",
      "⚙️ System status": "⚙️ सिस्टम स्थिति",
      "Approval queue": "अनुमोदन सूची",
      "Review items before mock submission. This demo does not submit to a government or insurer portal.": "डेमो में भेजने से पहले जाँचें। यह सरकारी या बीमा पोर्टल पर कुछ जमा नहीं करता।",
      "No queued actions yet. Run a check first.": "अभी कोई कार्रवाई सूची में नहीं है। पहले जाँच चलाएँ।",
      "Approve demo action": "डेमो कार्रवाई मंज़ूर करें",
      "Audit history": "गतिविधि इतिहास",
      "A readable history of actions recorded by the app.": "ऐप में दर्ज कार्रवाइयों का इतिहास।",
      "No audit events recorded yet.": "अभी कोई गतिविधि दर्ज नहीं है।",
      "System status": "सिस्टम स्थिति",
      "Check which matching engine is reported by the application.": "ऐप में उपयोग हो रहे मिलान इंजन की स्थिति देखें।",
      "Search engine status": "खोज इंजन स्थिति",
      "Document names in state": "दर्ज दस्तावेज़",
      "Queued actions": "सूचीबद्ध कार्रवाइयाँ",
      "Fallback matching can keep basic features available. Do not describe a feature as SIE-powered unless its request path has been tested.": "वैकल्पिक मिलान से बुनियादी सुविधाएँ चलती हैं। जाँच के बिना किसी सुविधा को SIE-संचालित न कहें।",
      "How to use Bhoomi Bandhu": "भूमि बंधु का उपयोग कैसे करें",
      "A simple guide to getting started.": "शुरू करने के लिए एक आसान मार्गदर्शिका।",
      "Choose a section": "एक अनुभाग चुनें",
      "from the left menu (or bottom menu on mobile).": "(मोबाइल पर नीचे दिए मेनू से)।",
      "Pick a small task": "एक काम चुनें",
      "inside that section, such as crop claim or loan notice.": "जैसे फसल दावा या ऋण नोटिस।",
      "Enter your information": "अपनी जानकारी भरें",
      "or press “Load sample” to try a demo.": "या डेमो देखने के लिए “नमूना भरें” दबाएँ।",
      "Read the result carefully.": "नतीजे को ध्यान से पढ़ें।",
      "If it says HOLD or UNKNOWN, check the missing details.": "यदि HOLD या UNKNOWN दिखे, तो छूटी हुई जानकारी जाँचें।",
      "Ask Bhoomi": "भूमि से पूछें",
      "using the green button at the top if you need help understanding the next step.": "अगला कदम समझने के लिए ऊपर दिया बटन दबाएँ।",
      "Your app's sample cases are illustrative. Never treat a sample result as an official decision.": "ऐप के नमूने केवल उदाहरण हैं। नमूने के नतीजे को आधिकारिक निर्णय न मानें।",
      "Got it": "समझ गया",
      "Ask Bhoomi": "भूमि से पूछें",
      "Your friendly farming helper · Hindi or English": "आपका खेती साथी · हिंदी या अंग्रेज़ी",
      "Namaste! Tell me what happened, or ask about a document you've uploaded.": "नमस्ते! बताइए क्या हुआ, या अपलोड किए दस्तावेज़ के बारे में पूछें।",
      "Type your question…": "अपना सवाल लिखें…",
      "Send": "भेजें",
      "Voice input is available in supported Chrome or Edge browsers.": "आवाज़ से लिखना समर्थित Chrome या Edge ब्राउज़र में उपलब्ध है।",
      "Bhoomi is checking…": "भूमि जाँच रहा है…",
      "I could not reach the helper just now. Please try again.": "अभी सहायक से संपर्क नहीं हो पाया। कृपया फिर कोशिश करें।",
      "Checking your information…": "आपकी जानकारी जाँची जा रही है…",
      "This is an assistance/checking result—not an official approval or legal determination.": "यह केवल सहायता-जाँच का नतीजा है—आधिकारिक मंज़ूरी या कानूनी निर्णय नहीं।",
      "Case status: READY": "मामले की स्थिति: तैयार",
      "Case status: HOLD": "मामले की स्थिति: रोकें",
      "Case status: ASK": "मामले की स्थिति: पुष्टि ज़रूरी",
      "READY": "तैयार",
      "HOLD": "रोकें",
      "ASK": "पुष्टि ज़रूरी",
      "VERIFIED": "सत्यापित",
      "LIKELY": "संभावित",
      "CONFLICT": "विरोध",
      "UNKNOWN": "अज्ञात",
      "pending approval": "मंज़ूरी लंबित",
      "This file has not been saved.": "यह फ़ाइल अभी सेव नहीं हुई है।",
      "Preview extracted text": "निकाला गया पाठ देखें",
      "Confirm and save": "पुष्टि करके सेव करें",
      "Choose your preferred language": "अपनी पसंदीदा भाषा चुनें",
      "The interface and app guidance will use this language. Quoted document text stays in its original language.": "ऐप का इंटरफ़ेस और मार्गदर्शन इस भाषा में दिखेगा। दस्तावेज़ के उद्धरण मूल भाषा में रहेंगे।",
      "Continue": "आगे बढ़ें",
      "Language": "भाषा",
      "Start in English": "अंग्रेज़ी में शुरू करें",
      "In this session: ": "इस सत्र में: ",
      "No documents uploaded yet.": "अभी कोई दस्तावेज़ अपलोड नहीं है।",
      "Could not load document list.": "दस्तावेज़ सूची लोड नहीं हो सकी।",
      "Choose at least one file first.": "पहले कम-से-कम एक फ़ाइल चुनें।",
      "Uploading…": "अपलोड हो रहा है…",
      "Upload completed.": "अपलोड पूरा हुआ।",
      "Searching uploaded evidence…": "अपलोड किए प्रमाण खोजे जा रहे हैं…",
      "No matching evidence found. Upload a document or try a different question.": "कोई मिलता-जुलता प्रमाण नहीं मिला। दस्तावेज़ जोड़ें या दूसरा सवाल पूछें।",
      "Could not extract details: ": "जानकारी नहीं निकाली जा सकी: ",
      "Please verify every extracted name, date and amount before using it.": "इस्तेमाल से पहले निकाले गए हर नाम, तारीख और रकम की पुष्टि करें।",
      "Reading message…": "संदेश पढ़ा जा रहा है…",
      "Searching uploaded evidence…": "अपलोड किए प्रमाण खोजे जा रहे हैं…",
      "Could not load queue: ": "अनुमोदन सूची लोड नहीं हो सकी: ",
      "Could not complete this check. Please review your entries and try again. ": "जाँच पूरी नहीं हो सकी। जानकारी जाँचकर फिर कोशिश करें। ",
      "Request timed out. Check the server connection and try again.": "अनुरोध का समय समाप्त हुआ। सर्वर कनेक्शन जाँचकर फिर कोशिश करें।",
      "Choose an output language": "नतीजे की भाषा चुनें",
      "Land parcel": "खेत का विवरण",
      "Intimation window": "सूचना की समय-सीमा",
      "Documents": "दस्तावेज़",
      "Loss date": "नुकसान की तारीख",
      "Contact time": "संपर्क का समय",
      "Language": "भाषा",
      "Recovery contact": "वसूली संपर्क",
      "Calamity relief": "आपदा राहत",
      "reported in time": "समय पर सूचना दी गई",
      "reported after the window; do not file, escalate to caseworker": "समय-सीमा के बाद सूचना दी गई; दावा जमा न करें, केसकर्मी से बात करें",
      "no date in the report": "रिपोर्ट में तारीख नहीं है",
      "complete": "पूरा",
      "checked against uploaded file names": "अपलोड की गई फ़ाइलों के नाम से जाँचा गया",
      "outside the permitted calling hours": "अनुमत कॉल समय के बाहर",
      "threatening or shaming wording": "धमकी या बदनाम करने वाली भाषा",
      "lawful reminder": "नियमों के अनुरूप रिमाइंडर",
      "no rule broken; agent will not file a complaint": "कोई नियम उल्लंघन नहीं; शिकायत दर्ज नहीं की जाएगी",
      "no party matches; ask the farmer": "कोई व्यापारी मेल नहीं खाता; किसान से पुष्टि करें",
      "ledger and bank agree": "खाता और बैंक मेल खाते हैं",
      "Engine:": "इंजन:",
      "fallback matching (SIE not reachable)": "वैकल्पिक मिलान (SIE उपलब्ध नहीं)",
      "Here is what your documents say, with the exact lines.": "आपके दस्तावेज़ों की संबंधित पंक्तियाँ यहाँ हैं।",
      "Open Crop claim and tell me what happened; I check the parcel, the window and the documents.": "फसल दावा खोलें और घटना बताएँ; मैं खेत, समय-सीमा और दस्तावेज़ जाँचूँगा।",
      "Open Loan shield and paste the notice or call text; I check conduct rules and relief.": "ऋण सहायता खोलें और नोटिस या कॉल का संदेश डालें; मैं आचरण नियम और राहत जाँचूँगा।",
      "Open Udhaar ledger with the khata lines and bank entries; I flag what does not add up.": "खाता और बैंक प्रविष्टियाँ खोलें; मैं बेमेल रकम बताऊँगा।",
      "Tell me the problem in your own words (crop loss, loan call, or dealer balance) and upload any policy or notice.": "अपनी समस्या अपने शब्दों में बताएँ—फसल नुकसान, ऋण कॉल या व्यापारी का बकाया—और पॉलिसी या नोटिस जोड़ें।",
    },
    pa: {
      "Home": "ਮੁੱਖ ਪੰਨਾ",
      "Crop & Claims": "ਫ਼ਸਲ ਅਤੇ ਦਾਅਵਾ",
      "Loans & Ledger": "ਕਰਜ਼ਾ ਅਤੇ ਖਾਤਾ",
      "Documents & Evidence": "ਦਸਤਾਵੇਜ਼ ਅਤੇ ਸਬੂਤ",
      "Case & Approvals": "ਕੇਸ ਅਤੇ ਮਨਜ਼ੂਰੀਆਂ",
      "Namaste 🙏": "ਸਤ ਸ੍ਰੀ ਅਕਾਲ 🙏",
      "Welcome to your Krishi Saathi": "ਤੁਹਾਡੇ ਖੇਤੀ ਸਾਥੀ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ",
      "Take one step at a time. Your records stay in this app.": "ਇੱਕ-ਇੱਕ ਕਦਮ ਚੁੱਕੋ। ਤੁਹਾਡੇ ਰਿਕਾਰਡ ਇਸ ਐਪ ਵਿੱਚ ਹੀ ਰਹਿੰਦੇ ਹਨ।",
      "🌿 खेती · सहायता": "🌿 ਭਾਸ਼ਾ",
      "Ask Bhoomi": "ਭੂਮੀ ਨੂੰ ਪੁੱਛੋ",
      "Your trusted farming companion": "ਤੁਹਾਡਾ ਭਰੋਸੇਯੋਗ ਖੇਤੀ ਸਾਥੀ",
      "Har khet ki baat,": "ਹਰ ਖੇਤ ਦੀ ਗੱਲ,",
      "ab aasaan.": "ਹੁਣ ਆਸਾਨ।",
      "Crop concerns, loan notices, khata records and important papers—all together, in one friendly place.": "ਫ਼ਸਲ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ, ਕਰਜ਼ੇ ਦੇ ਨੋਟਿਸ, ਖਾਤੇ ਅਤੇ ਜ਼ਰੂਰੀ ਕਾਗਜ਼—ਸਭ ਇੱਕ ਸੌਖੀ ਥਾਂ ਤੇ।",
      "🌾 Fasal ki madad": "🌾 ਫ਼ਸਲ ਦੀ ਮਦਦ",
      "What would you like help with?": "ਤੁਹਾਨੂੰ ਕਿਸ ਕੰਮ ਵਿੱਚ ਮਦਦ ਚਾਹੀਦੀ ਹੈ?",
      "Choose a task. You can come back whenever you need.": "ਕੋਈ ਕੰਮ ਚੁਣੋ। ਲੋੜ ਪੈਣ ਤੇ ਮੁੜ ਆਓ।",
      "Crop loss & claim": "ਫ਼ਸਲ ਦਾ ਨੁਕਸਾਨ ਅਤੇ ਦਾਅਵਾ",
      "Check dates, land details and claim documents.": "ਤਾਰੀਖਾਂ, ਜ਼ਮੀਨ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਦਾਅਵੇ ਦੇ ਕਾਗਜ਼ ਜਾਂਚੋ।",
      "Loan notice or call": "ਕਰਜ਼ੇ ਦਾ ਨੋਟਿਸ ਜਾਂ ਕਾਲ",
      "Review a recovery message and understand concerns.": "ਵਸੂਲੀ ਸੁਨੇਹੇ ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਚਿੰਤਾਵਾਂ ਸਮਝੋ।",
      "My khata / payments": "ਮੇਰਾ ਖਾਤਾ / ਭੁਗਤਾਨ",
      "Compare dues, payments and bank entries.": "ਬਕਾਇਆ, ਭੁਗਤਾਨ ਅਤੇ ਬੈਂਕ ਐਂਟਰੀਆਂ ਮਿਲਾਓ।",
      "Read my documents": "ਮੇਰੇ ਦਸਤਾਵੇਜ਼ ਪੜ੍ਹੋ",
      "Upload a notice or policy and find the relevant lines.": "ਨੋਟਿਸ ਜਾਂ ਪਾਲਿਸੀ ਜੋੜੋ ਅਤੇ ਲੋੜੀਂਦੀਆਂ ਲਾਈਨਾਂ ਲੱਭੋ।",
      "Understand a message": "ਸੁਨੇਹਾ ਸਮਝੋ",
      "Pull dates, amounts, crop and names from a message.": "ਸੁਨੇਹੇ ਵਿੱਚੋਂ ਤਾਰੀਖਾਂ, ਰਕਮ, ਫ਼ਸਲ ਅਤੇ ਨਾਮ ਕੱਢੋ।",
      "Review my case": "ਮੇਰਾ ਕੇਸ ਵੇਖੋ",
      "See checks, approvals and the audit record.": "ਜਾਂਚਾਂ, ਮਨਜ਼ੂਰੀਆਂ ਅਤੇ ਕਾਰਵਾਈ ਦਾ ਰਿਕਾਰਡ ਵੇਖੋ।",
      "Bhoomi Bandhu supports your preparation and record-keeping. It does not replace an official authority, insurer, bank or legal adviser.": "ਭੂਮੀ ਬੰਧੂ ਤਿਆਰੀ ਅਤੇ ਰਿਕਾਰਡ ਰੱਖਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ। ਇਹ ਸਰਕਾਰੀ ਅਥਾਰਟੀ, ਬੀਮਾ ਕੰਪਨੀ, ਬੈਂਕ ਜਾਂ ਕਾਨੂੰਨੀ ਸਲਾਹਕਾਰ ਦੀ ਥਾਂ ਨਹੀਂ ਲੈਂਦਾ।",
      "Keep crop-related checks and field observations together. Use your own details or load a sample to explore.": "ਫ਼ਸਲ ਦੀਆਂ ਜਾਂਚਾਂ ਅਤੇ ਖੇਤ ਦੀ ਜਾਣਕਾਰੀ ਇਕੱਠੀ ਰੱਖੋ। ਆਪਣੀ ਜਾਣਕਾਰੀ ਭਰੋ ਜਾਂ ਨਮੂਨਾ ਵੇਖੋ।",
      "🌾 Crop claim check": "🌾 ਫ਼ਸਲ ਦਾਅਵਾ ਜਾਂਚ",
      "🛰️ Field health": "🛰️ ਖੇਤ ਦੀ ਹਾਲਤ",
      "Crop claim check": "ਫ਼ਸਲ ਦਾਅਵਾ ਜਾਂਚ",
      "Describe the crop loss and dates. The app checks the details you provide and flags missing information.": "ਫ਼ਸਲ ਦੇ ਨੁਕਸਾਨ ਅਤੇ ਤਾਰੀਖਾਂ ਬਾਰੇ ਦੱਸੋ। ਐਪ ਜਾਣਕਾਰੀ ਜਾਂਚੇਗਾ ਅਤੇ ਕਮੀ ਦੱਸੇਗਾ।",
      "What happened?": "ਕੀ ਹੋਇਆ?",
      "For example: hail damaged my wheat crop…": "ਮਿਸਾਲ: ਗੜਿਆਂ ਨਾਲ ਮੇਰੀ ਕਣਕ ਦੀ ਫ਼ਸਲ ਖ਼ਰਾਬ ਹੋਈ…",
      "Date of loss (YYYY-MM-DD)": "ਨੁਕਸਾਨ ਦੀ ਤਾਰੀਖ (YYYY-MM-DD)",
      "Date reported": "ਰਿਪੋਰਟ ਦੀ ਤਾਰੀਖ",
      "Land / village / crop details": "ਜ਼ਮੀਨ / ਪਿੰਡ / ਫ਼ਸਲ ਦੀ ਜਾਣਕਾਰੀ",
      "Village, parcel hint, crop": "ਪਿੰਡ, ਖੇਤ ਦਾ ਵੇਰਵਾ, ਫ਼ਸਲ",
      "Check details": "ਜਾਣਕਾਰੀ ਜਾਂਚੋ",
      "Load sample": "ਨਮੂਨਾ ਭਰੋ",
      "Field health comparison": "ਖੇਤ ਦੀ ਹਾਲਤ ਦੀ ਤੁਲਨਾ",
      "Enter NDVI values if you already have them. This is only a greenness consistency signal—not proof of crop loss or a live satellite reading.": "ਜੇ NDVI ਮੁੱਲ ਹਨ ਤਾਂ ਭਰੋ। ਇਹ ਸਿਰਫ਼ ਹਰਿਆਵਲ ਦਾ ਸੰਕੇਤ ਹੈ—ਨੁਕਸਾਨ ਦਾ ਸਬੂਤ ਜਾਂ ਲਾਈਵ ਸੈਟੇਲਾਈਟ ਰੀਡਿੰਗ ਨਹੀਂ।",
      "NDVI before": "ਪਹਿਲਾਂ ਦਾ NDVI",
      "NDVI after": "ਬਾਅਦ ਦਾ NDVI",
      "Compare values": "ਮੁੱਲਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ",
      "Enter valid NDVI values between 0 and 1.": "0 ਤੋਂ 1 ਵਿਚਕਾਰ ਸਹੀ NDVI ਮੁੱਲ ਭਰੋ।",
      "Change:": "ਬਦਲਾਅ:",
      "The drop may be consistent with stress or damage. Use only as supporting context.": "ਇਹ ਕਮੀ ਤਣਾਅ ਜਾਂ ਨੁਕਸਾਨ ਦਾ ਸੰਕੇਤ ਹੋ ਸਕਦੀ ਹੈ। ਇਸ ਨੂੰ ਸਿਰਫ਼ ਸਹਾਇਕ ਜਾਣਕਾਰੀ ਸਮਝੋ।",
      "No strong drop in these entered values. Do not use this alone to assess crop loss.": "ਭਰੇ ਮੁੱਲਾਂ ਵਿੱਚ ਵੱਡੀ ਕਮੀ ਨਹੀਂ ਹੈ। ਸਿਰਫ਼ ਇਸ ਦੇ ਆਧਾਰ ਤੇ ਨੁਕਸਾਨ ਨਾ ਮਾਪੋ।",
      "These values were entered manually. Bhoomi Bandhu has not fetched satellite imagery.": "ਇਹ ਮੁੱਲ ਹੱਥੀਂ ਭਰੇ ਗਏ ਹਨ। ਭੂਮੀ ਬੰਧੂ ਨੇ ਸੈਟੇਲਾਈਟ ਤਸਵੀਰਾਂ ਨਹੀਂ ਲਈਆਂ।",
      "Review recovery communication and keep a clearer picture of dues and payments.": "ਵਸੂਲੀ ਸੁਨੇਹੇ ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਬਕਾਇਆ ਤੇ ਭੁਗਤਾਨ ਸਮਝੋ।",
      "🛡️ Loan notice check": "🛡️ ਕਰਜ਼ਾ ਨੋਟਿਸ ਜਾਂਚ",
      "📒 Khata & bank match": "📒 ਖਾਤਾ ਅਤੇ ਬੈਂਕ ਮਿਲਾਣ",
      "Loan notice & recovery call": "ਕਰਜ਼ੇ ਦਾ ਨੋਟਿਸ ਅਤੇ ਵਸੂਲੀ ਕਾਲ",
      "Paste a notice or call summary. This check highlights wording and timing concerns; it cannot decide legal rights.": "ਨੋਟਿਸ ਜਾਂ ਕਾਲ ਦਾ ਵੇਰਵਾ ਪਾਓ। ਇਹ ਭਾਸ਼ਾ ਅਤੇ ਸਮੇਂ ਦੀਆਂ ਚਿੰਤਾਵਾਂ ਦਿਖਾਉਂਦਾ ਹੈ, ਕਾਨੂੰਨੀ ਹੱਕਾਂ ਦਾ ਫ਼ੈਸਲਾ ਨਹੀਂ ਕਰਦਾ।",
      "Notice or call text": "ਨੋਟਿਸ ਜਾਂ ਕਾਲ ਦਾ ਸੁਨੇਹਾ",
      "Paste the message here…": "ਸੁਨੇਹਾ ਇੱਥੇ ਪਾਓ…",
      "Contact time (HH:MM, if known)": "ਸੰਪਰਕ ਦਾ ਸਮਾਂ (HH:MM, ਜੇ ਪਤਾ ਹੋਵੇ)",
      "Review notice": "ਨੋਟਿਸ ਦੀ ਸਮੀਖਿਆ ਕਰੋ",
      "Khata & bank entries": "ਖਾਤਾ ਅਤੇ ਬੈਂਕ ਐਂਟਰੀਆਂ",
      "Compare your written khata with bank entries. Check names and amounts before acting.": "ਲਿਖਤੀ ਖਾਤੇ ਨੂੰ ਬੈਂਕ ਐਂਟਰੀਆਂ ਨਾਲ ਮਿਲਾਓ। ਕਾਰਵਾਈ ਤੋਂ ਪਹਿਲਾਂ ਨਾਮ ਅਤੇ ਰਕਮ ਜਾਂਚੋ।",
      "Khata lines": "ਖਾਤੇ ਦੀਆਂ ਲਾਈਨਾਂ",
      "Name, amount, due or paid…": "ਨਾਮ, ਰਕਮ, ਬਕਾਇਆ ਜਾਂ ਭੁਗਤਾਨ…",
      "Bank entries": "ਬੈਂਕ ਐਂਟਰੀਆਂ",
      "Date, name, amount…": "ਤਾਰੀਖ, ਨਾਮ, ਰਕਮ…",
      "Compare entries": "ਐਂਟਰੀਆਂ ਮਿਲਾਓ",
      "Bring your papers and everyday messages into one place, then find the details you need.": "ਆਪਣੇ ਕਾਗਜ਼ ਅਤੇ ਰੋਜ਼ਾਨਾ ਸੁਨੇਹੇ ਇਕੱਠੇ ਰੱਖੋ ਅਤੇ ਲੋੜੀਂਦੀ ਜਾਣਕਾਰੀ ਲੱਭੋ।",
      "📄 Upload & search": "📄 ਜੋੜੋ ਅਤੇ ਖੋਜੋ",
      "🧾 Read a message": "🧾 ਸੁਨੇਹਾ ਪੜ੍ਹੋ",
      "Upload & find evidence": "ਦਸਤਾਵੇਜ਼ ਜੋੜੋ ਅਤੇ ਸਬੂਤ ਲੱਭੋ",
      "Upload a policy, bank file or notice, then ask a question. Supported types depend on your server configuration.": "ਪਾਲਿਸੀ, ਬੈਂਕ ਫ਼ਾਈਲ ਜਾਂ ਨੋਟਿਸ ਚੁਣੋ। ਪਹਿਲਾਂ ਕੱਢਿਆ ਪਾਠ ਵੇਖੋ, ਫਿਰ ਪੁਸ਼ਟੀ ਕਰਕੇ ਸੰਭਾਲੋ।",
      "Upload documents": "ਦਸਤਾਵੇਜ਼ ਸੰਭਾਲੋ",
      "Loading your uploaded documents…": "ਤੁਹਾਡੇ ਦਸਤਾਵੇਜ਼ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…",
      "What would you like to find?": "ਤੁਸੀਂ ਕੀ ਲੱਭਣਾ ਚਾਹੁੰਦੇ ਹੋ?",
      "e.g. What deadline is mentioned in my notice?": "ਮਿਸਾਲ: ਮੇਰੇ ਨੋਟਿਸ ਵਿੱਚ ਕਿਹੜੀ ਆਖ਼ਰੀ ਤਾਰੀਖ ਹੈ?",
      "Find evidence": "ਸਬੂਤ ਲੱਭੋ",
      "Make sense of a message": "ਸੁਨੇਹੇ ਨੂੰ ਸਮਝੋ",
      "Paste a WhatsApp-style note. The app attempts to extract amounts, dates, crops and names for you to review.": "WhatsApp ਵਰਗਾ ਸੁਨੇਹਾ ਪਾਓ। ਸੰਭਾਲਣ ਤੋਂ ਪਹਿਲਾਂ ਕੱਢੀ ਰਕਮ, ਤਾਰੀਖ, ਫ਼ਸਲ ਅਤੇ ਨਾਮ ਦੀ ਜਾਂਚ ਕਰੋ।",
      "Message or note": "ਸੁਨੇਹਾ ਜਾਂ ਨੋਟ",
      "Paste your message…": "ਆਪਣਾ ਸੁਨੇਹਾ ਪਾਓ…",
      "Extract details": "ਵੇਰਵੇ ਕੱਢੋ",
      "See what was checked, what is waiting for your approval and what was recorded.": "ਵੇਖੋ ਕੀ ਜਾਂਚਿਆ ਗਿਆ, ਕਿਸ ਦੀ ਮਨਜ਼ੂਰੀ ਬਾਕੀ ਹੈ ਅਤੇ ਕੀ ਦਰਜ ਹੋਇਆ।",
      "📋 Approvals": "📋 ਮਨਜ਼ੂਰੀਆਂ",
      "🧭 Audit history": "🧭 ਕਾਰਵਾਈ ਇਤਿਹਾਸ",
      "⚙️ System status": "⚙️ ਸਿਸਟਮ ਸਥਿਤੀ",
      "Approval queue": "ਮਨਜ਼ੂਰੀ ਸੂਚੀ",
      "Review items before mock submission. This demo does not submit to a government or insurer portal.": "ਡੈਮੋ ਵਿੱਚ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੋ। ਇਹ ਸਰਕਾਰੀ ਜਾਂ ਬੀਮਾ ਪੋਰਟਲ ਤੇ ਕੁਝ ਨਹੀਂ ਭੇਜਦਾ।",
      "No queued actions yet. Run a check first.": "ਹਾਲੇ ਕੋਈ ਕਾਰਵਾਈ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ। ਪਹਿਲਾਂ ਜਾਂਚ ਚਲਾਓ।",
      "Approve demo action": "ਡੈਮੋ ਕਾਰਵਾਈ ਮਨਜ਼ੂਰ ਕਰੋ",
      "Audit history": "ਕਾਰਵਾਈ ਇਤਿਹਾਸ",
      "A readable history of actions recorded by the app.": "ਐਪ ਵਿੱਚ ਦਰਜ ਕਾਰਵਾਈਆਂ ਦਾ ਇਤਿਹਾਸ।",
      "No audit events recorded yet.": "ਹਾਲੇ ਕੋਈ ਕਾਰਵਾਈ ਦਰਜ ਨਹੀਂ ਹੋਈ।",
      "System status": "ਸਿਸਟਮ ਸਥਿਤੀ",
      "Check which matching engine is reported by the application.": "ਐਪ ਵੱਲੋਂ ਦੱਸੇ ਮਿਲਾਣ ਇੰਜਣ ਦੀ ਸਥਿਤੀ ਵੇਖੋ।",
      "Search engine status": "ਖੋਜ ਇੰਜਣ ਸਥਿਤੀ",
      "Document names in state": "ਦਰਜ ਦਸਤਾਵੇਜ਼",
      "Queued actions": "ਸੂਚੀਬੱਧ ਕਾਰਵਾਈਆਂ",
      "Fallback matching can keep basic features available. Do not describe a feature as SIE-powered unless its request path has been tested.": "ਵਿਕਲਪਕ ਮਿਲਾਣ ਨਾਲ ਬੁਨਿਆਦੀ ਸੁਵਿਧਾਵਾਂ ਚੱਲ ਸਕਦੀਆਂ ਹਨ। ਜਾਂਚ ਤੋਂ ਬਿਨਾਂ ਕਿਸੇ ਸੁਵਿਧਾ ਨੂੰ SIE-ਚਲਿਤ ਨਾ ਕਹੋ।",
      "How to use Bhoomi Bandhu": "ਭੂਮੀ ਬੰਧੂ ਦੀ ਵਰਤੋਂ ਕਿਵੇਂ ਕਰੀਏ",
      "A simple guide to getting started.": "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਸੌਖੀ ਰਹਿਨੁਮਾਈ।",
      "Choose a section": "ਇੱਕ ਭਾਗ ਚੁਣੋ",
      "from the left menu (or bottom menu on mobile).": "(ਮੋਬਾਈਲ ਤੇ ਹੇਠਲੇ ਮੀਨੂ ਵਿੱਚੋਂ)।",
      "Pick a small task": "ਇੱਕ ਕੰਮ ਚੁਣੋ",
      "inside that section, such as crop claim or loan notice.": "ਜਿਵੇਂ ਫ਼ਸਲ ਦਾ ਦਾਅਵਾ ਜਾਂ ਕਰਜ਼ੇ ਦਾ ਨੋਟਿਸ।",
      "Enter your information": "ਆਪਣੀ ਜਾਣਕਾਰੀ ਭਰੋ",
      "or press “Load sample” to try a demo.": "ਜਾਂ ਡੈਮੋ ਲਈ “ਨਮੂਨਾ ਭਰੋ” ਦਬਾਓ।",
      "Read the result carefully.": "ਨਤੀਜਾ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ।",
      "If it says HOLD or UNKNOWN, check the missing details.": "ਜੇ HOLD ਜਾਂ UNKNOWN ਆਵੇ, ਛੁੱਟੀ ਜਾਣਕਾਰੀ ਜਾਂਚੋ।",
      "using the green button at the top if you need help understanding the next step.": "ਅਗਲਾ ਕਦਮ ਸਮਝਣ ਲਈ ਉੱਪਰ ਦਿੱਤਾ ਬਟਨ ਦਬਾਓ।",
      "Your app's sample cases are illustrative. Never treat a sample result as an official decision.": "ਐਪ ਦੇ ਨਮੂਨੇ ਸਿਰਫ਼ ਮਿਸਾਲ ਹਨ। ਨਮੂਨੇ ਦੇ ਨਤੀਜੇ ਨੂੰ ਸਰਕਾਰੀ ਫ਼ੈਸਲਾ ਨਾ ਸਮਝੋ।",
      "Got it": "ਠੀਕ ਹੈ",
      "Your friendly farming helper · Hindi or English": "ਤੁਹਾਡਾ ਖੇਤੀ ਸਾਥੀ · ਪੰਜਾਬੀ ਜਾਂ ਹਿੰਦੀ",
      "Namaste! Tell me what happened, or ask about a document you've uploaded.": "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਦੱਸੋ ਕੀ ਹੋਇਆ ਜਾਂ ਆਪਣੇ ਜੋੜੇ ਦਸਤਾਵੇਜ਼ ਬਾਰੇ ਪੁੱਛੋ।",
      "Type your question…": "ਆਪਣਾ ਸਵਾਲ ਲਿਖੋ…",
      "Send": "ਭੇਜੋ",
      "Voice input is available in supported Chrome or Edge browsers.": "ਆਵਾਜ਼ ਰਾਹੀਂ ਲਿਖਣਾ Chrome ਜਾਂ Edge ਦੇ ਸਹਾਇਕ ਵਰਜਨਾਂ ਵਿੱਚ ਹੈ।",
      "Bhoomi is checking…": "ਭੂਮੀ ਜਾਂਚ ਰਿਹਾ ਹੈ…",
      "I could not reach the helper just now. Please try again.": "ਹੁਣੇ ਸਹਾਇਕ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋਇਆ। ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
      "Checking your information…": "ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਜਾਂਚੀ ਜਾ ਰਹੀ ਹੈ…",
      "This is an assistance/checking result—not an official approval or legal determination.": "ਇਹ ਸਹਾਇਤਾ/ਜਾਂਚ ਦਾ ਨਤੀਜਾ ਹੈ—ਸਰਕਾਰੀ ਮਨਜ਼ੂਰੀ ਜਾਂ ਕਾਨੂੰਨੀ ਫ਼ੈਸਲਾ ਨਹੀਂ।",
      "Case status: READY": "ਕੇਸ ਦੀ ਸਥਿਤੀ: ਤਿਆਰ",
      "Case status: HOLD": "ਕੇਸ ਦੀ ਸਥਿਤੀ: ਰੋਕੋ",
      "Case status: ASK": "ਕੇਸ ਦੀ ਸਥਿਤੀ: ਪੁਸ਼ਟੀ ਲੋੜੀਂਦੀ",
      "READY": "ਤਿਆਰ",
      "HOLD": "ਰੋਕੋ",
      "ASK": "ਪੁਸ਼ਟੀ ਲੋੜੀਂਦੀ",
      "VERIFIED": "ਤਸਦੀਕਸ਼ੁਦਾ",
      "LIKELY": "ਸੰਭਾਵਿਤ",
      "CONFLICT": "ਟਕਰਾਅ",
      "UNKNOWN": "ਅਣਜਾਣ",
      "pending approval": "ਮਨਜ਼ੂਰੀ ਬਾਕੀ",
      "This file has not been saved.": "ਇਹ ਫ਼ਾਈਲ ਹਾਲੇ ਸੰਭਾਲੀ ਨਹੀਂ ਗਈ।",
      "Preview extracted text": "ਕੱਢਿਆ ਪਾਠ ਵੇਖੋ",
      "Confirm and save": "ਪੁਸ਼ਟੀ ਕਰਕੇ ਸੰਭਾਲੋ",
      "Choose your preferred language": "ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ",
      "The interface and app guidance will use this language. Quoted document text stays in its original language.": "ਐਪ ਦਾ ਇੰਟਰਫੇਸ ਅਤੇ ਰਹਿਨੁਮਾਈ ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ਹੋਵੇਗੀ। ਦਸਤਾਵੇਜ਼ ਦੇ ਹਵਾਲੇ ਅਸਲ ਭਾਸ਼ਾ ਵਿੱਚ ਹੀ ਰਹਿਣਗੇ।",
      "Continue": "ਜਾਰੀ ਰੱਖੋ",
      "Language": "ਭਾਸ਼ਾ",
      "Start in English": "ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸ਼ੁਰੂ ਕਰੋ",
      "In this session: ": "ਇਸ ਸੈਸ਼ਨ ਵਿੱਚ: ",
      "No documents uploaded yet.": "ਹਾਲੇ ਕੋਈ ਦਸਤਾਵੇਜ਼ ਅਪਲੋਡ ਨਹੀਂ ਹੋਇਆ।",
      "Could not load document list.": "ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸੂਚੀ ਲੋਡ ਨਹੀਂ ਹੋਈ।",
      "Choose at least one file first.": "ਪਹਿਲਾਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਫ਼ਾਈਲ ਚੁਣੋ।",
      "Uploading…": "ਅਪਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…",
      "Upload completed.": "ਅਪਲੋਡ ਪੂਰਾ ਹੋਇਆ।",
      "Searching uploaded evidence…": "ਅਪਲੋਡ ਕੀਤੇ ਸਬੂਤ ਲੱਭੇ ਜਾ ਰਹੇ ਹਨ…",
      "No matching evidence found. Upload a document or try a different question.": "ਕੋਈ ਮਿਲਦਾ ਸਬੂਤ ਨਹੀਂ ਮਿਲਿਆ। ਦਸਤਾਵੇਜ਼ ਜੋੜੋ ਜਾਂ ਹੋਰ ਸਵਾਲ ਪੁੱਛੋ।",
      "Could not extract details: ": "ਵੇਰਵੇ ਨਹੀਂ ਕੱਢੇ ਜਾ ਸਕੇ: ",
      "Please verify every extracted name, date and amount before using it.": "ਵਰਤੋਂ ਤੋਂ ਪਹਿਲਾਂ ਕੱਢੇ ਹਰ ਨਾਮ, ਤਾਰੀਖ ਅਤੇ ਰਕਮ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।",
      "Reading message…": "ਸੁਨੇਹਾ ਪੜ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ…",
      "Could not load queue: ": "ਮਨਜ਼ੂਰੀ ਸੂਚੀ ਲੋਡ ਨਹੀਂ ਹੋਈ: ",
      "Could not complete this check. Please review your entries and try again. ": "ਜਾਂਚ ਪੂਰੀ ਨਹੀਂ ਹੋਈ। ਜਾਣਕਾਰੀ ਵੇਖ ਕੇ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ",
      "Request timed out. Check the server connection and try again.": "ਬੇਨਤੀ ਦਾ ਸਮਾਂ ਮੁੱਕ ਗਿਆ। ਸਰਵਰ ਕਨੈਕਸ਼ਨ ਜਾਂਚ ਕੇ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
      "Choose an output language": "ਨਤੀਜੇ ਦੀ ਭਾਸ਼ਾ ਚੁਣੋ",
      "Land parcel": "ਖੇਤ ਦਾ ਵੇਰਵਾ",
      "Intimation window": "ਸੂਚਨਾ ਦੀ ਮਿਆਦ",
      "Documents": "ਦਸਤਾਵੇਜ਼",
      "Loss date": "ਨੁਕਸਾਨ ਦੀ ਤਾਰੀਖ",
      "Contact time": "ਸੰਪਰਕ ਦਾ ਸਮਾਂ",
      "Recovery contact": "ਵਸੂਲੀ ਸੰਪਰਕ",
      "Calamity relief": "ਆਫ਼ਤ ਰਾਹਤ",
      "reported in time": "ਸਮੇਂ ਸਿਰ ਸੂਚਨਾ ਦਿੱਤੀ",
      "reported after the window; do not file, escalate to caseworker": "ਮਿਆਦ ਤੋਂ ਬਾਅਦ ਸੂਚਨਾ; ਦਾਅਵਾ ਨਾ ਭੇਜੋ, ਕੇਸ ਵਰਕਰ ਨਾਲ ਗੱਲ ਕਰੋ",
      "no date in the report": "ਰਿਪੋਰਟ ਵਿੱਚ ਤਾਰੀਖ ਨਹੀਂ",
      "complete": "ਪੂਰਾ",
      "checked against uploaded file names": "ਅਪਲੋਡ ਕੀਤੀਆਂ ਫ਼ਾਈਲਾਂ ਦੇ ਨਾਮਾਂ ਨਾਲ ਜਾਂਚਿਆ",
      "outside the permitted calling hours": "ਮਨਜ਼ੂਰ ਕਾਲ ਸਮੇਂ ਤੋਂ ਬਾਹਰ",
      "threatening or shaming wording": "ਧਮਕੀ ਜਾਂ ਬਦਨਾਮ ਕਰਨ ਵਾਲੀ ਭਾਸ਼ਾ",
      "lawful reminder": "ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਯਾਦ ਦਿਹਾਨੀ",
      "no rule broken; agent will not file a complaint": "ਕੋਈ ਨਿਯਮ ਨਹੀਂ ਟੁੱਟਿਆ; ਸ਼ਿਕਾਇਤ ਨਹੀਂ ਭੇਜੀ ਜਾਵੇਗੀ",
      "no party matches; ask the farmer": "ਕੋਈ ਵਪਾਰੀ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ; ਕਿਸਾਨ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰੋ",
      "ledger and bank agree": "ਖਾਤਾ ਅਤੇ ਬੈਂਕ ਮੇਲ ਖਾਂਦੇ ਹਨ",
      "Engine:": "ਇੰਜਣ:",
      "fallback matching (SIE not reachable)": "ਵਿਕਲਪਕ ਮਿਲਾਣ (SIE ਉਪਲਬਧ ਨਹੀਂ)",
      "Here is what your documents say, with the exact lines.": "ਤੁਹਾਡੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਸੰਬੰਧਿਤ ਲਾਈਨਾਂ ਇੱਥੇ ਹਨ।",
      "Open Crop claim and tell me what happened; I check the parcel, the window and the documents.": "ਫ਼ਸਲ ਦਾਅਵਾ ਖੋਲ੍ਹੋ ਅਤੇ ਘਟਨਾ ਦੱਸੋ; ਮੈਂ ਖੇਤ, ਮਿਆਦ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਜਾਂਚਾਂਗਾ।",
      "Open Loan shield and paste the notice or call text; I check conduct rules and relief.": "ਕਰਜ਼ਾ ਸਹਾਇਤਾ ਖੋਲ੍ਹੋ ਅਤੇ ਨੋਟਿਸ ਜਾਂ ਕਾਲ ਦਾ ਸੁਨੇਹਾ ਪਾਓ; ਮੈਂ ਨਿਯਮ ਅਤੇ ਰਾਹਤ ਜਾਂਚਾਂਗਾ।",
      "Open Udhaar ledger with the khata lines and bank entries; I flag what does not add up.": "ਖਾਤੇ ਦੀਆਂ ਲਾਈਨਾਂ ਅਤੇ ਬੈਂਕ ਐਂਟਰੀਆਂ ਖੋਲ੍ਹੋ; ਮੈਂ ਬੇਮੇਲ ਰਕਮ ਦੱਸਾਂਗਾ।",
      "Tell me the problem in your own words (crop loss, loan call, or dealer balance) and upload any policy or notice.": "ਆਪਣੀ ਸਮੱਸਿਆ ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਦੱਸੋ—ਫ਼ਸਲ ਦਾ ਨੁਕਸਾਨ, ਕਰਜ਼ੇ ਦੀ ਕਾਲ ਜਾਂ ਵਪਾਰੀ ਦਾ ਬਕਾਇਆ—ਅਤੇ ਪਾਲਿਸੀ ਜਾਂ ਨੋਟਿਸ ਜੋੜੋ।",
    },
  };

  Object.assign(strings.hi, {
    "Welcome to your farming companion": "आपके कृषि साथी में स्वागत है",
    "Your records stay in this app. Take one step at a time.": "आपके रिकॉर्ड इसी ऐप में रहते हैं। एक-एक कदम आगे बढ़ें।",
    "Every field has a story.": "हर खेत की अपनी कहानी है।",
    "Let's make it easier.": "आइए इसे आसान बनाएँ।",
    "Crop concerns, loan notices, payment records and important documents—in one friendly place.": "फसल की समस्या, ऋण नोटिस, भुगतान रिकॉर्ड और ज़रूरी दस्तावेज़—सब एक आसान जगह पर।",
    "🌾 Crop support": "🌾 फसल सहायता",
    "Crop": "फसल",
    "Loans": "ऋण",
    "Docs": "दस्तावेज़",
    "Ledger": "खाता",
    "Loan shield": "ऋण सहायता",
    "Claim": "दावा",
    "Language": "भाषा",
    "App language": "ऐप की भाषा",
    "Your farming helper · English, Hindi or Punjabi": "आपका कृषि साथी · अंग्रेज़ी, हिंदी या पंजाबी",
    "Hello! Tell me what happened, or ask about a document you've uploaded.": "नमस्ते! बताइए क्या हुआ, या अपलोड किए दस्तावेज़ के बारे में पूछें।",
    "Choose a policy, bank file or notice. Review the extracted text before you save it to this case.": "पॉलिसी, बैंक फ़ाइल या नोटिस चुनें। इस मामले में सेव करने से पहले निकाला गया पाठ देखें।",
    "Preview is processed by this app's server and is not saved until you confirm. Original document text is never translated or sent to a translation service.": "पूर्वावलोकन इसी ऐप के सर्वर पर तैयार होता है और पुष्टि तक सेव नहीं होता। मूल दस्तावेज़ का पाठ अनुवादित या किसी अनुवाद सेवा को नहीं भेजा जाता।",
    "Preview selected files": "चुनी हुई फ़ाइलों का पूर्वावलोकन",
    "Confirm and save": "पुष्टि करके सेव करें",
    "Preparing a local text preview…": "स्थानीय पाठ का पूर्वावलोकन तैयार हो रहा है…",
    "Reading file contents for preview…": "पूर्वावलोकन के लिए फ़ाइल पढ़ी जा रही है…",
    "Review each preview, then confirm to save.": "हर पूर्वावलोकन जाँचें, फिर सेव करने की पुष्टि करें।",
    "Fix files that could not be read before saving.": "सेव करने से पहले न पढ़ी जा सकी फ़ाइलें ठीक करें।",
    "Preview before saving": "सेव करने से पहले पूर्वावलोकन",
    "This preview shows the text the app will index. It does not modify the source file.": "यह पूर्वावलोकन वह पाठ दिखाता है जिसे ऐप खोज के लिए रखेगा। मूल फ़ाइल नहीं बदलेगी।",
    "Selected original": "चुनी गई मूल फ़ाइल",
    "Extracted text preview": "निकाले गए पाठ का पूर्वावलोकन",
    "No text extracted.": "कोई पाठ नहीं निकला।",
    "Preview shortened; the full extracted text will be indexed.": "पूर्वावलोकन छोटा किया गया है; पूरा निकाला गया पाठ खोज में उपलब्ध होगा।",
    "Review before using": "इस्तेमाल से पहले जाँचें",
    "Original message": "मूल संदेश",
    "Amounts": "रकम",
    "Dates": "तारीखें",
    "Crops / events": "फसल / घटना",
    "Best parcel match": "सबसे अच्छा खेत मिलान",
    "Best party match": "सबसे अच्छा व्यापारी मिलान",
    "None detected": "कुछ नहीं मिला",
    "This is a preview only. Nothing is uploaded or added to your case. Verify every name, date and amount.": "यह केवल पूर्वावलोकन है। कुछ भी अपलोड या मामले में जोड़ा नहीं गया। हर नाम, तारीख और रकम जाँचें।",
    "Case overview": "मामले का सार",
    "Track your claim checks, required policy papers and what to do next.": "दावे की जाँच, ज़रूरी पॉलिसी दस्तावेज़ और अगले कदम देखें।",
    "Policy": "पॉलिसी",
    "Land record": "ज़मीन का रिकॉर्ड",
    "Bank record": "बैंक रिकॉर्ड",
    "Field photos": "खेत की तस्वीरें",
    "Added": "जोड़ा गया",
    "Still needed": "अभी ज़रूरी",
    "Uploaded files": "अपलोड की गई फ़ाइलें",
    "Waiting for your approval": "आपकी मंज़ूरी का इंतज़ार",
    "Claim document checklist": "दावा दस्तावेज़ सूची",
    "Case checks": "मामले की जाँच",
    "Suggested next steps": "सुझाए गए अगले कदम",
    "Not checked": "जाँच नहीं हुई",
    "No next steps available.": "अभी कोई अगला कदम उपलब्ध नहीं है।",
    "Could not load case overview: ": "मामले का सार लोड नहीं हो सका: ",
    "Could not prepare preview: ": "पूर्वावलोकन तैयार नहीं हो सका: ",
    "Saving reviewed files…": "जाँची गई फ़ाइलें सेव हो रही हैं…",
    "Upload failed: ": "अपलोड विफल: ",
    "ready": "तैयार",
    "no_text": "पाठ नहीं मिला",
    "error": "त्रुटि",
    "Text preview is ready. This file has not been saved.": "पाठ का पूर्वावलोकन तैयार है। फ़ाइल अभी सेव नहीं हुई।",
    "No text could be extracted. Image OCR is not enabled; upload will save a note, not readable contents.": "पाठ नहीं निकला। चित्र OCR चालू नहीं है; अपलोड में केवल नोट सेव होगा, पढ़ने योग्य सामग्री नहीं।",
    "Could not extract text from this PDF. Check that the file is valid.": "PDF से पाठ नहीं निकला। जाँचें कि फ़ाइल सही है।",
    "non-empty text lines detected.": "पाठ की गैर-खाली पंक्तियाँ मिलीं।",
    "English, Hindi or Punjabi": "अंग्रेज़ी, हिंदी या पंजाबी",
    "Case": "मामला",
    "unconfirmed": "पुष्टि नहीं हुई",
    "fallback fuzzy": "वैकल्पिक अस्पष्ट मिलान",
    "no parcel resembles the query": "कोई मिलता-जुलता खेत नहीं मिला",
    "missing: ": "अधूरे दस्तावेज़: ",
    "land": "ज़मीन",
    "bank": "बैंक",
    "photo": "तस्वीर",
    "policy": "पॉलिसी",
  });
  Object.assign(strings.pa, {
    "Welcome to your farming companion": "ਤੁਹਾਡੇ ਖੇਤੀ ਸਾਥੀ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ",
    "Your records stay in this app. Take one step at a time.": "ਤੁਹਾਡੇ ਰਿਕਾਰਡ ਇਸ ਐਪ ਵਿੱਚ ਹੀ ਰਹਿੰਦੇ ਹਨ। ਇੱਕ-ਇੱਕ ਕਦਮ ਚੁੱਕੋ।",
    "Every field has a story.": "ਹਰ ਖੇਤ ਦੀ ਆਪਣੀ ਕਹਾਣੀ ਹੈ।",
    "Let's make it easier.": "ਆਓ ਇਸਨੂੰ ਸੌਖਾ ਬਣਾਈਏ।",
    "Crop concerns, loan notices, payment records and important documents—in one friendly place.": "ਫ਼ਸਲ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ, ਕਰਜ਼ੇ ਦੇ ਨੋਟਿਸ, ਭੁਗਤਾਨ ਰਿਕਾਰਡ ਅਤੇ ਜ਼ਰੂਰੀ ਦਸਤਾਵੇਜ਼—ਸਭ ਇੱਕ ਸੌਖੀ ਥਾਂ ਤੇ।",
    "🌾 Crop support": "🌾 ਫ਼ਸਲ ਸਹਾਇਤਾ",
    "Crop": "ਫ਼ਸਲ",
    "Loans": "ਕਰਜ਼ੇ",
    "Docs": "ਦਸਤਾਵੇਜ਼",
    "Ledger": "ਖਾਤਾ",
    "Loan shield": "ਕਰਜ਼ਾ ਸਹਾਇਤਾ",
    "Claim": "ਦਾਅਵਾ",
    "App language": "ਐਪ ਦੀ ਭਾਸ਼ਾ",
    "Your farming helper · English, Hindi or Punjabi": "ਤੁਹਾਡਾ ਖੇਤੀ ਸਾਥੀ · ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ ਜਾਂ ਪੰਜਾਬੀ",
    "Hello! Tell me what happened, or ask about a document you've uploaded.": "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਦੱਸੋ ਕੀ ਹੋਇਆ ਜਾਂ ਆਪਣੇ ਜੋੜੇ ਦਸਤਾਵੇਜ਼ ਬਾਰੇ ਪੁੱਛੋ।",
    "Choose a policy, bank file or notice. Review the extracted text before you save it to this case.": "ਪਾਲਿਸੀ, ਬੈਂਕ ਫ਼ਾਈਲ ਜਾਂ ਨੋਟਿਸ ਚੁਣੋ। ਇਸ ਕੇਸ ਵਿੱਚ ਸੰਭਾਲਣ ਤੋਂ ਪਹਿਲਾਂ ਕੱਢਿਆ ਪਾਠ ਵੇਖੋ।",
    "Preview is processed by this app's server and is not saved until you confirm. Original document text is never translated or sent to a translation service.": "ਪੂਰਵਦਰਸ਼ਨ ਇਸ ਐਪ ਦੇ ਸਰਵਰ ਤੇ ਬਣਦਾ ਹੈ ਅਤੇ ਪੁਸ਼ਟੀ ਤੱਕ ਸੰਭਾਲਿਆ ਨਹੀਂ ਜਾਂਦਾ। ਅਸਲ ਦਸਤਾਵੇਜ਼ ਦਾ ਪਾਠ ਅਨੁਵਾਦ ਜਾਂ ਕਿਸੇ ਅਨੁਵਾਦ ਸੇਵਾ ਨੂੰ ਨਹੀਂ ਭੇਜਿਆ ਜਾਂਦਾ।",
    "See what was checked, which documents are missing, what needs approval and what was recorded.": "ਵੇਖੋ ਕਿ ਕੀ ਜਾਂਚਿਆ ਗਿਆ, ਕਿਹੜੇ ਦਸਤਾਵੇਜ਼ ਬਾਕੀ ਹਨ, ਕਿਸ ਮਨਜ਼ੂਰੀ ਦੀ ਲੋੜ ਹੈ ਅਤੇ ਕੀ ਦਰਜ ਕੀਤਾ ਗਿਆ।",
    "Track your claim checks, required policy papers and what to do next.": "ਦਾਅਵੇ ਦੀ ਜਾਂਚ, ਲੋੜੀਂਦੇ ਪਾਲਿਸੀ ਕਾਗਜ਼ ਅਤੇ ਅਗਲੇ ਕਦਮ ਵੇਖੋ।",
    "Claim is ASK: fix parcel, date or missing documents first.": "ਦਾਅਵੇ ਲਈ ਪੁਸ਼ਟੀ ਲੋੜੀਂਦੀ ਹੈ: ਪਹਿਲਾਂ ਖੇਤ, ਤਾਰੀਖ ਜਾਂ ਬਾਕੀ ਦਸਤਾਵੇਜ਼ ਠੀਕ ਕਰੋ।",
    "Check whether the contact followed the rules and relief applies.": "ਜਾਂਚੋ ਕਿ ਸੰਪਰਕ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਸੀ ਅਤੇ ਰਾਹਤ ਲਾਗੂ ਹੁੰਦੀ ਹੈ ਜਾਂ ਨਹੀਂ।",
    "Loan": "ਕਰਜ਼ਾ",
    "📂 Case overview": "📂 ਕੇਸ ਦਾ ਸਾਰ",
    "Preview selected files": "ਚੁਣੀਆਂ ਫ਼ਾਈਲਾਂ ਦਾ ਪੂਰਵਦਰਸ਼ਨ",
    "Preparing a local text preview…": "ਸਥਾਨਕ ਪਾਠ ਦਾ ਪੂਰਵਦਰਸ਼ਨ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ…",
    "Reading file contents for preview…": "ਪੂਰਵਦਰਸ਼ਨ ਲਈ ਫ਼ਾਈਲ ਪੜ੍ਹੀ ਜਾ ਰਹੀ ਹੈ…",
    "Review each preview, then confirm to save.": "ਹਰ ਪੂਰਵਦਰਸ਼ਨ ਵੇਖੋ, ਫਿਰ ਸੰਭਾਲਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।",
    "Fix files that could not be read before saving.": "ਸੰਭਾਲਣ ਤੋਂ ਪਹਿਲਾਂ ਨਾ ਪੜ੍ਹੀਆਂ ਫ਼ਾਈਲਾਂ ਠੀਕ ਕਰੋ।",
    "Preview before saving": "ਸੰਭਾਲਣ ਤੋਂ ਪਹਿਲਾਂ ਪੂਰਵਦਰਸ਼ਨ",
    "This preview shows the text the app will index. It does not modify the source file.": "ਇਹ ਪੂਰਵਦਰਸ਼ਨ ਉਹ ਪਾਠ ਦਿਖਾਉਂਦਾ ਹੈ ਜਿਸਨੂੰ ਐਪ ਖੋਜ ਲਈ ਰੱਖੇਗਾ। ਅਸਲ ਫ਼ਾਈਲ ਨਹੀਂ ਬਦਲੇਗੀ।",
    "Selected original": "ਚੁਣੀ ਅਸਲ ਫ਼ਾਈਲ",
    "Extracted text preview": "ਕੱਢੇ ਪਾਠ ਦਾ ਪੂਰਵਦਰਸ਼ਨ",
    "No text extracted.": "ਕੋਈ ਪਾਠ ਨਹੀਂ ਕੱਢਿਆ ਗਿਆ।",
    "Preview shortened; the full extracted text will be indexed.": "ਪੂਰਵਦਰਸ਼ਨ ਛੋਟਾ ਕੀਤਾ ਹੈ; ਪੂਰਾ ਪਾਠ ਖੋਜ ਲਈ ਉਪਲਬਧ ਹੋਵੇਗਾ।",
    "Review before using": "ਵਰਤੋਂ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੋ",
    "Original message": "ਅਸਲ ਸੁਨੇਹਾ",
    "Amounts": "ਰਕਮਾਂ",
    "Dates": "ਤਾਰੀਖਾਂ",
    "Crops / events": "ਫ਼ਸਲ / ਘਟਨਾ",
    "Best parcel match": "ਸਭ ਤੋਂ ਵਧੀਆ ਖੇਤ ਮਿਲਾਣ",
    "Best party match": "ਸਭ ਤੋਂ ਵਧੀਆ ਵਪਾਰੀ ਮਿਲਾਣ",
    "None detected": "ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ",
    "This is a preview only. Nothing is uploaded or added to your case. Verify every name, date and amount.": "ਇਹ ਸਿਰਫ਼ ਪੂਰਵਦਰਸ਼ਨ ਹੈ। ਕੁਝ ਵੀ ਅਪਲੋਡ ਜਾਂ ਕੇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹੋਇਆ। ਹਰ ਨਾਮ, ਤਾਰੀਖ ਅਤੇ ਰਕਮ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।",
    "Case overview": "ਕੇਸ ਦਾ ਸਾਰ",
    "Track your claim checks, required policy papers and what to do next.": "ਦਾਅਵੇ ਦੀ ਜਾਂਚ, ਲੋੜੀਂਦੇ ਪਾਲਿਸੀ ਕਾਗਜ਼ ਅਤੇ ਅਗਲੇ ਕਦਮ ਵੇਖੋ।",
    "Policy": "ਪਾਲਿਸੀ",
    "Land record": "ਜ਼ਮੀਨ ਦਾ ਰਿਕਾਰਡ",
    "Bank record": "ਬੈਂਕ ਰਿਕਾਰਡ",
    "Field photos": "ਖੇਤ ਦੀਆਂ ਤਸਵੀਰਾਂ",
    "Added": "ਜੋੜਿਆ ਗਿਆ",
    "Still needed": "ਹਾਲੇ ਲੋੜੀਂਦਾ",
    "Uploaded files": "ਅਪਲੋਡ ਕੀਤੀਆਂ ਫ਼ਾਈਲਾਂ",
    "Waiting for your approval": "ਤੁਹਾਡੀ ਮਨਜ਼ੂਰੀ ਦੀ ਉਡੀਕ",
    "Claim document checklist": "ਦਾਅਵੇ ਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸੂਚੀ",
    "Case checks": "ਕੇਸ ਦੀਆਂ ਜਾਂਚਾਂ",
    "Suggested next steps": "ਸੁਝਾਏ ਅਗਲੇ ਕਦਮ",
    "Not checked": "ਜਾਂਚ ਨਹੀਂ ਹੋਈ",
    "No next steps available.": "ਹਾਲੇ ਕੋਈ ਅਗਲਾ ਕਦਮ ਨਹੀਂ।",
    "Could not load case overview: ": "ਕੇਸ ਦਾ ਸਾਰ ਲੋਡ ਨਹੀਂ ਹੋਇਆ: ",
    "Could not prepare preview: ": "ਪੂਰਵਦਰਸ਼ਨ ਤਿਆਰ ਨਹੀਂ ਹੋਇਆ: ",
    "Saving reviewed files…": "ਜਾਂਚੀਆਂ ਫ਼ਾਈਲਾਂ ਸੰਭਾਲੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ…",
    "Upload failed: ": "ਅਪਲੋਡ ਅਸਫਲ: ",
    "ready": "ਤਿਆਰ",
    "no_text": "ਪਾਠ ਨਹੀਂ ਮਿਲਿਆ",
    "error": "ਗਲਤੀ",
    "Text preview is ready. This file has not been saved.": "ਪਾਠ ਦਾ ਪੂਰਵਦਰਸ਼ਨ ਤਿਆਰ ਹੈ। ਫ਼ਾਈਲ ਹਾਲੇ ਸੰਭਾਲੀ ਨਹੀਂ ਗਈ।",
    "No text could be extracted. Image OCR is not enabled; upload will save a note, not readable contents.": "ਪਾਠ ਨਹੀਂ ਕੱਢਿਆ ਜਾ ਸਕਿਆ। ਚਿੱਤਰ OCR ਚਾਲੂ ਨਹੀਂ; ਅਪਲੋਡ ਵਿੱਚ ਪੜ੍ਹਨਯੋਗ ਸਮੱਗਰੀ ਦੀ ਥਾਂ ਨੋਟ ਸੰਭਾਲਿਆ ਜਾਵੇਗਾ।",
    "Could not extract text from this PDF. Check that the file is valid.": "PDF ਵਿੱਚੋਂ ਪਾਠ ਨਹੀਂ ਕੱਢਿਆ ਜਾ ਸਕਿਆ। ਫ਼ਾਈਲ ਦੀ ਜਾਂਚ ਕਰੋ।",
    "English, Hindi or Punjabi": "ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ ਜਾਂ ਪੰਜਾਬੀ",
    "Case": "ਕੇਸ",
    "unconfirmed": "ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋਈ",
    "fallback fuzzy": "ਵਿਕਲਪੀ ਅਸਪਸ਼ਟ ਮਿਲਾਣ",
    "no parcel resembles the query": "ਕੋਈ ਮਿਲਦਾ ਖੇਤ ਨਹੀਂ ਮਿਲਿਆ",
    "missing: ": "ਬਾਕੀ ਦਸਤਾਵੇਜ਼: ",
    "land": "ਜ਼ਮੀਨ",
    "bank": "ਬੈਂਕ",
    "photo": "ਤਸਵੀਰ",
    "policy": "ਪਾਲਿਸੀ",
  });
  Object.assign(strings.hi, {
    "Your workspace": "आपका कार्यक्षेत्र",
    "Your farming companion": "आपका कृषि साथी",
    "Simple support for everyday farming paperwork.": "खेती के रोज़मर्रा के कागज़ों में आसान मदद।",
    "Documents & Evidence": "दस्तावेज़ और प्रमाण",
    "Case & Approvals": "मामला और अनुमोदन",
    "Preview extracted details": "निकाली गई जानकारी का पूर्वावलोकन",
    "Review your claim checks, required policy papers and what to do next.": "दावे की जाँच, ज़रूरी पॉलिसी दस्तावेज़ और अगले कदम देखें।",
    "Run the crop claim check": "फसल दावा जाँचें",
    "Everything else (loan relief) depends on the loss date and evidence.": "बाकी काम (ऋण राहत) नुकसान की तारीख और प्रमाण पर निर्भर हैं।",
    "Resolve claim blockers": "दावे की रुकावटें दूर करें",
    "Reconcile the dealer ledger": "व्यापारी के खाते का मिलान करें",
    "Know what is really owed before negotiating.": "बातचीत से पहले सही बकाया जानें।",
    "Settle the ledger mismatch": "खाते का अंतर सुलझाएँ",
    "Bank and ledger disagree.": "बैंक और खाता मेल नहीं खाते।",
    "Check the recovery notice": "वसूली नोटिस जाँचें",
    "Find out whether the contact was lawful and whether relief applies.": "जाँचें कि संपर्क नियमों के अनुसार था और राहत लागू होती है या नहीं।",
    "Nothing is sent until a person approves.": "किसी व्यक्ति की मंज़ूरी के बिना कुछ नहीं भेजा जाता।",
    "Please review your entries and try again.": "अपनी जानकारी जाँचकर फिर कोशिश करें।",
    "No text could be extracted.": "कोई पाठ नहीं निकला।",
    "Preview is processed by this app's server and is not saved until you confirm. Original document text is never translated or sent to a translation service.": "पूर्वावलोकन इसी ऐप के सर्वर पर तैयार होता है और पुष्टि तक सेव नहीं होता। मूल दस्तावेज़ का पाठ अनुवादित या किसी अनुवाद सेवा को नहीं भेजा जाता।",
    "Case overview": "मामले का सार",
    "Suggested next steps": "सुझाए गए अगले कदम",
    "See what was checked, which documents are missing, what needs approval and what was recorded.": "देखें क्या जाँचा गया, कौन-से दस्तावेज़ बाकी हैं, किसकी मंज़ूरी चाहिए और क्या दर्ज हुआ।",
    "Track your claim checks, required policy papers and what to do next.": "दावे की जाँच, ज़रूरी पॉलिसी दस्तावेज़ और अगले कदम देखें।",
    "Claim is ASK: fix parcel, date or missing documents first.": "दावे की पुष्टि ज़रूरी है: पहले खेत, तारीख या छूटे दस्तावेज़ ठीक करें।",
    "Check whether the contact followed the rules and relief applies.": "जाँचें कि संपर्क नियमों के अनुसार था और राहत लागू होती है या नहीं।",
    "Loan": "ऋण",
    "📂 Case overview": "📂 मामले का सार",
  });
  Object.assign(strings.pa, {
    "Your workspace": "ਤੁਹਾਡਾ ਕੰਮਕਾਜ",
    "Your farming companion": "ਤੁਹਾਡਾ ਖੇਤੀ ਸਾਥੀ",
    "Simple support for everyday farming paperwork.": "ਖੇਤੀ ਦੇ ਰੋਜ਼ਾਨਾ ਕਾਗਜ਼ਾਂ ਲਈ ਸੌਖੀ ਮਦਦ।",
    "Preview extracted details": "ਕੱਢੇ ਵੇਰਵਿਆਂ ਦਾ ਪੂਰਵਦਰਸ਼ਨ",
    "Review your claim checks, required policy papers and what to do next.": "ਦਾਅਵੇ ਦੀ ਜਾਂਚ, ਲੋੜੀਂਦੇ ਪਾਲਿਸੀ ਕਾਗਜ਼ ਅਤੇ ਅਗਲੇ ਕਦਮ ਵੇਖੋ।",
    "Run the crop claim check": "ਫ਼ਸਲ ਦਾਅਵਾ ਜਾਂਚੋ",
    "Everything else (loan relief) depends on the loss date and evidence.": "ਬਾਕੀ ਕੰਮ (ਕਰਜ਼ਾ ਰਾਹਤ) ਨੁਕਸਾਨ ਦੀ ਤਾਰੀਖ ਅਤੇ ਸਬੂਤ ਤੇ ਨਿਰਭਰ ਹਨ।",
    "Resolve claim blockers": "ਦਾਅਵੇ ਦੀਆਂ ਰੁਕਾਵਟਾਂ ਦੂਰ ਕਰੋ",
    "Reconcile the dealer ledger": "ਵਪਾਰੀ ਦਾ ਖਾਤਾ ਮਿਲਾਓ",
    "Know what is really owed before negotiating.": "ਗੱਲਬਾਤ ਤੋਂ ਪਹਿਲਾਂ ਅਸਲ ਬਕਾਇਆ ਜਾਣੋ।",
    "Settle the ledger mismatch": "ਖਾਤੇ ਦਾ ਫ਼ਰਕ ਸੁਲਝਾਓ",
    "Bank and ledger disagree.": "ਬੈਂਕ ਅਤੇ ਖਾਤਾ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ।",
    "Check the recovery notice": "ਵਸੂਲੀ ਨੋਟਿਸ ਜਾਂਚੋ",
    "Find out whether the contact was lawful and whether relief applies.": "ਜਾਂਚੋ ਕਿ ਸੰਪਰਕ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਸੀ ਅਤੇ ਰਾਹਤ ਲਾਗੂ ਹੁੰਦੀ ਹੈ ਜਾਂ ਨਹੀਂ।",
    "Nothing is sent until a person approves.": "ਕਿਸੇ ਵਿਅਕਤੀ ਦੀ ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਿਨਾਂ ਕੁਝ ਨਹੀਂ ਭੇਜਿਆ ਜਾਂਦਾ।",
    "Please review your entries and try again.": "ਆਪਣੀ ਜਾਣਕਾਰੀ ਜਾਂਚ ਕੇ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    "Preview is processed by this app's server and is not saved until you confirm. Original document text is never translated or sent to a translation service.": "ਪੂਰਵਦਰਸ਼ਨ ਇਸ ਐਪ ਦੇ ਸਰਵਰ ਤੇ ਬਣਦਾ ਹੈ ਅਤੇ ਪੁਸ਼ਟੀ ਤੱਕ ਸੰਭਾਲਿਆ ਨਹੀਂ ਜਾਂਦਾ। ਅਸਲ ਦਸਤਾਵੇਜ਼ ਦਾ ਪਾਠ ਅਨੁਵਾਦ ਜਾਂ ਕਿਸੇ ਅਨੁਵਾਦ ਸੇਵਾ ਨੂੰ ਨਹੀਂ ਭੇਜਿਆ ਜਾਂਦਾ।",
  });

  const originals = new WeakMap();
  const attributeOriginals = new WeakMap();
  const languageNames = { en: "English", hi: "हिन्दी", pa: "ਪੰਜਾਬੀ" };
  let language = "en";

  function translateText(value) {
    const table = strings[language] || {};
    if (table[value] !== undefined) return table[value];
    const trimmed = value.trim();
    if (table[trimmed] !== undefined) {
      const start = value.length - value.trimStart().length;
      const end = value.trimEnd().length;
      return value.slice(0, start) + table[trimmed] + value.slice(end);
    }
    const checklistLabel = trimmed.match(/^([✓＋+]\s*)(.+)$/);
    if (checklistLabel && table[checklistLabel[2]] !== undefined) {
      return checklistLabel[1] + table[checklistLabel[2]];
    }
    const ambiguousParcel = trimmed.match(/^two parcels fit \((.+) \/ (.+)\); confirm before filing$/);
    if (ambiguousParcel) {
      return language === "hi"
        ? `दो खेत मेल खाते हैं (${ambiguousParcel[1]} / ${ambiguousParcel[2]}); दावा भेजने से पहले पुष्टि करें`
        : language === "pa"
          ? `ਦੋ ਖੇਤ ਮੇਲ ਖਾਂਦੇ ਹਨ (${ambiguousParcel[1]} / ${ambiguousParcel[2]}); ਦਾਅਵਾ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਪੁਸ਼ਟੀ ਕਰੋ`
          : value;
    }
    const missingDocuments = trimmed.match(/^missing: (.+)$/);
    if (missingDocuments) {
      const names = missingDocuments[1].split(", ").map(name => table[name] || name);
      return (table["missing: "] || "missing: ") + names.join(", ");
    }
    const matchedScore = trimmed.match(/^matched, score ([0-9.]+)$/);
    if (matchedScore) {
      return language === "hi"
        ? `मिलान, स्कोर ${matchedScore[1]}`
        : language === "pa"
          ? `ਮਿਲਾਣ, ਸਕੋਰ ${matchedScore[1]}`
          : value;
    }
    const ledgerSummary = trimmed.match(/^owed Rs ([\d,]+) \| ledger paid Rs ([\d,]+) \| bank paid Rs ([\d,]+)$/);
    if (ledgerSummary) {
      return language === "hi"
        ? `बकाया ₹${ledgerSummary[1]} | खाते में भुगतान ₹${ledgerSummary[2]} | बैंक में भुगतान ₹${ledgerSummary[3]}`
        : language === "pa"
          ? `ਬਕਾਇਆ ₹${ledgerSummary[1]} | ਖਾਤੇ ਵਿੱਚ ਭੁਗਤਾਨ ₹${ledgerSummary[2]} | ਬੈਂਕ ਵਿੱਚ ਭੁਗਤਾਨ ₹${ledgerSummary[3]}`
          : value;
    }
    const bankMismatch = trimmed.match(/^bank shows Rs ([\d,]+) the ledger has not recorded; do not accept the balance as final$/);
    if (bankMismatch) {
      return language === "hi"
        ? `बैंक में ₹${bankMismatch[1]} दिख रहे हैं जो खाते में दर्ज नहीं हैं; बकाया को अंतिम न मानें`
        : language === "pa"
          ? `ਬੈਂਕ ਵਿੱਚ ₹${bankMismatch[1]} ਦਿਖਦੇ ਹਨ ਜੋ ਖਾਤੇ ਵਿੱਚ ਦਰਜ ਨਹੀਂ; ਬਕਾਏ ਨੂੰ ਅੰਤਿਮ ਨਾ ਮੰਨੋ`
          : value;
    }
    const lineCount = trimmed.match(/^(\d+) non-empty text lines detected\.$/);
    if (lineCount) return `${lineCount[1]} ${table["non-empty text lines detected."] || "non-empty text lines detected."}`;
    const sourceLine = trimmed.match(/^line (\d+)$/i);
    if (sourceLine) {
      return language === "hi"
        ? `पंक्ति ${sourceLine[1]}`
        : language === "pa"
          ? `ਲਾਈਨ ${sourceLine[1]}`
          : value;
    }
    const status = value.match(/^Case status: (READY|HOLD|ASK)$/);
    if (status) return `${table["Case status: " + status[1]] || value}`;
    const prefixes = [
      "In this session: ",
      "Could not load case overview: ",
      "Could not prepare preview: ",
      "Could not extract details: ",
      "Could not load queue: ",
      "Upload failed: ",
    ];
    for (const prefix of prefixes) {
      if (value.startsWith(prefix)) return (table[prefix] || prefix) + value.slice(prefix.length);
    }
    return value;
  }

  function applyLanguage(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script,style,textarea,pre,[data-original-text]")) continue;
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      node.nodeValue = translateText(originals.get(node));
    }

    const elements = [];
    if (root.matches && root.matches("[placeholder],[title],[aria-label]")) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll("[placeholder],[title],[aria-label]"));
    elements.forEach(element => {
      if (!attributeOriginals.has(element)) {
        attributeOriginals.set(element, {
          placeholder: element.getAttribute("placeholder"),
          title: element.getAttribute("title"),
          ariaLabel: element.getAttribute("aria-label"),
        });
      }
      const base = attributeOriginals.get(element);
      if (base.placeholder !== null) element.setAttribute("placeholder", translateText(base.placeholder));
      if (base.title !== null) element.setAttribute("title", translateText(base.title));
      if (base.ariaLabel !== null) element.setAttribute("aria-label", translateText(base.ariaLabel));
    });
  }

  function setLanguage(next, persist = true) {
    language = strings[next] || next === "en" ? next : "en";
    document.documentElement.lang = language === "pa" ? "pa" : language;
    document.title = language === "hi"
      ? "भूमि बंधु | कृषि साथी"
      : language === "pa"
        ? "ਭੂਮੀ ਬੰਧੂ | ਖੇਤੀ ਸਾਥੀ"
        : "Bhoomi Bandhu | Krishi Saathi";
    if (persist) localStorage.setItem("bhoomi-language", language);
    document.querySelectorAll("#languageSelector,#preferredLanguage").forEach(select => {
      select.value = language;
    });
    applyLanguage();
  }

  window.BhoomiI18n = {
    languageNames,
    setLanguage,
    getLanguage: () => language,
    t: translateText,
  };

  const savedLanguage = localStorage.getItem("bhoomi-language");
  setLanguage(savedLanguage || "en", false);
  if (!savedLanguage) document.getElementById("languageModal")?.classList.add("open");

  document.getElementById("languageSelector")?.addEventListener("change", event => {
    setLanguage(event.target.value);
  });
  document.getElementById("preferredLanguage")?.addEventListener("change", event => {
    document.getElementById("languageSelector").value = event.target.value;
  });
  document.getElementById("languageContinue")?.addEventListener("click", () => {
    setLanguage(document.getElementById("preferredLanguage").value);
    document.getElementById("languageModal").classList.remove("open");
  });
  document.getElementById("languageStartEnglish")?.addEventListener("click", () => {
    setLanguage("en");
    document.getElementById("languageModal").classList.remove("open");
  });

  new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) applyLanguage(node);
      else if (node.nodeType === Node.TEXT_NODE && node.parentElement) {
        applyLanguage(node.parentElement);
      }
    }));
  }).observe(document.body, { childList: true, subtree: true });
})();
