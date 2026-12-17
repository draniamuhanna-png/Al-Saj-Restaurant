/* =====================================================================
   موقع المطعم — المنيو، السلة، التوصيل، حجز الطاولات، المناسبات، الدفع عبر واتساب
   كل البيانات في config.js (window.SITE)، وهذا الملف لا يحتاج تعديلاً
   ===================================================================== */
(() => {
'use strict';
const S = window.SITE || {};
const T0 = {"ar": {"heroT": "أطباق تُحضَّر بحب", "heroS": "اطلب أكلك المفضل، أو احجز طاولتك وجهّز مناسبتك", "heroB": "اطلب الآن", "wd": "أيام العمل", "wh": "ساعات العمل", "loc": "موقعنا", "actOrder": "اطلب أونلاين", "actOrderS": "توصيل أو استلام", "actBook": "احجز طاولة", "actBookS": "للعائلة أو لمناسبة", "actOcc": "جهّز مناسبتك", "actOccS": "عيد ميلاد، خطوبة وأكثر", "best": "الأكثر طلباً", "menu": "المنيو", "soldOut": "نفد اليوم", "tagSpicy": "حار", "tagVeg": "نباتي", "tagNew": "جديد", "tagBest": "الأكثر طلباً", "from": "من", "size": "الحجم", "required": "إجباري", "optional": "اختياري", "pickOne": "اختر واحداً", "pickMany": "اختر ما تريد", "note": "ملاحظة", "notePh": "مثال: بدون بصل", "add": "أضف للسلة", "update": "تحديث", "added": "أُضيف للسلة", "needOpt": "اختر من: ", "cart": "سلتك", "viewCart": "عرض السلة", "emptyCart": "سلتك فارغة", "subtotal": "المجموع", "delFee": "التوصيل", "total": "الإجمالي", "next": "التالي", "back": "رجوع", "edit": "تعديل", "remove": "حذف", "minOrder": "الحد الأدنى للطلب", "minLeft": "أضف بقيمة {n} لتصل للحد الأدنى", "paused": "الطلبات متوقفة مؤقتاً", "howGet": "كيف تستلم طلبك؟", "delivery": "توصيل", "pickup": "استلام من المطعم", "zone": "المنطقة", "pickZone": "اختر منطقتك", "addr": "العنوان بالتفصيل", "addrPh": "الشارع، العمارة، الطابق", "landmark": "علامة مميزة (اختياري)", "when": "الوقت", "now": "بأسرع وقت", "later": "موعد لاحق", "prep": "وقت التحضير", "name": "الاسم", "phone": "رقم الجوال", "genNote": "ملاحظة عامة (اختياري)", "fill": "أكمل: ", "payT": "الدفع", "howPay": "كيف تريد أن تكمل؟", "payNow": "ادفع الآن", "payNowS": "ادفع من تطبيقك وأرفق صورة الإيصال", "share": "أرسل للمحل أولاً", "shareS": "يؤكد المحل طلبك ثم تدفع", "method": "طريقة الدفع", "payTo": "حوّل المبلغ إلى", "holder": "باسم", "copy": "نسخ", "copied": "تم النسخ", "receipt": "صورة إيصال الدفع", "receiptAdd": "أرفق صورة الإيصال", "receiptChange": "تغيير الصورة", "receiptNeed": "أرفق صورة الإيصال أولاً", "receiptHint": "صوّر شاشة الدفع من تطبيقك ثم اخترها هنا", "quoteNote": "الأسعار حسب الطلب: يرسل لك المحل عرض السعر على واتساب", "shareNote": "نرسل للمحل فاتورة بكل اختياراتك. بعد الاتفاق والدفع أرسل صورة الإيصال في المحادثة نفسها.", "send": "إرسال على واتساب", "sendBook": "إرسال طلب الحجز", "sendQuote": "اطلب عرض سعر", "doneT": "تم تجهيز طلبك", "orderNo": "رقم الطلب", "doneS": "أرسل الرسالة في واتساب حتى تصل للمحل.", "step1": "أرسل الرسالة الجاهزة في واتساب", "step2": "أرسل صورة الإيصال في المحادثة نفسها", "step2s": "بعد اتفاقك مع المحل وتحويل المبلغ، أرسل صورة الإيصال في المحادثة نفسها", "step3": "سيؤكد لك الموظف استلام الطلب", "sendRec": "أرسل صورة الإيصال", "sendFiles": "أرسل الصور", "recManual": "افتح محادثة المحل وأرفق الصورة من معرض الصور.", "openChat": "فتح محادثة المحل", "saveInv": "حفظ الفاتورة كصورة", "reopen": "إعادة فتح الرسالة", "newOrder": "تم، العودة للرئيسية", "bookT": "احجز طاولة", "date": "التاريخ", "time": "وقت الوصول", "hours": "مدة الحجز", "hoursN": "{n} ساعة", "people": "عدد الأشخاص", "kids": "كراسي أطفال", "area": "مكان الجلوس", "kind": "نوع الحجز", "family": "عائلة", "occasion": "مناسبة", "occType": "نوع المناسبة", "bookFree": "الحجز مجاني", "bookDep": "عربون الحجز", "bookDepS": "يُخصم من فاتورتك", "bookHour": "سعر الحجز", "perHour": "للساعة", "perTable": "للطاولة", "perPerson": "للشخص", "terms": "شروط الحجز", "occT": "جهّز مناسبتك", "budget": "ميزانيتك (اختياري)", "budgetPh": "اكتب المبلغ", "remain": "المتبقي", "over": "تجاوزت الميزانية بـ", "addons": "الإضافات", "cakeT": "الكيك", "cakeAdd": "أضف كيكة", "cakeNo": "بدون كيك", "design": "التصميم", "cakeSize": "الحجم", "layers": "الطبقات", "flavor": "النكهة", "color": "اللون", "writing": "الكتابة على الكيك", "writingPh": "مثال: كل عام وأنتِ بخير يا سارة", "printPh": "طباعة صورة على الكيك", "refImg": "صورة مرجعية (اختياري)", "refAdd": "أرفق صورة لكيك أعجبك", "cakeNote": "ملاحظة للكيك (اختياري)", "cakeNotePh": "مثال: إضافة ورد طبيعي", "summary": "ملخص الحجز", "bookingFee": "رسوم الحجز", "occTotal": "المناسبة", "cakeTotal": "الكيك", "due": "المطلوب دفعه", "quote": "بعرض سعر", "pick": "اختر", "none": "لا يوجد", "closed": "مغلق الآن · يمكنك الطلب لموعد لاحق", "share2": "مشاركة", "msgOrder": "طلب جديد", "msgBook": "طلب حجز طاولة", "msgQuote": "طلب عرض سعر لمناسبة", "msgPayNow": "دفعتُ وسأرسل صورة الإيصال في هذه المحادثة", "msgShare": "أرجو تأكيد الطلب والمبلغ قبل الدفع", "msgCash": "الدفع عند الاستلام", "msgFiles": "الصور مرفقة مع الطلب", "call": "اتصل", "orderType": "نوع الطلب", "item": "صنف", "sizesQ": "اختر الأحجام والعدد", "sizesQS": "يمكنك طلب أكثر من حجم", "needSize": "اختر حجماً واحداً على الأقل", "ingr": "المكونات", "ingrS": "اضغط على المكوّن لإزالته", "without": "بدون", "allergy": "حساسية من أطعمة؟", "allergyS": "اختر ما يناسبك أو اكتبه، ليصل للمطبخ بوضوح", "allergyPh": "مثال: حساسية من الفول السوداني", "allergyMsg": "⚠ حساسية", "allergyNone": "لا يوجد", "noticeOk": "حسناً", "occSupT": "تجهيزات المناسبة", "occSupS": "بالخطوة التالية تختار: {g}", "occSupB": "اختر التجهيزات", "nextSup": "التالي: اختيار التجهيزات", "jump": "انتقل إلى", "planT": "اختر طاولتك", "planS": "اضغط على الطاولة لتثبيت الدبوس عليها", "tableN": "طاولة {n}", "seats": "{n} كراسي", "beside": "بجانب", "table": "الطاولة", "pickTable": "اختر طاولة من المخطط", "tooMany": "الطاولة تتسع لـ {n} فقط", "video": "فيديو", "orderImg": "صورة الطلب", "sendImg": "أرسل صورة الطلب للمحل", "sendImgS": "على الجوال تُرسل الصورة مباشرة في واتساب. من الكمبيوتر احفظها ثم أرفقها في محادثة المحل.", "saveImg": "حفظ صورة الطلب", "sendAll": "إرسال الطلب مع صورته", "sendTxt": "إرسال نص الطلب فقط", "pickChat": "اختر محادثة المحل في واتساب", "step1i": "أرسل صورة الطلب في نفس المحادثة", "qty": "العدد", "arrive": "وقت الوصول", "branch": "الفرع", "locSel": "الموقع المختار", "orders": "الطلبات", "qtyH": "الكمية", "price": "السعر", "recAtt": "الإيصال مرفق", "printImg": "صورة الطباعة على الكيك", "persT": "صاحب المناسبة", "persWho": "عيد الميلاد لـ", "child": "طفل", "adult": "راشد", "persName": "الاسم", "persNamePh": "مثال: سارة", "persAge": "العمر", "persS": "نستخدم العمر لبالونات الأرقام وشمعة الأرقام والرقم على الكيك", "ageNum": "الرقم", "ageFirst": "اكتب العمر بالأعلى", "ageN": "{n} سنة", "ageNeed": "اكتب العمر لبالونات أو شمعة الأرقام", "cakeNum": "الرقم على الكيك", "cakeNumPh": "مثال: 7", "wishTxt": "كل عام وأنت بخير يا {n}", "printChange": "تغيير صورة الطباعة", "printAdd": "أرفق الصورة التي ستُطبع على الكيك", "printS": "تصل الصورة للمحل مع صورة الطلب", "printNeed": "أرفق صورة الطباعة على الكيك", "printSent": "الصورة مرفقة", "printWith": "ومعها صورة الطباعة على الكيك.", "cakeEx": "تعديلات أخرى", "ageN2": "{n} سنوات", "tablesN": "طاولات {n}", "tablesM": "الطاولات (مدموجة)", "mergeS": "تحتاج مكاناً أكبر؟ اضغط طاولة ثانية لدمجها، وتُجمع الكراسي", "merged": "دمجنا الطاولات: {n} كراسي", "noMergeT": "هذه الطاولة لا تُدمج مع غيرها، فاخترناها وحدها", "shareHint": "عند الضغط اختر واتساب ثم محادثة المحل، فتصل الرسالة والصور معاً", "doneShare": "أُرسل طلبك", "doneShareS": "وصلت الرسالة مع صورة الطلب للمحادثة التي اخترتها. سيؤكد لك الموظف الاستلام.", "doneSave": "بقي إرفاق الصور", "doneSaveS": "فتحنا محادثة المحل برسالة الطلب، وحفظنا {n} على جهازك. أرفقها في المحادثة نفسها.", "doneRetry": "طلبك جاهز للإرسال", "doneRetryS": "اضغط إرسال واختر محادثة المحل في واتساب.", "resend": "إعادة الإرسال", "saveAgain": "حفظ الصور مرة أخرى", "addsT": "أضف بجانب طلبك", "addsS": "اختياري · اختر العدد", "each": "للواحدة", "offers": "العروض", "offerB": "عرض", "results": "نتائج البحث", "noRes": "لا توجد أصناف مطابقة. جرّب كلمة أخرى أو أزل الفلتر.", "searchPh": "ابحث عن صنف…", "filter": "فلتر", "fOffers": "العروض فقط", "sortLow": "الأقل سعراً", "sortHigh": "الأعلى سعراً", "clearF": "مسح", "piece": "قطعة", "perUnit": "خصّص كل قطعة", "perUnitS": "اختر قطعة لتغيير مكوناتها وخياراتها وحدها", "allUnits": "الكل", "sameAll": "مثل الكل", "editing": "تعدّل الآن"}, "en": {"heroT": "Dishes made with love", "heroS": "Order your favorites, or book a table and plan your occasion", "heroB": "Order now", "wd": "Working days", "wh": "Working hours", "loc": "Our location", "actOrder": "Order online", "actOrderS": "Delivery or pickup", "actBook": "Book a table", "actBookS": "For family or an occasion", "actOcc": "Plan your occasion", "actOccS": "Birthday, engagement and more", "best": "Most ordered", "menu": "Menu", "soldOut": "Sold out today", "tagSpicy": "Spicy", "tagVeg": "Vegetarian", "tagNew": "New", "tagBest": "Popular", "from": "from", "size": "Size", "required": "Required", "optional": "Optional", "pickOne": "Pick one", "pickMany": "Pick any", "note": "Note", "notePh": "e.g. no onions", "add": "Add to cart", "update": "Update", "added": "Added to cart", "needOpt": "Choose: ", "cart": "Your cart", "viewCart": "View cart", "emptyCart": "Your cart is empty", "subtotal": "Subtotal", "delFee": "Delivery", "total": "Total", "next": "Next", "back": "Back", "edit": "Edit", "remove": "Remove", "minOrder": "Minimum order", "minLeft": "Add {n} more to reach the minimum", "paused": "Orders are paused for now", "howGet": "How do you want your order?", "delivery": "Delivery", "pickup": "Pickup", "zone": "Area", "pickZone": "Choose your area", "addr": "Full address", "addrPh": "Street, building, floor", "landmark": "Landmark (optional)", "when": "Time", "now": "As soon as possible", "later": "Later time", "prep": "Preparation time", "name": "Name", "phone": "Mobile number", "genNote": "General note (optional)", "fill": "Please fill: ", "payT": "Payment", "howPay": "How would you like to continue?", "payNow": "Pay now", "payNowS": "Pay from your app and attach the receipt", "share": "Send to the shop first", "shareS": "The shop confirms, then you pay", "method": "Payment method", "payTo": "Transfer the amount to", "holder": "Name", "copy": "Copy", "copied": "Copied", "receipt": "Payment receipt photo", "receiptAdd": "Attach receipt photo", "receiptChange": "Change photo", "receiptNeed": "Attach the receipt photo first", "receiptHint": "Take a screenshot of the payment in your app, then pick it here", "quoteNote": "Prices on request: the shop will send you a quote on WhatsApp", "shareNote": "We send the shop an invoice with all your choices. After you agree and pay, send the receipt photo in the same chat.", "send": "Send on WhatsApp", "sendBook": "Send booking request", "sendQuote": "Request a quote", "doneT": "Your order is ready to send", "orderNo": "Order number", "doneS": "Send the message in WhatsApp so it reaches the shop.", "step1": "Send the ready message in WhatsApp", "step2": "Send the receipt photo in the same chat", "step2s": "After you agree with the shop and pay, send the receipt photo in the same chat", "step3": "Staff will confirm they received your order", "sendRec": "Send receipt photo", "sendFiles": "Send photos", "recManual": "Open the shop chat and attach the photo from your gallery.", "openChat": "Open the shop chat", "saveInv": "Save invoice as image", "reopen": "Open the message again", "newOrder": "Done, back to home", "bookT": "Book a table", "date": "Date", "time": "Arrival time", "hours": "Duration", "hoursN": "{n} h", "people": "Number of people", "kids": "Kids chairs", "area": "Seating area", "kind": "Booking type", "family": "Family", "occasion": "Occasion", "occType": "Occasion type", "bookFree": "Booking is free", "bookDep": "Booking deposit", "bookDepS": "Deducted from your bill", "bookHour": "Booking price", "perHour": "per hour", "perTable": "per table", "perPerson": "per person", "terms": "Booking terms", "occT": "Plan your occasion", "budget": "Your budget (optional)", "budgetPh": "Enter amount", "remain": "Remaining", "over": "Over budget by", "addons": "Add-ons", "cakeT": "Cake", "cakeAdd": "Add a cake", "cakeNo": "No cake", "design": "Design", "cakeSize": "Size", "layers": "Tiers", "flavor": "Flavor", "color": "Color", "writing": "Writing on the cake", "writingPh": "e.g. Happy birthday Sara", "printPh": "Print a photo on the cake", "refImg": "Reference photo (optional)", "refAdd": "Attach a cake photo you like", "cakeNote": "Cake note (optional)", "cakeNotePh": "e.g. add fresh flowers", "summary": "Booking summary", "bookingFee": "Booking fee", "occTotal": "Occasion", "cakeTotal": "Cake", "due": "Amount to pay", "quote": "On quote", "pick": "Choose", "none": "None", "closed": "Closed now · you can order for a later time", "share2": "Share", "msgOrder": "New order", "msgBook": "Table booking request", "msgQuote": "Occasion quote request", "msgPayNow": "I paid and will send the receipt photo in this chat", "msgShare": "Please confirm the order and amount before I pay", "msgCash": "Cash on delivery", "msgFiles": "Images are attached with the order", "call": "Call", "orderType": "Order type", "item": "item", "sizesQ": "Pick sizes and quantity", "sizesQS": "You can order more than one size", "needSize": "Choose at least one size", "ingr": "Ingredients", "ingrS": "Tap an ingredient to remove it", "without": "Without", "allergy": "Food allergy?", "allergyS": "Pick or type it so the kitchen sees it clearly", "allergyPh": "e.g. peanut allergy", "allergyMsg": "⚠ Allergy", "allergyNone": "None", "noticeOk": "OK", "occSupT": "Occasion setup", "occSupS": "Next you choose: {g}", "occSupB": "Choose the setup", "nextSup": "Next: choose the setup", "jump": "Jump to", "planT": "Pick your table", "planS": "Tap a table to drop the pin on it", "tableN": "Table {n}", "seats": "{n} seats", "beside": "Next to", "table": "Table", "pickTable": "Pick a table on the map", "tooMany": "This table seats {n} only", "video": "Video", "orderImg": "Order image", "sendImg": "Send the order image to the shop", "sendImgS": "On a phone the image goes straight to WhatsApp. On a computer, save it and attach it in the shop chat.", "saveImg": "Save the order image", "sendAll": "Send the order with its image", "sendTxt": "Send the order text only", "pickChat": "Choose the shop chat in WhatsApp", "step1i": "Send the order image in the same chat", "qty": "Quantity", "arrive": "Arrival", "branch": "Branch", "locSel": "Selected spot", "orders": "Items", "qtyH": "Qty", "price": "Price", "recAtt": "receipt attached", "printImg": "Photo to print on the cake", "persT": "Celebrated person", "persWho": "Birthday for", "child": "Child", "adult": "Adult", "persName": "Name", "persNamePh": "e.g. Sara", "persAge": "Age", "persS": "We use the age for number balloons, the number candle and the number on the cake", "ageNum": "number", "ageFirst": "enter the age above", "ageN": "{n} years", "ageNeed": "Enter the age for the number balloons or candle", "cakeNum": "Number on the cake", "cakeNumPh": "e.g. 7", "wishTxt": "Happy birthday {n}", "printChange": "Change print photo", "printAdd": "Attach the photo to print on the cake", "printS": "The photo goes to the shop with the order image", "printNeed": "Attach the photo to print on the cake", "printSent": "photo attached", "printWith": "The cake print photo is sent with it.", "cakeEx": "Other changes", "ageN2": "{n} years", "tablesN": "Tables {n}", "tablesM": "Tables (merged)", "mergeS": "Need more room? Tap another table to merge them; seats add up", "merged": "Tables merged: {n} seats", "noMergeT": "This table can't be merged, so it is selected alone", "shareHint": "After tapping, choose WhatsApp then the shop's chat; the message and images go together", "doneShare": "Your order was sent", "doneShareS": "The message and order image went to the chat you chose. Staff will confirm.", "doneSave": "Attach the images", "doneSaveS": "We opened the shop chat with your order and saved {n}. Attach them in the same chat.", "doneRetry": "Your order is ready to send", "doneRetryS": "Tap send and choose the shop chat in WhatsApp.", "resend": "Send again", "saveAgain": "Save the images again", "addsT": "Add on the side", "addsS": "Optional · pick a quantity", "each": "each", "offers": "Offers", "offerB": "Offer", "results": "Search results", "noRes": "No matching items. Try another word or clear the filter.", "searchPh": "Search the menu…", "filter": "Filter", "fOffers": "Offers only", "sortLow": "Lowest price", "sortHigh": "Highest price", "clearF": "Clear", "piece": "Piece", "perUnit": "Customize each piece", "perUnitS": "Pick a piece to change its own ingredients and options", "allUnits": "All", "sameAll": "Same as all", "editing": "Editing"}};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LS = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };
const EDIT = !!window.__RS_EDIT;
let lang = LS.get('rs-lang') === 'en' ? 'en' : 'ar';
const t = (k, v) => { let s = ((S.text || {})[lang] || {})[k] || T0[lang][k] || T0.ar[k] || k; if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]); return s };
const N = o => !o ? '' : typeof o === 'string' ? o : (o[lang] || o.ar || o.en || '');
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = v => +v || 0;
const fmt = n => { n = Math.round(num(n) * 100) / 100; return lang === 'ar' ? n.toLocaleString('en-US') : n.toLocaleString('en-US') };
const cur = () => S.cur || '₪';
const money = n => fmt(n) + ' ' + cur();
const drv = s => { const m = String(s || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]+)/); return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1200' : s };
const waNum = () => String((S.whatsapp || [])[0] || '').replace(/\D/g, '');
const bookNum = () => String((S.booking || {}).wa || '').replace(/\D/g, '') || waNum();
const O = S.order || {}, PAY = S.pay || {}, BK = S.booking || {}, OC = S.occasions || {}, CK = S.cake || {};
const ITEMS = (S.items || []), CATS = (S.categories || []);
const itemById = id => ITEMS.find(x => x.id === id);

