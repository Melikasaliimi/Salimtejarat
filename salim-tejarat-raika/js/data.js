/* ===== تنظیمات شرکت: فقط این بخش را ویرایش کنید ===== */
const WHATSAPP = "989000000000"; // شماره با کد کشور، بدون + و صفر

/* ===== متن‌ها به دو زبان ===== */
const T = {
 fa:{brand:"سلیم تجارت رایکا",nav_products:"محصولات",nav_how:"نحوه کار",nav_why:"چرا ما",nav_inquiry:"استعلام",nav_contact:"تماس",
  h1:"تأمین و صادرات مستقیم کالا از ایران",hero_p:"از تخم‌مرغ و زعفران تا سیمان و گندم. کالا را بگویید، قیمت و موجودی را همان روز اعلام می‌کنیم و بسته‌بندی و بارگیری را انجام می‌دهیم.",
  cta_inquiry:"استعلام قیمت",cta_wa:"پیام در واتساپ",f1:"استعلام",f2:"قیمت از تولیدکننده",f3:"بسته‌بندی",f4:"بارگیری و ارسال",
  prod_h:"محصولات قابل صادرات",prod_p:"فهرست زیر نمونه است. کالای دیگری می‌خواهید؟ از فرم استعلام بپرسید.",more:"استعلام این دسته",
  why_h:"چرا با ما کار کنید",why_p:"ما واسطه‌ای هستیم که تا تحویل بار کنار شما می‌ماند.",
  w1h:"دسترسی مستقیم به تولیدکننده",w1p:"بدون چند دست‌گردانی، قیمت نزدیک به کارخانه و مرغداری.",
  w2h:"پاسخ سریع",w2p:"قیمت و موجودی در همان روز. تماس مستقیم با مدیر.",
  w3h:"بسته‌بندی و بارگیری",w3p:"بسته‌بندی طبق استاندارد مقصد و تأمین ناوگان.",
  w4h:"مستندات صادراتی",w4p:"گواهی مبدأ، بهداشت و سایر اسناد مورد نیاز.",
  how_h:"نحوه کار با ما",how_p:"چهار مرحله، بدون پیچیدگی.",
  s1h:"استعلام",s1p:"کالا، مقدار و مقصد را با فرم یا تماس اعلام کنید.",
  s2h:"قیمت و موجودی",s2p:"از تولیدکننده قیمت می‌گیریم و پیشنهاد رسمی می‌فرستیم.",
  s3h:"بسته‌بندی و بارگیری",s3p:"پس از تأیید شما، کالا آماده و بارگیری می‌شود.",
  s4h:"ارسال و تحویل",s4p:"حمل تا مقصد و پیگیری تا رسیدن بار.",
  inq_h:"استعلام قیمت",inq_p:"کالایتان در فهرست نیست؟ همین‌جا بنویسید. استعلام می‌گیریم و خبر می‌دهیم.",
  l_name:"نام",l_company:"شرکت",l_country:"کشور مقصد",l_phone:"تلفن یا واتساپ",l_product:"کالای مورد نظر",l_qty:"مقدار تقریبی",l_msg:"توضیحات",
  send:"ارسال استعلام",note:"با ارسال، پیام شما در واتساپ ما باز می‌شود.",ok:"واتساپ باز شد. پیام را ارسال کنید.",
  foot_about:"تأمین و صادرات کالا از ایران",foot_contact:"تماس",foot_social:"شبکه‌ها",addr:"آدرس شرکت را اینجا بنویسید",
  title:"سلیم تجارت رایکا | صادرات مواد غذایی، مصالح ساختمانی، سوخت و نهاده دامی"},
 en:{brand:"Salim Tejarat Raika",nav_products:"Products",nav_how:"How it works",nav_why:"Why us",nav_inquiry:"Inquiry",nav_contact:"Contact",
  h1:"Direct sourcing and export from Iran",hero_p:"From eggs and saffron to cement and wheat. Tell us what you need. We confirm price and availability the same day, then pack and load the cargo.",
  cta_inquiry:"Request a quote",cta_wa:"Message on WhatsApp",f1:"Inquiry",f2:"Producer price",f3:"Packing",f4:"Loading and shipping",
  prod_h:"Products we export",prod_p:"This list is a sample. Need something else? Ask through the inquiry form.",more:"Request this category",
  why_h:"Why work with us",why_p:"We are the middleman who stays with you until the cargo is delivered.",
  w1h:"Direct producer access",w1p:"Fewer hands in between, prices close to the factory and farm.",
  w2h:"Fast answers",w2p:"Price and availability the same day. Talk directly to the manager.",
  w3h:"Packing and loading",w3p:"Packing to destination standards and transport arranged.",
  w4h:"Export documents",w4p:"Certificate of origin, health certificates and other papers.",
  how_h:"How it works",how_p:"Four steps, no complications.",
  s1h:"Inquiry",s1p:"Send product, quantity and destination by form or call.",
  s2h:"Price and availability",s2p:"We get the producer price and send a formal offer.",
  s3h:"Packing and loading",s3p:"After your confirmation we prepare and load the goods.",
  s4h:"Shipping and delivery",s4p:"Transport to destination and tracking until arrival.",
  inq_h:"Request a quote",inq_p:"Product not on the list? Write it here. We will source it and get back to you.",
  l_name:"Name",l_company:"Company",l_country:"Destination country",l_phone:"Phone or WhatsApp",l_product:"Product needed",l_qty:"Approx. quantity",l_msg:"Details",
  send:"Send inquiry",note:"On sending, your message opens in our WhatsApp.",ok:"WhatsApp opened. Please send the message.",
  foot_about:"Sourcing and export from Iran",foot_contact:"Contact",foot_social:"Social",addr:"Write the company address here",
  title:"Salim Tejarat Raika | Export of Food, Building Materials, Fuel and Animal Feed from Iran"}
};

