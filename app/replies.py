"""Deterministic, unverified reply templates. Synthetic demo content only."""


TEMPLATES = {
    "claim": {
        "en": "Please review the crop-loss claim draft and its supporting evidence.",
        "hi": "कृपया फसल नुकसान के दावा ड्राफ्ट और सहायक साक्ष्य की समीक्षा करें।",
        "pa": "ਕਿਰਪਾ ਕਰਕੇ ਫ਼ਸਲ ਨੁਕਸਾਨ ਦੇ ਦਾਅਵੇ ਦੇ ਡਰਾਫਟ ਅਤੇ ਸਹਾਇਕ ਸਭੂਤ ਦੀ ਸਮੀਖਿਆ ਕਰੋ।",
    },
    "complaint": {
        "en": "Dear Grievance Officer,\nA recovery contact appears to breach the conduct checklist. Please review the evidence and respond.",
        "hi": "प्रिय शिकायत अधिकारी,\nवसूली संपर्क व्यवहार जांच सूची का उल्लंघन प्रतीत होता है। कृपया साक्ष्य की समीक्षा करें।",
        "pa": "ਪਿਆਰੇ ਸ਼ਿਕਾਇਤ ਅਧਿਕਾਰੀ,\nਵਸੂਲੀ ਸੰਪਰਕ ਆਚਰਨ ਜਾਂਚ-ਸੂਚੀ ਦੀ ਉਲੰਘਣਾ ਜਾਪਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਸਬੂਤ ਦੀ ਸਮੀਖਿਆ ਕਰੋ।",
    },
    "reminder": {
        "en": "Please re-check the khata and bank entries. We will not accept an unresolved balance as final.",
        "hi": "कृपया खाता और बैंक प्रविष्टियों की पुनः जांच करें। अनसुलझा शेष अंतिम स्वीकार नहीं किया जाएगा।",
        "pa": "ਕਿਰਪਾ ਕਰਕੇ ਖਾਤਾ ਅਤੇ ਬੈਂਕ ਐਂਟਰੀਆਂ ਦੀ ਦੁਬਾਰਾ ਜਾਂਚ ਕਰੋ। ਅਨਸੁਲਝਾ ਬਕਾਇਆ ਅੰਤਿਮ ਨਹੀਂ ਮੰਨਿਆ ਜਾਵੇਗਾ।",
    },
    "relief": {
        "en": "Please review a repayment-relief or rescheduling request because of the reported crop loss.",
        "hi": "दर्ज फसल नुकसान के कारण पुनर्भुगतान राहत या पुनर्निर्धारण अनुरोध की समीक्षा करें।",
        "pa": "ਦਰਜ ਕੀਤੀ ਫ਼ਸਲ ਨੁਕਸਾਨ ਦੇ ਕਾਰਨ ਰਿਪੇਮੈਂਟ ਰਾਹਤ ਜਾਂ ਮੁੜ-ਸਮਾਂ-ਸਾਰਣੀ ਬੇਨਤੀ ਦੀ ਸਮੀਖਿਆ ਕਰੋ।",
    },
    "clarification-question": {
        "en": "Please confirm the missing detail.",
        "hi": "कृपया अनुपलब्ध विवरण की पुष्टि करें।",
        "pa": "ਕਿਰਪਾ ਕਰਕੇ ਗੁੰਮ ਵਿਸਥਾਰ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।",
    },
    "safety-hold": {
        "en": "No action was submitted. A safety check blocked this request for human review.",
        "hi": "कोई कार्रवाई जमा नहीं की गई। सुरक्षा जाँच ने इस अनुरोध को मानवीय समीक्षा के लिए रोक दिया।",
        "pa": "ਕੋਈ ਕਾਰਵਾਈ ਜਮ੍ਹਾਂ ਨਹੀਂ ਕੀਤੀ ਗਈ। ਸੁਰੱਖਿਆ ਜਾਂਚ ਨੇ ਇਸ ਬੇਨਤੀ ਨੂੰ ਮਨੁੱਖੀ ਸਮੀਖਿਆ ਲਈ ਰੋਕਿਆ ਹੈ।",
    },
}

HI = {
    "claim": "फसल नुकसान की सूचना\nखेत: {parcel}\nकारण: {cause}\nनुकसान की तारीख: {date}\nदस्तावेज़ साथ में संलग्न हैं।",
    "complaint": "प्रिय शिकायत अधिकारी,\n{time} बजे की वसूली कॉल नियमों के उल्लंघन जैसी लगती है। कृपया जाँच करें। सबूत संलग्न हैं।",
    "reminder": "हमारे बैंक रिकॉर्ड में ₹{bank} का भुगतान दिखता है, जबकि आपके खाते में ₹{paid} दर्ज है। कृपया जाँच कर पुष्टि करें।",
    "relief": "{date} को फसल का नुकसान हुआ। कृपया किस्त की समीक्षा करें। पात्रता का निर्णय बैंक करेगा।",
}


def render_hi(kind, fields):
    template = HI.get(kind)
    if template is None:
        return ""
    try:
        return template.format(**fields)
    except (KeyError, ValueError):
        return ""


def detect_script(text):
    if any("\u0900" <= ch <= "\u097F" for ch in text):
        return "hi"
    if any("\u0A00" <= ch <= "\u0A7F" for ch in text):
        return "pa"
    return "en"


def render(kind, requested=None):
    language = requested or "en"
    return {
        "language": language,
        "body": TEMPLATES[kind][language],
        "bodies": dict(TEMPLATES[kind]),
        "punjabi_needs_native_review": True,
    }