/* ===== الأيقونات ===== */
const IC = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>', filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', tag: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.2 6.2a1.4 1.4 0 0 1-2 0z"/><circle cx="8" cy="8" r="1.4"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.5-1.2L21 7H6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', chev: '<path d="m9 6 6 6-6 6"/>',
  wa: '<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1z"/><path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1.2-1.6-2.1-1-1 .8a4.5 4.5 0 0 1-2.3-2.3l.8-1-1-2.1z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',
  table: '<path d="M3 9h18M6 9v11M18 9v11M6 14h12"/><path d="M8 9l1-4h6l1 4"/>', bag: '<path d="M5 8h14l-1 12.5H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  truck: '<path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  up: '<path d="M12 16V4M7 9l5-5 5 5M4 16v3.5h16V16"/>', down: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
  share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  fire: '<path d="M12 21c-4 0-6.5-2.6-6.5-6.2 0-3.5 2.7-5.3 3.5-8.8 1.8 1.2 2.6 2.8 2.8 4.6.9-.8 1.6-2 1.7-3.6 2.7 2 5 4.9 5 7.8 0 3.6-2.5 6.2-6.5 6.2z"/>',
  leaf: '<path d="M5 19C5 10 10 5 20 4c-.5 9.5-5.5 15-15 15z"/><path d="M5 19 13 11"/>', star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
  cake: '<path d="M4 20.5h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15.5c1.6 1.3 3.4 1.3 5 0s3.4-1.3 5 0 3.4 1.3 6 0M12 11.5v-4"/><path d="M12 7.5c-1 0-1.6-.9-1.2-1.8L12 3l1.2 2.7c.4.9-.2 1.8-1.2 1.8z"/>',
  ring: '<circle cx="12" cy="14.5" r="6"/><path d="m9.5 8.5-1.5-3h8l-1.5 3M10 5.5l2 3 2-3"/>', rings: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M10.5 6.5 12 4l1.5 2.5"/>',
  gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8c-2.5 0-4.5-.6-4.5-2.3S9.5 3.4 12 8zm0 0c2.5 0 4.5-.6 4.5-2.3S14.5 3.4 12 8z"/>',
  grill: '<path d="M4 10h16a8 8 0 0 1-16 0z"/><path d="M8 18l-1.5 3M16 18l1.5 3M8 6.5c0-1 1-1.5 1-2.5M12 6.5c0-1 1-1.5 1-2.5M16 6.5c0-1 1-1.5 1-2.5"/>',
  burger: '<path d="M4.5 10a7.5 6 0 0 1 15 0z"/><path d="M3.5 13.5h17M4.5 17h15a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 17z"/>',
  pizza: '<path d="M12 21 3.5 5.5a15 15 0 0 1 17 0z"/><path d="M5.2 8.5a12 12 0 0 1 13.6 0"/><circle cx="11" cy="11" r="1.2"/><circle cx="13.5" cy="15" r="1.2"/>',
  salad: '<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0z"/><path d="M8 11.5c-.5-3 1-5.5 4-6 1 2-.5 4.5-1 6M14 11.5c0-2.5 1.5-4.5 4-5"/>',
  drink: '<path d="M6 6h12l-1.5 15h-9z"/><path d="M6.5 11h11M13 6l2-3.5h3"/>', dessert: '<path d="M5 13h14l-1.5 7.5h-11z"/><path d="M5 13a7 7 0 0 1 14 0M12 6V3.5"/>',
  coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3.5v2M11.5 3.5v2"/>',
  soup: '<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 7.5c0-1.5 1.5-1.5 1.5-3M13.5 7.5c0-1.5 1.5-1.5 1.5-3"/>',
  fish: '<path d="M3 12c3-4.5 8-6 12.5-4L21 5v14l-5.5-3C11 18 6 16.5 3 12z"/><circle cx="8" cy="11" r=".8"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  ig: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8"/>',
  fb: '<path d="M14 21v-8h3l.5-3.5H14V7.8c0-1 .3-1.8 1.8-1.8h1.8V3a24 24 0 0 0-2.6-.1C12.3 2.9 10.5 4.5 10.5 7.4v2.1h-3V13h3v8"/>',
  tt: '<path d="M14 3c.4 2.8 2.2 4.6 5 4.8v3.2a8 8 0 0 1-5-1.6v6.3A5.6 5.6 0 1 1 8.4 10v3.3a2.4 2.4 0 1 0 2.4 2.4V3z"/>',
  yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z"/>', mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  img: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
  card: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.5h18M7 15.5h4"/>', dish: '<path d="M3 18.5h18M5 18.5a7 7 0 0 1 14 0"/><path d="M12 9.5V7.6M10.3 7.6h3.4"/>',
  user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c.8-4 4-6 7.5-6s6.7 2 7.5 6"/>', kid: '<circle cx="12" cy="12.5" r="8"/><path d="M9 15c1.6 1.5 4.4 1.5 6 0M9.6 11h.01M14.4 11h.01M12 4.5c-1.2 0-2 .8-2 1.7"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || IC.info}</svg>`;
const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2400) };

/* ===== الخطوط والألوان ===== */
(() => { const F = S.fonts || {}; let css = '';
  const fam = (v, n) => { if (!v) return ''; if (v.startsWith('gf:')) { const [nm2, w] = v.slice(3).split('|'), l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + nm2.trim().replace(/ /g, '+') + (w ? ':wght@' + w : '') + '&display=swap'; document.head.appendChild(l); return `"${nm2.trim()}"` }
    css += `@font-face{font-family:"${n}";font-display:swap;font-weight:100 900;src:url("${v.replace(/^file:/, '')}")}`; return `"${n}"` };
  const m = fam(F.main, 'RSMain'), h = fam(F.head, 'RSHead');
  if (m) css += `body,body *:not(svg):not(path){font-family:${m},Cairo,sans-serif!important}`;
  if (h) css += `h1,h2,h3,h4{font-family:${h},${m || 'Cairo'},sans-serif!important}`;
  if (css) { const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st) } })();
let dark = LS.get('rs-theme') ? LS.get('rs-theme') === 'dark' : false;
function applyTheme() {
  const c = (S.colors || {})[dark ? 'dark' : 'light'] || {}, r = document.documentElement.style;
  Object.entries(c).forEach(([k, v]) => v && r.setProperty('--' + k, v));
  const x = ((S.brandClr || {}).all || {})[dark ? 'dark' : 'light']; ['--brandc', '--latinc'].forEach(v => x ? r.setProperty(v, x) : r.removeProperty(v));
  const mt = $('meta[name=theme-color]'); if (mt && c.bg) mt.content = c.bg; document.documentElement.classList.toggle('dk', dark);
  $('#theme').innerHTML = ic(dark ? 'sun' : 'moon');
}

/* ===== الحالة ===== */
const st = {
  cart: (() => { try { return (JSON.parse(LS.get('rs-cart') || '[]') || []).filter(l => itemById(l.id)) } catch (e) { return [] } })(),
  ck: { type: O.delivery !== false ? 'delivery' : 'pickup', zone: '', addr: '', landmark: '', when: 'now', time: '', name: LS.get('rs-name') || '', phone: LS.get('rs-phone') || '', note: '', alg: [], algT: '' },
  bk: { date: '', time: '', hours: (BK.durations || [2])[0] || 2, people: 2, kids: 0, area: 0, kind: 'family', occ: '', sel: {}, budget: '', cake: null, table: '', who: 'child', pname: '', age: '', name: LS.get('rs-name') || '', phone: LS.get('rs-phone') || '', note: '', alg: [], algT: '' },
  pay: { path: '', method: '' },
  files: { receipt: null, ref: null, print: null }, no: '', flow: 'order'
};
const saveCart = () => { LS.set('rs-cart', JSON.stringify(st.cart)); cartBar() };

/* ===== الحسابات ===== */
function lineCalc(l) {
  const it = itemById(l.id); if (!it) return { unit: 0, total: 0, it: null, size: null, opts: [] };
  const size = (it.sizes || []).length ? it.sizes[l.size || 0] || it.sizes[0] : null;
  let unit = size ? num(size.price) : num(it.price); const opts = [];
  (it.groups || []).forEach((g, gi) => ((l.opts || {})[gi] || []).forEach(oi => { const o = (g.opts || [])[oi]; if (o) { unit += num(o.price); opts.push(o) } }));
  const rm = (l.rm || []).map(k => (it.ingr || [])[k]).filter(Boolean);
  const ad = adList(l.ad), at = ad.reduce((a, z) => a + z.total, 0);
  return { it, size, opts, rm, ad, at, unit, total: unit * (l.qty || 1) + at };
}
/* الإضافات الجانبية (كولا، سلطات، مقبلات): قائمة مشتركة، ولكل صنف ما يناسبه، وكل إضافة بعددها وسعرها × العدد */
const ADDS = () => S.addons || [], addById = id => ADDS().find(x => x.id === id);
const itAdds = it => ((it && it.adds) || []).map(addById).filter(x => x && x.on !== false);
const adList = ad => Object.entries(ad || {}).map(([id, q]) => ({ x: addById(id), q: num(q) })).filter(z => z.x && z.q > 0).map(z => ({ ...z, total: num(z.x.price) * z.q }));
const adTxt = x => (x.ad || []).map(z => `${z.q}× ${N(z.x)}`).join('، ');
/* وصف السطر: الحجم + الإضافات + "بدون" */
const lineTxt = x => `${x.size ? ' (' + N(x.size) + ')' : ''}${x.opts.length ? ' + ' + x.opts.map(o => N(o)).join('، ') : ''}${(x.rm || []).length ? ' · ' + t('without') + ' ' + x.rm.map(o => N(o)).join('، ') : ''}`;
/* إجمالي نافذة الصنف: مع الأحجام = مجموع كل حجم × عدده */
/* ===== تخصيص كل قطعة: عند طلب أكثر من قطعة (مثلاً بيتزا صغيرة ×2) يمكن لكل قطعة مكوناتها وخياراتها =====
   draft.u = { 'الحجم.الرقم': { opts, rm } } للقطع المخصّصة، وما لم يُخصّص يتبع "الكل". draft.cu = القطعة المختارة الآن ('' = الكل) */
function unitsOf(it) { const out = [];
  if ((it.sizes || []).length) Object.entries(draft.sz || {}).forEach(([k, q]) => { for (let i = 1; i <= num(q); i++) out.push({ key: k + '.' + i, size: +k, n: i, q: num(q) }) });
  else for (let i = 1; i <= (draft.qty || 1); i++) out.push({ key: '0.' + i, size: 0, n: i, q: draft.qty || 1 });
  return out }
const ucfg = () => { draft.opts = draft.opts || {}; draft.rm = draft.rm || []; return (draft.cu && draft.u && draft.u[draft.cu]) || draft };
const uSig = c => JSON.stringify([Object.keys(c.opts || {}).sort().map(k => [k, [...(c.opts[k] || [])].sort((a, b) => a - b)]).filter(x => x[1].length), [...(c.rm || [])].sort((a, b) => a - b)]);
const uLabel = (it, u) => `${(it.sizes || []).length > 1 ? N(it.sizes[u.size]) : t('piece')} ${u.n}`;
function uPick(key, reset) { draft.u = draft.u || {}; if (reset) { delete draft.u[reset]; draft.cu = ''; return }
  draft.cu = key || ''; if (key && !draft.u[key]) draft.u[key] = { opts: JSON.parse(JSON.stringify(draft.opts || {})), rm: [...(draft.rm || [])] } }
function unitBar(it) {
  const U = unitsOf(it); if (draft.cu && !U.some(u => u.key === draft.cu)) draft.cu = '';
  if (U.length < 2 || U.length > 12 || !((it.ingr || []).length || (it.groups || []).length)) { draft.cu = ''; return '' }
  const base = uSig(draft), mine = k => draft.u && draft.u[k] && uSig(draft.u[k]) !== base;
  return `<div class="grp ubar"><div class="gh"><b>${esc(t('perUnit'))}</b><span class="op">${esc(t('perUnitS'))}</span></div><div class="chips wrap"><button class="chip ${draft.cu ? '' : 'on'}" data-unit="">${esc(t('allUnits'))}</button>${U.map(u => `<button class="chip ${draft.cu === u.key ? 'on' : ''} ${mine(u.key) ? 'cu' : ''}" data-unit="${u.key}"><span>${esc(uLabel(it, u))}</span>${mine(u.key) ? '<i class="ud"></i>' : ''}</button>`).join('')}</div>${draft.cu ? `<div class="unow">${esc(t('editing'))}: <b>${esc(uLabel(it, U.find(u => u.key === draft.cu)))}</b><button class="chip" data-unit="" data-ureset="${draft.cu}">${esc(t('sameAll'))}</button></div>` : ''}</div>` }
const uNow = it => { if (!draft.cu) return ''; const u = unitsOf(it).find(x => x.key === draft.cu); return u ? ` <em class="ut">· ${esc(uLabel(it, u))}</em>` : '' };
/* أسطر السلة من النافذة: القطع المتشابهة تُجمع في سطر واحد، والمخصّصة كل منها سطر */
function draftLines(it) { const shared = { opts: draft.opts || {}, rm: draft.rm || [] }, map = new Map();
  unitsOf(it).forEach(u => { const c = (draft.u || {})[u.key] || shared, k = u.size + '|' + uSig(c), m = map.get(k); if (m) m.qty++; else map.set(k, { id: draft.id, opts: JSON.parse(JSON.stringify(c.opts || {})), rm: [...(c.rm || [])], note: draft.note || '', size: u.size, qty: 1, ad: {} }) });
  return [...map.values()] }