/* ===== محصولات: برای افزودن کالا یک خط P(...) اضافه کنید ===== */
/* P(شناسه, نام فارسی, نام انگلیسی, توضیح فارسی, توضیح انگلیسی, بسته‌بندی فارسی, بسته‌بندی انگلیسی) */
const P = (id,fa,en,dfa,den,pfa,pen) => ({id,fa,en,d:{fa:dfa,en:den},p:{fa:pfa,en:pen}});
const CATS = [
 {id:"food",fa:"مواد غذایی",en:"Food products",
  docs:{fa:["گواهی مبدأ","گواهی بهداشت","گواهی آنالیز کیفی (COA)","سایر اسناد موردنیاز کشور مقصد"],en:["Certificate of origin","Health certificate","Certificate of analysis (COA)","Other documents required by the destination country"]},
  items:[
  P("eggs","تخم‌مرغ","Eggs","تخم‌مرغ سفره‌ای از مرغداری‌های صنعتی تأمین می‌شود. قیمت بر اساس وزن، تاریخ تولید و مقصد اعلام می‌شود.","Table eggs sourced from industrial poultry farms. Price depends on weight grade, production date and destination.","شانه یا کارتن روی پالت. نوع ناوگان (سرد یا معمولی) مطابق مقصد و فاصله انتخاب می‌شود.","Trays or cartons on pallets. Transport type (chilled or standard) is chosen by destination and distance."),
  P("frozen-chicken","مرغ منجمد","Frozen chicken","مرغ منجمد از کشتارگاه‌های دارای مجوز تأمین می‌شود. نوع قطعه و گواهی حلال طبق نیاز خریدار هماهنگ می‌شود.","Frozen chicken from licensed slaughterhouses. Cut type and halal certification are arranged to the buyer's needs.","کارتن استاندارد با زنجیره سرما. حمل با کامیون یخچال‌دار یا کانتینر ریفر.","Standard cartons with a cold chain. Shipped by refrigerated truck or reefer container."),
  P("tomato-paste","رب گوجه‌فرنگی","Tomato paste","رب گوجه‌فرنگی در غلظت‌ها و بسته‌بندی‌های مختلف عرضه می‌شود. غلظت (بریکس) مدنظر را هنگام استعلام بگویید.","Tomato paste in various concentrations and packs. Tell us the Brix level you need when you inquire.","قوطی، حلب یا بشکه (آسپتیک). انتخاب با شما و بازار مقصد.","Cans, tins or aseptic drums. The choice depends on you and the target market."),
  P("dates","خرما","Dates","خرمای ایرانی در ارقام مختلف. رقم، درجه‌بندی و فصل برداشت بر موجودی و قیمت اثر می‌گذارد.","Iranian dates in several varieties. Variety, grade and harvest season affect availability and price.","جعبه یا کارتن با درجه‌بندی مشخص. بسته‌بندی خرده‌فروشی هم قابل هماهنگی است.","Boxes or cartons by grade. Retail packs can also be arranged."),
  P("canned-food","انواع کنسرو","Canned foods","انواع کنسرو (مثل لوبیا، نخود، ماهی و غیره) از تولیدکنندگان دارای مجوز. محصول دقیق را هنگام استعلام مشخص کنید.","A range of canned foods (beans, chickpeas, fish and more) from licensed producers. Specify the exact product in your inquiry.","کارتن روی پالت. امکان برچسب اختصاصی خریدار بسته به تولیدکننده بررسی می‌شود.","Cartons on pallets. Private labelling is subject to producer agreement."),
  P("saffron","زعفران","Saffron","زعفران ایرانی در درجه‌بندی‌های مختلف (مثل نگین و سرگل). درجه و رنگدهی با آنالیز مشخص می‌شود.","Iranian saffron in different grades (such as negin and sargol). Grade and colouring strength are confirmed by analysis.","بسته‌بندی گرمی تا عمده، با پلمب و امکان برچسب اختصاصی.","Packs from small gram sizes to bulk, sealed, with optional private label."),
  P("pistachio","پسته","Pistachio","پسته ایرانی در ارقام مختلف، با پوست یا مغز. رقم، اندازه و رطوبت در قیمت و کیفیت تعیین‌کننده است.","Iranian pistachios in several varieties, in-shell or kernel. Variety, size and moisture determine quality and price.","کیسه یا کارتن، با امکان بسته‌بندی وکیوم طبق درخواست.","Bags or cartons, with vacuum packing on request.")]},
 {id:"building",fa:"مصالح ساختمانی",en:"Building materials",
  docs:{fa:["گواهی مبدأ","گواهی کیفیت یا آنالیز کارخانه","فاکتور و پکینگ‌لیست","سایر اسناد موردنیاز کشور مقصد"],en:["Certificate of origin","Mill or quality test certificate","Invoice and packing list","Other documents required by the destination country"]},
  items:[
  P("cement","سیمان","Cement","سیمان از کارخانه‌های داخلی تأمین می‌شود. نوع سیمان و استاندارد مدنظر را هنگام استعلام بگویید.","Cement sourced from domestic plants. Tell us the cement type and standard you need when you inquire.","کیسه یا فله. شیوه حمل بر اساس مقصد (زمینی یا دریایی) تعیین می‌شود.","Bagged or bulk. Transport method depends on destination (land or sea)."),
  P("rebar","میلگرد","Rebar","میلگرد از کارخانه‌های فولادی در سایزها و گریدهای مختلف. استاندارد و قطر در قیمت و موجودی اثر دارد.","Rebar from steel mills in various sizes and grades. Standard and diameter affect price and availability.","بسته‌بندی شاخه‌ای یا کلاف با بارگیری روی کامیون یا کانتینر.","Straight bundles or coils loaded on trucks or in containers."),
  P("steel","آهن‌آلات","Steel products","انواع آهن‌آلات (تیرآهن، نبشی، ناودانی و غیره) بر اساس سفارش شما تأمین می‌شود.","Steel products (beams, angles, channels and more) sourced to your order.","بسته‌بندی بسته به نوع محصول. بارگیری مطابق وزن و ابعاد.","Packing depends on product type. Loading follows weight and dimensions.")]},
 {id:"fuel",fa:"سوخت",en:"Fuel",
  docs:{fa:["مستندات پس از بررسی مقررات و شرایط معامله مشخص می‌شود"],en:["Documents are defined after reviewing regulations and deal terms"]},
  items:[
  P("diesel","گازوئیل","Diesel","صادرات سوخت مشمول مقررات ویژه است. امکان و شرایط هر معامله فقط پس از استعلام و بررسی اعلام می‌شود.","Fuel export is subject to special regulations. Whether a deal is possible, and on what terms, is confirmed only after inquiry and review.","نحوه حمل و تحویل پس از بررسی مشخص می‌شود.","Transport and delivery method are defined after review.")]},
 {id:"feed",fa:"نهاده‌های دامی",en:"Animal feed",
  docs:{fa:["گواهی مبدأ","گواهی فایتوسانیتری","گواهی آنالیز کیفی","سایر اسناد موردنیاز کشور مقصد"],en:["Certificate of origin","Phytosanitary certificate","Quality analysis certificate","Other documents required by the destination country"]},
  items:[
  P("barley","جو","Barley","جو دامی و صنعتی. رطوبت و درصد ناخالصی در کیفیت و قیمت اثر دارد.","Feed and industrial barley. Moisture and impurity level affect quality and price.","فله یا کیسه، مطابق مقصد.","Bulk or bagged, according to destination."),
  P("corn","ذرت","Corn","ذرت دامی. مشخصات کیفی با آنالیز قبل از بارگیری تأیید می‌شود.","Feed corn. Quality specs are confirmed by analysis before loading.","فله یا کیسه، مطابق مقصد.","Bulk or bagged, according to destination."),
  P("soybean","سویا","Soybean","سویا و فرآورده‌های آن (در صورت موجودی). نوع محصول را هنگام استعلام مشخص کنید.","Soybean and its products (subject to availability). Specify the product type in your inquiry.","فله یا کیسه، مطابق مقصد.","Bulk or bagged, according to destination."),
  P("wheat","گندم","Wheat","گندم با کیفیت مشخص. پروتئین، رطوبت و وزن هکتولیتر طبق خواسته خریدار بررسی می‌شود.","Wheat of specified quality. Protein, moisture and test weight are checked to the buyer's requirements.","فله یا کیسه، مطابق مقصد.","Bulk or bagged, according to destination.")]}
];

