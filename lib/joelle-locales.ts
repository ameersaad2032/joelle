export type Locale = "ar" | "en" | "ku";
export type ServiceSlug = "implants" | "smile-design" | "orthodontics" | "cosmetic-dentistry";

type ServiceCopy = {
  slug: ServiceSlug;
  number: string;
  title: string;
  en: string;
  description: string;
  overview: string;
  focus: string[];
  image: string;
};

type LocaleCopy = {
  language: string;
  dir: "rtl" | "ltr";
  nav: { about: string; services: string; specialist: string; technology: string; results: string; journal: string; contact: string };
  hero: { eyebrow: string; title: string; highlight: string; description: string; primary: string; secondary: string; note: string };
  journey: { eyebrow: string; title: string; highlight: string; description: string; steps: { title: string; kicker: string; description: string }[] };
  about: { eyebrow: string; title: string; highlight: string; description: string; note: string; link: string };
  servicesIntro: { eyebrow: string; title: string; highlight: string; description: string; disclaimer: string; open: string };
  services: ServiceCopy[];
  specialist: { eyebrow: string; title: string; highlight: string; description: string; name: string; role: string; link: string };
  digital: { eyebrow: string; title: string; highlight: string; description: string; steps: { title: string; description: string }[]; button: string; note: string };
  cases: { eyebrow: string; title: string; highlight: string; description: string; before: string; after: string; drag: string; note: string };
  principles: { eyebrow: string; title: string; highlight: string; items: { title: string; description: string }[] };
  journal: { eyebrow: string; title: string; highlight: string; description: string; read: string; articles: { category: string; title: string; excerpt: string }[] };
  faq: { eyebrow: string; title: string; highlight: string; description: string; items: { question: string; answer: string }[] };
  contact: { eyebrow: string; title: string; highlight: string; description: string; primary: string; address: string; visit: string; call: string; email: string; map: string };
  appointment: { eyebrow: string; title: string; description: string; name: string; namePlaceholder: string; phone: string; phonePlaceholder: string; treatment: string; general: string; submit: string; privacy: string; close: string };
  serviceDetail: { breadcrumbHome: string; breadcrumbServices: string; eyebrow: string; title: string; intro: string; pointsTitle: string; points: { title: string; description: string }[]; stepsTitle: string; steps: { title: string; description: string }[]; note: string; faqTitle: string; faq: { question: string; answer: string }[]; otherServices: string; book: string; back: string };
};

const media = "https://joellesc.iq/wp-content/uploads/2024/08/";
const sharedServices = {
  images: {
    implants: media + "qq2.webp",
    smile: media + "gg2.webp",
    orthodontics: media + "sss2.webp",
    cosmetic: media + "ee2.webp"
  }
};