function draftTotal() { const it = itemById(draft.id), at = adList(draft.ad).reduce((a, z) => a + z.total, 0); if (!it) return 0; return draftLines(it).reduce((a, l) => a + lineCalc(l).total, 0) + at }
/* الحساسية */
const ALG = () => S.allergens || [];
const algTxt = s => [...(s.alg || []).map(k => N(ALG()[k])).filter(Boolean), String(s.algT || '').trim()].filter(Boolean).join('، ');
const algBox = p => { const s = p === 'ck' ? st.ck : st.bk; return `<div class="grp alg"><div class="gh"><b>${ic('info')} ${esc(t('allergy'))}</b></div><small class="mut">${esc(t('allergyS'))}</small>${ALG().length ? `<div class="chips wrap">${ALG().map((a, k) => `<button class="chip ${(s.alg || []).includes(k) ? 'on' : ''}" data-alg="${p}.${k}"><span>${esc(N(a))}</span></button>`).join('')}</div>` : ''}<label class="fl">${inp(p + '.algT', s.algT || '', { ph: t('allergyPh') })}</label></div>` };
/* مخطط الطاولات */
const PLAN = () => { const p = BK.plan; return p && p.on !== false && (p.tables || []).length ? p : null };
const tableOf = n => { const p = PLAN(); return p ? (p.tables || []).find(x => String(x.n) === String(n)) : null };
/* الطاولات المختارة: يمكن دمج أكثر من طاولة (تُحفظ أرقامها مفصولة بفاصلة) وتُجمع كراسيها */
const selNs = () => String(st.bk.table || '').split(',').map(z => z.trim()).filter(Boolean);
const canMerge = tb => { const p = PLAN(); return !!(p && p.merge !== false && tb && !tb.noMerge) };
const tblSel = () => { const p = PLAN(); if (!p) return null; const L = selNs().map(tableOf).filter(Boolean); if (!L.length) return null; const nr = [...new Set(L.map(x => N(x.near)).filter(Boolean))]; return { n: L.map(x => x.n).join(' + '), seats: L.reduce((a, x) => a + (num(x.seats) || 0), 0), near: nr.join('، '), many: L.length > 1, list: L } };
const tblName = tb => t(tb.many ? 'tablesN' : 'tableN', { n: tb.n });
function planSvg(sel, C) {
  const p = PLAN(); if (!p) return ''; C = C || (S.colors || {})[dark ? 'dark' : 'light'] || {}; const H = num(p.h) || 70, ink = C.ink || '#2a1d15', ln = C.line || '#ecdcc8', gd = C.gold || '#c2502e', cd = C.card || '#fff', fl = C.bg2 || '#f3e7d8';
  const T = (x, y, s, fs, w = 700, fill = ink) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-family="Cairo,Tahoma,sans-serif" font-weight="${w}" font-size="${fs}" fill="${fill}">${esc(s)}</text>`;
  let g = `<rect x=".6" y=".6" width="98.8" height="${H - 1.2}" rx="2.5" fill="${fl}" stroke="${ink}" stroke-opacity=".35" stroke-width=".8"/>`;
  (p.marks || []).forEach(m => { const x = num(m.x), y = num(m.y), w = num(m.w) || 10, h = num(m.h) || 4, k = m.kind || 'box', lb = N(m.label);
    if (k === 'window') g += `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx=".6" fill="#cfe8f7" stroke="#6fa8cf" stroke-width=".4"/>${lb ? T(x, y + h / 2 + 2.4, lb, 2.2, 600, '#3f7fae') : ''}`;
    else if (k === 'tree' || k === 'plant') { const r = Math.min(w, h) / 2; g += `<circle cx="${x}" cy="${y}" r="${r}" fill="#5aa469" stroke="#3d7a4a" stroke-width=".4"/><circle cx="${x - r * .35}" cy="${y - r * .3}" r="${r * .35}" fill="#7cc48b"/>${lb ? T(x, y + r + 2.4, lb, 2.2, 600, '#3d7a4a') : ''}` }
    else if (k === 'door') g += `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${cd}" stroke="${ink}" stroke-opacity=".5" stroke-width=".4" stroke-dasharray="1 .8"/>${lb ? T(x, y, lb, 2.2, 700) : ''}`;
    else g += `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="1.2" fill="${ln}" stroke="${ink}" stroke-opacity=".25" stroke-width=".4"/>${lb ? T(x, y, lb, 2.4, 700) : ''}` });
  (p.tables || []).forEach((tb, i) => { const x = num(tb.x), y = num(tb.y), w = num(tb.w) || 9, h = num(tb.h) || 9, on = String(sel || '').split(',').includes(String(tb.n)), n = Math.max(1, num(tb.seats) || 4), rnd = tb.shape !== 'rect';
    let ch = ''; if (rnd) for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 - Math.PI / 2; ch += `<circle cx="${(x + Math.cos(a) * (w / 2 + 1.6)).toFixed(2)}" cy="${(y + Math.sin(a) * (h / 2 + 1.6)).toFixed(2)}" r="1.15" fill="${cd}" stroke="${ink}" stroke-opacity=".45" stroke-width=".3"/>` }
    else { const top = Math.ceil(n / 2), bot = n - top; [[top, y - h / 2 - 1.6], [bot, y + h / 2 + 1.6]].forEach(([c, cy]) => { for (let k = 0; k < c; k++) ch += `<circle cx="${(x - w / 2 + w * (k + .5) / c).toFixed(2)}" cy="${cy}" r="1.15" fill="${cd}" stroke="${ink}" stroke-opacity=".45" stroke-width=".3"/>` }) }
    const body = rnd ? `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${h / 2}"` : `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="1.2"`;
    g += `<g class="tb" data-tbl="${i}" style="cursor:pointer">${ch}${body} fill="${on ? gd : cd}" stroke="${on ? gd : ink}" stroke-opacity="${on ? 1 : .55}" stroke-width=".5"/>${T(x, y + .2, tb.n, 3.4, 800, on ? '#fff' : ink)}</g>`;
    if (on) g += `<g transform="translate(${x} ${y - h / 2 - 2.2})"><path d="M0 0c-3.2-3.6-4.6-5.6-4.6-7.6a4.6 4.6 0 0 1 9.2 0c0 2-1.4 4-4.6 7.6z" fill="${gd}" stroke="#fff" stroke-width=".6"/><circle cy="-7.6" r="1.7" fill="#fff"/></g>` });
  return `<svg class="plan" viewBox="0 -7 100 ${H + 7}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
}
const subTotal = () => st.cart.reduce((a, l) => a + lineCalc(l).total, 0);
const zoneFee = () => st.ck.type === 'delivery' && st.ck.zone !== '' ? num(((O.zones || [])[+st.ck.zone] || {}).fee) : 0;
const orderTotal = () => subTotal() + zoneFee();
const minPrice = it => (it.sizes || []).length ? Math.min(...it.sizes.map(s => num(s.price))) : num(it.price);
const occType = () => (OC.types || []).find(x => x.key === st.bk.occ && x.on !== false) || null;
const isQuote = () => st.bk.kind === 'occasion' && occType() && occType().pricing === 'quote';
function bookFee() {
  const m = BK.mode || 'free';
  if (m === 'deposit') return num(BK.deposit);
  if (m === 'hourly') return num(BK.hourly) * num(st.bk.hours) * (BK.hourlyPer === 'person' ? Math.max(1, num(st.bk.people)) : 1);
  return 0;
}
const occItems = () => { const ty = occType(); const out = []; if (!ty) return out; (ty.groups || []).forEach(g => (g.items || []).forEach(x => { const q = num(st.bk.sel[x.id]); if (q > 0) out.push({ x, q, total: num(x.price) * q }) })); return out };
function cakeCalc() {
  const c = st.bk.cake, ty = occType(); if (!c || !ty || !ty.cake) return null;
  const d = (CK.designs || []).find(x => x.id === c.design) || (CK.designs || [])[0] || {}, sz = (CK.sizes || [])[c.size || 0] || {}, ly = (CK.layers || [])[c.layers || 0] || {};
  const ex = (CK.extras || []).filter(x => (c.ex || []).includes(x.id));
  const total = num(d.price) + num(sz.price) + num(ly.price) + (c.print ? num(CK.print) : 0) + ex.reduce((a, x) => a + num(x.price), 0);
  return { d, sz, ly, ex, fl: (CK.flavors || [])[c.flavor || 0] || {}, total };
}
/* صاحب المناسبة: لمن (طفل/راشد)، الاسم، العمر — العمر يُستخدم لبالونات الأرقام والشمع والرقم على الكيك */
const isPerson = () => { const ty = st.bk.kind === 'occasion' ? occType() : null; return !!(ty && ty.person) };
const ageOf = () => isPerson() ? String(st.bk.age || '').replace(/[^\d]/g, '').slice(0, 3) : '';
const cakeNum = () => { const c = st.bk.cake; if (!c || CK.num === false) return ''; return String(c.num != null ? c.num : ageOf()).replace(/[^\d]/g, '').slice(0, 3) };
const personTxt = () => isPerson() ? [st.bk.who === 'adult' ? t('adult') : t('child'), st.bk.pname, ageOf() ? t(lang === 'ar' && +ageOf() >= 3 && +ageOf() <= 10 ? 'ageN2' : 'ageN', { n: ageOf() }) : ''].filter(Boolean).join(' · ') : '';
const needAge = () => isPerson() && occItems().some(o => o.x.age);
const occTotal = () => occItems().reduce((a, o) => a + o.total, 0) + ((cakeCalc() || {}).total || 0);
const bookDue = () => bookFee() + (st.bk.kind === 'occasion' && !isQuote() ? occTotal() : 0);

/* ===== أوقات العمل ===== */
const hm = s => { const m = String(s || '').match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null };
function openNow() { const h = S.hours || {}, a = hm(h.from), b = hm(h.to); if (a == null || b == null) return true; const d = new Date(), n = d.getHours() * 60 + d.getMinutes(); return a <= b ? n >= a && n <= b : n >= a || n <= b }
function slots() { const a = hm(BK.from || '12:00'), b0 = hm(BK.to || '23:00'); if (a == null || b0 == null) return []; const b = b0 <= a ? b0 + 1440 : b0, out = []; for (let m = a; m <= b; m += 30) { const x = m % 1440; out.push(String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0')) } return out }
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') };

/* ===== صور الأطباق والكيك ===== */
const pic = (src, icon) => src ? `<img src="${esc(drv(src))}" alt="" loading="lazy" decoding="async">` : `<span class="ph">${ic(icon || 'dessert')}</span>`;
/* معرض صور الصنف: أكثر من صورة = سحب أفقي مع نقاط وأسهم */
/* فيديو الصنف: ملف مرفوع، أو رابط Drive (يُعرض بمشغّل Drive)، أو يوتيوب */
const vidHtml = v => { const s = String(v || ''); let m = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/); if (m) return `<iframe src="https://drive.google.com/file/d/${m[1]}/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  m = s.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{6,})/); if (m) return `<iframe src="https://www.youtube.com/embed/${m[1]}?playsinline=1&rel=0" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  return `<video src="${esc(s)}" controls playsinline preload="metadata"></video>` };
const gal = (imgs, icon, video) => { const L = (imgs || []).filter(Boolean).map(s => `<img src="${esc(drv(s))}" alt="" loading="lazy" decoding="async" draggable="false">`); if (video) L.push(`<div class="vsl">${vidHtml(video)}</div>`); if (L.length < 2) return L[0] || pic('', icon); return `<div class="gal" dir="ltr">${L.join('')}</div><button class="gnv gp" data-gal="-1" aria-label="prev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button><button class="gnv gn" data-gal="1" aria-label="next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button><div class="gdots">${L.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>` };
/* سحب القوائم الأفقية بالفأرة، وتمريرها بعجلة الفأرة (اللمس يعمل تلقائياً) */
(() => { let d = null;
  const hsc = el => { for (; el && el !== document.body && el.nodeType === 1; el = el.parentElement) { if (el.scrollWidth > el.clientWidth + 2) { const ox = getComputedStyle(el).overflowX; if (ox === 'auto' || ox === 'scroll') return el } } return null };
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('input,textarea,select,video,iframe')) return; const s = hsc(e.target); if (s) d = { s, x: e.clientX, l: s.scrollLeft, moved: false } }, true);
  addEventListener('pointermove', e => { if (!d) return; const dx = e.clientX - d.x; if (!d.moved) { if (Math.abs(dx) < 6) return; d.moved = true; d.s.classList.add('drg') } d.s.scrollLeft = d.l - dx; e.preventDefault() }, true);
  const end = () => { if (!d) return; const { s, moved } = d; d = null; if (!moved) return; s.classList.remove('drg');
    if (s.classList.contains('gal')) { const w = s.clientWidth; s.scrollTo({ left: Math.round(s.scrollLeft / w) * w, behavior: 'smooth' }) }
    const stop = ev => { ev.stopPropagation(); ev.preventDefault() }; addEventListener('click', stop, true); setTimeout(() => removeEventListener('click', stop, true), 60) };
  addEventListener('pointerup', end, true); addEventListener('pointercancel', end, true);
  addEventListener('wheel', e => { if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.ctrlKey) return; const s = hsc(e.target); if (!s || s.classList.contains('gal')) return; const l0 = s.scrollLeft; s.scrollLeft += (getComputedStyle(s).direction === 'rtl' ? -1 : 1) * e.deltaY; if (s.scrollLeft !== l0) e.preventDefault() }, { passive: false });
})();
document.addEventListener('scroll', e => { const g = e.target; if (!g.classList || !g.classList.contains('gal')) return; const k = Math.round(g.scrollLeft / (g.clientWidth || 1)); const d = g.parentNode.querySelectorAll('.gdots i'); d.forEach((x, j) => x.classList.toggle('on', j === k)) }, true);
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-gal]'); if (!b) return; e.preventDefault(); e.stopPropagation(); const g = b.parentNode.querySelector('.gal'); if (!g) return; const w = g.clientWidth, n = g.children.length, k = Math.round(g.scrollLeft / w), to = (k + Number(b.dataset.gal) + n) % n; g.scrollTo({ left: to * w, behavior: 'smooth' }) }, true);
const catIcon = key => (CATS.find(c => c.key === key) || {}).icon || 'dessert';
const colHex = c => typeof c === 'string' ? c : (c && c.c) || '';
const colName = c => typeof c === 'string' ? c : N(c) || (c && c.c) || '';
const mix = (hex, to, k) => { const h = String(hex || '#ffffff').replace('#', ''), p = i => parseInt(h.length === 3 ? h[i] + h[i] : h.slice(i * 2, i * 2 + 2), 16) || 0, q = to === 'w' ? 255 : 0; return '#' + [0, 1, 2].map(i => Math.round(p(i) + (q - p(i)) * k).toString(16).padStart(2, '0')).join('') };
function cakeSvg(draw, color, text, tiers, numT) {
  color = colHex(color) || '#f6c1cf'; tiers = Math.max(1, Math.min(3, tiers || 1)); const lt = mix(color, 'w', .45), dk = mix(color, 'b', .22), txt = String(text || '').slice(0, 34);
  let g = '<ellipse cx="100" cy="182" rx="80" ry="9" fill="#0000001f"/><ellipse cx="100" cy="176" rx="78" ry="10" fill="#fff" stroke="#e6ddd3"/>';
  if (draw === 'heart') {
    g += `<path d="M100 172C52 140 34 112 42 88c8-24 40-28 58-6 18-22 50-18 58 6 8 24-10 52-58 84z" fill="${color}" stroke="${dk}" stroke-width="2"/><path d="M60 92c6-10 20-12 28-4" fill="none" stroke="${lt}" stroke-width="5" stroke-linecap="round"/>`;
    if (txt) g += `<text x="100" y="122" text-anchor="middle" font-family="Cairo,sans-serif" font-weight="800" font-size="${Math.max(7, Math.min(12, 190 / (txt.length + 4))).toFixed(1)}" fill="${mix(color, 'b', .62)}">${esc(txt)}</text>`;
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
  }
  const W = [140, 108, 78], H = [46, 38, 32]; let y = 172;
  for (let i = 0; i < tiers; i++) {
    const w = W[i], h = H[i], x = 100 - w / 2; y -= h;
    g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${color}" stroke="${dk}" stroke-width="1.5"/>`;
    g += `<rect x="${x + 1}" y="${y}" width="${w - 2}" height="10" rx="6" fill="${lt}"/>`;
    if (draw === 'drip') { let p = `M${x + 3} ${y + 1}H${x + w - 3}V${y + 9}`; const n = Math.floor((w - 6) / 12); for (let k = 0; k < n; k++) { const cx = x + w - 3 - k * 12, ln = k % 2 ? 9 : 16; p += `L${cx} ${y + 9}C${cx} ${y + 9 + ln} ${cx - 6} ${y + 9 + ln} ${cx - 6} ${y + 9}` } p += `L${x + 3} ${y + 9}Z`; g += `<path d="${p}" fill="#5a3422"/>` }
    else for (let k = 0; k < Math.floor(w / 12); k++) g += `<circle cx="${x + 7 + k * 12}" cy="${y + 9}" r="4.5" fill="${lt}"/>`;
    if (draw === 'classic') for (let k = 0; k < Math.floor(w / 16); k++) g += `<circle cx="${x + 10 + k * 16}" cy="${y + h - 4}" r="4" fill="${lt}" stroke="${dk}" stroke-width=".6"/>`;
    if (draw === 'floral') for (let k = 0; k < 3; k++) { const fx = x + w * (k + 1) / 4, fy = y + h / 2 + 4; g += `<g transform="translate(${fx} ${fy})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(5 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(5 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="3.6" fill="${k % 2 ? '#f08aa8' : '#fff'}" stroke="${dk}" stroke-width=".4"/>`).join('')}<circle r="2.4" fill="#f5c542"/></g>` }
    y -= 0;
  }
  const top = y; const nt = String(numT || '').slice(0, 3);
  if (nt) { const fz = nt.length > 2 ? 30 : 38; g += `<text x="100" y="${top - 6}" text-anchor="middle" font-family="Cairo,Arial,sans-serif" font-weight="900" font-size="${fz}" fill="#f5c542" stroke="#a8741a" stroke-width="1.6" paint-order="stroke">${esc(nt)}</text><path d="M100 ${top - 6 - fz * .78}c-4 5 0 8 0 8s4-3 0-8z" fill="#ff9f1c"/>` }
  else [-18, 0, 18].forEach((dx, k) => { g += `<rect x="${97 + dx}" y="${top - 20}" width="6" height="20" rx="2" fill="${['#7ab8e8', '#f5c542', '#f08aa8'][k]}"/><path d="M${100 + dx} ${top - 30}c-4 5 0 8 0 8s4-3 0-8z" fill="#ff9f1c"/>` });
  if (txt) { const fs = Math.max(5.2, Math.min(11, 230 / (txt.length + 4))), pw = Math.min(136, txt.length * fs * .58 + 14), py = 172 - H[0] / 2 + 4;
    g += `<rect x="${100 - pw / 2}" y="${py - fs + 1}" width="${pw}" height="${fs + 7}" rx="${(fs + 7) / 2}" fill="#fffdf8" stroke="${dk}" stroke-width=".6"/><text x="100" y="${py + 2.5}" text-anchor="middle" font-family="Cairo,sans-serif" font-weight="800" font-size="${fs.toFixed(1)}" fill="${mix(color, 'b', .62)}">${esc(txt)}</text>` }
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
}
const cakeDesignPic = (d, color, text, tiers, numT) => d.img ? `<img src="${esc(drv(d.img))}" alt="">` : cakeSvg(d.draw || 'classic', color, text, tiers, numT);

/* ===== الصفحة الرئيسية ===== */
function renderHead() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = N(S.brand) + (S.brand && S.brand.en && lang === 'ar' ? ' | ' + S.brand.en : '');
  const lg = $('#logo'); if (S.logo) { lg.src = drv(S.logo); lg.hidden = false } else lg.hidden = true;
  $('#brand').textContent = N(S.brand); $('#brandLatin').textContent = (S.brand || {}).latin || '';
  $('#lang').textContent = lang === 'ar' ? 'EN' : 'ع';
}
const hidden = k => (S.hideNative || []).includes(k);
/* الواجهة: بنر واحد أو أكثر. مع أكثر من بنر تتحرك وحدها كل 5 ثوانٍ ويسحب العميل بينها */
function renderHero() {
  const h = $('#hero'), H = S.hero || {}, more = (H.more || []).filter(x => x && (x.img || N(x.title) || N(x.sub)));
  const btn = O.on !== false ? `<button class="btn pri" data-go="menu">${ic('bag')}<span>${esc(t('heroB'))}</span></button>` : '';
  const sl = [{ img: H.img, t: t('heroT'), s: t('heroS') }, ...more.map(x => ({ img: x.img, t: N(x.title), s: N(x.sub) }))];
  h.classList.toggle('multi', sl.length > 1);
  h.innerHTML = `<div class="hsl">${sl.map((x, k) => `<div class="hsd"><div class="hcov">${x.img ? `<img src="${esc(drv(x.img))}" alt="" ${k ? 'loading="lazy"' : ''}>` : ''}</div><div class="htx">${x.t ? `<h2>${esc(x.t)}</h2>` : ''}${x.s ? `<p>${esc(x.s)}</p>` : ''}${btn}</div></div>`).join('')}</div>${sl.length > 1 ? `<div class="hdots">${sl.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>` : ''}`;
  if (sl.length > 1) slideAuto($('#hero .hsl'), [...h.querySelectorAll('.hdots i')]);
}
/* v33: البنرات المتعددة: سحب بالإصبع أو بالفأرة، والضغط على النقطة يفتح بنرها، والمعاينة تبقى على البنر الذي يُعدَّل */
function slideAuto(sl, dots) { const n = sl.children.length; let hold = 0; const idx = () => Math.round(Math.abs(sl.scrollLeft) / (sl.clientWidth || 1)), sg = () => getComputedStyle(sl).direction === 'rtl' ? -1 : 1;
  const mark = k => dots.forEach((d, j) => d.classList.toggle('on', j === k));
  const go = (k, now) => { k = Math.max(0, Math.min(n - 1, k)); hold = Date.now(); sl.scrollTo({ left: sg() * k * sl.clientWidth, behavior: now ? 'auto' : 'smooth' }); mark(k) };
  sl.addEventListener('scroll', () => mark(idx()), { passive: true });
  ['pointerdown', 'touchstart', 'wheel'].forEach(ev => sl.addEventListener(ev, () => { hold = Date.now() }, { passive: true }));
  dots.forEach((d, j) => { d.setAttribute('role', 'button'); d.setAttribute('aria-label', String(j + 1)); d.onclick = e => { e.preventDefault(); e.stopPropagation(); go(j) } });
  let pid = null, x0 = 0, s0 = 0, k0 = 0, moved = false;
  sl.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; pid = e.pointerId; x0 = e.clientX; s0 = sl.scrollLeft; k0 = idx(); moved = false; sl.style.scrollSnapType = 'none'; sl.style.scrollBehavior = 'auto'; sl.classList.add('drag') });
  const mv = e => { if (pid === null || e.pointerId !== pid) return; const d = e.clientX - x0; if (Math.abs(d) > 4) moved = true; sl.scrollLeft = s0 - d };
  const up = e => { if (pid === null || e.pointerId !== pid) return; pid = null; sl.classList.remove('drag'); sl.style.scrollSnapType = ''; sl.style.scrollBehavior = ''; const d = e.clientX - x0;
    if (Math.abs(d) < 40) return go(k0); go(d * sg() < 0 ? k0 + 1 : k0 - 1) };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  sl.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }, true);
  sl.addEventListener('dragstart', e => e.preventDefault());
  let K = window.__RS_HERO; if (K === -1) K = n - 1; if (K != null && K > 0 && K < n) { const j = () => { sl.style.scrollBehavior = 'auto'; sl.scrollLeft = sg() * K * sl.clientWidth; sl.style.scrollBehavior = ''; mark(K) }; j(); requestAnimationFrame(j); setTimeout(j, 80); setTimeout(j, 300); hold = Date.now() + 60000 }
  clearInterval(sl._t); sl._t = setInterval(() => { if (!sl.isConnected) return clearInterval(sl._t); if (Date.now() - hold < 7000 || document.hidden) return; sl.scrollTo({ left: sg() * ((idx() + 1) % n) * sl.clientWidth, behavior: 'smooth' }) }, 5000) }

function platIc(u) { u = String(u || '').toLowerCase(); return u.includes('instagram') ? 'ig' : u.includes('facebook') || u.includes('fb.') ? 'fb' : u.includes('tiktok') ? 'tt' : u.includes('youtu') ? 'yt' : u.startsWith('mailto:') ? 'mail' : u.startsWith('tel:') ? 'phone' : u.includes('wa.me') ? 'wa' : 'link' }
function renderQuick() {
  const q = $('#quick'), hide = S.quickHide || [], H = S.hours || {}, out = [];
  if (!hide.includes('wa') && waNum()) out.push(`<a class="qb" href="https://wa.me/${waNum()}" target="_blank" rel="noopener">${ic('wa')}<small>${esc(((S.whatsappShow || [])[0]) || 'WhatsApp')}</small></a>`);
  if (!hide.includes('hr')) out.push(`<button class="qb" data-v="info">${ic('clock')}<small>${esc(H.from || '')}–${esc(H.to || '')}</small></button>`);
  if (!hide.includes('loc')) out.push(`<button class="qb" data-v="info">${ic('pin')}<small>${esc(t('loc'))}</small></button>`);
  (S.socials || []).filter(s => s && s.url).forEach(s => out.push(`<a class="qb sm" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label || platIc(s.url))}">${ic(platIc(s.url))}</a>`));
  q.innerHTML = out.join('');
}
function renderActs() {
  const a = [];
  if (O.on !== false) a.push(`<button class="act" data-go="menu">${ic('bag')}<b>${esc(t('actOrder'))}</b><small>${esc(t('actOrderS'))}</small></button>`);
  if (BK.on !== false) a.push(`<button class="act" data-v="book">${ic('table')}<b>${esc(t('actBook'))}</b><small>${esc(t('actBookS'))}</small></button>`);
  if (OC.on !== false && (OC.types || []).some(x => x.on !== false)) a.push(`<button class="act hl" data-v="occpick">${ic('cake')}<b>${esc(t('actOcc'))}</b><small>${esc(t('actOccS'))}</small></button>`);
  $('#acts').innerHTML = a.join(''); $('#acts').hidden = !a.length;
}
const tagHtml = it => (it.tags || []).map(k => ({ spicy: ['fire', 'tagSpicy'], veg: ['leaf', 'tagVeg'], new: ['star', 'tagNew'], best: ['heart', 'tagBest'] }[k])).filter(Boolean).map(([i, k]) => `<span class="tg">${ic(i)}${esc(t(k))}</span>`).join('');
function card(it, cls = '') {
  const off = it.avail === false, sz = (it.sizes || []).length > 1;
  return `<button class="mc ${cls} ${off ? 'off' : ''}" data-item="${esc(it.id)}"><span class="mi">${pic((it.imgs || [])[0], catIcon(it.cat))}${isOffer(it) ? `<i class="ob">${esc(t('offerB'))}</i>` : ''}${it.video ? `<i class="vb">▶</i>` : ''}</span><span class="mt"><b>${esc(N(it))}</b>${N({ ar: it.descAr, en: it.descEn }) ? `<small>${esc(N({ ar: it.descAr, en: it.descEn }))}</small>` : ''}<span class="tgs">${off ? `<span class="tg so">${esc(t('soldOut'))}</span>` : tagHtml(it)}</span><span class="pr">${sz ? `<em>${esc(t('from'))}</em> ` : ''}${money(minPrice(it))}${wasOf(it) ? ` <s class="was">${money(wasOf(it))}</s>` : ''}</span></span>${off ? '' : `<span class="add">${ic('plus')}</span>`}</button>`;
}
/* ===== العروض: الأصناف المعلّم عليها "عرض"، أو التي لها سعر قبل العرض، أو في قسم العروض ===== */
const wasOf = it => num(it.was) > minPrice(it) ? num(it.was) : 0;
const isOffer = it => !!(it && (it.offer || wasOf(it) || it.cat === 'offers'));
function renderOffers() {
  const b = $('#offers'); if (!b) return; const list = ITEMS.filter(isOffer), hide = (S.hideNative || []).includes('offers');
  b.innerHTML = list.length && !hide ? `<h3 class="sh2">${ic('tag')} ${esc(t('offers'))}</h3><div class="rail">${list.map(x => card(x, 'sm')).join('')}</div>` : ''; b.hidden = !list.length || hide;
}
/* ===== البحث في المنيو مع فلتر: الشارات، العروض فقط، والترتيب بالسعر ===== */
const MF = { q: '', tags: [], offer: false, sort: '', open: false };
const mfOn = () => !!(MF.q.trim() || MF.tags.length || MF.offer || MF.sort);
const mfClear = () => { MF.q = ''; MF.tags = []; MF.offer = false; MF.sort = ''; const i = $('#mq'); if (i) i.value = '' };
const normA = s => String(s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[\u064B-\u0652]/g, '');
function mfList() {
  const q = normA(MF.q.trim()), cats = CATS.map(c => c.key);
  let L = ITEMS.filter(x => cats.includes(x.cat) && (!q || normA([x.ar, x.en, x.descAr, x.descEn, N((CATS.find(c => c.key === x.cat) || {}))].join(' ')).includes(q)) && (!MF.offer || isOffer(x)) && MF.tags.every(k => (x.tags || []).includes(k)));
  if (MF.sort) L = L.slice().sort((a, b) => (minPrice(a) - minPrice(b)) * (MF.sort === 'low' ? 1 : -1));
  return L;
}
function renderSearch() {
  const box = $('#msearch'); if (!box) return; const TG = [['spicy', 'fire', 'tagSpicy'], ['veg', 'leaf', 'tagVeg'], ['new', 'star', 'tagNew'], ['best', 'heart', 'tagBest']].filter(([k]) => ITEMS.some(x => (x.tags || []).includes(k)));
  const nf = MF.tags.length + (MF.offer ? 1 : 0) + (MF.sort ? 1 : 0);
  if (!$('#mq')) box.innerHTML = `<div class="mqr"><label class="mqi">${ic('search')}<input id="mq" type="search" autocomplete="off" placeholder=""></label><button class="mfb" type="button" data-mf="open"></button></div><div class="mfp" id="mfp"></div>`;
  $('#mq').placeholder = t('searchPh'); const fb = box.querySelector('.mfb'); fb.innerHTML = `${ic('filter')}<span>${esc(t('filter'))}</span>${nf ? `<b>${nf}</b>` : ''}`; fb.classList.toggle('on', MF.open || nf > 0);
  const chip = (on, v, i, label) => `<button class="chip ${on ? 'on' : ''}" data-mf="${v}">${i ? ic(i) : ''}<span>${esc(label)}</span></button>`;
  const p = $('#mfp'); p.hidden = !MF.open;
  p.innerHTML = `<div class="chips wrap">${ITEMS.some(isOffer) ? chip(MF.offer, 'offer', 'tag', t('fOffers')) : ''}${TG.map(([k, i, l]) => chip(MF.tags.includes(k), 't:' + k, i, t(l))).join('')}</div><div class="chips wrap">${chip(MF.sort === 'low', 's:low', '', t('sortLow'))}${chip(MF.sort === 'high', 's:high', '', t('sortHigh'))}${mfOn() ? `<button class="chip clr" data-mf="clear">${ic('x')}<span>${esc(t('clearF'))}</span></button>` : ''}</div>`;
}
function mfTap(v) {
  if (v === 'open') MF.open = !MF.open; else if (v === 'clear') { mfClear(); MF.open = false } else if (v === 'offer') MF.offer = !MF.offer;
  else if (v.startsWith('t:')) { const k = v.slice(2); MF.tags = MF.tags.includes(k) ? MF.tags.filter(x => x !== k) : [...MF.tags, k] } else if (v.startsWith('s:')) { const k = v.slice(2); MF.sort = MF.sort === k ? '' : k }
  renderMenu();
}
document.addEventListener('input', e => { if (e.target && e.target.id === 'mq') { MF.q = e.target.value; clearTimeout(mfTap.t); mfTap.t = setTimeout(renderMenu, 160) } });
function renderBest() {
  const b = $('#best'), list = ITEMS.filter(x => x.home);
  b.innerHTML = list.length ? `<h3 class="sh2">${ic('heart')} ${esc(t('best'))}</h3><div class="rail">${list.map(x => card(x, 'sm')).join('')}</div>` : ''; b.hidden = !list.length;
}
let curCat = '';
function renderMenu() {
  const cats = CATS.filter(c => ITEMS.some(x => x.cat === c.key));
  $('#catbar').innerHTML = `<h3 class="sh2">${ic('dessert')} ${esc(t('menu'))}</h3><div class="chips">${cats.map(c => `<button class="chip ${curCat === c.key ? 'on' : ''}" data-cat="${esc(c.key)}">${ic(c.icon || 'dessert')}<span>${esc(N(c))}</span></button>`).join('')}</div>`;
  renderSearch(); if (mfOn()) { const L = mfList(); $('#menu').innerHTML = `<section class="msec mres"><h4>${ic('search')} ${esc(t('results'))} (${L.length})</h4>${L.map(x => card(x)).join('') || `<p class="mut nores">${esc(t('noRes'))}</p>`}</section>`; return }
  $('#menu').innerHTML = cats.map(c => `<section class="msec" id="c-${esc(c.key)}"><h4>${ic(c.icon || 'dessert')} ${esc(N(c))}</h4>${ITEMS.filter(x => x.cat === c.key).map(x => card(x)).join('')}</section>`).join('');
}
function renderFoot() {
  const H = S.hours || {};
  $('#foot').innerHTML = `<b>${esc(N(S.brand))}</b><p>${ic('pin')} ${esc(N(S.address))}</p><p>${ic('clock')} ${esc(N(H.dayFrom))} – ${esc(N(H.dayTo))} · ${esc(H.from || '')}–${esc(H.to || '')}</p><small>© ${esc(S.year || new Date().getFullYear())} ${esc((S.brand || {}).latin || '')}</small>`;
}
function cartBar() {
  const b = $('#cartBar'), n = st.cart.reduce((a, l) => a + (l.qty || 1), 0); b.hidden = !n || O.on === false || stack.length > 0;
  b.innerHTML = `<span class="cn">${n}</span><b>${esc(t('viewCart'))}</b><span class="sp"></span><b>${money(subTotal())}</b>`;
}
/* إعلان الإغلاق أو أي إعلان: نافذة عند فتح الموقع، وشارة ثابتة أعلى الصفحة */
const NT = () => { const n = S.notice || {}; return n.on && (N(n.title) || N(n.text) || N(n.badge) || n.img) ? n : null };
function renderNotice() {
  let b = $('#nbar'); const n = NT();
  if (!n || n.badgeOn === false || !N(n.badge)) { if (b) b.remove(); return }
  if (!b) { b = document.createElement('button'); b.id = 'nbar'; b.type = 'button'; b.className = 'nbar'; $('.top').appendChild(b) }
  b.innerHTML = `${ic('info')}<span>${esc(N(n.badge))}</span>`;
}
function openNotice() {
  const n = NT(); if (!n) return; let o = $('#nov'); if (!o) { o = document.createElement('div'); o.id = 'nov'; o.className = 'nov'; document.body.appendChild(o) }
  o.innerHTML = `<div class="nbox" role="dialog" aria-modal="true">${n.img ? `<img src="${esc(drv(n.img))}" alt="">` : ''}<div class="ntx">${N(n.title) ? `<h3>${esc(N(n.title))}</h3>` : ''}${N(n.text) ? `<p>${esc(N(n.text)).replace(/\n/g, '<br>')}</p>` : ''}<button class="btn pri" data-nclose="1">${esc(t('noticeOk'))}</button></div></div>`;
  o.classList.add('show');
}
function renderAll() { renderHead(); applyTheme(); renderNotice(); renderHero(); renderQuick(); renderActs(); renderOffers(); renderBest(); renderMenu(); renderFoot(); cartBar(); if (stack.length) drawSheet() }