Object.assign(T.fa,{back:"بازگشت به محصولات",pp_how:"نحوه صادرات",pp_pack:"بسته‌بندی و حمل",pp_docs:"مستندات",pp_note:"مشخصات دقیق، حداقل سفارش و قیمت پس از استعلام اعلام می‌شود. قیمت‌ها نوسان دارند و ثابت نیستند.",pp_cta:"برای این محصول استعلام بگیرید",pp_more:"محصولات دیگر این دسته",pp_h:p=>`صادرات ${p}`,pp_title:p=>`صادرات ${p} | سلیم تجارت رایکا`,wa_msg:p=>`سلام، درباره صادرات ${p} استعلام می‌خواهم.`});
Object.assign(T.en,{back:"Back to products",pp_how:"How export works",pp_pack:"Packing and transport",pp_docs:"Documents",pp_note:"Exact specs, minimum order and price are confirmed after inquiry. Prices fluctuate and are not fixed.",pp_cta:"Request a quote for this product",pp_more:"Other products in this category",pp_h:p=>`${p} export from Iran`,pp_title:p=>`${p} export from Iran | Salim Tejarat Raika`,wa_msg:p=>`Hello, I would like a quote for ${p} export.`});

/* متن‌های بخش‌های جدید */
Object.assign(T.fa,{all:"همه",view:"مشاهده جزئیات",st1:"دسته‌بندی کالا",st2:"محصول قابل تأمین",st3v:"همان روز",st3:"پاسخ قیمت و موجودی",st4v:"تا مقصد",st4:"پشتیبانی تا تحویل بار"});
Object.assign(T.en,{all:"All",view:"View details",st1:"Product categories",st2:"Products",st3v:"Same day",st3:"Price and availability reply",st4v:"To destination",st4:"Support until delivery"});