export const localeCopy: Record<Locale, LocaleCopy> = {
  ar: {
    language: "العربية",
    dir: "rtl",
    nav: { about: "عن جويل", services: "الخدمات", specialist: "الخبرة الطبية", technology: "التقنيات", results: "النتائج", journal: "المعرفة", contact: "التواصل" },
    hero: { eyebrow: "BAGHDAD / JOELLE SPECIALIZED CENTER", title: "العناية التي", highlight: "تُرى في التفاصيل.", description: "ابتسامتك ليست تفصيلاً عابراً. في مركز جويل، تبدأ الرعاية بفهم احتياجك، وتستمر بخيارات علاجية يحددها الطبيب المختص.", primary: "ابدأ رحلتك", secondary: "اكتشف تجربة جويل", note: "مركز جويل التخصصي لطب وتجميل الأسنان" },
    journey: { eyebrow: "THE JOELLE JOURNEY", title: "كل رحلة عناية", highlight: "تبدأ بنقطة.", description: "لا نختصر تجربتك في موعد أو إجراء. نرتّبها كرحلة واضحة، من أول سؤال إلى متابعة العناية.", steps: [
      { title: "نستمع", kicker: "LISTEN", description: "نفهم ما يقلقك، وما تتطلع إليه من صحة وجمال." },
      { title: "نقيّم", kicker: "UNDERSTAND", description: "نبدأ من حالة الأسنان واللثة والاحتياج الفعلي." },
      { title: "نخطّط", kicker: "PLAN", description: "تتضح الخيارات المناسبة قبل اتخاذ قرار العلاج." },
      { title: "نعتني", kicker: "CARE", description: "تبدأ رحلة العلاج بمتابعة الطبيب المختص." }
    ] },
    about: { eyebrow: "ABOUT JOELLE", title: "رعاية متخصصة،", highlight: "بفهم إنساني.", description: "مركز جويل التخصصي لطب وتجميل الأسنان يقدم خدمات العناية بالأسنان والتجميل من خلال فريق طبي متخصص.", note: "نؤمن أن القرار الطبي الجيد يبدأ بالاستماع، وأن النتيجة الأجمل هي التي تحترم صحة الفم وتفاصيل كل ابتسامة.", link: "تعرّف على الخبرة الطبية" },
    servicesIntro: { eyebrow: "SPECIALIZED SERVICES", title: "خدمات تبدأ من", highlight: "احتياجك الحقيقي.", description: "لكل حالة تفاصيلها. تعرّف على أبرز خدمات مركز جويل، ثم ناقش الخيار الأنسب مع الطبيب المختص.", disclaimer: "تُحدّد ملاءمة كل إجراء بعد فحص الحالة وتقييم الطبيب المختص.", open: "تفاصيل الخدمة" },
    services: [
      { slug: "implants", number: "01", title: "زراعة الأسنان", en: "DENTAL IMPLANTS", description: "تعويض الأسنان المفقودة بخطة تراعي صحة الفم وعظم الفك واحتياجات كل حالة.", overview: "عند فقدان سن أو أكثر، يناقش الطبيب خيارات التعويض بعد تقييم صحة الفم واللثة وعظم الفك. تختلف الخطة بحسب موقع السن المفقود والحالة العامة.", focus: ["تقييم اللثة والعظم وصحة الفم في منطقة السن المفقود.","مراجعة خيارات تعويض السن وشرح مزايا كل خيار وحدوده.","تحديد مدى ملاءمة الزراعة والخطوات التي قد تحتاجها الحالة."], image: sharedServices.images.implants },
      { slug: "smile-design", number: "02", title: "ابتسامة هوليود", en: "SMILE AESTHETICS", description: "تحسين مظهر الابتسامة مع مراعاة التناسق الطبيعي وشكل الأسنان والوجه.", overview: "يركز تصميم الابتسامة على تحسين مظهرها مع مراعاة شكل الأسنان واللثة وتناسقها مع ملامح الوجه. يبدأ الاختيار بفهم ما ترغب بتغييره وتقييم صحة الفم.", focus: ["مراجعة شكل الأسنان واللثة وتناسق الابتسامة.","مناقشة التغييرات المرغوبة والبدائل التجميلية المتاحة.","اختيار خطة تراعي صحة الأسنان والنتيجة الطبيعية المناسبة لك."], image: sharedServices.images.smile },
      { slug: "orthodontics", number: "03", title: "تقويم الأسنان", en: "ORTHODONTICS", description: "تنظيم اصطفاف الأسنان وتحسين الإطباق بما يناسب الاحتياج الطبي لكل مراجع.", overview: "يهدف تقويم الأسنان إلى تنظيم اصطفاف الأسنان وتحسين الإطباق وفق احتياج كل حالة. يحدد الطبيب الخيارات المناسبة بعد تقييم الأسنان وطريقة تطابق الفكين.", focus: ["تقييم اصطفاف الأسنان وطريقة تطابق الفكين.","مناقشة خيارات التقويم التي تناسب الحالة واحتياجاتها.","شرح المتابعة والمدة التقديرية بعد الفحص السريري."], image: sharedServices.images.orthodontics },
      { slug: "cosmetic-dentistry", number: "04", title: "تجميل الأسنان", en: "COSMETIC DENTISTRY", description: "عناية تجميلية تهتم بالتفاصيل الصغيرة التي تصنع فرقاً في مظهر الابتسامة.", overview: "تشمل العناية التجميلية خيارات لتحسين مظهر الأسنان وتفاصيل الابتسامة. يراجع الطبيب بنية الأسنان وصحة اللثة قبل مناقشة الإجراءات المناسبة.", focus: ["فحص بنية الأسنان وصحة اللثة وأي ترميمات سابقة.","تحديد التفاصيل التي يمكن تحسينها والخيارات المتاحة.","موازنة الهدف التجميلي مع الحفاظ على صحة الأسنان."], image: sharedServices.images.cosmetic }
    ],
    specialist: { eyebrow: "THE SPECIALIST", title: "الخبرة الطبية", highlight: "تصنع الثقة.", description: "التعرّف على الطبيب وفهم نهجه جزء من شعورك بالاطمئنان قبل بدء العلاج.", name: "د. زيد جمال الكناني", role: "أخصائي طب أسنان", link: "الموقع الرسمي لمركز جويل" },
    digital: { eyebrow: "DIGITAL SMILE EXPERIENCE", title: "التقنية تمنحك", highlight: "نظرة أوضح.", description: "يوفر مركز جويل أداة تقييم بصري أولي للابتسامة تبدأ برفع صورتين واضحتين، ثم استكمال بيانات التواصل والتحقق من الرمز المرسل عبر واتساب.", steps: [
      { title: "رفع الصور", description: "ابتسامة أمامية وصورة مقربة" },
      { title: "الموافقة والبيانات", description: "معلومات التواصل والموافقة على استخدام الصور" },
      { title: "رمز التحقق", description: "إدخال الرمز المرسل عبر واتساب" },
      { title: "النتيجة الأولية", description: "تظهر بعد إكمال الخطوات المطلوبة" }
    ], button: "انتقل إلى أداة التقييم", note: "راجع سياسة الخصوصية قبل رفع الصور. التقييم البصري لا يُعد تشخيصاً طبياً ولا يغني عن الفحص السريري." },
    cases: { eyebrow: "REAL PATIENT RESULTS", title: "النتائج لا تحتاج", highlight: "إلى مبالغة.", description: "شاهد مجموعة من الحالات المنشورة من مركز جويل، وقارن الصور قبل العلاج وبعده بنفسك.", before: "قبل", after: "بعد", drag: "اسحب المؤشر للمقارنة", note: "النتائج تختلف من شخص إلى آخر بحسب الحالة وخطة العلاج. الصور المعروضة لأغراض التعريف بأعمال المركز." },
    principles: { eyebrow: "THE JOELLE STANDARD", title: "العناية الجيدة", highlight: "تُبنى على التوازن.", items: [
      { title: "دقة في القرار", description: "فهم الحالة قبل اختيار الإجراء المناسب." },
      { title: "اهتمام بالتفاصيل", description: "النظر إلى صحة الفم والابتسامة كجزء واحد." },
      { title: "استمرارية العناية", description: "تجربة واضحة تبدأ بالاستشارة وتمتد إلى المتابعة." }
    ] },
    journal: { eyebrow: "THE DENTAL JOURNAL", title: "المعرفة جزء", highlight: "من العناية.", description: "مختارات من أرشيف مركز جويل المنشور، تتضمن مواد وتصريحات طبية للدكتور زيد جمال الكناني.", read: "اقرأ المادة الأصلية", articles: [
      { category: "ENAMEL & DIET", title: "الفواكه الحمضية وتآكل مينا الأسنان", excerpt: "مادة منشورة تتناول نصيحة د. زيد جمال الكناني بشأن الإفراط في الفواكه والعصائر الحمضية وتأثيرها في المينا." },
      { category: "ORAL HEALTH", title: "التدخين ومخاطر صحة الفم", excerpt: "تتناول المادة تصريحات د. زيد جمال الكناني حول آثار التدخين على الأسنان واللثة ومخاطر سرطان الفم." },
      { category: "DENTAL MYTHS", title: "الفرق بين الكلور المنزلي ومواد علاج العصب", excerpt: "توضيح منشور يفرّق بين مواد الاستخدام المنزلي والمواد الطبية المستخدمة ضمن علاج العصب." }
    ] },
    faq: { eyebrow: "GOOD TO KNOW", title: "قبل زيارتك،", highlight: "إليك ما يفيدك.", description: "إجابات موجزة تساعدك على معرفة الخطوة التالية.", items: [
      { question: "كيف أختار العلاج المناسب لحالتي؟", answer: "يبدأ الاختيار بتقييم الطبيب لحالة الأسنان واللثة واحتياجاتك. بعد ذلك تُشرح الخيارات المناسبة لك قبل اتخاذ قرار العلاج." },
      { question: "هل يمكنني حجز موعد مسبق؟", answer: "نعم. يمكنك الاتصال بالمركز على الرقم 07864489988 للاستفسار وتنسيق موعد الزيارة." },
      { question: "هل تقييم الابتسامة بالذكاء الاصطناعي يُعد تشخيصاً طبياً؟", answer: "لا. الأداة تقدم مراجعة بصرية أولية وفق الصور المرسلة، ولا تغني عن الفحص السريري أو تشخيص الطبيب المختص." },
      { question: "أين يقع مركز جويل؟", answer: "يقع المركز في بغداد، المنصور، مقابل مول المنصور، مجاور فرع جبار أبو الشربت." }
    ] },
    contact: { eyebrow: "YOUR NEXT STEP", title: "ابتسامتك القادمة", highlight: "تبدأ بمحادثة.", description: "تواصل مع مركز جويل للاستفسار وتنسيق موعدك مع الفريق المختص.", primary: "اطلب موعداً", address: "بغداد · المنصور · مقابل مول المنصور · مجاور فرع جبار أبو الشربت", visit: "زيارة", call: "اتصال", email: "البريد الإلكتروني", map: "افتح الموقع على الخريطة" },
    appointment: { eyebrow: "JOELLE / APPOINTMENT", title: "لنبدأ من استشارتك.", description: "أدخل بياناتك، وسنجهّز رسالة واتساب إلى المركز لتراجعها وتؤكد إرسالها بنفسك.", name: "الاسم الكامل", namePlaceholder: "اكتب اسمك", phone: "رقم الهاتف", phonePlaceholder: "07XXXXXXXXX", treatment: "الخدمة التي تهمك", general: "استشارة عامة", submit: "المتابعة إلى واتساب", privacy: "لن تُرسل الرسالة تلقائياً؛ ستفتح واتساب لتراجع التفاصيل وتضغط إرسال بنفسك.", close: "إغلاق نافذة الحجز" },
    serviceDetail: { breadcrumbHome: "الرئيسية", breadcrumbServices: "الخدمات", eyebrow: "JOELLE / DENTAL CARE", title: "رعاية تبدأ بالفهم", intro: "تعرّف على الخدمة، وناقش مع الطبيب المختص الخيارات التي تناسب حالتك بعد الفحص السريري.", pointsTitle: "ما الذي تتضمنه الاستشارة؟", points: [
      { title: "تقييم الحالة", description: "مراجعة صحة الفم والأسنان واللثة وفهم الاحتياج الفعلي." },
      { title: "شرح الخيارات", description: "مناقشة البدائل المناسبة وفوائدها وحدودها بوضوح." },
      { title: "خطة شخصية", description: "تحديد الخطوات التالية وفق الفحص واحتياجاتك الفردية." }
    ], stepsTitle: "رحلة العناية", steps: [
      { title: "الاستشارة", description: "الاستماع إلى أسئلتك وما تتطلع إليه من العلاج." },
      { title: "الفحص والتقييم", description: "تقييم سريري يساعد الطبيب على تحديد الخيارات." },
      { title: "الخطة والمتابعة", description: "الاتفاق على الخطوات المناسبة ومتابعة الرعاية." }
    ], note: "المعلومات هنا للتعريف بالخدمة فقط. يحدد الطبيب مدى ملاءمة أي إجراء بعد الفحص السريري ومراجعة تاريخك الصحي.", faqTitle: "أسئلة قد تهمك", faq: [
      { question: "هل تناسب هذه الخدمة جميع الحالات؟", answer: "لا توجد خطة واحدة تناسب الجميع. يحدد الطبيب مدى ملاءمة الخدمة بعد فحص الأسنان واللثة ومراجعة احتياجاتك." },
      { question: "كيف أبدأ؟", answer: "ابدأ بطلب استشارة من مركز جويل. سيساعدك الفريق على تنسيق موعد لمناقشة حالتك مع الطبيب." }
    ], otherServices: "استكشف خدمات أخرى", book: "اطلب استشارة", back: "العودة إلى الصفحة الرئيسية" }
  },
  en: {
    language: "English",
    dir: "ltr",
    nav: { about: "About", services: "Services", specialist: "Specialist", technology: "Technology", results: "Results", journal: "Journal", contact: "Contact" },
    hero: { eyebrow: "BAGHDAD / JOELLE SPECIALIZED CENTER", title: "Care that", highlight: "shows in every detail.", description: "Your smile is never a small detail. At JOELLE, care begins with understanding your needs and continues with treatment options guided by a qualified dentist.", primary: "Begin your journey", secondary: "Explore JOELLE", note: "JOELLE Specialized Dental Center" },
    journey: { eyebrow: "THE JOELLE JOURNEY", title: "Every care journey", highlight: "starts with a conversation.", description: "Your experience is more than an appointment or a procedure. We make the next steps clear, from your first question to ongoing care.", steps: [
      { title: "We listen", kicker: "LISTEN", description: "We understand your concerns and what matters to you." },
      { title: "We assess", kicker: "UNDERSTAND", description: "We begin with your oral health and individual needs." },
      { title: "We plan", kicker: "PLAN", description: "Your options are explained before a decision is made." },
      { title: "We care", kicker: "CARE", description: "Your care continues with guidance from the dental team." }
    ] },
    about: { eyebrow: "ABOUT JOELLE", title: "Specialist care,", highlight: "with a human approach.", description: "JOELLE Specialized Dental Center provides dental and aesthetic care through a specialist clinical team.", note: "We believe a considered decision begins with listening, and a meaningful result respects oral health as much as the details of every smile.", link: "Meet the specialist" },
    servicesIntro: { eyebrow: "SPECIALIZED SERVICES", title: "Care shaped around", highlight: "what matters to you.", description: "Every case is different. Explore JOELLE's key services, then discuss the most suitable option with your dentist.", disclaimer: "Suitability for any procedure is determined after a clinical examination.", open: "Explore service" },
    services: [
      { slug: "implants", number: "01", title: "Dental implants", en: "DENTAL IMPLANTS", description: "Tooth replacement options planned around your oral health, jawbone condition and individual needs.", overview: "When one or more teeth are missing, your dentist can discuss replacement options after assessing your oral health, gums and jawbone. The right plan depends on the location of the missing tooth and your individual condition.", focus: ["Assess gum health, jawbone condition and the area around the missing tooth.","Review available tooth-replacement options, including their benefits and limitations.","Determine whether implants may be suitable and whether further assessment is needed."], image: sharedServices.images.implants },
      { slug: "smile-design", number: "02", title: "Smile design", en: "SMILE AESTHETICS", description: "Aesthetic options that consider natural proportions, tooth shape and facial harmony.", overview: "Smile design focuses on improving the appearance of your smile while considering tooth shape, gum contours and facial proportions. The conversation begins with what you would like to change and an assessment of your oral health.", focus: ["Review tooth shape, gum contours and overall smile proportions.","Discuss your aesthetic goals and the available options.","Consider an approach that respects oral health and a natural-looking result."], image: sharedServices.images.smile },
      { slug: "orthodontics", number: "03", title: "Orthodontics", en: "ORTHODONTICS", description: "Approaches to tooth alignment and bite correction based on your clinical needs.", overview: "Orthodontic care aims to improve tooth alignment and bite relationships according to each patient's needs. Your dentist will discuss suitable options after assessing your teeth and bite.", focus: ["Assess tooth alignment and how the upper and lower teeth meet.","Discuss orthodontic options in relation to your clinical needs.","Explain the expected review schedule and estimated duration after examination."], image: sharedServices.images.orthodontics },
      { slug: "cosmetic-dentistry", number: "04", title: "Cosmetic dentistry", en: "COSMETIC DENTISTRY", description: "Aesthetic dental care focused on the small details that shape your smile.", overview: "Cosmetic dental care brings together options that may improve the appearance of teeth and smile details. Your dentist reviews tooth structure and gum health before discussing appropriate procedures.", focus: ["Review tooth structure, gum health and any existing restorations.","Identify the details you would like to improve and the available options.","Balance aesthetic goals with the preservation of dental health."], image: sharedServices.images.cosmetic }
    ],
    specialist: { eyebrow: "THE SPECIALIST", title: "Clinical experience", highlight: "builds confidence.", description: "Getting to know the dentist and their approach can help you feel more informed before treatment begins.", name: "Dr Zaid Jamal Al-Kinani", role: "Dental specialist", link: "Visit the official JOELLE website" },
    digital: { eyebrow: "DIGITAL SMILE EXPERIENCE", title: "Technology gives you", highlight: "a clearer first look.", description: "JOELLE offers an initial visual smile assessment. It begins with two clear photos, followed by contact details and a verification code sent through WhatsApp.", steps: [
      { title: "Upload photos", description: "A front-facing smile and a closer image" },
      { title: "Consent & details", description: "Contact information and image-use consent" },
      { title: "Verify your code", description: "Enter the code sent through WhatsApp" },
      { title: "Initial result", description: "Displayed after the required steps are complete" }
    ], button: "Open the assessment tool", note: "Please review the privacy policy before uploading photos. A visual assessment is not a clinical diagnosis and does not replace an in-person examination." },
    cases: { eyebrow: "REAL PATIENT RESULTS", title: "Results speak", highlight: "without exaggeration.", description: "Explore a selection of cases published by JOELLE and compare the before-and-after images.", before: "BEFORE", after: "AFTER", drag: "Drag to compare", note: "Results vary according to each case and treatment plan. Images are shared to illustrate work published by the centre." },
    principles: { eyebrow: "THE JOELLE STANDARD", title: "Good care", highlight: "is built on balance.", items: [
      { title: "Thoughtful decisions", description: "Understand the case before choosing a procedure." },
      { title: "Attention to detail", description: "Consider oral health and the smile as a whole." },
      { title: "Continuity of care", description: "A clear experience from consultation to follow-up." }
    ] },
    journal: { eyebrow: "THE DENTAL JOURNAL", title: "Knowledge is part", highlight: "of good care.", description: "A selection from JOELLE's published archive, including dental commentary by Dr Zaid Jamal Al-Kinani.", read: "Read the original article", articles: [
      { category: "ENAMEL & DIET", title: "Acidic fruits and tooth enamel erosion", excerpt: "A published item featuring Dr Zaid Jamal Al-Kinani's advice on excessive consumption of acidic fruits and juices." },
      { category: "ORAL HEALTH", title: "Smoking and oral health risks", excerpt: "A published discussion of smoking's effects on teeth and gums, and the risk of oral cancer." },
      { category: "DENTAL MYTHS", title: "Household bleach is not a root canal treatment", excerpt: "A clarification distinguishing household products from materials used in professional root canal care." }
    ] },
    faq: { eyebrow: "GOOD TO KNOW", title: "Before your visit,", highlight: "a few useful answers.", description: "Quick answers to help you understand what comes next.", items: [
      { question: "How do I choose the right treatment?", answer: "Your dentist first assesses your teeth, gums and needs. Suitable options are then explained before you make a decision." },
      { question: "Can I arrange an appointment in advance?", answer: "Yes. Call JOELLE on 0786 448 9988 to ask a question and arrange a visit." },
      { question: "Is the AI smile assessment a medical diagnosis?", answer: "No. It offers an initial visual review based on submitted photos and does not replace a clinical examination or a dentist's diagnosis." },
      { question: "Where is JOELLE located?", answer: "The centre is in Al Mansour, Baghdad, opposite Al Mansour Mall and next to the Jabbar Abu Al-Sharbatt branch." }
    ] },
    contact: { eyebrow: "YOUR NEXT STEP", title: "Your next smile", highlight: "starts with a conversation.", description: "Contact JOELLE to ask a question and arrange a consultation with the dental team.", primary: "Request an appointment", address: "Al Mansour · Baghdad · Opposite Al Mansour Mall · Next to Jabbar Abu Al-Sharbatt branch", visit: "VISIT", call: "CALL", email: "EMAIL", map: "Open map" },
    appointment: { eyebrow: "JOELLE / APPOINTMENT", title: "Let's start with a conversation.", description: "Add your details and we'll prepare a WhatsApp message for you to review and send.", name: "Full name", namePlaceholder: "Enter your name", phone: "Phone number", phonePlaceholder: "07XXXXXXXXX", treatment: "Service of interest", general: "General consultation", submit: "Continue to WhatsApp", privacy: "Your message is not sent automatically. WhatsApp opens so you can review the details and press send.", close: "Close appointment form" },
    serviceDetail: { breadcrumbHome: "Home", breadcrumbServices: "Services", eyebrow: "JOELLE / DENTAL CARE", title: "Care begins with understanding", intro: "Learn about the service and discuss the options that may suit your needs with a dentist after a clinical examination.", pointsTitle: "What does a consultation cover?", points: [
      { title: "Clinical assessment", description: "A review of your oral health, teeth, gums and individual concerns." },
      { title: "Clear options", description: "A discussion of suitable approaches, including their benefits and limitations." },
      { title: "A personal plan", description: "Next steps shaped by the examination and your individual needs." }
    ], stepsTitle: "Your care journey", steps: [
      { title: "Consultation", description: "Share your questions, concerns and expectations." },
      { title: "Examination", description: "A clinical assessment helps identify appropriate options." },
      { title: "Plan & follow-up", description: "Agree on suitable next steps and ongoing care." }
    ], note: "This page is for general information. A dentist can determine whether a procedure is suitable only after an examination and review of your health history.", faqTitle: "Questions you may have", faq: [
      { question: "Is this service suitable for everyone?", answer: "There is no single plan for every patient. Your dentist will assess your teeth, gums and needs before recommending an option." },
      { question: "How do I get started?", answer: "Request a consultation with JOELLE. The team can help arrange a visit to discuss your case with the dentist." }
    ], otherServices: "Explore other services", book: "Request a consultation", back: "Back to homepage" }
  },
  ku: {
    language: "کوردی",
    dir: "rtl",
    nav: { about: "دەربارەی جوێل", services: "خزمەتگوزارییەکان", specialist: "پسپۆڕ", technology: "تەکنەلۆژیا", results: "ئەنجامەکان", journal: "زانیاری", contact: "پەیوەندی" },
    hero: { eyebrow: "BAGHDAD / JOELLE SPECIALIZED CENTER", title: "چاودێرییەک کە", highlight: "لە وردەکارییەکاندا دەردەکەوێت.", description: "پێکەنینت شتێکی بچووک نییە. لە ناوەندی جوێل، چاودێری بە تێگەیشتن لە پێویستییەکانت دەست پێدەکات و بە هەڵبژاردەی چارەسەرییەکان بە ڕێنمایی پزیشکی پسپۆڕ بەردەوام دەبێت.", primary: "دەست بە گەشتەکەت بکە", secondary: "ئەزموونی جوێل ببینە", note: "ناوەندی پسپۆڕی جوێل بۆ پزیشکی و جوانکاری ددان" },
    journey: { eyebrow: "THE JOELLE JOURNEY", title: "هەر گەشتێکی چاودێری", highlight: "بە گفتوگۆیەک دەست پێدەکات.", description: "ئەزموونی تۆ تەنها کاتێک یان نەشتەرگەرییەک نییە. هەنگاوەکان ڕوون دەکەینەوە، لە یەکەم پرسیارەوە تا بەدواداچوونی چاودێری.", steps: [
      { title: "گوێ دەگرین", kicker: "LISTEN", description: "لە نیگەرانییەکانت و ئەوەی گرنگە بۆت تێدەگەین." },
      { title: "هەڵی دەسەنگێنین", kicker: "UNDERSTAND", description: "لە تەندروستی دەم و ددان و پێویستییە تایبەتییەکانت دەست پێدەکەین." },
      { title: "پلانی بۆ دادەنێین", kicker: "PLAN", description: "هەڵبژاردەکانت ڕوون دەکرێنەوە پێش بڕیاردان." },
      { title: "چاودێری دەکەین", kicker: "CARE", description: "چاودێری بە ڕێنمایی تیمی پزیشکی بەردەوام دەبێت." }
    ] },
    about: { eyebrow: "ABOUT JOELLE", title: "چاودێریی پسپۆڕانە،", highlight: "بە تێگەیشتنێکی مرۆیی.", description: "ناوەندی پسپۆڕی جوێل خزمەتگوزاریی پزیشکی و جوانکاری ددان پێشکەش دەکات لە ڕێگەی تیمێکی پزیشکی پسپۆڕەوە.", note: "باوەڕمان وایە بڕیاری پزیشکیی دروست بە گوێگرتن دەست پێدەکات، و ئەنجامی باش ئەوەیە کە تەندروستی دەم و وردەکارییەکانی هەر پێکەنینێک ڕەچاو بکات.", link: "ناسینی پسپۆڕ" },
    servicesIntro: { eyebrow: "SPECIALIZED SERVICES", title: "خزمەتگوزارییەکان بە پێی", highlight: "پێویستییە ڕاستەقینەکەت.", description: "هەر کەیسێک تایبەتمەندیی خۆی هەیە. خزمەتگوزارییە سەرەکییەکانی جوێل ببینە و پاشان لەگەڵ پزیشکی پسپۆڕ گفتوگۆ بکە.", disclaimer: "گونجاوی هەر ڕێکارێک دوای پشکنینی کلینیکی دیاری دەکرێت.", open: "وردەکاریی خزمەتگوزاری" },
    services: [
      { slug: "implants", number: "01", title: "چاندنی ددان", en: "DENTAL IMPLANTS", description: "هەڵبژاردەکانی جێگرەوەی ددان بە پلانی گونجاو لەگەڵ تەندروستی دەم و ئێسکی چەناگە و پێویستییە تایبەتییەکانت.", overview: "کاتێک یەک یان چەند ددانێک ون دەبێت، پزیشک دوای هەڵسەنگاندنی تەندروستی دەم و پووک و ئێسکی چەناگە هەڵبژاردەکانی جێگرەوە ڕوون دەکاتەوە. پلانی گونجاو بە شوێنی ددانی ونبوو و دۆخی تەندروستیتەوە پەیوەستە.", focus: ["هەڵسەنگاندنی تەندروستی پووک و ئێسکی چەناگە لە دەوروبەری ددانی ونبوو.","پێداچوونەوە بە هەڵبژاردەکانی جێگرەوەی ددان و سوود و سنوورەکانیان.","دیاریکردنی گونجاوی چاندنی ددان و ئەو هەنگاوانەی کە کەیسەکە پێویستی پێیان هەیە."], image: sharedServices.images.implants },
      { slug: "smile-design", number: "02", title: "دیزاینی پێکەنین", en: "SMILE AESTHETICS", description: "هەڵبژاردە جوانکارییەکان کە هاوسەنگیی سروشتی و شێوەی ددان و ڕوخسار لەبەرچاو دەگرن.", overview: "دیزاینی پێکەنین گرنگی بە باشترکردنی دیمەنی پێکەنین دەدات، لەگەڵ ڕەچاوکردنی شێوەی ددان و پووک و هاوسەنگی لەگەڵ ڕوخسار. گفتوگۆ بە تێگەیشتن لەو گۆڕانکارییانە دەست پێدەکات کە دەتەوێت.", focus: ["پێداچوونەوە بە شێوەی ددان و پووک و هاوسەنگیی پێکەنین.","گفتوگۆ لەبارەی ئەو گۆڕانکارییانەی دەتەوێت و هەڵبژاردە جوانکارییەکان.","هەڵبژاردنی پلانێک کە تەندروستی ددان و ئەنجامی سروشتی ڕەچاو بکات."], image: sharedServices.images.smile },
      { slug: "orthodontics", number: "03", title: "ڕێکخستنی ددان", en: "ORTHODONTICS", description: "ڕێکارەکانی ڕێکخستنی ددان و باشترکردنی پەیوەندیی ددان بە پێی پێویستیی کلینیکی.", overview: "ڕێکخستنی ددان ئامانجی باشترکردنی ڕیزبەندی ددان و پەیوەندیی نێوان فەکەکانە بەپێی پێویستیی هەر کەیسێک. پزیشک دوای پشکنینی ددان و جووتبوونیان هەڵبژاردەکان ڕوون دەکاتەوە.", focus: ["هەڵسەنگاندنی ڕیزبەندی ددان و شێوازی جووتبوونی فەکەکان.","گفتوگۆ لەبارەی هەڵبژاردەکانی ڕێکخستنی ددان بە پێی پێویستیی کەیسەکە.","ڕوونکردنەوەی بەدواداچوون و ماوەی پێشبینیکراو دوای پشکنین."], image: sharedServices.images.orthodontics },
      { slug: "cosmetic-dentistry", number: "04", title: "جوانکاری ددان", en: "COSMETIC DENTISTRY", description: "چاودێریی جوانکاری ددان کە گرنگی بە وردەکارییە بچووکەکان دەدات کە کاریگەرییان لەسەر پێکەنین هەیە.", overview: "چاودێریی جوانکاری ددان هەڵبژاردەکانی باشترکردنی دیمەنی ددان و وردەکارییەکانی پێکەنین لەخۆ دەگرێت. پزیشک پێش گفتوگۆ لەبارەی ڕێکارەکان، بنەمای ددان و تەندروستی پووک هەڵدەسەنگێنێت.", focus: ["پشکنینی بنەمای ددان و تەندروستی پووک و چاکسازییەکانی پێشوو.","دیاریکردنی ئەو وردەکارییانەی کە دەتوانرێت باشتر بکرێن و هەڵبژاردە بەردەستەکان.","هاوسەنگکردنی ئامانجی جوانکاری لەگەڵ پاراستنی تەندروستی ددان."], image: sharedServices.images.cosmetic }
    ],
    specialist: { eyebrow: "THE SPECIALIST", title: "ئەزموونی پزیشکی", highlight: "متمانە دروست دەکات.", description: "ناسینی پزیشک و شێوازی کاری ئەو یارمەتیت دەدات پێش دەستپێکردنی چارەسەر دڵنیاتر بیت.", name: "د. زەید جەمال ئەلکینانی", role: "پسپۆڕی پزیشکی ددان", link: "سەردانی ماڵپەڕی فەرمی جوێل" },
    digital: { eyebrow: "DIGITAL SMILE EXPERIENCE", title: "تەکنەلۆژیا یارمەتیت دەدات", highlight: "وێنەیەکی ڕوونتر ببینیت.", description: "جوێل ئامرازی هەڵسەنگاندنی بینراوی سەرەتایی پێکەنین پێشکەش دەکات. بە بارکردنی دوو وێنەی ڕوون دەست پێدەکات، پاشان زانیاریی پەیوەندی و کۆدی پشتڕاستکردنەوەی نێردراو لە ڕێگەی واتساپ تەواو دەکرێت.", steps: [
      { title: "بارکردنی وێنە", description: "وێنەی پێکەنینی ڕووبەڕوو و وێنەیەکی نزیک" },
      { title: "ڕەزامەندی و زانیاری", description: "زانیاریی پەیوەندی و ڕەزامەندی بۆ بەکارهێنانی وێنەکان" },
      { title: "پشتڕاستکردنەوە", description: "دانانی ئەو کۆدەی لە واتساپ دەنێردرێت" },
      { title: "ئەنجامی سەرەتایی", description: "دوای تەواوکردنی هەنگاوە پێویستەکان پیشان دەدرێت" }
    ], button: "کردنەوەی ئامرازی هەڵسەنگاندن", note: "پێش بارکردنی وێنەکان سیاسەتی تایبەتمەندی بخوێنەوە. هەڵسەنگاندنی بینراو تشخیصی پزیشکی نییە و جێگای پشکنینی کلینیکی ناگرێتەوە." },
    cases: { eyebrow: "REAL PATIENT RESULTS", title: "ئەنجامەکان پێویستیان", highlight: "بە زیادەڕەوی نییە.", description: "کۆمەڵێک لە کەیسە بڵاوکراوەکانی ناوەندی جوێل ببینە و وێنەکانی پێش و دوای چارەسەر بەراورد بکە.", before: "پێش", after: "دوای", drag: "بۆ بەراوردکردن بجوڵێنە", note: "ئەنجامەکان بەپێی کەیس و پلانی چارەسەر جیاوازن. وێنەکان بۆ ناساندنی کارە بڵاوکراوەکانی ناوەندن." },
    principles: { eyebrow: "THE JOELLE STANDARD", title: "چاودێریی باش", highlight: "لەسەر هاوسەنگی بنیاد دەنرێت.", items: [
      { title: "بڕیاری ورد", description: "تێگەیشتن لە کەیس پێش هەڵبژاردنی ڕێکار." },
      { title: "گرنگیدان بە وردەکاری", description: "تەندروستی دەم و پێکەنین وەک یەک تەواوکەر ببینە." },
      { title: "بەردەوامی چاودێری", description: "ئەزموونێکی ڕوون لە ڕاوێژەوە تا بەدواداچوون." }
    ] },
    journal: { eyebrow: "THE DENTAL JOURNAL", title: "زانیاری بەشێکە", highlight: "لە چاودێریی باش.", description: "هەڵبژاردەیەک لە ئەرشیفی بڵاوکراوەکانی جوێل، لەوانەش بۆچوونی پزیشکی د. زەید جەمال ئەلکینانی.", read: "خوێندنەوەی بابەتی سەرەکی", articles: [
      { category: "ENAMEL & DIET", title: "میوە ترشەکان و خورانی مینای ددان", excerpt: "بابەتێکی بڵاوکراوە دەربارەی ڕاسپاردەی د. زەید جەمال ئەلکینانی لەبارەی زۆرخواردنی میوە و شەربەتی ترش." },
      { category: "ORAL HEALTH", title: "جگەرەکێشان و مەترسییەکانی تەندروستی دەم", excerpt: "باسێکی بڵاوکراوە لە کاریگەریی جگەرەکێشان لەسەر ددان و پووک و مەترسیی شێرپەنجەی دەم." },
      { category: "DENTAL MYTHS", title: "جیاوازیی کلۆری ماڵەوە و ماددەکانی چارەسەری ڕەگی ددان", excerpt: "ڕوونکردنەوەیەک کە ماددە ماڵەوەییەکان لە ماددە پزیشکییەکانی چارەسەری ڕەگی ددان جیا دەکاتەوە." }
    ] },
    faq: { eyebrow: "GOOD TO KNOW", title: "پێش سەردانەکەت،", highlight: "ئەم وەڵامانە بخوێنەوە.", description: "وەڵامی کورت بۆ ئەوەی هەنگاوی داهاتوو بزانیت.", items: [
      { question: "چۆن چارەسەری گونجاو بۆ کەیسەکەم هەڵبژێرم؟", answer: "پزیشک سەرەتا ددان و پووک و پێویستییەکانت هەڵدەسەنگێنێت. پاشان هەڵبژاردە گونجاوەکان ڕوون دەکرێنەوە پێش بڕیاردانت." },
      { question: "دەتوانم پێشوەختە کات بگرم؟", answer: "بەڵێ. بۆ پرسیار و ڕێکخستنی کاتی سەردان پەیوەندی بە ژمارەی 0786 448 9988 بکە." },
      { question: "ئایا هەڵسەنگاندنی پێکەنین بە AI تشخیصی پزیشکییە؟", answer: "نەخێر. تەنها پێداچوونەوەیەکی بینراوی سەرەتاییە بە پشتبەستن بە وێنەکان و جێگای پشکنینی کلینیکی و دەستنیشانکردنی پزیشک ناگرێتەوە." },
      { question: "ناوەندی جوێل لە کوێیە؟", answer: "ناوەندەکە لە مەنسوور، بەغدا، بەرامبەر مۆڵی مەنسوور و لەتەنیشت لقەی جەبار ئەبو شەربەتە." }
    ] },
    contact: { eyebrow: "YOUR NEXT STEP", title: "پێکەنینی داهاتووت", highlight: "بە گفتوگۆیەک دەست پێدەکات.", description: "بۆ پرسیار و ڕێکخستنی ڕاوێژ پەیوەندی بە ناوەندی جوێل بکە.", primary: "داوای کات بکە", address: "مەنسوور · بەغدا · بەرامبەر مۆڵی مەنسوور · لەتەنیشت لقەی جەبار ئەبو شەربەت", visit: "سەردان", call: "پەیوەندی", email: "ئیمەیڵ", map: "کردنەوەی نەخشە" },
    appointment: { eyebrow: "JOELLE / APPOINTMENT", title: "با بە ڕاوێژێک دەست پێبکەین.", description: "زانیارییەکانت بنووسە؛ نامەیەکی واتساپ بۆت ئامادە دەکەین تا پێداچوونەوەی بکەیت و خۆت بینێریت.", name: "ناوی تەواو", namePlaceholder: "ناوت بنووسە", phone: "ژمارەی مۆبایل", phonePlaceholder: "07XXXXXXXXX", treatment: "خزمەتگوزارییەکەی دڵخوازت", general: "ڕاوێژی گشتی", submit: "بەردەوامبوون بۆ واتساپ", privacy: "نامەکە بەخۆکار نانێردرێت؛ واتساپ دەکرێتەوە تا زانیارییەکان بپشکنیت و خۆت بینێریت.", close: "داخستنی فۆڕمی کاتگرتن" },
    serviceDetail: { breadcrumbHome: "سەرەتا", breadcrumbServices: "خزمەتگوزارییەکان", eyebrow: "JOELLE / DENTAL CARE", title: "چاودێری بە تێگەیشتن دەست پێدەکات", intro: "دەربارەی خزمەتگوزارییەکە بخوێنەوە و دوای پشکنینی کلینیکی لەگەڵ پزیشکی پسپۆڕ گفتوگۆ لەبارەی هەڵبژاردە گونجاوەکان بکە.", pointsTitle: "ڕاوێژەکە چی لەخۆ دەگرێت؟", points: [
      { title: "هەڵسەنگاندنی کەیس", description: "پێداچوونەوە بە تەندروستی دەم و ددان و پووک و پێویستییە تایبەتییەکانت." },
      { title: "ڕوونکردنەوەی هەڵبژاردەکان", description: "گفتوگۆ لەبارەی ڕێکارە گونجاوەکان و سوود و سنوورەکانیان." },
      { title: "پلانی تایبەت", description: "دیاریکردنی هەنگاوەکانی داهاتوو بەپێی پشکنین و پێویستییەکانت." }
    ], stepsTitle: "گەشتی چاودێری", steps: [
      { title: "ڕاوێژ", description: "گوێگرتن لە پرسیار و نیگەرانی و چاوەڕوانییەکانت." },
      { title: "پشکنین", description: "هەڵسەنگاندنی کلینیکی بۆ دیاریکردنی هەڵبژاردە گونجاوەکان." },
      { title: "پلان و بەدواداچوون", description: "ڕێککەوتن لەسەر هەنگاوە گونجاوەکان و بەردەوامی چاودێری." }
    ], note: "ئەم زانیارییانە تەنها بۆ ناساندنی خزمەتگوزارییەکەن. پزیشک دوای پشکنینی کلینیکی و پێداچوونەوە بە مێژووی تەندروستیت گونجاوی ڕێکارەکە دیاری دەکات.", faqTitle: "پرسیارە باوەکان", faq: [
      { question: "ئایا ئەم خزمەتگوزارییە بۆ هەموو کەسێک گونجاوە؟", answer: "هیچ پلانێکی یەکسان بۆ هەموو کەسێک نییە. پزیشک دوای پشکنینی ددان و پووک و پێویستییەکانت هەڵبژاردەی گونجاو دیاری دەکات." },
      { question: "چۆن دەست پێبکەم؟", answer: "داوای ڕاوێژ لە ناوەندی جوێل بکە. تیمەکە یارمەتیت دەدات کاتێک ڕێکبخەیت بۆ گفتوگۆ لەگەڵ پزیشک." }
    ], otherServices: "خزمەتگوزارییەکانی دیکە ببینە", book: "داوای ڕاوێژ بکە", back: "گەڕانەوە بۆ سەرەتا" }
  }
};

export const serviceSlugs: ServiceSlug[] = ["implants", "smile-design", "orthodontics", "cosmetic-dentistry"];

export function isLocale(value: string): value is Locale {
  return value === "ar" || value === "en" || value === "ku";
}

export function getHomePath(locale: Locale): string {
  if (locale === "ar") return "/joelle/";
  return "/joelle/" + locale + "/";
}

export function getServicePath(locale: Locale, slug: ServiceSlug): string {
  if (locale === "ar") return "/joelle/services/" + slug + "/";
  return "/joelle/" + locale + "/services/" + slug + "/";
}