/* ===== النافذة السفلية (عرض واحد فوق الآخر) ===== */
const stack = [];
function openV(v, ctx = {}) { stack.push({ v, ctx }); $('#sheet').classList.add('show'); document.body.classList.add('lock'); drawSheet(true); cartBar() }
function backV() { stack.pop(); if (!stack.length) return closeV(); drawSheet(true) }
function closeV() { stack.length = 0; $('#sheet').classList.remove('show'); document.body.classList.remove('lock'); cartBar() }
function drawSheet(top) {
  const cur = stack[stack.length - 1]; if (!cur) return; const V = VIEWS[cur.v]; if (!V) return;
  const sb = $('#shB'), y = top ? 0 : sb.scrollTop, r = V(cur.ctx);
  $('#shT').textContent = r.title || ''; $('#shBack').style.visibility = stack.length > 1 ? 'visible' : 'hidden';
  sb.innerHTML = r.body || ''; $('#shF').innerHTML = r.foot || ''; $('#shF').hidden = !r.foot; sb.scrollTop = y;
  if (r.after) r.after();
}
const redraw = () => drawSheet(false);
let invGen = 0, invP = null;
const prepInv = () => { const k = ++invGen; st.invB = null; invP = invoiceBlob().then(bl => { if (k === invGen) st.invB = bl; return bl }).catch(() => null); return invP };
const newNo = () => (st.flow === 'order' ? 'A' : isQuote() ? 'Q' : 'B') + String(Date.now()).slice(-5);
const printFile = () => st.files.print && new File([st.files.print], 'print-' + st.no + '.' + ((st.files.print.type || '').split('/')[1] || 'jpg').replace('jpeg', 'jpg'), { type: st.files.print.type || 'image/jpeg' });
const sendFiles = bl => [bl && invFile(bl), printFile(), st.files.receipt, st.files.ref].filter(Boolean);
const dlFile = f => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove() };
const showInv = () => { const e = $('#invp'); if (e && st.invB) e.innerHTML = `<img src="${URL.createObjectURL(st.invB)}" alt="">` };
const seg = (name, val, opts) => `<div class="seg">${opts.map(([v, l, i]) => `<button class="${String(val) === String(v) ? 'on' : ''}" data-set="${name}" data-val="${esc(v)}">${i ? ic(i) : ''}<span>${esc(l)}</span></button>`).join('')}</div>`;
const stepper = (name, val, min, max) => `<div class="stp"><button data-step="${name}" data-d="-1" ${val <= min ? 'disabled' : ''}>${ic('minus')}</button><b>${val}</b><button data-step="${name}" data-d="1" ${val >= max ? 'disabled' : ''}>${ic('plus')}</button></div>`;
const fld = (label, html, cls = '') => `<label class="fl ${cls}"><span>${esc(label)}</span>${html}</label>`;
const inp = (name, val, o = {}) => `<input data-in="${name}" value="${esc(val)}" ${o.type ? `type="${o.type}"` : ''} ${o.ph ? `placeholder="${esc(o.ph)}"` : ''} ${o.min ? `min="${o.min}"` : ''} ${o.dir ? `dir="${o.dir}"` : ''} ${o.mode ? `inputmode="${o.mode}"` : ''}>`;
const sumRow = (l, v, cls = '') => `<div class="sr ${cls}"><span>${l}</span><b>${v}</b></div>`;

/* حالة مؤقتة لنافذة الصنف */
let draft = null;
const VIEWS = {
  info() {
    const H = S.hours || {};
    return { title: N(S.brand), body: `<div class="inf">${S.storeImg ? `<div class="sti">${pic(S.storeImg)}</div>` : ''}<p>${ic('pin')} <span>${esc(N(S.address))}</span></p>${S.mapUrl ? `<a class="btn" href="${esc(S.mapUrl)}" target="_blank" rel="noopener">${ic('pin')}<span>${esc(t('loc'))}</span></a>` : ''}
      <p>${ic('cal')} <span>${esc(t('wd'))}: ${esc(N(H.dayFrom))} – ${esc(N(H.dayTo))}</span></p><p>${ic('clock')} <span>${esc(t('wh'))}: ${esc(H.from || '')} – ${esc(H.to || '')}</span></p>
      ${waNum() ? `<a class="btn pri" href="https://wa.me/${waNum()}" target="_blank" rel="noopener">${ic('wa')}<span>WhatsApp</span></a>` : ''}</div>` };
  },
  item(ctx) {
    const it = itemById(ctx.id); if (!it) return { title: '' };
    if (!draft || draft.id !== it.id || draft._k !== ctx.k) { const src = ctx.edit != null ? st.cart[ctx.edit] : null; draft = src ? JSON.parse(JSON.stringify(src)) : { id: it.id, size: 0, opts: {}, rm: [], note: '', qty: 1 }; draft._k = ctx.k; draft.rm = draft.rm || [];
      if ((it.sizes || []).length) draft.sz = { [draft.size || 0]: src ? (src.qty || 1) : 1 };
      if (!src) (it.groups || []).forEach((g, gi) => { if (g.type !== 'many' && g.req && (g.opts || []).length) draft.opts[gi] = [0] }) }
    const off = it.avail === false, desc = N({ ar: it.descAr, en: it.descEn }), hasSz = (it.sizes || []).length > 0;
    const body = `<div class="ihero">${gal(it.imgs, catIcon(it.cat), it.video)}</div><div class="ipad"><h3>${esc(N(it))}</h3>${desc ? `<p class="mut">${esc(desc)}</p>` : ''}<div class="tgs">${tagHtml(it)}</div>
      ${hasSz ? `<div class="grp"><div class="gh"><b>${esc(t(it.sizes.length > 1 ? 'sizesQ' : 'qty'))}</b>${it.sizes.length > 1 ? `<span class="op">${esc(t('sizesQS'))}</span>` : ''}</div>${it.sizes.map((s, k) => { const q = num((draft.sz || {})[k]); return `<div class="opt row sz ${q ? 'on' : ''}"><span>${esc(N(s))}</span><b>${money(s.price)}</b>${stepper('z.' + k, q, 0, 99)}</div>` }).join('')}</div>` : ''}
      ${unitBar(it)}${(it.ingr || []).length ? `<div class="grp"><div class="gh"><b>${esc(t('ingr'))}${uNow(it)}</b><span class="op">${esc(t('ingrS'))}</span></div><div class="ings">${it.ingr.map((g, k) => { const rm = ucfg().rm.includes(k); return `<button class="ing ${rm ? 'off' : ''}" data-ing="${k}" aria-pressed="${!rm}">${ic(rm ? 'x' : 'check')}<span>${esc(N(g))}</span></button>` }).join('')}</div>${ucfg().rm.length ? `<small class="rmn">${esc(t('without'))}: ${esc(ucfg().rm.map(k => N(it.ingr[k])).join('، '))}</small>` : ''}</div>` : ''}
      ${(it.groups || []).map((g, gi) => `<div class="grp"><div class="gh"><b>${esc(N(g))}${uNow(it)}</b><span class="${g.req ? 'rq' : 'op'}">${esc(g.req ? t('required') : t('optional'))} · ${esc(g.type === 'many' ? t('pickMany') : t('pickOne'))}</span></div>${(g.opts || []).map((o, oi) => { const on = (ucfg().opts[gi] || []).includes(oi); return `<button class="opt ${on ? 'on' : ''}" data-opt="${gi}:${oi}"><i class="${g.type === 'many' ? 'cb' : 'rd'}"></i><span>${esc(N(o))}</span>${num(o.price) ? `<b>+${money(o.price)}</b>` : ''}</button>` }).join('')}</div>`).join('')}
      ${itAdds(it).length ? `<div class="grp adg"><div class="gh"><b>${esc(t('addsT'))}</b><span class="op">${esc(t('addsS'))}</span></div>${itAdds(it).map(a => { const q = num((draft.ad || {})[a.id]); return `<div class="opt row ad ${q ? 'on' : ''}">${a.img ? `<span class="oi">${pic(a.img)}</span>` : `<span class="oi ic">${ic(a.icon || 'drink')}</span>`}<span>${esc(N(a))}<small class="mut">${money(a.price)} ${esc(t('each'))}</small></span><b>${q ? money(num(a.price) * q) : ''}</b>${stepper('a.' + a.id, q, 0, 30)}</div>` }).join('')}</div>` : ''}
      ${fld(t('note'), `<textarea data-in="d.note" rows="2" placeholder="${esc(t('notePh'))}">${esc(draft.note || '')}</textarea>`)}</div>`;
    return { title: N(it), body, foot: off ? `<div class="soldf">${esc(t('soldOut'))}</div>` : `${hasSz ? '' : stepper('d.qty', draft.qty || 1, 1, 99)}<button class="btn pri grow" data-act="addItem">${esc(ctx.edit != null ? t('update') : t('add'))} · ${money(draftTotal())}</button>` };
  },
  cart() {
    const sub = subTotal(), min = num(O.minOrder), left = min - sub;
    if (!st.cart.length) return { title: t('cart'), body: `<div class="empty">${ic('cart')}<p>${esc(t('emptyCart'))}</p></div>` };
    const body = `${O.paused ? `<div class="warnb">${esc(t('paused'))}</div>` : !openNow() && O.later !== false ? `<div class="warnb">${esc(t('closed'))}</div>` : ''}
      <div class="lines">${st.cart.map((l, k) => { const c = lineCalc(l); return `<div class="ln"><span class="lm">${pic(((c.it || {}).imgs || [])[0], catIcon((c.it || {}).cat))}</span><div class="lt"><b>${esc(N(c.it))}${c.size ? ` <small>(${esc(N(c.size))})</small>` : ''}</b>${c.opts.length ? `<small>${c.opts.map(o => esc(N(o))).join('، ')}</small>` : ''}${c.rm.length ? `<small class="rmn">${esc(t('without'))}: ${esc(c.rm.map(o => N(o)).join('، '))}</small>` : ''}${c.ad.length ? `<small class="adt">+ ${esc(adTxt(c))} · ${money(c.at)}</small>` : ''}${l.note ? `<small class="nt">${esc(l.note)}</small>` : ''}
        <div class="la">${stepper('c.' + k, l.qty || 1, 1, 99)}<button class="lk" data-edit="${k}">${ic('edit')}${esc(t('edit'))}</button><button class="lk" data-del="${k}">${ic('trash')}</button></div></div><b class="lp">${money(c.total)}</b></div>` }).join('')}</div>
      ${sumRow(esc(t('subtotal')), money(sub), 'tot')}${min && left > 0 ? `<div class="warnb">${esc(t('minLeft', { n: money(left) }))}</div>` : ''}`;
    return { title: t('cart'), body, foot: `<button class="btn pri grow" data-act="toCheckout" ${O.paused || (min && left > 0) ? 'disabled' : ''}>${esc(t('next'))} · ${money(sub)}</button>` };
  },
  checkout() {
    const c = st.ck, Z = O.zones || [], types = [];
    if (O.delivery !== false) types.push(['delivery', t('delivery'), 'truck']); if (O.pickup !== false) types.push(['pickup', t('pickup'), 'bag']);
    if (!types.some(x => x[0] === c.type) && types[0]) c.type = types[0][0];
    if (!openNow() && O.later !== false) c.when = 'later';
    const body = `<div class="ipad">${fld(t('howGet'), seg('ck.type', c.type, types))}
      ${c.type === 'delivery' ? fld(t('zone'), `<select data-in="ck.zone"><option value="">${esc(t('pickZone'))}</option>${Z.map((z, k) => `<option value="${k}" ${String(c.zone) === String(k) ? 'selected' : ''}>${esc(N(z))} · ${money(z.fee)}</option>`).join('')}</select>`) + fld(t('addr'), inp('ck.addr', c.addr, { ph: t('addrPh') })) + fld(t('landmark'), inp('ck.landmark', c.landmark)) : ''}
      ${fld(t('when'), (O.later !== false ? seg('ck.when', c.when, openNow() ? [['now', t('now'), 'clock'], ['later', t('later'), 'cal']] : [['later', t('later'), 'cal']]) : '') + (c.when === 'later' ? inp('ck.time', c.time, { type: 'datetime-local' }) : `<small class="mut">${esc(t('prep'))}: ${esc(N(O.prep))}</small>`))}
      <div class="r2">${fld(t('name'), inp('ck.name', c.name))}${fld(t('phone'), inp('ck.phone', c.phone, { type: 'tel', dir: 'ltr', mode: 'tel' }))}</div>
      ${algBox('ck')}
      ${fld(t('genNote'), `<textarea data-in="ck.note" rows="2">${esc(c.note)}</textarea>`)}
      ${sumRow(esc(t('subtotal')), money(subTotal()))}${c.type === 'delivery' ? sumRow(esc(t('delFee')), c.zone === '' ? '—' : money(zoneFee())) : ''}${sumRow(esc(t('total')), money(orderTotal()), 'tot')}</div>`;
    return { title: t('howGet'), body, foot: `<button class="btn pri grow" data-act="toPay">${esc(t('next'))} · ${money(orderTotal())}</button>` };
  },
  occpick() {
    const L0 = (OC.types || []).filter(x => x.on !== false);
    return { title: t('occT'), body: `<div class="ipad"><div class="occg">${L0.map(x => `<button class="occ" data-occ="${esc(x.key)}">${ic(x.icon || 'gift')}<b>${esc(N(x))}</b>${x.pricing === 'quote' ? `<small>${esc(t('quote'))}</small>` : ''}</button>`).join('')}</div></div>` };
  },
  book() {
    const b = st.bk, ar = BK.areas || [], fee = bookFee(), m = BK.mode || 'free', occs = (OC.types || []).filter(x => x.on !== false), pl = PLAN(), tb = pl ? tblSel() : null, oty = b.kind === 'occasion' ? occType() : null;
    if (!b.date) b.date = today(); const sl = slots(); if (!b.time || !sl.includes(b.time)) b.time = sl[0] || '';
    const feeTxt = m === 'deposit' ? `<b>${esc(t('bookDep'))}: ${money(BK.deposit)}</b> <small>${esc(t('bookDepS'))}</small>` : m === 'hourly' ? `<b>${esc(t('bookHour'))}: ${money(BK.hourly)} ${esc(t('perHour'))} ${esc(BK.hourlyPer === 'person' ? t('perPerson') : t('perTable'))}</b> <small>= ${money(fee)}</small>` : `<b>${esc(t('bookFree'))}</b>`;
    const body = `<div class="ipad"><div class="r2">${fld(t('date'), inp('bk.date', b.date, { type: 'date', min: today() }))}${fld(t('time'), `<select data-in="bk.time">${sl.map(s => `<option ${s === b.time ? 'selected' : ''}>${s}</option>`).join('')}</select>`)}</div>
      <div class="r2">${fld(t('hours'), `<select data-in="bk.hours">${(BK.durations || [1, 2, 3]).map(h => `<option value="${h}" ${+h === +b.hours ? 'selected' : ''}>${esc(t('hoursN', { n: h }))}</option>`).join('')}</select>`)}${ar.length && !pl ? fld(t('area'), `<select data-in="bk.area">${ar.map((a, k) => `<option value="${k}" ${+b.area === k ? 'selected' : ''}>${esc(N(a))}</option>`).join('')}</select>`) : '<span></span>'}</div>
      ${pl ? `<div class="grp plg"><div class="gh"><b>${ic('table')} ${esc(t('planT'))}</b></div>${planSvg(b.table)}${pl.merge !== false ? `<small class="mut mrg">${esc(t('mergeS'))}</small>` : ''}${tb ? `<div class="tsel">${ic('pin')}<div><b>${esc(tblName(tb))} · ${esc(t('seats', { n: tb.seats }))}</b>${N(tb.near) ? `<small>${esc(t('beside'))} ${esc(N(tb.near))}</small>` : ''}</div></div>` : `<small class="mut">${esc(t('planS'))}</small>`}</div>` : ''}
      <div class="r2">${fld(t('people'), stepper('bk.people', b.people, 1, (tb && num(tb.seats)) || num(BK.maxPeople) || 30))}${BK.kidsChairs !== false ? fld(t('kids'), stepper('bk.kids', b.kids, 0, 10)) : '<span></span>'}</div>
      ${OC.on !== false && occs.length ? fld(t('kind'), seg('bk.kind', b.kind, [['family', t('family'), 'users'], ['occasion', t('occasion'), 'cake']])) : ''}
      ${b.kind === 'occasion' ? fld(t('occType'), `<div class="chips wrap">${occs.map(x => `<button class="chip ${b.occ === x.key ? 'on' : ''}" data-set="bk.occ" data-val="${esc(x.key)}">${ic(x.icon || 'gift')}<span>${esc(N(x))}</span></button>`).join('')}</div>`) : ''}
      ${oty ? `<div class="supb">${ic(oty.icon || 'gift')}<div><b>${esc(t('occSupT'))} · ${esc(N(oty))}</b><small>${esc(t('occSupS', { g: [...(oty.groups || []).map(g => N(g)), ...(oty.cake ? [t('cakeT')] : [])].join('، ') }))}</small></div></div>` : ''}
      <div class="feeb">${ic('info')} <span>${feeTxt}</span></div>
      <div class="r2">${fld(t('name'), inp('bk.name', b.name))}${fld(t('phone'), inp('bk.phone', b.phone, { type: 'tel', dir: 'ltr', mode: 'tel' }))}</div>
      ${algBox('bk')}
      ${fld(t('genNote'), `<textarea data-in="bk.note" rows="2">${esc(b.note)}</textarea>`)}
      ${N(BK.terms) ? `<details class="terms"><summary>${esc(t('terms'))}</summary><p>${esc(N(BK.terms))}</p></details>` : ''}</div>`;
    return { title: t('bookT'), body, foot: `<button class="btn pri grow" data-act="bookNext">${esc(oty ? t('nextSup') : t('next'))}${fee ? ' · ' + money(fee) : ''}</button>` };
  },
  occ() {
    const ty = occType(); if (!ty) return { title: t('occT'), body: '' };
    const b = st.bk, q = ty.pricing === 'quote', tot = occTotal(), bud = num(b.budget);
    const cc = b.cake, ck = cakeCalc(), D = CK.designs || [];
    let body = `<div class="ipad"><div class="occhd">${ic(ty.icon || 'gift')}<b>${esc(N(ty))}</b>${q ? `<small>${esc(t('quote'))}</small>` : ''}</div>
      ${ty.person ? `<div class="grp pers" id="ogp"><div class="gh"><b>${ic('user')} ${esc(t('persT'))}</b></div>${fld(t('persWho'), seg('bk.who', b.who || 'child', [['child', t('child'), 'kid'], ['adult', t('adult'), 'user']]))}<div class="r2">${fld(t('persName'), inp('bk.pname', b.pname, { ph: t('persNamePh') }))}${fld(t('persAge'), inp('bk.age', b.age, { type: 'number', mode: 'numeric', ph: b.who === 'adult' ? '30' : '7', min: '1' }))}</div><small class="mut">${esc(t('persS'))}</small></div>` : ''}
      ${!q && OC.budget !== false ? fld(t('budget'), inp('bk.budget', b.budget, { type: 'number', ph: t('budgetPh'), mode: 'decimal' })) : ''}
      ${(ty.groups || []).length + (ty.cake ? 1 : 0) > 1 ? `<div class="jmp">${(ty.groups || []).map((g, i) => `<button class="chip" data-jump="og${i}"><span>${esc(N(g))}</span></button>`).join('')}${ty.cake ? `<button class="chip" data-jump="ogc">${ic('cake')}<span>${esc(t('cakeT'))}</span></button>` : ''}</div>` : ''}
      ${(ty.groups || []).map((g, gi) => `<div class="grp" id="og${gi}"><div class="gh"><b>${esc(N(g))}</b></div>${(g.items || []).map(x => { const qn = num(b.sel[x.id]); return `<div class="opt row ${qn ? 'on' : ''}">${x.img ? `<span class="oi">${pic(x.img)}</span>` : ''}<span>${esc(N(x))}${N(x.unit) ? ` <small>${esc(N(x.unit))}</small>` : ''}${x.age && ty.person ? (ageOf() ? ` <small class="agt">${esc(t('ageNum'))} ${esc(ageOf())}</small>` : ` <small class="agt no">${esc(t('ageFirst'))}</small>`) : ''}</span>${q ? '' : `<b>${money(x.price)}</b>`}${x.qty ? stepper('sel.' + x.id, qn, 0, 999) : `<button class="tgl ${qn ? 'on' : ''}" data-tgl="${esc(x.id)}">${ic(qn ? 'check' : 'plus')}</button>`}</div>` }).join('')}</div>`).join('')}`;
    if (ty.cake) {
      body += `<div class="grp cakeg" id="ogc"><div class="gh"><b>${ic('cake')} ${esc(t('cakeT'))}</b></div>${seg('cake.on', cc ? 1 : 0, [[0, t('cakeNo')], [1, t('cakeAdd'), 'cake']])}`;
      if (cc) {
        const d = D.find(x => x.id === cc.design) || D[0] || {};
        body += `<div class="cakepv">${cakeDesignPic(d, cc.color, CK.writing !== false ? cc.text : '', (cc.layers || 0) + 1, cakeNum())}</div>
          ${fld(t('design'), `<div class="cdg">${D.map(x => `<button class="cd ${x.id === d.id ? 'on' : ''}" data-set="cake.design" data-val="${esc(x.id)}">${cakeDesignPic(x, cc.color, '', 1)}<small>${esc(N(x))}${!q && num(x.price) ? ' +' + money(x.price) : ''}</small></button>`).join('')}</div>`)}
          ${(CK.sizes || []).length ? fld(t('cakeSize'), `<div class="chips wrap">${CK.sizes.map((s, k) => `<button class="chip ${(cc.size || 0) === k ? 'on' : ''}" data-set="cake.size" data-val="${k}"><span>${esc(N(s))}${q ? '' : ' · ' + money(s.price)}</span></button>`).join('')}</div>`) : ''}
          ${(CK.layers || []).length ? fld(t('layers'), `<div class="chips wrap">${CK.layers.map((s, k) => `<button class="chip ${(cc.layers || 0) === k ? 'on' : ''}" data-set="cake.layers" data-val="${k}"><span>${esc(N(s))}${!q && num(s.price) ? ' +' + money(s.price) : ''}</span></button>`).join('')}</div>`) : ''}
          ${(CK.flavors || []).length ? fld(t('flavor'), `<div class="chips wrap">${CK.flavors.map((s, k) => `<button class="chip ${(cc.flavor || 0) === k ? 'on' : ''}" data-set="cake.flavor" data-val="${k}"><span>${esc(N(s))}</span></button>`).join('')}</div>`) : ''}
          ${(CK.colors || []).length ? fld(t('color'), `<div class="sws">${CK.colors.map(c => `<button class="sw ${cc.color === colHex(c) ? 'on' : ''}" data-set="cake.color" data-val="${esc(colHex(c))}" style="background:${esc(colHex(c))}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}"></button>`).join('')}</div>`) : ''}
          ${CK.num !== false ? fld(t('cakeNum'), inp('cake.num', cakeNum(), { type: 'number', mode: 'numeric', ph: t('cakeNumPh'), min: '0' })) : ''}
          ${CK.writing !== false ? fld(t('writing'), inp('cake.text', cc.text || '', { ph: b.pname ? t('wishTxt', { n: b.pname }) : t('writingPh') }) + (b.pname && !cc.text ? `<button class="lk sug" data-act="ckSug">${ic('edit')}${esc(t('wishTxt', { n: b.pname }))}</button>` : '')) : ''}
          ${num(CK.print) || CK.print === 0 ? `<button class="opt ${cc.print ? 'on' : ''}" data-tgl="cake.print"><i class="cb"></i><span>${esc(t('printPh'))}</span>${q ? '' : `<b>+${money(CK.print)}</b>`}</button>` : ''}
          ${cc.print ? `<div class="prt" id="prt"><button class="btn up ${st.files.print ? '' : 'need'}" data-pick="print">${st.files.print ? `<img src="${URL.createObjectURL(st.files.print)}" alt="">` : ic('up')}<span>${esc(st.files.print ? t('printChange') : t('printAdd'))}</span></button><small class="mut">${esc(t('printS'))}</small></div>` : ''}
          ${(CK.extras || []).length ? fld(t('cakeEx'), `<div class="mts">${CK.extras.map(x => { const on = (cc.ex || []).includes(x.id); return `<button class="opt ${on ? 'on' : ''}" data-tgl="cx.${esc(x.id)}"><i class="cb"></i><span>${esc(N(x))}</span>${q ? '' : `<b>+${money(x.price)}</b>`}</button>` }).join('')}</div>`) : ''}
          ${fld(t('refImg'), `<button class="btn up" data-pick="ref">${st.files.ref ? `<img src="${URL.createObjectURL(st.files.ref)}" alt="">` : ic('img')}<span>${esc(st.files.ref ? t('receiptChange') : t('refAdd'))}</span></button>`)}
          ${CK.noteOn ? fld(t('cakeNote'), inp('cake.note', cc.note || '', { ph: t('cakeNotePh') })) : ''}`;
      }
      body += '</div>';
    }
    body += '</div>';
    const due = bookFee() + (q ? 0 : tot), left = bud - tot;
    const foot = `${!q && bud ? `<div class="bud ${left < 0 ? 'bad' : ''}">${left < 0 ? esc(t('over')) + ' ' + money(-left) : esc(t('remain')) + ': ' + money(left)}</div>` : ''}<button class="btn pri grow" data-act="toPay">${esc(t('next'))}${q ? '' : ' · ' + money(due)}</button>`;
    return { title: t('occT'), body, foot };
  },
  pay() {
    if (!st.no) st.no = newNo();
    const F = st.flow, isOrder = F === 'order', q = !isOrder && isQuote(), due = isOrder ? orderTotal() : bookDue();
    const mode = PAY.mode || 'both';
    const methods = (PAY.methods || []).filter(m => m.on !== false && (isOrder || !m.cash));
    let rows = '';
    if (isOrder) rows = st.cart.map(l => { const c = lineCalc(l); return sumRow(`${l.qty}× ${esc(N(c.it))}${esc(lineTxt(c))}`, money(c.total - c.at)) + c.ad.map(z => sumRow(`<small>+ ${z.q}× ${esc(N(z.x))}</small>`, money(z.total))).join('') }).join('') + (zoneFee() ? sumRow(esc(t('delFee')), money(zoneFee())) : '') + (algTxt(st.ck) ? `<div class="algw">${ic('info')} <b>${esc(t('allergyMsg'))}:</b> ${esc(algTxt(st.ck))}</div>` : '');
    else { const b = st.bk, tb = tblSel(); rows = sumRow(esc(t('date')), esc(b.date + ' · ' + b.time)) + (tb ? sumRow(esc(t('table')), esc(tb.n + (N(tb.near) ? ' · ' + t('beside') + ' ' + N(tb.near) : ''))) : '') + sumRow(esc(t('people')), esc(b.people + (b.kids ? ' + ' + b.kids + ' ' + t('kids') : ''))) + sumRow(esc(t('hours')), esc(t('hoursN', { n: b.hours }))) + (algTxt(b) ? `<div class="algw">${ic('info')} <b>${esc(t('allergyMsg'))}:</b> ${esc(algTxt(b))}</div>` : '');
      if (bookFee()) rows += sumRow(esc(t('bookingFee')), money(bookFee()));
      if (b.kind === 'occasion' && occType()) { rows += sumRow(esc(N(occType())), q ? esc(t('quote')) : money(occItems().reduce((a, o) => a + o.total, 0))); const ck = cakeCalc(); if (ck) rows += sumRow(esc(t('cakeTotal')), q ? esc(t('quote')) : money(ck.total)) } }
    const nopay = !q && due <= 0;
    let path = st.pay.path; if (q || nopay) path = 'share'; else if (mode === 'now') path = 'now'; else if (mode === 'share') path = 'share'; else if (!path) path = 'now'; st.pay.path = path;
    if (!methods.some(m => m.key === st.pay.method)) st.pay.method = (methods[0] || {}).key || '';
    const mt = methods.find(m => m.key === st.pay.method) || {};
    let body = `<div class="ipad"><div class="sumb">${rows}${q ? '' : sumRow(esc(nopay ? t('total') : t('due')), money(due), 'tot')}</div>`;
    if (q) body += `<div class="feeb">${ic('info')} <span>${esc(t('quoteNote'))}</span></div>`;
    else if (!nopay) {
      if (mode === 'both') body += fld(t('howPay'), `<div class="pth">${[['now', t('payNow'), t('payNowS'), 'check'], ['share', t('share'), t('shareS'), 'wa']].map(([v, a, s, i]) => `<button class="pt ${path === v ? 'on' : ''}" data-set="pay.path" data-val="${v}">${ic(i)}<b>${esc(a)}</b><small>${esc(s)}</small></button>`).join('')}</div>`);
      if (methods.length) body += fld(t('method'), `<div class="mts">${methods.map(m => `<button class="opt ${m.key === st.pay.method ? 'on' : ''}" data-set="pay.method" data-val="${esc(m.key)}"><i class="rd"></i><span>${esc(N(m))}</span></button>`).join('')}</div>`);
      if (path === 'now' && mt.key && !mt.cash) body += `<div class="tbox"><small>${esc(t('payTo'))}</small><div class="tn"><b dir="ltr">${esc(mt.num || '')}</b><button class="lk" data-copy="${esc(mt.num || '')}">${ic('copy')}${esc(t('copy'))}</button></div>${N(mt.holder) ? `<small>${esc(t('holder'))}: ${esc(N(mt.holder))}</small>` : ''}${N(mt.note) ? `<small>${esc(N(mt.note))}</small>` : ''}<b class="amt">${money(due)}</b></div>
        ${fld(t('receipt'), `<button class="btn up" data-pick="receipt">${st.files.receipt ? `<img src="${URL.createObjectURL(st.files.receipt)}" alt="">` : ic('up')}<span>${esc(st.files.receipt ? t('receiptChange') : t('receiptAdd'))}</span></button><small class="mut">${esc(t('receiptHint'))}</small>`)}`;
      else if (mt.cash) body += N(mt.note) ? `<div class="feeb">${ic('info')} <span>${esc(N(mt.note))}</span></div>` : '';
      else body += `<div class="feeb">${ic('info')} <span>${esc(t('shareNote'))}</span></div>`;
    }
    body += '</div>';
    const lbl = q ? t('sendQuote') : !isOrder && nopay ? t('sendBook') : t('send');
    return { title: q ? t('sendQuote') : nopay && !isOrder ? t('summary') : t('payT'), body: body.replace(/<\/div>$/, `<small class="mut shh">${ic('info')} ${esc(t('shareHint'))}</small></div>`), foot: `<button class="btn wa grow" data-act="send">${ic('wa')}<span>${esc(lbl)}</span></button>`, after() { prepInv() } };
  },
  done() {
    const F = st.files, sv = st.sent || 'retry', mm = (PAY.methods || []).find(m => m.key === st.pay.method) || {}, paid = st.flow === 'order' ? orderTotal() > 0 : bookDue() > 0 || isQuote();
    const nowPay = paid && st.pay.path === 'now' && !mm.cash, needRec = paid && st.pay.path === 'share' && !mm.cash, nf = sendFiles(st.invB).length;
    const act = sv === 'share' ? `<button class="lk" data-act="resend">${ic('share')}${esc(t('resend'))}</button>`
      : sv === 'save' ? `<div class="dacts"><button class="btn wa" data-act="reopen">${ic('wa')}<span>${esc(t('openChat'))}</span></button><button class="lk" data-act="saveAgain">${ic('down')}${esc(t('saveAgain', { n: nf }))}</button></div>`
      : `<button class="btn wa" data-act="resend">${ic('wa')}<span>${esc(t('send'))}</span></button>`;
    const body = `<div class="ipad done"><div class="okc">${ic(sv === 'retry' ? 'share' : 'check')}</div><h3>${esc(t(sv === 'share' ? 'doneShare' : sv === 'save' ? 'doneSave' : 'doneRetry'))}</h3><p class="mut">${esc(t(sv === 'share' ? 'doneShareS' : sv === 'save' ? 'doneSaveS' : 'doneRetryS', { n: lang === 'ar' ? (nf === 1 ? 'صورة الطلب' : nf === 2 ? 'صورتين' : nf + ' صور') : nf + (nf === 1 ? ' image' : ' images') }))}</p>${act}<div class="ono">${esc(t('orderNo'))} <b dir="ltr">#${esc(st.no)}</b></div>
      <div class="invp" id="invp"><span class="ph">${ic('img')}</span></div>
      <ol class="steps">${!F.receipt && nowPay ? `<li>${esc(t('step2'))}<small class="mut">${esc(t('recManual'))}</small></li>` : !F.receipt && needRec ? `<li>${esc(t('step2s'))}</li>` : ''}<li>${esc(t('step3'))}</li></ol></div>`;
    return { title: t('orderNo') + ' #' + st.no, body, foot: `<button class="btn pri grow" data-act="finish">${esc(t('newOrder'))}</button>`,
      after() { if (st.invB) return showInv(); (invP || prepInv()).then(() => showInv()) } };
  }
};

/* ===== رسالة واتساب والفاتورة ===== */
function msgLines() {
  const F = st.flow, L0 = [], bn = N(S.brand), q = F !== 'order' && isQuote();
  if (F === 'order') {
    const c = st.ck; L0.push(`*${t('msgOrder')} #${st.no}* — ${bn}`, `${t('orderType')}: ${c.type === 'delivery' ? t('delivery') : t('pickup')}`); if (algTxt(c)) L0.push(`*${t('allergyMsg')}: ${algTxt(c)}*`); L0.push('—');
    st.cart.forEach(l => { const x = lineCalc(l); L0.push(`${l.qty}× ${N(x.it)}${lineTxt(x)} — ${money(x.total - x.at)}`); x.ad.forEach(z => L0.push(`   + ${z.q}× ${N(z.x)} — ${money(z.total)}`)); if (l.note) L0.push(`   ${t('note')}: ${l.note}`) });
    L0.push('—', `${t('subtotal')}: ${money(subTotal())}`); if (c.type === 'delivery') L0.push(`${t('delFee')}${c.zone !== '' ? ' (' + N((O.zones || [])[+c.zone]) + ')' : ''}: ${money(zoneFee())}`); L0.push(`*${t('total')}: ${money(orderTotal())}*`, '—');
    L0.push(`${t('name')}: ${c.name}`, `${t('phone')}: ${c.phone}`); if (c.type === 'delivery') { L0.push(`${t('addr')}: ${c.zone !== '' ? N((O.zones || [])[+c.zone]) + '، ' : ''}${c.addr}`); if (c.landmark) L0.push(`${t('landmark').replace(/\s*\(.*\)/, '')}: ${c.landmark}`) }
    L0.push(`${t('when')}: ${c.when === 'later' && c.time ? c.time.replace('T', ' ') : t('now')}`); if (c.note) L0.push(`${t('note')}: ${c.note}`);
  } else {
    const b = st.bk, ty = occType(), tb = tblSel(); L0.push(`*${q ? t('msgQuote') : t('msgBook')} #${st.no}* — ${bn}`); if (algTxt(b)) L0.push(`*${t('allergyMsg')}: ${algTxt(b)}*`); L0.push('—');
    L0.push(`${t('date')}: ${b.date}`, `${t('time')}: ${b.time}`, `${t('hours')}: ${t('hoursN', { n: b.hours })}`, `${t('people')}: ${b.people}${b.kids ? ' + ' + b.kids + ' ' + t('kids') : ''}`);
    if (tb) L0.push(`${t(tb.many ? 'tablesM' : 'table')}: ${tb.n}${N(tb.near) ? ' — ' + t('beside') + ' ' + N(tb.near) : ''} (${t('seats', { n: tb.seats })})`); else if ((BK.areas || []).length) L0.push(`${t('area')}: ${N(BK.areas[+b.area] || {})}`);
    L0.push(`${t('kind')}: ${b.kind === 'occasion' && ty ? t('occasion') + ' — ' + N(ty) : t('family')}`); if (personTxt()) L0.push(`*${t('persT')}: ${personTxt()}*`);
    if (bookFee()) L0.push(`${t('bookingFee')}: ${money(bookFee())}`);
    if (b.kind === 'occasion' && ty) {
      const oi = occItems(); if (oi.length) { L0.push('—', `*${t('addons')}*`); oi.forEach(o => L0.push(`${o.q > 1 || o.x.qty ? o.q + '× ' : ''}${N(o.x)}${o.x.age && ageOf() ? ' (' + t('ageNum') + ' ' + ageOf() + ')' : ''}${q ? '' : ' — ' + money(o.total)}`)) }
      const ck = cakeCalc(), cc = b.cake; if (ck) { L0.push('—', `*${t('cakeT')}*${q ? '' : ' — ' + money(ck.total)}`, `${t('design')}: ${N(ck.d)}`); if (N(ck.sz)) L0.push(`${t('cakeSize')}: ${N(ck.sz)}`); if (N(ck.ly)) L0.push(`${t('layers')}: ${N(ck.ly)}`); if (N(ck.fl)) L0.push(`${t('flavor')}: ${N(ck.fl)}`); if (cc.color) { const cn = (CK.colors || []).find(c => colHex(c) === cc.color); L0.push(`${t('color')}: ${cn ? colName(cn) : cc.color}`) } if (cakeNum()) L0.push(`${t('cakeNum')}: ${cakeNum()}`); if (cc.text) L0.push(`${t('writing')}: «${cc.text}»`); ck.ex.forEach(x => L0.push(`+ ${N(x)}${q ? '' : ' — ' + money(x.price)}`)); if (cc.print) L0.push(`${t('printPh')}${q ? '' : ' — ' + money(CK.print)} (${t('printSent')})`); if (cc.note) L0.push(`${t('note')}: ${cc.note}`) }
      if (!q && num(b.budget)) L0.push(`${t('budget').replace(/\s*\(.*\)/, '')}: ${money(b.budget)}`);
    }
    if (!q && bookDue()) L0.push('—', `*${t('due')}: ${money(bookDue())}*`);
    L0.push('—', `${t('name')}: ${b.name}`, `${t('phone')}: ${b.phone}`); if (b.note) L0.push(`${t('note')}: ${b.note}`);
  }
  const m = (PAY.methods || []).find(x => x.key === st.pay.method);
  if (q) L0.push('—', t('msgShare'));
  else if (st.flow !== 'order' && bookDue() <= 0) { }
  else if (m && m.cash) L0.push('—', `${t('payT')}: ${t('msgCash')}`);
  else if (st.pay.path === 'now') L0.push('—', `${t('payT')}: ${m ? N(m) : ''}`, t('msgPayNow'));
  else L0.push('—', `${t('payT')}: ${m ? N(m) : ''}`, t('msgShare'));
  if (st.files.ref || st.files.print || st.files.receipt) L0.push(t('msgFiles'));
  return L0;
}
const waUrl = (n, txt) => `https://wa.me/${n}?text=${encodeURIComponent(txt)}`;
function openWa(url) { const w = window.open(url, '_blank', 'noopener'); if (!w && !EDIT) location.href = url }
/* صورة الطلب (فاتورة مرسومة): صور الأصناف، الخيارات، الحساسية، المجموع، بيانات العميل، ومخطط الطاولة في الحجز */
const loadImg = src => new Promise(r => { if (!src) return r(null); const i = new Image(); if (/^https?:/.test(src) && !src.startsWith(location.origin)) i.crossOrigin = 'anonymous'; let done = 0; const fin = v => { if (!done) { done = 1; r(v) } }; i.onload = () => fin(i); i.onerror = () => fin(null); setTimeout(() => fin(null), 5000); i.src = src });
async function invoiceBlob(noPics) {
  /* بطاقة الطلب للمحل: الشعار والاسم، صورة الصنف/الكيك، الموقع المختار بالمخطط ودبوس الطاولة، صف التاريخ والوقت والأشخاص والفرع، جدول الطلبات، المجموع — وتُخفى الأقسام غير المستخدمة */
  const W = 1000, PD = 44, col = (S.colors || {}).light || {}, rtl = lang === 'ar', isOrder = st.flow === 'order', q = !isOrder && isQuote();
  const ink = col.ink || '#2a1d15', mut = col.mut || '#7d6a5c', gd = col.gold || '#c2502e', ln = col.line || '#ecdcc8', bg = col.bg || '#fbf4ec', cdb = '#fffaf4', F = (w, z) => `${w} ${z}px Cairo, Tahoma, sans-serif`;
  const c0 = document.createElement('canvas').getContext('2d'); c0.direction = rtl ? 'rtl' : 'ltr';
  const wrap = (txt, font, maxW) => { c0.font = font; const out = []; String(txt).split('\n').forEach(par => { let line = ''; par.split(' ').forEach(w => { const tt = line ? line + ' ' + w : w; if (c0.measureText(tt).width > maxW && line) { out.push(line); line = w } else line = tt }); out.push(line) }); return out };
  const tw = (s2, font) => { c0.font = font; return c0.measureText(s2).width };
  const rr = (x, a, b2, w, h, r) => { const R = typeof r === 'number' ? [r, r, r, r] : r; x.beginPath(); x.moveTo(a + R[0], b2); x.arcTo(a + w, b2, a + w, b2 + h, R[1]); x.arcTo(a + w, b2 + h, a, b2 + h, R[2]); x.arcTo(a, b2 + h, a, b2, R[3]); x.arcTo(a, b2, a + w, b2, R[0]); x.closePath() };
  const X = d => rtl ? W - d : d; /* مسافة من بداية السطر (اليمين في العربية) */
  const T = (x, s2, px, py, font, c, al = 'start') => { x.font = font; x.fillStyle = c; x.textAlign = al; x.fillText(s2, px, py) };
  const svgImg = svg => loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
  const IK = {}; const ico = async (n, c = gd) => { const k = n + c; if (!(k in IK)) IK[k] = await svgImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${IC[n] || IC.info}</svg>`); return IK[k] };
  const fit = (x, im, a, b2, w, h, r, contain) => { x.save(); rr(x, a, b2, w, h, r); x.clip(); x.fillStyle = contain ? cdb : ln; x.fillRect(a, b2, w, h); if (im) { const s2 = (contain ? Math.min : Math.max)(w / im.width, h / im.height); x.drawImage(im, a + (w - im.width * s2) / 2, b2 + (h - im.height * s2) / 2, im.width * s2, im.height * s2) } x.restore() };
  const panel = (x, a, b2, w, h, r = 22) => { x.save(); x.shadowColor = 'rgba(90,50,20,.10)'; x.shadowBlur = 18; x.shadowOffsetY = 4; x.fillStyle = cdb; rr(x, a, b2, w, h, r); x.fill(); x.restore(); x.strokeStyle = ln; x.lineWidth = 2; rr(x, a, b2, w, h, r); x.stroke() };
  const B = [], add = (h, draw) => B.push({ h, draw }), IW = W - PD * 2;
  const b = st.bk, ck = isOrder ? null : cakeCalc(), cc = b.cake, pl = isOrder ? null : PLAN(), tb = pl ? tblSel() : null, area = !isOrder && (BK.areas || []).length ? N(BK.areas[+b.area] || {}) : '';
  const m = (PAY.methods || []).find(z => z.key === st.pay.method);

  /* 1) الرأس: الشعار في دائرة، الاسم بين خطين، الاسم اللاتيني، ورقم الطلب */
  const lg = noPics ? null : await loadImg(drv(S.logo)), dish = await ico('dish');
  add(318, (x, y) => { const cx = W / 2, cy = y + 78, R = 64; x.save(); x.shadowColor = 'rgba(90,50,20,.12)'; x.shadowBlur = 16; x.fillStyle = '#fff'; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.fill(); x.restore(); x.strokeStyle = '#d9b25c'; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.stroke();
    if (lg) { x.save(); x.beginPath(); x.arc(cx, cy, R - 6, 0, Math.PI * 2); x.clip(); const s2 = Math.min((R - 10) * 2 / lg.width, (R - 10) * 2 / lg.height); x.drawImage(lg, cx - lg.width * s2 / 2, cy - lg.height * s2 / 2, lg.width * s2, lg.height * s2); x.restore() } else if (dish) x.drawImage(dish, cx - 34, cy - 34, 68, 68);
    const nm = N(S.brand), nf = F(800, 46), nw = tw(nm, nf); T(x, nm, cx, y + 210, nf, ink, 'center');
    x.strokeStyle = '#d8b48a'; x.lineWidth = 2; x.beginPath(); x.moveTo(PD + 40, y + 194); x.lineTo(cx - nw / 2 - 26, y + 194); x.moveTo(cx + nw / 2 + 26, y + 194); x.lineTo(W - PD - 40, y + 194); x.stroke();
    const lt = (S.brand || {}).latin || (S.brand || {}).en || ''; if (lt) { x.save(); try { x.letterSpacing = '8px' } catch (e) {} T(x, String(lt).toUpperCase(), cx, y + 250, F(700, 20), gd, 'center'); x.restore() }
    const tag = `${isOrder ? t('msgOrder') : q ? t('msgQuote') : t('msgBook')} #${st.no}`, tf = F(700, 19), tww = tw(tag, tf) + 40; x.fillStyle = gd; rr(x, cx - tww / 2, y + 268, tww, 38, 19); x.fill(); T(x, tag, cx, y + 294, tf, '#fff', 'center') });

  /* 2) صف الصور: صورة الصنف/الكيك + الموقع المختار (أو بيانات التوصيل) */
  let photo = null, pics = [];
  if (!noPics) {
    if (isOrder) { for (const l of st.cart.slice(0, 4)) { const xx = lineCalc(l), im = await loadImg(drv(((xx.it || {}).imgs || [])[0])); if (im) pics.push(im) } }
    else if (ck) { const d = ck.d || {}; photo = d.img ? await loadImg(drv(d.img)) : await svgImg(cakeSvg(d.draw || 'classic', cc.color, CK.writing !== false ? cc.text : '', (cc.layers || 0) + 1, cakeNum()).replace('<svg ', '<svg width="600" height="600" ')) }
    else { const o = occItems().find(z => z.x.img); if (o) photo = await loadImg(drv(o.x.img)) }
    if (photo) pics = [photo];
  }
  let locH = 0, locDraw = null; const two = pics.length > 0, CW = two ? (IW - 24) / 2 : IW;
  if (!isOrder && pl && tb && !noPics) {
    const pim = await svgImg(planSvg(b.table, col).replace('<svg ', '<svg width="900" height="' + Math.round(900 * ((num(pl.h) || 70) + 7) / 100) + '" ')), pin = await ico('pin'), tic = await ico('table');
    const pw = CW - 28, ph = pw * ((num(pl.h) || 70) + 7) / 100; locH = 64 + ph + (N(tb.near) ? 96 : 66);
    locDraw = (x, a, y) => { panel(x, a, y, CW, locH); if (pin) x.drawImage(pin, rtl ? a + CW - 56 : a + 18, y + 16, 36, 36); T(x, t('locSel'), rtl ? a + CW - 64 : a + 64, y + 44, F(800, 26), ink);
      fit(x, pim, a + 14, y + 64, pw, ph, 14, true); x.strokeStyle = ln; rr(x, a + 14, y + 64, pw, ph, 14); x.stroke();
      const fy = y + 64 + ph; x.fillStyle = '#f6eadb'; rr(x, a + 1, fy + 10, CW - 2, locH - (fy - y) - 11, [0, 0, 21, 21]); x.fill();
      const tl = `${tblName(tb)}  ·  ${t('seats', { n: tb.seats })}`; if (tic) x.drawImage(tic, rtl ? a + CW / 2 + tw(tl, F(800, 24)) / 2 + 8 : a + CW / 2 - tw(tl, F(800, 24)) / 2 - 38, fy + 26, 30, 30); T(x, tl, a + CW / 2, fy + 50, F(800, 24), ink, 'center');
      if (N(tb.near)) T(x, `${t('beside')} ${N(tb.near)}`, a + CW / 2, fy + 84, F(600, 21), mut, 'center') };
  } else if (isOrder) {
    const c = st.ck, del = c.type === 'delivery', L = [...(del ? [c.zone !== '' ? N((O.zones || [])[+c.zone]) : '', c.addr, c.landmark ? t('landmark').replace(/\s*\(.*\)/, '') + ': ' + c.landmark : ''] : [N(S.address) || '']).filter(Boolean)], tic = await ico(del ? 'truck' : 'bag');
    const LL = L.flatMap(z => wrap(z, F(600, 22), CW - 48)); locH = Math.max(two ? 300 : 0, 70 + LL.length * 36 + 24);
    locDraw = (x, a, y) => { panel(x, a, y, CW, locH); if (tic) x.drawImage(tic, rtl ? a + CW - 56 : a + 18, y + 16, 36, 36); T(x, del ? t('delivery') : t('pickup'), rtl ? a + CW - 66 : a + 66, y + 44, F(800, 26), ink); LL.forEach((s2, k) => T(x, s2, rtl ? a + CW - 24 : a + 24, y + 92 + k * 36, F(600, 22), k ? mut : ink)) };
  }
  if (locDraw || two) {
    const H0 = Math.max(locDraw ? locH : 0, two ? (locDraw ? 300 : 420) : 0); if (locDraw) locH = Math.max(locH, two ? H0 : 0);
    add(H0 + 26, (x, y) => { const a1 = rtl ? W - PD - CW : PD, a2 = rtl ? PD : W - PD - CW;
      if (locDraw) locDraw(x, a1, y); const pa = locDraw ? a2 : PD, PW = locDraw ? CW : IW;
      if (two) { x.save(); x.shadowColor = 'rgba(90,50,20,.14)'; x.shadowBlur = 18; x.shadowOffsetY = 4; x.fillStyle = ln; rr(x, pa, y, PW, H0, 22); x.fill(); x.restore();
        if (pics.length === 1) fit(x, pics[0], pa, y, PW, H0, 22, !isOrder && ck && !(ck.d || {}).img);
        else { const g = 8, cw2 = (PW - g) / 2, ch2 = pics.length > 2 ? (H0 - g) / 2 : H0; pics.forEach((im, k) => { const cxx = pa + (k % 2) * (cw2 + g), cyy = y + Math.floor(k / 2) * (ch2 + g); fit(x, im, cxx, cyy, pics.length === 3 && k === 2 ? PW : cw2, ch2, 18) }) } } });
  }

  /* 3) صف المعلومات: التاريخ، وقت الوصول، عدد الأشخاص، الفرع — أو نوع الطلب والوقت والعميل */
  const cells = isOrder ? [[st.ck.type === 'delivery' ? 'truck' : 'bag', t('orderType'), st.ck.type === 'delivery' ? t('delivery') : t('pickup')], ['clock', t('when'), st.ck.when === 'later' && st.ck.time ? st.ck.time.replace('T', ' · ') : t('now')], ['user', t('name'), st.ck.name], ['phone', t('phone'), st.ck.phone]]
    : [['cal', t('date'), b.date], ['clock', t('arrive'), b.time], ['users', t('people'), b.people + (b.kids ? ' + ' + b.kids : '')], area ? ['pin', t('branch'), area] : ['clock', t('hours'), t('hoursN', { n: b.hours })]];
  const cim = await Promise.all(cells.map(z => ico(z[0])));
  add(176, (x, y) => { panel(x, PD, y, IW, 150); const cw = IW / cells.length; cells.forEach((z, k) => { const cx = X(PD + cw * k + cw / 2); if (cim[k]) x.drawImage(cim[k], cx - 20, y + 16, 40, 40); T(x, z[1], cx, y + 88, F(700, 22), ink, 'center'); let v = String(z[2] || '—'); while (tw(v, F(800, 24)) > cw - 20 && v.length > 4) v = v.slice(0, -2) + '…'; T(x, v, cx, y + 124, F(800, 24), ink, 'center'); if (k) { x.strokeStyle = ln; x.lineWidth = 2; x.beginPath(); x.moveTo(X(PD + cw * k), y + 24); x.lineTo(X(PD + cw * k), y + 126); x.stroke() } }) });

  /* 4) الحساسية وصاحب المناسبة */
  const alg = algTxt(isOrder ? st.ck : b), box = async (txt, bgc, fg, icn) => { const L = wrap(txt, F(800, 23), IW - 90), im = await ico(icn, fg); add(L.length * 36 + 44, (x, y) => { x.fillStyle = bgc; rr(x, PD, y, IW, L.length * 36 + 26, 18); x.fill(); if (im) x.drawImage(im, X(PD + 22) - (rtl ? 34 : 0), y + 14, 34, 34); L.forEach((s2, k) => T(x, s2, X(PD + 70), y + 40 + k * 36, F(800, 23), fg)) }) };
  if (alg) await box(`${t('allergyMsg')}: ${alg}`, '#fde2e0', '#a3241a', 'info');
  if (!isOrder && b.kind === 'occasion' && occType()) await box(`${N(occType())}${personTxt() ? ' · ' + personTxt() : ''}`, '#f8ead8', ink, occType().icon && IC[occType().icon] ? occType().icon : 'gift');

  /* 5) جدول الطلبات: الطلب | الكمية | السعر */
  const R = [], pr = v => q ? t('quote') : money(v);
  if (isOrder) st.cart.forEach(l => { const xx = lineCalc(l); R.push({ n: `${N(xx.it)}${xx.size ? ' — ' + N(xx.size) : ''}`, s: [...(xx.opts.length ? ['+ ' + xx.opts.map(o => N(o)).join('، ')] : []), ...(xx.rm.length ? [t('without') + ': ' + xx.rm.map(o => N(o)).join('، ')] : []), ...(l.note ? [t('note') + ': ' + l.note] : [])], q: l.qty, p: money(xx.total - xx.at) }); xx.ad.forEach(z => R.push({ n: '+ ' + N(z.x), s: [money(z.x.price) + ' ' + t('each')], q: z.q, p: money(z.total) })) });
  else {
    if (bookFee()) R.push({ n: t('bookingFee'), s: [], q: '', p: money(bookFee()) });
    occItems().forEach(o => R.push({ n: N(o.x) + (o.x.age && ageOf() ? ` (${t('ageNum')} ${ageOf()})` : ''), s: [], q: o.x.qty || o.q > 1 ? o.q : '', p: pr(o.total) }));
    if (ck) { const cn = (CK.colors || []).find(c => colHex(c) === cc.color), base = ck.total - ck.ex.reduce((a, z) => a + num(z.price), 0) - (cc.print ? num(CK.print) : 0);
      R.push({ n: `${t('cakeT')} — ${N(ck.d)}`, s: [[N(ck.sz), N(ck.ly), N(ck.fl), cn ? colName(cn) : ''].filter(Boolean).join(' · '), ...(cakeNum() ? [`${t('cakeNum')}: ${cakeNum()}`] : []), ...(cc.text ? [`${t('writing')}: «${cc.text}»`] : []), ...(cc.note ? [`${t('note')}: ${cc.note}`] : [])].filter(Boolean), q: '', p: pr(base) });
      ck.ex.forEach(z => R.push({ n: '+ ' + N(z), s: [], q: '', p: pr(z.price) })); if (cc.print) R.push({ n: '+ ' + t('printPh'), s: [st.files.print ? t('printSent') : ''].filter(Boolean), q: '', p: pr(CK.print) }) }
  }
  if (R.length) {
    const c1 = IW * .58, c2 = IW * .17, c3 = IW - c1 - c2, NF = F(700, 24), SF = F(600, 18), th = await ico('dish', '#fff');
    R.forEach(r => { r.L = wrap(r.n, NF, c1 - 40); r.SL = r.s.flatMap(z => wrap(z, SF, c1 - 40)); r.h = Math.max(66, 22 + r.L.length * 34 + r.SL.length * 28 + 10) });
    add(68, (x, y) => { x.fillStyle = gd; rr(x, PD, y, IW, 68, [20, 20, 0, 0]); x.fill(); if (th) x.drawImage(th, rtl ? X(PD + 26) - 40 : X(PD + 26), y + 13, 40, 40); T(x, t('orders'), X(PD + 78), y + 44, F(800, 25), '#fff'); T(x, t('qtyH'), X(PD + c1 + c2 / 2), y + 44, F(800, 25), '#fff', 'center'); T(x, t('price'), X(PD + c1 + c2 + c3 / 2), y + 44, F(800, 25), '#fff', 'center'); x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2; [c1, c1 + c2].forEach(d => { x.beginPath(); x.moveTo(X(PD + d), y + 12); x.lineTo(X(PD + d), y + 56); x.stroke() }) });
    R.forEach((r, k) => { const last = k === R.length - 1; add(r.h, (x, y) => { x.fillStyle = cdb; if (last) { rr(x, PD, y, IW, r.h, [0, 0, 20, 20]); x.fill() } else x.fillRect(PD, y, IW, r.h); x.strokeStyle = ln; x.lineWidth = 2; x.beginPath(); x.moveTo(PD, y); x.lineTo(PD, y + r.h - (last ? 20 : 0)); x.moveTo(W - PD, y); x.lineTo(W - PD, y + r.h - (last ? 20 : 0)); [c1, c1 + c2].forEach(d => { x.moveTo(X(PD + d), y); x.lineTo(X(PD + d), y + r.h) }); if (!last) { x.moveTo(PD, y + r.h); x.lineTo(W - PD, y + r.h) } x.stroke(); if (last) { rr(x, PD, y - 1, IW, r.h + 1, [0, 0, 20, 20]); x.stroke() }
      const top = y + 22 + (r.h - (22 + r.L.length * 34 + r.SL.length * 28 + 10)) / 2; r.L.forEach((s2, j) => T(x, s2, X(PD + 26), top + 18 + j * 34, NF, ink)); r.SL.forEach((s2, j) => T(x, s2, X(PD + 26), top + 18 + r.L.length * 34 + j * 28 - 4, SF, mut));
      const my = y + r.h / 2 + 9; if (r.q !== '') T(x, '×' + r.q, X(PD + c1 + c2 / 2), my, F(800, 25), ink, 'center'); T(x, r.p, X(PD + c1 + c2 + c3 / 2), my, F(800, 25), ink, 'center') }) });
    add(22, () => {});
  }

  /* 6) المجموع */
  const sums = isOrder && st.ck.type === 'delivery' ? [[t('subtotal'), money(subTotal())], [t('delFee'), money(zoneFee())]] : [];
  const totT = isOrder ? t('total') : q ? t('quote') : bookDue() > 0 ? t('due') : t('bookFree'), totV = isOrder ? money(orderTotal()) : q ? '' : bookDue() > 0 ? money(bookDue()) : '', wal = await ico('card', '#fff');
  const SH = sums.length * 56 + 84;
  add(SH + 24, (x, y) => { if (sums.length) { x.fillStyle = '#f6eadb'; rr(x, PD, y, IW, SH, 24); x.fill(); sums.forEach(([a, v], k) => { T(x, a + ':', X(PD + 28), y + 40 + k * 56, F(700, 24), ink); T(x, v, X(W - PD - 28), y + 40 + k * 56, F(800, 26), ink, 'end'); if (k < sums.length - 1 || true) { x.strokeStyle = ln; x.lineWidth = 1.5; x.beginPath(); x.moveTo(PD + 28, y + 58 + k * 56); x.lineTo(W - PD - 28, y + 58 + k * 56); x.stroke() } }) }
    const by = y + sums.length * 56 + (sums.length ? 4 : 0); x.fillStyle = gd; rr(x, PD, by, IW, 80, 40); x.fill(); if (wal) x.drawImage(wal, rtl ? X(PD + 30) - 42 : X(PD + 30), by + 19, 42, 42); T(x, totT + (totV ? ':' : ''), X(PD + 86), by + 52, F(800, 28), '#fff'); if (totV) T(x, totV, X(W - PD - 34), by + 54, F(900, 36), '#fff', 'end') });

  /* 7) العميل والدفع والملاحظة */
  const info = [...(isOrder ? [] : [[t('name'), b.name], [t('phone'), b.phone]]), ...(m && !q && (isOrder ? orderTotal() : bookDue()) > 0 ? [[t('payT'), N(m) + (m.cash ? ' — ' + t('msgCash') : st.files.receipt ? ' — ' + t('recAtt') : '')]] : []), ...((isOrder ? st.ck.note : b.note) ? [[t('note'), isOrder ? st.ck.note : b.note]] : [])].filter(z => String(z[1] || '').trim());
  if (info.length) { const IL = info.map(([a, v]) => ({ a, L: wrap(v, F(600, 22), IW - 230) })), ih = IL.reduce((s2, z) => s2 + z.L.length * 34 + 14, 0) + 28;
    add(ih + 20, (x, y) => { panel(x, PD, y, IW, ih, 20); let yy = y + 44; IL.forEach(z => { T(x, z.a + ':', X(PD + 26), yy, F(700, 21), mut); z.L.forEach((s2, j) => T(x, s2, X(PD + 200), yy + j * 34, F(700, 22), ink)); yy += z.L.length * 34 + 14 }) }) }

  /* 8) صورة الطباعة على الكيك */
  if (st.files.print && !isOrder && cc && cc.print && !noPics) { const pim = await loadImg(URL.createObjectURL(st.files.print)); if (pim) { const ph = Math.min(460, 460 * pim.height / pim.width + 0), pw2 = Math.min(IW - 40, ph * pim.width / pim.height); add(ph + 96, (x, y) => { panel(x, PD, y, IW, ph + 76, 20); T(x, t('printImg'), X(PD + 26), y + 42, F(800, 24), ink); fit(x, pim, W / 2 - pw2 / 2, y + 60, pw2, ph, 14, true) }) } }

  const H = B.reduce((a2, k) => a2 + k.h, 0) + 90, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d'); x.direction = rtl ? 'rtl' : 'ltr'; x.textAlign = 'start';
  const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, bg); gr.addColorStop(1, '#f7e9d9'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
  let y = 26; B.forEach(k => { x.textAlign = 'start'; k.draw(x, y); y += k.h });
  T(x, `${new Date().toLocaleString(rtl ? 'ar-EG' : 'en-GB')}  ·  #${st.no}`, W / 2, H - 34, F(600, 17), mut, 'center');
  return new Promise(res => { try { cv.toBlob(bl => res(bl), 'image/png') } catch (e) { if (!noPics) invoiceBlob(true).then(res); else res(null) } });
}
const invFile = b => b && new File([b], 'order-' + st.no + '.png', { type: 'image/png' });
const canFiles = fl => { try { return !!(navigator.canShare && navigator.canShare({ files: fl })) } catch (e) { return false } };

/* ===== التحقق ===== */
function need(list) { const miss = list.filter(([v]) => !String(v || '').trim()).map(([, l]) => l); if (miss.length) { toast(t('fill') + miss.join('، ')); return false } return true }
const phoneOk = p => String(p || '').replace(/\D/g, '').length >= 7;

/* ===== الأحداث ===== */
function setPath(path, v) {
  const [a, b] = path.split('.'); const nv = /^-?\d+$/.test(v) && !/^(0\d)/.test(v) && b !== 'occ' && b !== 'design' && b !== 'method' && b !== 'path' && b !== 'color' && b !== 'type' && b !== 'when' && b !== 'kind' ? +v : v;
  if (a === 'ck') st.ck[b] = v; else if (a === 'bk') st.bk[b] = b === 'people' || b === 'kids' || b === 'hours' || b === 'area' ? num(v) : v;
  else if (a === 'pay') st.pay[b] = v;
  else if (a === 'cake') { if (b === 'on') { st.bk.cake = +v ? (st.bk.cake || { design: ((CK.designs || [])[0] || {}).id, size: 0, layers: 0, flavor: 0, color: colHex((CK.colors || [])[0]) || '#f6c1cf', text: '', print: false, note: '' }) : null } else if (st.bk.cake) st.bk.cake[b] = nv }
  else if (a === 'd') draft[b] = v;
}
document.addEventListener('click', async e => {
  const tg = e.target.closest && e.target.closest('[data-tbl]');
  if (tg && PLAN()) { const p = PLAN(), tb = p.tables[+tg.dataset.tbl]; if (tb) { const k = String(tb.n); let L = selNs(), msg = '';
    if (L.includes(k)) L = L.filter(x => x !== k);
    else if (L.length && canMerge(tb) && L.every(n => canMerge(tableOf(n)))) L.push(k);
    else { if (L.length && p.merge !== false && !canMerge(tb)) msg = t('noMergeT'); L = [k] }
    st.bk.table = L.join(','); const s0 = tblSel(), mx = s0 ? s0.seats : 0;
    if (mx && st.bk.people > mx) { st.bk.people = mx; msg = t('tooMany', { n: mx }) } else if (s0 && s0.many && !msg) msg = t('merged', { n: mx });
    if (msg) toast(msg); redraw() } return }
  if (e.target.id === 'nov' || e.target.closest('[data-nclose]')) { const o = $('#nov'); if (o) o.classList.remove('show'); return }
  if (e.target.closest('#nbar')) return openNotice();
  const el = e.target.closest('button,a'); if (!el) return; const d = el.dataset;
  if (d.alg) { const [p, k] = d.alg.split('.'), s0 = p === 'ck' ? st.ck : st.bk, a = s0.alg = s0.alg || [], i = +k; a.includes(i) ? a.splice(a.indexOf(i), 1) : a.push(i); return redraw() }
  if (d.unit != null) { uPick(d.unit, d.ureset); return redraw() }
  if (d.ing != null) { const U0 = ucfg(), r = U0.rm = U0.rm || [], i = +d.ing; r.includes(i) ? r.splice(r.indexOf(i), 1) : r.push(i); return redraw() }
  if (d.jump) { const el2 = document.getElementById(d.jump), sb = $('#shB'); if (el2) sb.scrollTo({ top: el2.getBoundingClientRect().top - sb.getBoundingClientRect().top + sb.scrollTop - 56, behavior: 'smooth' }); return }
  if (el.id === 'lang') { lang = lang === 'ar' ? 'en' : 'ar'; LS.set('rs-lang', lang); renderAll(); if (window.SB && SB.rerender) SB.rerender(); return }
  if (el.id === 'theme') { dark = !dark; LS.set('rs-theme', dark ? 'dark' : 'light'); applyTheme(); return }
  if (el.id === 'shX') return closeV(); if (el.id === 'shBack') return backV();
  if (el.id === 'cartBar') return openV('cart');
  if (d.go === 'menu') { closeV(); const m = $('#menuS'); if (m) m.scrollIntoView({ behavior: 'smooth', block: 'start' }); return }
  if (d.v) { if (d.v === 'book') { st.flow = 'book'; st.bk.kind = 'family' } return openV(d.v) }
  if (d.mf != null) { mfTap(d.mf); return }
  if (d.cat) { if (mfOn()) { mfClear(); renderMenu() } curCat = d.cat; $$('#catbar .chip').forEach(c => c.classList.toggle('on', c.dataset.cat === curCat)); const s = document.getElementById('c-' + curCat); if (s) scrollTo({ top: s.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' }); return }
  if (d.item) { const it = itemById(d.item); if (!it) return; draft = null; return openV('item', { id: it.id, k: Date.now() }) }
  if (d.occ) { st.flow = 'book'; st.bk.kind = 'occasion'; st.bk.occ = d.occ; stack.length = 0; return openV('book') }
  if (d.size != null) { draft.size = +d.size; return redraw() }
  if (d.opt) { const [gi, oi] = d.opt.split(':').map(Number), it = itemById(draft.id), g = it.groups[gi], UO = ucfg().opts = ucfg().opts || {}, cur = UO[gi] || [];
    if (g.type === 'many') UO[gi] = cur.includes(oi) ? cur.filter(x => x !== oi) : [...cur, oi]; else UO[gi] = cur.includes(oi) && !g.req ? [] : [oi]; return redraw() }
  if (d.set) { setPath(d.set, d.val); if (d.set === 'bk.kind' && d.val === 'occasion' && !st.bk.occ) st.bk.occ = ((OC.types || []).find(x => x.on !== false) || {}).key || ''; return redraw() }
  if (d.step) { const [a, b] = d.step.split('.'), dd = +d.d;
    if (a === 'd') draft.qty = Math.max(1, (draft.qty || 1) + dd);
    else if (a === 'z') { draft.sz = draft.sz || {}; draft.sz[b] = Math.max(0, num(draft.sz[b]) + dd) }
    else if (a === 'a') { draft.ad = draft.ad || {}; draft.ad[b] = Math.max(0, num(draft.ad[b]) + dd); if (!draft.ad[b]) delete draft.ad[b] }
    else if (a === 'c') { const l = st.cart[+b]; l.qty = Math.max(1, (l.qty || 1) + dd); saveCart() }
    else if (a === 'bk') st.bk[b] = Math.max(0, num(st.bk[b]) + dd);
    else if (a === 'sel') { const v = Math.max(0, num(st.bk.sel[b]) + dd); if (v) st.bk.sel[b] = v; else delete st.bk.sel[b] }
    return redraw() }
  if (d.tgl && d.tgl.startsWith('cx.') && st.bk.cake) { const id = d.tgl.slice(3), a = st.bk.cake.ex = st.bk.cake.ex || []; a.includes(id) ? a.splice(a.indexOf(id), 1) : a.push(id); return redraw() }
  if (d.tgl) { if (d.tgl === 'cake.print') { st.bk.cake.print = !st.bk.cake.print } else { if (st.bk.sel[d.tgl]) delete st.bk.sel[d.tgl]; else st.bk.sel[d.tgl] = 1 } return redraw() }
  if (d.edit != null) { const l = st.cart[+d.edit]; draft = null; return openV('item', { id: l.id, edit: +d.edit, k: 'e' + d.edit }) }
  if (d.del != null) { st.cart.splice(+d.del, 1); saveCart(); return redraw() }
  if (d.copy != null) { try { await navigator.clipboard.writeText(d.copy); toast(t('copied')) } catch (x) { toast(d.copy) } return }
  if (d.pick) { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => { if (i.files[0]) { st.files[d.pick] = i.files[0]; redraw() } }; i.click(); return }
  const A = d.act; if (!A) return;
  if (A === 'addItem') {
    const it = itemById(draft.id), miss = (it.groups || []).filter((g, gi) => g.req && [draft, ...Object.values(draft.u || {})].some(U1 => !((U1.opts || {})[gi] || []).length));
    if (miss.length) return toast(t('needOpt') + miss.map(g => N(g)).join('، '));
    const cur = stack[stack.length - 1], base = { id: draft.id, opts: draft.opts || {}, rm: draft.rm || [], note: draft.note || '' };
    const lines = draftLines(it); if (!lines.length) return toast(t('needSize'));
    const ad = {}; Object.entries(draft.ad || {}).forEach(([k, q]) => { if (num(q) > 0 && addById(k)) ad[k] = num(q) }); lines.forEach((ln, k) => { ln.ad = k ? {} : ad });
    if (cur.ctx.edit != null) st.cart.splice(cur.ctx.edit, 1, ...lines); else st.cart.push(...lines);
    saveCart(); draft = null; toast(t('added')); return backV();
  }
  if (A === 'toCheckout') { st.flow = 'order'; return openV('checkout') }
  if (A === 'ckSug') { if (st.bk.cake) st.bk.cake.text = t('wishTxt', { n: st.bk.pname }); return redraw() }
  if (A === 'toPay') {
    if (st.flow !== 'order' && st.bk.kind === 'occasion') { const b = st.bk, jump = id => { const g = $('#' + id); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'center' }) };
      if (isPerson() && !String(b.pname || '').trim()) { toast(t('fill') + t('persName')); return jump('ogp') }
      if (needAge() && !ageOf()) { toast(t('ageNeed')); return jump('ogp') }
      if (b.cake && b.cake.print && !st.files.print) { toast(t('printNeed')); return jump('prt') } }
    if (st.flow === 'order') { const c = st.ck; if (!need([[c.name, t('name')], [c.phone, t('phone')], ...(c.type === 'delivery' ? [[c.zone, t('zone')], [c.addr, t('addr')]] : []), ...(c.when === 'later' ? [[c.time, t('when')]] : [])])) return; if (!phoneOk(c.phone)) return toast(t('fill') + t('phone')); LS.set('rs-name', c.name); LS.set('rs-phone', c.phone) }
    return openV('pay');
  }
  if (A === 'bookNext') {
    const b = st.bk; if (PLAN() && !tblSel()) { toast(t('pickTable')); const g = $('.plg'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'center' }); return } if (!need([[b.date, t('date')], [b.time, t('time')], [b.name, t('name')], [b.phone, t('phone')]])) return; if (!phoneOk(b.phone)) return toast(t('fill') + t('phone'));
    LS.set('rs-name', b.name); LS.set('rs-phone', b.phone); st.flow = 'book';
    if (b.kind === 'occasion' && occType()) return openV('occ'); return openV('pay');
  }
  if (A === 'send' || A === 'resend') {
    /* ضغطة واحدة: على الجوال تُفتح قائمة المشاركة بالرسالة كاملة + صورة الطلب + صورة الطباعة + الإيصال؛ ويختار العميل واتساب ثم محادثة المحل.
       حيث لا يمكن مشاركة الملفات (كمبيوتر): تُحفظ الصور وتُفتح محادثة المحل بالرسالة، مع تنبيه لإرفاقها. رابط واتساب وحده لا يحمل صوراً. */
    const isOrder = st.flow === 'order', q = !isOrder && isQuote(), m = (PAY.methods || []).find(x => x.key === st.pay.method) || {}, due = isOrder ? orderTotal() : bookDue();
    if (A === 'send' && !q && due > 0 && st.pay.path === 'now' && !m.cash && PAY.receiptReq && !st.files.receipt) return toast(t('receiptNeed'));
    if (!st.no) st.no = newNo();
    const bl = st.invB || await (invP || prepInv()); if (bl) st.invB = bl;
    const txt = msgLines().join('\n'), to = isOrder ? waNum() : bookNum(), fl = sendFiles(bl), fin = v => { st.sent = v; stack.length = 0; return openV('done') };
    if (fl.length && location.protocol !== 'file:') { const tries = [fl, fl.filter(f => /png|jpe?g/.test(f.type || ''))].filter((z, k, a) => z.length && (k === 0 || z.length !== a[0].length));
      for (const z of tries) { if (!canFiles(z)) continue; try { await navigator.share({ files: z, text: txt }); return fin('share') } catch (x) { if (x && x.name === 'AbortError') return; if (x && x.name === 'NotAllowedError') return fin('retry') } } }
    fl.forEach((f, k) => setTimeout(() => dlFile(f), k * 400)); openWa(waUrl(to, txt)); return fin('save');
  }
  if (A === 'reopen') return openWa(waUrl(st.flow === 'order' ? waNum() : bookNum(), msgLines().join('\n')));
  if (A === 'saveAgain') { sendFiles(st.invB).forEach((f, k) => setTimeout(() => dlFile(f), k * 400)); return toast(t('saveImg')) }
  if (A === 'finish') { if (st.flow === 'order') { st.cart = []; saveCart() } else { st.bk.sel = {}; st.bk.cake = null; st.bk.note = ''; st.bk.table = ''; st.bk.pname = ''; st.bk.age = '' } st.files = { receipt: null, ref: null, print: null }; st.no = ''; st.sent = ''; st.pay.path = ''; st.invB = null; return closeV() }
});
document.addEventListener('input', e => {
  const el = e.target, p = el.dataset && el.dataset.in; if (!p) return; const [a, b] = p.split('.');
  if (a === 'd') draft[b] = el.value; else if (a === 'ck') st.ck[b] = el.value; else if (a === 'bk') st.bk[b] = /^(people|kids|hours|area)$/.test(b) ? num(el.value) : el.value; else if (a === 'cake' && st.bk.cake) st.bk.cake[b] = el.value;
  if (el.tagName === 'SELECT' || p === 'bk.budget' || p === 'cake.text' || p === 'bk.age' || p === 'bk.pname' || p === 'cake.num') { const pos = el.selectionStart; redraw(); const n = $(`[data-in="${p}"]`); if (n && el.tagName !== 'SELECT') { n.focus(); try { n.setSelectionRange(pos, pos) } catch (x) {} } }
});
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeV() });
addEventListener('keydown', e => { if (e.key === 'Escape' && stack.length) backV() });

/* روابط مباشرة: #v=book ، #v=occ&k=birthday ، #v=item&id=m1 ، #v=cart ، #c=grill */
function fromHash() { openRoute(new URLSearchParams(location.hash.slice(1))) }
function openRoute(h) {
  const v = h.get('v');
  if (h.get('c')) { const s = document.getElementById('c-' + h.get('c')); if (s) s.scrollIntoView() }
  if (!v) return; stack.length = 0;
  if (v === 'item' && itemById(h.get('id'))) { draft = null; openV('item', { id: h.get('id'), k: 'h' }) }
  else if (v === 'occ' || v === 'occpick') { const k = h.get('k') || ((OC.types || []).find(x => x.on !== false) || {}).key; if (v === 'occ' && k) { st.flow = 'book'; st.bk.kind = 'occasion'; st.bk.occ = k; openV('book'); openV('occ'); if (h.get('cake')) { if (!st.bk.cake) setPath('cake.on', '1'); redraw(); const g = $('.cakeg'); if (g) $('#shB').scrollTop = g.offsetTop - 10 } } else openV('occpick') }
  else if (v === 'book') { st.flow = 'book'; if (h.get('k')) { st.bk.kind = 'occasion'; st.bk.occ = h.get('k') } openV('book') }
  else if (v === 'notice') { closeV(); openNotice() }
  else if (v === 'pay') { if (!st.cart.length && ITEMS[0]) st.cart.push({ id: ITEMS[0].id, size: 0, opts: {}, note: '', qty: 1 }); st.flow = 'order'; openV('cart'); openV('pay') }
  else if (VIEWS[v]) openV(v);
}
addEventListener('hashchange', fromHash);

/* للاستوديو: حفظ ما هو مفتوح وإرجاعه بعد إعادة تحميل المعاينة */
window.__yj = {
  state() { return { cart: JSON.parse(JSON.stringify(st.cart)), y: scrollY, stack: JSON.parse(JSON.stringify(stack)), bk: JSON.parse(JSON.stringify(st.bk)), ck: JSON.parse(JSON.stringify(st.ck)), pay: { ...st.pay }, flow: st.flow, sy: $('#shB').scrollTop, draft: draft && JSON.parse(JSON.stringify(draft)) } },
  restore(s, hint) { s = s || {}; if (s.cart) st.cart = s.cart.filter(l => itemById(l.id));
    if (hint && hint.q != null) { scrollTo(0, hint.q ? s.y || 0 : 0); if (hint.q) openRoute(new URLSearchParams(hint.q)); else { stack.length = 0; cartBar() } return }
    scrollTo(0, s.y || 0); if (s.bk) Object.assign(st.bk, s.bk); if (s.ck) Object.assign(st.ck, s.ck); if (s.pay) Object.assign(st.pay, s.pay); if (s.flow) st.flow = s.flow; if (s.draft) draft = s.draft;
    (s.stack || []).forEach(x => { if (VIEWS[x.v]) { stack.push(x) } }); if (stack.length) { $('#sheet').classList.add('show'); document.body.classList.add('lock'); drawSheet(true); $('#shB').scrollTop = s.sy || 0 } cartBar() }
};

renderAll();
if (location.hash) setTimeout(fromHash, 50);
/* نافذة الإعلان عند فتح الموقع (مرة في كل زيارة إن اختير ذلك) */
(() => { const n = NT(); if (!n || n.popup === false || EDIT) return; const k = 'rs-nt-' + (N(n.title) + N(n.text)).length + '-' + String(N(n.text)).slice(0, 12);
  try { if (n.once !== false && sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1') } catch (e) {} setTimeout(openNotice, 400) })();
})();
