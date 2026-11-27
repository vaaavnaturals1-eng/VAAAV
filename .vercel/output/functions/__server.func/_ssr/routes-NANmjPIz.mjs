import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as CookingPot, D as Calculator, E as ChevronDown, O as BookOpen, S as Droplets, T as CircleCheck, _ as Leaf, a as Tag, b as Hand, c as ShoppingBasket, d as Plus, f as Percent, g as LocateFixed, h as MapPin, l as Search, m as MessageCircle, n as Wheat, o as SprayCan, p as Minus, r as Users, s as Sparkles, t as X, u as RotateCcw, v as LayoutGrid, w as Cloud, x as Flame, y as Info } from "../_libs/lucide-react.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-NANmjPIz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var products_default = /*#__PURE__*/ JSON.parse("[{\"id\":1,\"name\":\"Rock Salt Powder\",\"brand\":\"Arogya Rahasya\",\"qty\":\"1 kg\",\"price\":65},{\"id\":2,\"name\":\"Rock Salt Granules\",\"brand\":\"Arogya Rahasya\",\"qty\":\"1 kg\",\"price\":70},{\"id\":3,\"name\":\"Trifala Churn\",\"brand\":\"Arogya Rahasya\",\"qty\":\"200 gms\",\"price\":75},{\"id\":4,\"name\":\"Gomutra Ark\",\"brand\":\"Arogya Rahasya\",\"qty\":\"1 Ltr\",\"price\":175},{\"id\":5,\"name\":\"Gomutra Ark\",\"brand\":\"Arogya Rahasya\",\"qty\":\"500 ml\",\"price\":90},{\"id\":6,\"name\":\"Gomutra Ark\",\"brand\":\"Arogya Rahasya\",\"qty\":\"200 ml\",\"price\":40},{\"id\":7,\"name\":\"Amla Churn\",\"brand\":\"Arogya Rahasya\",\"qty\":\"200 gms\",\"price\":90},{\"id\":8,\"name\":\"Harad Churn (Karakkaya)\",\"brand\":\"Arogya Rahasya\",\"qty\":\"200 gms\",\"price\":55},{\"id\":9,\"name\":\"Baheda Churn (Taanikaya)\",\"brand\":\"Arogya Rahasya\",\"qty\":\"200 gms\",\"price\":55},{\"id\":10,\"name\":\"Ashwagandha Churn\",\"brand\":\"Arogya Rahasya\",\"qty\":\"200 gms\",\"price\":250},{\"id\":11,\"name\":\"Arjuna Churn\",\"brand\":\"Arogya Rahasya\",\"qty\":\"200 gms\",\"price\":60},{\"id\":12,\"name\":\"Prana Shakti Nasal Drops (Desi Cow Ghee)\",\"brand\":\"Arogya Rahasya\",\"qty\":\"15 ml\",\"price\":38},{\"id\":13,\"name\":\"Maha Prana Shakti Nasal Drops (Panchagavya Ghrit)\",\"brand\":\"Arogya Rahasya\",\"qty\":\"15 ml\",\"price\":85},{\"id\":14,\"name\":\"Herbal Gomutra Floor Cleaner\",\"brand\":\"Arogya Rahasya\",\"qty\":\"1 Ltr\",\"price\":95},{\"id\":15,\"name\":\"Desi Cow Ghee\",\"brand\":\"Arogya Rahasya\",\"qty\":\"1 Kgs\",\"price\":1475},{\"id\":16,\"name\":\"Desi Cow Ghee (Glass Bottle)\",\"brand\":\"Arogya Rahasya\",\"qty\":\"400 gms\",\"price\":600},{\"id\":17,\"name\":\"Safflower Oil (Karadi / Kusuma Nune)\",\"brand\":\"Arogya Rahasya\",\"qty\":\"1 Ltr\",\"price\":350},{\"id\":18,\"name\":\"Safflower Oil (Karadi / Kusuma Nune)\",\"brand\":\"Arogya Rahasya\",\"qty\":\"5 Ltr\",\"price\":1725},{\"id\":19,\"name\":\"Safflower Oil (Karadi / Kusuma Nune) - Bulk\",\"brand\":\"Arogya Rahasya\",\"qty\":\"35 Ltrs\",\"price\":9450},{\"id\":20,\"name\":\"Mahabeera Seeds\",\"brand\":\"Arogya Rahasya\",\"qty\":\"200 gms\",\"price\":100},{\"id\":21,\"name\":\"Sabja Seeds\",\"brand\":\"Arogya Rahasya\",\"qty\":\"200 gms\",\"price\":150},{\"id\":22,\"name\":\"Roasted Channa\",\"brand\":\"Arogya Rahasya\",\"qty\":\"500 gms\",\"price\":90},{\"id\":23,\"name\":\"Phool Makhana\",\"brand\":\"Arogya Rahasya\",\"qty\":\"50 gms\",\"price\":115},{\"id\":24,\"name\":\"Phool Makhana\",\"brand\":\"Arogya Rahasya\",\"qty\":\"250 gms\",\"price\":560},{\"id\":25,\"name\":\"Cow Dung Cake (Small)\",\"brand\":\"Arogya Rahasya\",\"qty\":\"10 Nos\",\"price\":25},{\"id\":26,\"name\":\"Cow Dung Cake (Big)\",\"brand\":\"Arogya Rahasya\",\"qty\":\"5 Nos\",\"price\":65},{\"id\":27,\"name\":\"OH NATURAL BROWN SUGAR\",\"brand\":\"Arogya Rahasya\",\"qty\":\"1 kg\",\"price\":120},{\"id\":28,\"name\":\"ECO ANJANEYA\",\"brand\":\"Arogya Rahasya\",\"qty\":\"500ml\",\"price\":475},{\"id\":29,\"name\":\"Rajesh Choona-140g\",\"brand\":\"Arogya Rahasya\",\"qty\":\"140 gms\",\"price\":20},{\"id\":30,\"name\":\"Agarbathi Blue (Bharatha Devadaru) (12+1 Free)\",\"brand\":\"Gow Durbar\",\"qty\":\"75 gms\",\"price\":60},{\"id\":31,\"name\":\"Agarbathi Sandal (Ramayana) (12+1 Free)\",\"brand\":\"Gow Durbar\",\"qty\":\"75 gms\",\"price\":60},{\"id\":32,\"name\":\"Agarbathi Gold (Bhagavatha Mallika) (12+1 Free)\",\"brand\":\"Gow Durbar\",\"qty\":\"75 gms\",\"price\":60},{\"id\":33,\"name\":\"Agarbathi Kasturi (12+1 Free)\",\"brand\":\"Gow Durbar\",\"qty\":\"75 gms\",\"price\":60},{\"id\":34,\"name\":\"Agarbathi Bilwapatra (12+1 Free)\",\"brand\":\"Gow Durbar\",\"qty\":\"75 gms\",\"price\":60},{\"id\":35,\"name\":\"Agarbathi Thulasi (12+1 Free)\",\"brand\":\"Gow Durbar\",\"qty\":\"75 gms\",\"price\":60},{\"id\":36,\"name\":\"Agarbathi Woods (12+1 Free)\",\"brand\":\"Gow Durbar\",\"qty\":\"75 gms\",\"price\":60},{\"id\":37,\"name\":\"Yagnadhara Dhoop Cones\",\"brand\":\"Gow Durbar\",\"qty\":\"31 Cones\",\"price\":70},{\"id\":38,\"name\":\"Sambrani Dhoop Cones\",\"brand\":\"Gow Durbar\",\"qty\":\"40 gms\",\"price\":30},{\"id\":39,\"name\":\"Sambrani Cup Dhoop\",\"brand\":\"Gow Durbar\",\"qty\":\"10pc\",\"price\":96},{\"id\":40,\"name\":\"Dhoop Sticks (15)\",\"brand\":\"Gow Durbar\",\"qty\":\"15 Sticks\",\"price\":20},{\"id\":41,\"name\":\"Agarbathi Blue Zipper\",\"brand\":\"Gow Durbar\",\"qty\":\"150 gms\",\"price\":110},{\"id\":42,\"name\":\"Agarbathi Sandal Zipper\",\"brand\":\"Gow Durbar\",\"qty\":\"150 gms\",\"price\":110},{\"id\":43,\"name\":\"Agarbathi Bilwapatra Zipper\",\"brand\":\"Gow Durbar\",\"qty\":\"150 gms\",\"price\":110},{\"id\":44,\"name\":\"Agarbathi Kasthuri Zipper\",\"brand\":\"Gow Durbar\",\"qty\":\"150 gms\",\"price\":110},{\"id\":45,\"name\":\"Agarbathi Woods Zipper\",\"brand\":\"Gow Durbar\",\"qty\":\"150 gms\",\"price\":110},{\"id\":46,\"name\":\"Agarbathi Blue 16\\\" long\",\"brand\":\"Gow Durbar\",\"qty\":\"110 gms\",\"price\":95},{\"id\":47,\"name\":\"Camphor (Pouch)\",\"brand\":\"Gow Durbar\",\"qty\":\"50 gms\",\"price\":110},{\"id\":48,\"name\":\"Sree Chandanam (Pouch)\",\"brand\":\"Gow Durbar\",\"qty\":\"50 gms\",\"price\":40},{\"id\":49,\"name\":\"Chandan (Box)\",\"brand\":\"Gow Durbar\",\"qty\":\"50 gms\",\"price\":50},{\"id\":50,\"name\":\"Kumkum Red\",\"brand\":\"Gow Durbar\",\"qty\":\"50 gms\",\"price\":30},{\"id\":51,\"name\":\"Kumkum Maroon\",\"brand\":\"Gow Durbar\",\"qty\":\"50 gms\",\"price\":30},{\"id\":52,\"name\":\"Turmeric\",\"brand\":\"Gow Durbar\",\"qty\":\"50 gms\",\"price\":25},{\"id\":53,\"name\":\"Aishwarya Deepam Oil\",\"brand\":\"Gow Durbar\",\"qty\":\"700 ml\",\"price\":250},{\"id\":54,\"name\":\"Aishwarya Deepam Oil\",\"brand\":\"Gow Durbar\",\"qty\":\"1 Ltr\",\"price\":350},{\"id\":55,\"name\":\"Punya Deepam Oil\",\"brand\":\"Gow Durbar\",\"qty\":\"1Ltr\",\"price\":330},{\"id\":56,\"name\":\"27 Herbs Hair Oil\",\"brand\":\"Gow Durbar\",\"qty\":\"120 ml\",\"price\":150},{\"id\":57,\"name\":\"7 Herbs Shampoo\",\"brand\":\"Gow Durbar\",\"qty\":\"275 ml\",\"price\":125},{\"id\":58,\"name\":\"Sandal Soap\",\"brand\":\"Gow Durbar\",\"qty\":\"90G\",\"price\":45},{\"id\":59,\"name\":\"Nava Soap\",\"brand\":\"Gow Durbar\",\"qty\":\"90G\",\"price\":45},{\"id\":60,\"name\":\"Thulasi Soap\",\"brand\":\"Gow Durbar\",\"qty\":\"90G\",\"price\":45},{\"id\":61,\"name\":\"Yuva Soap\",\"brand\":\"Gow Durbar\",\"qty\":\"90G\",\"price\":45},{\"id\":62,\"name\":\"Hand Wash\",\"brand\":\"Gow Durbar\",\"qty\":\"250 ml\",\"price\":70},{\"id\":63,\"name\":\"Soap : Neem\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"75 gms\",\"price\":25},{\"id\":64,\"name\":\"Soap : Tulasi\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"75 gms\",\"price\":25},{\"id\":65,\"name\":\"Soap : Ashtagandha\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"75 gms\",\"price\":25},{\"id\":66,\"name\":\"Soap : Jasmine\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"75 gms\",\"price\":25},{\"id\":67,\"name\":\"Soap Premium : Panchamrut\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"75 gms\",\"price\":31},{\"id\":68,\"name\":\"Soap Premium : Sandalwood\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"75 gms\",\"price\":31},{\"id\":69,\"name\":\"Soap Premium : Ubtan\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"75 gms\",\"price\":31},{\"id\":70,\"name\":\"Kumkum\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"20 gms\",\"price\":30},{\"id\":71,\"name\":\"Kumkum\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"100 gms\",\"price\":110},{\"id\":72,\"name\":\"Ashtagandha Powder\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"20 gms\",\"price\":45},{\"id\":73,\"name\":\"Ashtagandha Powder\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"100 gms\",\"price\":170},{\"id\":74,\"name\":\"Attar Chameli / Jasmine\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"5 ml\",\"price\":35},{\"id\":75,\"name\":\"Attar Sandalwood\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"5 ml\",\"price\":55},{\"id\":76,\"name\":\"Attar Mogra\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"5 ml\",\"price\":35},{\"id\":77,\"name\":\"Attar Kevada\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"5 ml\",\"price\":35},{\"id\":78,\"name\":\"Camphor\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"500 gms\",\"price\":1150},{\"id\":79,\"name\":\"Camphor\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"100 gms\",\"price\":250},{\"id\":80,\"name\":\"Camphor\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"35 gms\",\"price\":100},{\"id\":81,\"name\":\"Camphor\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"10 gms\",\"price\":30},{\"id\":82,\"name\":\"Trifala Churn\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"100 gms\",\"price\":45},{\"id\":83,\"name\":\"Dant Manjan (Tooth Powder)\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"40 gms\",\"price\":40},{\"id\":84,\"name\":\"Dant Manjan (Tooth Powder)\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"80 gms\",\"price\":60},{\"id\":85,\"name\":\"Chandan (Sandal) Agarbatti\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"150 gms\",\"price\":75},{\"id\":86,\"name\":\"Jasmine (Chameli) Agarbatti\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"150 gms\",\"price\":75},{\"id\":87,\"name\":\"Kewda Agarbatti\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"150 gms\",\"price\":75},{\"id\":88,\"name\":\"Kanakchampa Agarbatti\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"150 gms\",\"price\":75},{\"id\":89,\"name\":\"Rajnigandha Agarbatti\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"150 gms\",\"price\":75},{\"id\":90,\"name\":\"Gomutra Ark\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"50 ml\",\"price\":14},{\"id\":91,\"name\":\"Gomutra Ark\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"200 ml\",\"price\":56},{\"id\":92,\"name\":\"Ubtan (Bath Powder)\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"100 gms\",\"price\":85},{\"id\":93,\"name\":\"3 in One Agarbathi\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"100 gms\",\"price\":60},{\"id\":95,\"name\":\"Ashtagandha Agarbathi\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"100 gms\",\"price\":60},{\"id\":96,\"name\":\"Chandan Agarbathi\",\"brand\":\"Sanatan Sanstha\",\"qty\":\"100 gms\",\"price\":60},{\"id\":97,\"name\":\"Dant Manjan\",\"brand\":\"Goseva\",\"qty\":\"50 gms\",\"price\":70},{\"id\":98,\"name\":\"Dant Manjan\",\"brand\":\"Goseva\",\"qty\":\"100 gms\",\"price\":108},{\"id\":99,\"name\":\"Gau Amrit Soap\",\"brand\":\"Goseva\",\"qty\":\"75 gms\",\"price\":62},{\"id\":100,\"name\":\"Ang Rakshak Soap\",\"brand\":\"Goseva\",\"qty\":\"75 gms\",\"price\":38},{\"id\":101,\"name\":\"Gopika Soap\",\"brand\":\"Goseva\",\"qty\":\"75 gms\",\"price\":49},{\"id\":102,\"name\":\"Saatvik Dhoop\",\"brand\":\"Goseva\",\"qty\":\"12 pcs\",\"price\":60},{\"id\":103,\"name\":\"Pachanamrit\",\"brand\":\"Goseva\",\"qty\":\"60 gms\",\"price\":80},{\"id\":104,\"name\":\"Angamardanam Tailam\",\"brand\":\"Goseva\",\"qty\":\"60 ml\",\"price\":80},{\"id\":105,\"name\":\"Goreal Soap\",\"brand\":\"Goseva\",\"qty\":\"68 gms\",\"price\":27},{\"id\":106,\"name\":\"Hawan Samagri\",\"brand\":\"Goseva\",\"qty\":\"200 gms\",\"price\":50},{\"id\":107,\"name\":\"Carbon Soap\",\"brand\":\"Goseva\",\"qty\":\"75 gms\",\"price\":49},{\"id\":108,\"name\":\"Aloevera Soap\",\"brand\":\"Goseva\",\"qty\":\"75 gms\",\"price\":54},{\"id\":109,\"name\":\"Chandan Soap\",\"brand\":\"Goseva\",\"qty\":\"75 gms\",\"price\":49},{\"id\":110,\"name\":\"Jasmine Soap\",\"brand\":\"Goseva\",\"qty\":\"75 gms\",\"price\":49},{\"id\":111,\"name\":\"Aloevera Shampoo\",\"brand\":\"Goseva\",\"qty\":\"100 ml\",\"price\":76},{\"id\":112,\"name\":\"Fruit Face Wash\",\"brand\":\"Goseva\",\"qty\":\"50 ml\",\"price\":70},{\"id\":113,\"name\":\"Neem Hand Wash\",\"brand\":\"Goseva\",\"qty\":\"200 ml\",\"price\":105},{\"id\":114,\"name\":\"Body Moisturising Lotion\",\"brand\":\"Goseva\",\"qty\":\"100 ml\",\"price\":90},{\"id\":115,\"name\":\"Aloevera Shampoo\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":303},{\"id\":116,\"name\":\"Gugal Agarbatti\",\"brand\":\"Goseva\",\"qty\":\"70 gms\",\"price\":55},{\"id\":117,\"name\":\"Suvas Agarbatti\",\"brand\":\"Goseva\",\"qty\":\"70 gms\",\"price\":55},{\"id\":118,\"name\":\"Chandan Agarbatti\",\"brand\":\"Goseva\",\"qty\":\"70 gms\",\"price\":55},{\"id\":119,\"name\":\"Milk Powder\",\"brand\":\"Goseva\",\"qty\":\"100 gms\",\"price\":110},{\"id\":120,\"name\":\"Milk Powder\",\"brand\":\"Goseva\",\"qty\":\"500 gms\",\"price\":494},{\"id\":121,\"name\":\"Arjun Go Ark\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":234},{\"id\":122,\"name\":\"Arjun Vati (Tablets)\",\"brand\":\"Goseva\",\"qty\":\"120 Nos\",\"price\":149},{\"id\":123,\"name\":\"Chobchini Go Ark\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":281},{\"id\":124,\"name\":\"Dish Wash Gel\",\"brand\":\"Goseva\",\"qty\":\"250 ml\",\"price\":95},{\"id\":125,\"name\":\"Dish Wash Gel\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":160},{\"id\":126,\"name\":\"Gomutra Ghanvati Tablets\",\"brand\":\"Goseva\",\"qty\":\"120 Nos\",\"price\":140},{\"id\":127,\"name\":\"Giloy Go Ark\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":224},{\"id\":128,\"name\":\"Giloy Vati (Tablets)\",\"brand\":\"Goseva\",\"qty\":\"120 Nos\",\"price\":150},{\"id\":129,\"name\":\"Gudmaradi Go Ark\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":403},{\"id\":130,\"name\":\"Haritaki Vati (Tablets)\",\"brand\":\"Goseva\",\"qty\":\"120 Nos\",\"price\":100},{\"id\":131,\"name\":\"Kanchanar Go Ark\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":234},{\"id\":132,\"name\":\"Madhu Vati (Tablet)\",\"brand\":\"Goseva\",\"qty\":\"120 Nos\",\"price\":150},{\"id\":133,\"name\":\"Marham (Balm / Ointment)\",\"brand\":\"Goseva\",\"qty\":\"15 gms\",\"price\":40},{\"id\":134,\"name\":\"Panchgavya Ghrit\",\"brand\":\"Goseva\",\"qty\":\"250 ml\",\"price\":900},{\"id\":135,\"name\":\"Punarva Go Ark\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":225},{\"id\":136,\"name\":\"Punarva Vati (Tablets)\",\"brand\":\"Goseva\",\"qty\":\"120 Nos\",\"price\":150},{\"id\":137,\"name\":\"Raktasuddhi Go Ark\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":291},{\"id\":138,\"name\":\"Toilet Cleaner\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":76},{\"id\":139,\"name\":\"Tulsi Go Ark\",\"brand\":\"Goseva\",\"qty\":\"500 ml\",\"price\":240},{\"id\":140,\"name\":\"Tulsi Vati (Tablets)\",\"brand\":\"Goseva\",\"qty\":\"120 Nos\",\"price\":100},{\"id\":141,\"name\":\"Ubtan Powder\",\"brand\":\"Goseva\",\"qty\":\"100 gms\",\"price\":47},{\"id\":142,\"name\":\"Gugal Dhoop\",\"brand\":\"Goseva\",\"qty\":\"20pcs\",\"price\":50},{\"id\":144,\"name\":\"Chandan Dhoop\",\"brand\":\"Goseva\",\"qty\":\"20pcs\",\"price\":50},{\"id\":145,\"name\":\"Oxyjal\",\"brand\":\"Goseva\",\"qty\":\"200g\",\"price\":61},{\"id\":146,\"name\":\"Amla Shampoo\",\"brand\":\"Goratna\",\"qty\":\"200 ml\",\"price\":80},{\"id\":147,\"name\":\"Reetha Shampoo\",\"brand\":\"Goratna\",\"qty\":\"200 ml\",\"price\":80},{\"id\":148,\"name\":\"Kala Tel\",\"brand\":\"Goratna\",\"qty\":\"50 ml\",\"price\":80},{\"id\":149,\"name\":\"Chandan Dhoop Sticks\",\"brand\":\"Goratna\",\"qty\":\"20 sticks\",\"price\":30},{\"id\":150,\"name\":\"Netra Jyoti\",\"brand\":\"Goratna\",\"qty\":\"10 ml\",\"price\":45},{\"id\":151,\"name\":\"Karna Sudha\",\"brand\":\"Goratna\",\"qty\":\"10 ml\",\"price\":45},{\"id\":152,\"name\":\"Gopala Dhoop\",\"brand\":\"Goratna\",\"qty\":\"100 gms\",\"price\":30},{\"id\":153,\"name\":\"Mukta Dish Wash Powder\",\"brand\":\"Goratna\",\"qty\":\"500 gms\",\"price\":35},{\"id\":154,\"name\":\"Pearl Shampoo\",\"brand\":\"Goratna\",\"qty\":\"200 ml\",\"price\":72},{\"id\":155,\"name\":\"AMLA CANDY (SWEET)\",\"brand\":\"Amlamrut\",\"qty\":\"125 gms\",\"price\":100},{\"id\":156,\"name\":\"AMLA CANDY (SWEET)\",\"brand\":\"Amlamrut\",\"qty\":\"250 gms\",\"price\":190},{\"id\":157,\"name\":\"AMLA CANDY (SWEET)\",\"brand\":\"Amlamrut\",\"qty\":\"500 gms\",\"price\":360},{\"id\":158,\"name\":\"GINGER CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"125 gms\",\"price\":110},{\"id\":159,\"name\":\"GINGER CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"250 gms\",\"price\":200},{\"id\":160,\"name\":\"GINGER CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"500 gms\",\"price\":380},{\"id\":161,\"name\":\"MASALA CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"125 gms\",\"price\":110},{\"id\":162,\"name\":\"MASALA CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"250 gms\",\"price\":180},{\"id\":163,\"name\":\"MASALA CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"500 gms\",\"price\":340},{\"id\":164,\"name\":\"SALTED CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"125 gms\",\"price\":110},{\"id\":165,\"name\":\"SALTED CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"250 gms\",\"price\":180},{\"id\":166,\"name\":\"SALTED CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"500 gms\",\"price\":340},{\"id\":167,\"name\":\"AMLA PACHAK\",\"brand\":\"Amlamrut\",\"qty\":\"100 gms\",\"price\":100},{\"id\":168,\"name\":\"AMLA PACHAK\",\"brand\":\"Amlamrut\",\"qty\":\"250 gms\",\"price\":210},{\"id\":169,\"name\":\"AMLA PACHAK\",\"brand\":\"Amlamrut\",\"qty\":\"500 gms\",\"price\":370},{\"id\":170,\"name\":\"SALTED AMLA\",\"brand\":\"Amlamrut\",\"qty\":\"40 gms\",\"price\":85},{\"id\":171,\"name\":\"SALTED AMLA\",\"brand\":\"Amlamrut\",\"qty\":\"80 gms\",\"price\":155},{\"id\":172,\"name\":\"AMLA PICKLE\",\"brand\":\"Amlamrut\",\"qty\":\"250 gms\",\"price\":90},{\"id\":173,\"name\":\"AMLA PICKLE\",\"brand\":\"Amlamrut\",\"qty\":\"500 gms\",\"price\":149},{\"id\":174,\"name\":\"AMLA PICKLE\",\"brand\":\"Amlamrut\",\"qty\":\"1 Kg\",\"price\":300},{\"id\":175,\"name\":\"AMLA MURABBA\",\"brand\":\"Amlamrut\",\"qty\":\"500 gms\",\"price\":135},{\"id\":176,\"name\":\"HONEY MURABBA\",\"brand\":\"Amlamrut\",\"qty\":\"500 gms\",\"price\":240},{\"id\":177,\"name\":\"HONEY\",\"brand\":\"Amlamrut\",\"qty\":\"300 gms\",\"price\":160},{\"id\":178,\"name\":\"AMLA JAM\",\"brand\":\"Amlamrut\",\"qty\":\"250 gms\",\"price\":90},{\"id\":179,\"name\":\"AMLA BITE\",\"brand\":\"Amlamrut\",\"qty\":\"200 gms\",\"price\":125},{\"id\":180,\"name\":\"AMLA KATLI\",\"brand\":\"Amlamrut\",\"qty\":\"200 gms\",\"price\":170},{\"id\":181,\"name\":\"AMLA LADDU\",\"brand\":\"Amlamrut\",\"qty\":\"200 gms\",\"price\":115},{\"id\":182,\"name\":\"AMLA SQUASH\",\"brand\":\"Amlamrut\",\"qty\":\"650 ml\",\"price\":110},{\"id\":183,\"name\":\"GINGER SQUASH\",\"brand\":\"Amlamrut\",\"qty\":\"650 ml\",\"price\":125},{\"id\":184,\"name\":\"JAGGERY CANDY\",\"brand\":\"Amlamrut\",\"qty\":\"250 g\",\"price\":220},{\"id\":185,\"name\":\"AML JAGGERY MURABBA-1KG\",\"brand\":\"Amlamrut\",\"qty\":\"1kg\",\"price\":290},{\"id\":186,\"name\":\"RAGI FLAKES-250G(1+1)\",\"brand\":\"Health Sutra\",\"qty\":\"250 gms\",\"price\":119},{\"id\":187,\"name\":\"HEA BAJRA FLAKES-250G(1+1)\",\"brand\":\"Health Sutra\",\"qty\":\"250 gms\",\"price\":119},{\"id\":189,\"name\":\"HEA JOWAR FLAKES-250G(1+1)\",\"brand\":\"Health Sutra\",\"qty\":\"250 gms\",\"price\":119},{\"id\":190,\"name\":\"Jowar Idly Rawa\",\"brand\":\"Health Sutra\",\"qty\":\"500 gms\",\"price\":65},{\"id\":191,\"name\":\"Jowar Upma Rawa\",\"brand\":\"Health Sutra\",\"qty\":\"500 gms\",\"price\":65},{\"id\":192,\"name\":\"Yellow Jowar Rawa\",\"brand\":\"Health Sutra\",\"qty\":\"500 gms\",\"price\":99},{\"id\":193,\"name\":\"Millet Idly Rawa\",\"brand\":\"Health Sutra\",\"qty\":\"500 gms\",\"price\":65},{\"id\":194,\"name\":\"Millet Upma Rawa\",\"brand\":\"Health Sutra\",\"qty\":\"500 gms\",\"price\":65},{\"id\":195,\"name\":\"Ragi idly Rawa\",\"brand\":\"Health Sutra\",\"qty\":\"500 gms\",\"price\":70},{\"id\":196,\"name\":\"Ragi Upma Rama\",\"brand\":\"Health Sutra\",\"qty\":\"500 gms\",\"price\":70},{\"id\":197,\"name\":\"Ragi Biscuits\",\"brand\":\"Health Sutra\",\"qty\":\"100 gms\",\"price\":45},{\"id\":198,\"name\":\"Jowar Biscuis\",\"brand\":\"Health Sutra\",\"qty\":\"100 gms\",\"price\":45},{\"id\":199,\"name\":\"Khadarvali Book Siridhanyalu Millets (Hindi, Telugu)\",\"brand\":\"Books\",\"qty\":\"1 Nos\",\"price\":100},{\"id\":200,\"name\":\"Khadarvali Book Siridhanyalu Millets (English)\",\"brand\":\"Books\",\"qty\":\"1 Nos\",\"price\":150},{\"id\":201,\"name\":\"Millet Recipe Book Hindi (Pakasiri)\",\"brand\":\"Books\",\"qty\":\"1 Nos\",\"price\":300},{\"id\":202,\"name\":\"Millet Recipe Book English (Pakasiri)\",\"brand\":\"Books\",\"qty\":\"1 Nos\",\"price\":200},{\"id\":203,\"name\":\"Millet Recipe Book Telugu\",\"brand\":\"Books\",\"qty\":\"1 Nos\",\"price\":250},{\"id\":204,\"name\":\"Barnyard Millets (Oodalu)\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":160},{\"id\":205,\"name\":\"Foxtail Millets (Korralu)\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":105},{\"id\":206,\"name\":\"Kodo Millet (Arikelu)\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":110},{\"id\":207,\"name\":\"Little Millet (Samalu)\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":145},{\"id\":208,\"name\":\"Browntop Millet (Andu Korralu)\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":225},{\"id\":209,\"name\":\"Finger Millet (Ragi)\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":85},{\"id\":210,\"name\":\"Jowar Millet (Sorghum)\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":85},{\"id\":211,\"name\":\"Pearl Millet (Bajara)\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":65},{\"id\":212,\"name\":\"Aro Proso Millet\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":165},{\"id\":213,\"name\":\"Aro Yellow Jowar\",\"brand\":\"Millets\",\"qty\":\"1Kg\",\"price\":105},{\"id\":214,\"name\":\"Groundnut Oil\",\"brand\":\"Being Desi\",\"qty\":\"1 ltr\",\"price\":380},{\"id\":215,\"name\":\"Groundnut Oil\",\"brand\":\"Being Desi\",\"qty\":\"5 Ltr\",\"price\":1975},{\"id\":216,\"name\":\"Black Sesame Oil\",\"brand\":\"Being Desi\",\"qty\":\"1 ltr\",\"price\":520},{\"id\":217,\"name\":\"Black Sesame Oil\",\"brand\":\"Being Desi\",\"qty\":\"500 ml\",\"price\":260},{\"id\":218,\"name\":\"Black Sesame Oil\",\"brand\":\"Being Desi\",\"qty\":\"5 Ltr\",\"price\":2475},{\"id\":219,\"name\":\"White Sesame Oil\",\"brand\":\"Being Desi\",\"qty\":\"1 ltr\",\"price\":520},{\"id\":220,\"name\":\"White Sesame Oil\",\"brand\":\"Being Desi\",\"qty\":\"500 ml\",\"price\":260},{\"id\":221,\"name\":\"White Sesame Oil\",\"brand\":\"Being Desi\",\"qty\":\"5 ltr\",\"price\":2575},{\"id\":222,\"name\":\"Coconut Oil\",\"brand\":\"Being Desi\",\"qty\":\"1 ltr\",\"price\":725},{\"id\":223,\"name\":\"Coconut Oil\",\"brand\":\"Being Desi\",\"qty\":\"500 ml\",\"price\":340},{\"id\":224,\"name\":\"Coconut Oil\",\"brand\":\"Being Desi\",\"qty\":\"200 ml\",\"price\":180},{\"id\":225,\"name\":\"Coconut Oil\",\"brand\":\"Being Desi\",\"qty\":\"5 ltr\",\"price\":3275},{\"id\":226,\"name\":\"Mustard Oil (Black Mustard)\",\"brand\":\"Being Desi\",\"qty\":\"1 ltr\",\"price\":390},{\"id\":227,\"name\":\"Mustard Oil (Black Mustard)\",\"brand\":\"Being Desi\",\"qty\":\"500 ml\",\"price\":200},{\"id\":228,\"name\":\"Mustard Oil (Black Mustard)\",\"brand\":\"Being Desi\",\"qty\":\"5ltr\",\"price\":1925},{\"id\":229,\"name\":\"Black Tooth Powder\",\"brand\":\"Being Desi\",\"qty\":\"50 gms\",\"price\":65},{\"id\":230,\"name\":\"Virgin Coconut Oil\",\"brand\":\"Being Desi\",\"qty\":\"500 ml\",\"price\":580},{\"id\":231,\"name\":\"Castor Oil\",\"brand\":\"Being Desi\",\"qty\":\"200 ml\",\"price\":120},{\"id\":232,\"name\":\"Panch Tulsi\",\"brand\":\"Being Desi\",\"qty\":\"25 ml\",\"price\":95},{\"id\":234,\"name\":\"Aerosol Spray (Mosquito Spray)\",\"brand\":\"Being Desi\",\"qty\":\"100 ml\",\"price\":190},{\"id\":235,\"name\":\"Palm Jaggery\",\"brand\":\"Being Desi\",\"qty\":\"250 gms\",\"price\":120},{\"id\":236,\"name\":\"Foxtail Millet Noodles\",\"brand\":\"Being Desi\",\"qty\":\"200 gms\",\"price\":70},{\"id\":237,\"name\":\"Little Millet Noodle\",\"brand\":\"Being Desi\",\"qty\":\"200 gms\",\"price\":70},{\"id\":238,\"name\":\"Kodo Millet Noodles\",\"brand\":\"Being Desi\",\"qty\":\"200 gms\",\"price\":70},{\"id\":239,\"name\":\"Ragi Noodles\",\"brand\":\"Being Desi\",\"qty\":\"200 gms\",\"price\":70},{\"id\":240,\"name\":\"Bajra Millet Noodles\",\"brand\":\"Being Desi\",\"qty\":\"200 gms\",\"price\":70},{\"id\":241,\"name\":\"Red Rice Noodles\",\"brand\":\"Being Desi\",\"qty\":\"200 gms\",\"price\":70},{\"id\":242,\"name\":\"Barley Noodles\",\"brand\":\"Being Desi\",\"qty\":\"200 gms\",\"price\":70},{\"id\":243,\"name\":\"Mix Millet Noodles\",\"brand\":\"Being Desi\",\"qty\":\"200 gms\",\"price\":70},{\"id\":244,\"name\":\"Forest Honey\",\"brand\":\"Being Desi\",\"qty\":\"250 gms\",\"price\":250},{\"id\":245,\"name\":\"Chawanprash\",\"brand\":\"Being Desi\",\"qty\":\"500gms\",\"price\":375},{\"id\":246,\"name\":\"Mosquito Roller\",\"brand\":\"Being Desi\",\"qty\":\"15ml\",\"price\":70},{\"id\":247,\"name\":\"Red Tooth powder\",\"brand\":\"Being Desi\",\"qty\":\"50G\",\"price\":65},{\"id\":248,\"name\":\"Brown Sugar\",\"brand\":\"Being Desi\",\"qty\":\"1Kg\",\"price\":135},{\"id\":249,\"name\":\"Black Henna\",\"brand\":\"Being Desi\",\"qty\":\"40g\",\"price\":140},{\"id\":250,\"name\":\"Natural edible gum\",\"brand\":\"Being Desi\",\"qty\":\"100g\",\"price\":150},{\"id\":251,\"name\":\"Tender Coconut Water\",\"brand\":\"Novel & Maruthi\",\"qty\":\"11 gms\",\"price\":12},{\"id\":252,\"name\":\"Swasa Kalpa Liquid\",\"brand\":\"Novel & Maruthi\",\"qty\":\"180 ml\",\"price\":375},{\"id\":253,\"name\":\"Kasakalpa (Cough Syrup)\",\"brand\":\"Novel & Maruthi\",\"qty\":\"100ML\",\"price\":180},{\"id\":254,\"name\":\"Herbal Bath Powder (Sunni Pindi)\",\"brand\":\"Gaunaturals\",\"qty\":\"200 gms\",\"price\":100},{\"id\":255,\"name\":\"Netranajan Kajal\",\"brand\":\"Gaunaturals\",\"qty\":\"1 Nos\",\"price\":80},{\"id\":256,\"name\":\"Surabhi Hand Made Soap\",\"brand\":\"Gaunaturals\",\"qty\":\"100 gms\",\"price\":63},{\"id\":257,\"name\":\"Omu Water\",\"brand\":\"Gaunaturals\",\"qty\":\"200 ml\",\"price\":66},{\"id\":258,\"name\":\"Castor Oil\",\"brand\":\"Gaunaturals\",\"qty\":\"100ml\",\"price\":95},{\"id\":259,\"name\":\"Neem Oil\",\"brand\":\"Gaunaturals\",\"qty\":\"100ml\",\"price\":85},{\"id\":260,\"name\":\"Balm\",\"brand\":\"Gaunaturals\",\"qty\":\"10gms\",\"price\":66},{\"id\":261,\"name\":\"Dhant Manjan Powder\",\"brand\":\"Gaunaturals\",\"qty\":\"50Gm\",\"price\":57},{\"id\":262,\"name\":\"Eye Drops\",\"brand\":\"Gaunaturals\",\"qty\":\"10ML\",\"price\":57},{\"id\":263,\"name\":\"Natural Henna Mix\",\"brand\":\"Gaunaturals\",\"qty\":\"125gms\",\"price\":150},{\"id\":264,\"name\":\"Jaggery Tea\",\"brand\":\"Gaunaturals\",\"qty\":\"100gms\",\"price\":70},{\"id\":265,\"name\":\"Henna Shampoo\",\"brand\":\"Gaunaturals\",\"qty\":\"180 ml\",\"price\":98},{\"id\":266,\"name\":\"Dish Wash Powder\",\"brand\":\"Gaunaturals\",\"qty\":\"450 gms\",\"price\":90},{\"id\":267,\"name\":\"Lip Balm\",\"brand\":\"Gaunaturals\",\"qty\":\"15 gms\",\"price\":54},{\"id\":268,\"name\":\"Pain Relief Oil\",\"brand\":\"Gaunaturals\",\"qty\":\"50 ml\",\"price\":90},{\"id\":269,\"name\":\"Surabhi Natural Dhoop Sticks\",\"brand\":\"Gaunaturals\",\"qty\":\"10 Pics\",\"price\":50},{\"id\":270,\"name\":\"Surabhi - Panchgavya Shampoo\",\"brand\":\"Gaunaturals\",\"qty\":\"200 ml\",\"price\":98},{\"id\":271,\"name\":\"Reeta - Panchgavya Shampoo\",\"brand\":\"Gaunaturals\",\"qty\":\"180 ml\",\"price\":107},{\"id\":272,\"name\":\"Rose Water\",\"brand\":\"Gaunaturals\",\"qty\":\"100 ml\",\"price\":70},{\"id\":273,\"name\":\"Baby Massage Oil\",\"brand\":\"Gaunaturals\",\"qty\":\"100 ml\",\"price\":116},{\"id\":274,\"name\":\"Mosquito Dhoop Stick\",\"brand\":\"Gaunaturals\",\"qty\":\"20N\",\"price\":40},{\"id\":275,\"name\":\"Alovera Gel (Plain)\",\"brand\":\"Gaunaturals\",\"qty\":\"100 gms\",\"price\":89},{\"id\":276,\"name\":\"Gulab Gel (Rose + Aloevera Gel)\",\"brand\":\"Gaunaturals\",\"qty\":\"100 gms\",\"price\":98},{\"id\":277,\"name\":\"Saffron Gel (Saffron + Aloevera Gel)\",\"brand\":\"Gaunaturals\",\"qty\":\"100 gms\",\"price\":112},{\"id\":279,\"name\":\"Sambrani Powder\",\"brand\":\"Gaunaturals\",\"qty\":\"125gms\",\"price\":120},{\"id\":280,\"name\":\"Carbon Tooth Powder\",\"brand\":\"Gaunaturals\",\"qty\":\"50Gm\",\"price\":47},{\"id\":281,\"name\":\"Peanut Moringa Chikki (Per Box=12pkts)\",\"brand\":\"Sampradaayam\",\"qty\":\"80 gms\",\"price\":35},{\"id\":282,\"name\":\"Til-Sim Sim (Sesame) Chikki (Per Box=12pkts)\",\"brand\":\"Sampradaayam\",\"qty\":\"80 gms\",\"price\":35},{\"id\":283,\"name\":\"Peanut Chikki (Per Box=12pkts)\",\"brand\":\"Sampradaayam\",\"qty\":\"80 gms\",\"price\":35},{\"id\":284,\"name\":\"Flaxseeds Spice Powder\",\"brand\":\"Sampradaayam\",\"qty\":\"100 gms\",\"price\":69},{\"id\":285,\"name\":\"Moringa Leaf Spice Powder\",\"brand\":\"Sampradaayam\",\"qty\":\"100 gms\",\"price\":69},{\"id\":286,\"name\":\"Curryleaf Spice Powder\",\"brand\":\"Sampradaayam\",\"qty\":\"100 gms\",\"price\":69},{\"id\":287,\"name\":\"Bittergourd Spice Powder\",\"brand\":\"Sampradaayam\",\"qty\":\"100 gms\",\"price\":69},{\"id\":288,\"name\":\"Peanut Spice Powder\",\"brand\":\"Sampradaayam\",\"qty\":\"100 gms\",\"price\":60},{\"id\":289,\"name\":\"Moringa Papad'z\",\"brand\":\"Sampradaayam\",\"qty\":\"80 gms\",\"price\":40},{\"id\":290,\"name\":\"Millet Papad (Yellow Jowar)\",\"brand\":\"Sampradaayam\",\"qty\":\"80 gms\",\"price\":40},{\"id\":291,\"name\":\"Flaxi-Masala Papad\",\"brand\":\"Sampradaayam\",\"qty\":\"80 gms\",\"price\":40},{\"id\":292,\"name\":\"Turmeric / Haldi (Naturally Farmed)\",\"brand\":\"Sampradaayam\",\"qty\":\"150 gms\",\"price\":80},{\"id\":293,\"name\":\"Flaxseeds (Raw)\",\"brand\":\"Sampradaayam\",\"qty\":\"250 gms\",\"price\":50},{\"id\":294,\"name\":\"Roasted Flaxseeds\",\"brand\":\"Sampradaayam\",\"qty\":\"100 gms\",\"price\":33},{\"id\":295,\"name\":\"Raw Moringa Leaf Powder\",\"brand\":\"Sampradaayam\",\"qty\":\"100 gms\",\"price\":99},{\"id\":296,\"name\":\"Ragi Javaa (Sprouted & Roasted)\",\"brand\":\"Sampradaayam\",\"qty\":\"500gms\",\"price\":89},{\"id\":297,\"name\":\"Niger Seeds (Raw)\",\"brand\":\"Sampradaayam\",\"qty\":\"100gms\",\"price\":35},{\"id\":298,\"name\":\"Sampradaayam Bath Powder\",\"brand\":\"Sampradaayam\",\"qty\":\"125 gms\",\"price\":60},{\"id\":299,\"name\":\"Brown Rice (Naturally Farmed)\",\"brand\":\"Sampradaayam\",\"qty\":\"1 kg\",\"price\":99},{\"id\":300,\"name\":\"Palm Crystals / Thati Kalakanda\",\"brand\":\"Sampradaayam\",\"qty\":\"150 gms\",\"price\":70},{\"id\":301,\"name\":\"ANG. Peanut Moringa Chikki (25P+2P Free)\",\"brand\":\"Sampradaayam\",\"qty\":\"1 Jar\",\"price\":250},{\"id\":302,\"name\":\"ANG. Peanut Spirulina Chikki (25P+2P Free)\",\"brand\":\"Sampradaayam\",\"qty\":\"1 Jar\",\"price\":250},{\"id\":303,\"name\":\"SAM FLAXI NUTRI BAR-20G (30P+2P Free)\",\"brand\":\"Sampradaayam\",\"qty\":\"1 Jar\",\"price\":300},{\"id\":304,\"name\":\"Peanut Chikki (45pkts) Each-5rs\",\"brand\":\"Sampradaayam\",\"qty\":\"1 Jar\",\"price\":225},{\"id\":305,\"name\":\"Peanut & Millet Chikki (45pkts) Each-5rs\",\"brand\":\"Sampradaayam\",\"qty\":\"1 Jar\",\"price\":225},{\"id\":306,\"name\":\"Peanut & Rajgira Chikki (45pkts) Each-5rs\",\"brand\":\"Sampradaayam\",\"qty\":\"1 Jar\",\"price\":225},{\"id\":307,\"name\":\"Murmura laddu\",\"brand\":\"Sampradaayam\",\"qty\":\"70g\",\"price\":30},{\"id\":308,\"name\":\"Rajgira laddu\",\"brand\":\"Sampradaayam\",\"qty\":\"85g\",\"price\":35},{\"id\":309,\"name\":\"Jowar millet laddu\",\"brand\":\"Sampradaayam\",\"qty\":\"90g\",\"price\":40},{\"id\":310,\"name\":\"Fried gram laddu\",\"brand\":\"Sampradaayam\",\"qty\":\"200g\",\"price\":70},{\"id\":311,\"name\":\"Peanut laddu\",\"brand\":\"Sampradaayam\",\"qty\":\"200g\",\"price\":70},{\"id\":312,\"name\":\"Till laddu\",\"brand\":\"Sampradaayam\",\"qty\":\"200g\",\"price\":80},{\"id\":313,\"name\":\"Korragavvalu\",\"brand\":\"Sampradaayam\",\"qty\":\"100gms\",\"price\":50},{\"id\":314,\"name\":\"Date Bites\",\"brand\":\"Sampradaayam\",\"qty\":\"250g\",\"price\":149},{\"id\":315,\"name\":\"Dry Fruit Bites\",\"brand\":\"Sampradaayam\",\"qty\":\"200g\",\"price\":299},{\"id\":316,\"name\":\"Mandara Oil\",\"brand\":\"Dwibhashi\",\"qty\":\"100 ml\",\"price\":160},{\"id\":317,\"name\":\"Mandara Oil\",\"brand\":\"Dwibhashi\",\"qty\":\"200 ml\",\"price\":281},{\"id\":318,\"name\":\"Eucalyptus Oil\",\"brand\":\"Dwibhashi\",\"qty\":\"50 ml\",\"price\":210},{\"id\":319,\"name\":\"Clove Oil\",\"brand\":\"Dwibhashi\",\"qty\":\"3Ml\",\"price\":60},{\"id\":320,\"name\":\"Madiphala Juice\",\"brand\":\"Dwibhashi\",\"qty\":\"200Ml\",\"price\":150},{\"id\":321,\"name\":\"Madiphala Rasam\",\"brand\":\"Dwibhashi\",\"qty\":\"100Ml\",\"price\":80},{\"id\":322,\"name\":\"Omu Water\",\"brand\":\"Dwibhashi\",\"qty\":\"100gms\",\"price\":50},{\"id\":323,\"name\":\"Omu Water\",\"brand\":\"Dwibhashi\",\"qty\":\"200gms\",\"price\":90},{\"id\":324,\"name\":\"Omu Water\",\"brand\":\"Dwibhashi\",\"qty\":\"500gms\",\"price\":150},{\"id\":326,\"name\":\"Foot Cream\",\"brand\":\"Dwibhashi\",\"qty\":\"30 gms\",\"price\":85},{\"id\":327,\"name\":\"Wheat Grass Powder\",\"brand\":\"Dwibhashi\",\"qty\":\"100 gms\",\"price\":400},{\"id\":328,\"name\":\"BAJRA RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":75},{\"id\":329,\"name\":\"BARLEY WHOLE\",\"brand\":\"360 Super Foods\",\"qty\":\"1 Kg\",\"price\":120},{\"id\":330,\"name\":\"BARLEY WHOLE\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":70},{\"id\":331,\"name\":\"BARLY UPMA RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":73},{\"id\":332,\"name\":\"FOXTAIL UPMA RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":105},{\"id\":333,\"name\":\"FOXTAIL IDLY RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":105},{\"id\":334,\"name\":\"JOWAR DALIYA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":70},{\"id\":335,\"name\":\"JOWAR IDLY RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":70},{\"id\":336,\"name\":\"JOWAR UPMA RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":70},{\"id\":337,\"name\":\"MAKKAI RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"1 Kg\",\"price\":135},{\"id\":338,\"name\":\"MAKKAI RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":68},{\"id\":339,\"name\":\"MULTI MILLET IDLY RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":80},{\"id\":340,\"name\":\"MULTI MILLET UPMA RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":80},{\"id\":341,\"name\":\"RAGI FLOUR\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":57},{\"id\":342,\"name\":\"RAGI IDLY RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":73},{\"id\":343,\"name\":\"RAGI UPMA RAVA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":73},{\"id\":344,\"name\":\"RED WHEAT RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":110},{\"id\":345,\"name\":\"WHEAT RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"1 Kg\",\"price\":80},{\"id\":346,\"name\":\"YELLOW JOWAR DALIYA\",\"brand\":\"360 Super Foods\",\"qty\":\"400 gms\",\"price\":90},{\"id\":347,\"name\":\"YELLOW JOWAR RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"450 gms\",\"price\":90},{\"id\":348,\"name\":\"YELLOW JOWARUPMA RAWA\",\"brand\":\"360 Super Foods\",\"qty\":\"500G\",\"price\":75},{\"id\":349,\"name\":\"Cotton Wicks (Lingam) 365Nos\",\"brand\":\"Jaji Wicks\",\"qty\":\"1 Nos.\",\"price\":15},{\"id\":350,\"name\":\"Cotton Wicks (Pulla)\",\"brand\":\"Jaji Wicks\",\"qty\":\"1 Nos.\",\"price\":35},{\"id\":351,\"name\":\"Cotton Wicks (Flower)\",\"brand\":\"Jaji Wicks\",\"qty\":\"1 Nos.\",\"price\":35},{\"id\":352,\"name\":\"Cotton Wicks (1000nos)\",\"brand\":\"Jaji Wicks\",\"qty\":\"1 Nos.\",\"price\":35},{\"id\":353,\"name\":\"Pooja Vasthram\",\"brand\":\"Jaji Wicks\",\"qty\":\"1 Nos.\",\"price\":35},{\"id\":354,\"name\":\"JAJI BATH VEG LOOFA\",\"brand\":\"Jaji Wicks\",\"qty\":\"1 Nos.\",\"price\":125},{\"id\":355,\"name\":\"JAJI POOJA VASTHRAM\",\"brand\":\"Jaji Wicks\",\"qty\":\"1 Nos.\",\"price\":35},{\"id\":356,\"name\":\"Cheese Makhana\",\"brand\":\"Auraganic Foods\",\"qty\":\"70 gms\",\"price\":140},{\"id\":357,\"name\":\"Onion & Cream Makhana\",\"brand\":\"Auraganic Foods\",\"qty\":\"70 gms\",\"price\":140},{\"id\":358,\"name\":\"Pepper & Salt Makhana\",\"brand\":\"Auraganic Foods\",\"qty\":\"70 gms\",\"price\":140},{\"id\":359,\"name\":\"Tomato Makhana\",\"brand\":\"Auraganic Foods\",\"qty\":\"70 gms\",\"price\":140},{\"id\":360,\"name\":\"Himalaya Salt Makhana\",\"brand\":\"Auraganic Foods\",\"qty\":\"70 gms\",\"price\":140},{\"id\":361,\"name\":\"Peri Peri Makhana\",\"brand\":\"Auraganic Foods\",\"qty\":\"70 gms\",\"price\":140},{\"id\":362,\"name\":\"AUR INDIAN MAGIC MASALA MAKHANA\",\"brand\":\"Auraganic Foods\",\"qty\":\"70 gms\",\"price\":140},{\"id\":363,\"name\":\"AUR GARLIC CHEESE MAKHANA-65G\",\"brand\":\"Auraganic Foods\",\"qty\":\"70 gms\",\"price\":140},{\"id\":364,\"name\":\"Bajra Noodles\",\"brand\":\"Immunit\",\"qty\":\"175 gms\",\"price\":99},{\"id\":365,\"name\":\"Barnyard Noodles\",\"brand\":\"Immunit\",\"qty\":\"175 gms\",\"price\":99},{\"id\":366,\"name\":\"Browntop Noodles\",\"brand\":\"Immunit\",\"qty\":\"175 gms\",\"price\":99},{\"id\":367,\"name\":\"Emmer Wheat Noodles\",\"brand\":\"Immunit\",\"qty\":\"175 gms\",\"price\":99},{\"id\":369,\"name\":\"Jowar Noodles\",\"brand\":\"Immunit\",\"qty\":\"175 gms\",\"price\":99},{\"id\":370,\"name\":\"Kodo Noodles\",\"brand\":\"Immunit\",\"qty\":\"175 gms\",\"price\":99},{\"id\":371,\"name\":\"Little Noodles\",\"brand\":\"Immunit\",\"qty\":\"175 gms\",\"price\":99},{\"id\":372,\"name\":\"Ragi Noodles\",\"brand\":\"Immunit\",\"qty\":\"175 gms\",\"price\":99},{\"id\":373,\"name\":\"Roasted Chana Jor\",\"brand\":\"Immunit\",\"qty\":\"150 gms\",\"price\":85},{\"id\":374,\"name\":\"Roasted Moong Jor\",\"brand\":\"Immunit\",\"qty\":\"150 gms\",\"price\":95},{\"id\":375,\"name\":\"Roasted Navratan Mix\",\"brand\":\"Immunit\",\"qty\":\"100 gms\",\"price\":65},{\"id\":376,\"name\":\"Ragi Fryums\",\"brand\":\"Immunit\",\"qty\":\"150 gms\",\"price\":90},{\"id\":377,\"name\":\"Jowar Papad\",\"brand\":\"Immunit\",\"qty\":\"100 gms\",\"price\":95},{\"id\":378,\"name\":\"Ragi Papad\",\"brand\":\"Immunit\",\"qty\":\"100 gms\",\"price\":85},{\"id\":379,\"name\":\"Jowar Murmura\",\"brand\":\"Immunit\",\"qty\":\"200g\",\"price\":70},{\"id\":380,\"name\":\"Ragi Murmura\",\"brand\":\"Immunit\",\"qty\":\"200g\",\"price\":70},{\"id\":381,\"name\":\"ALOVERA JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":250},{\"id\":382,\"name\":\"AMLA JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":250},{\"id\":383,\"name\":\"ALOEVERA AMLA JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":250},{\"id\":384,\"name\":\"GILOY JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":300},{\"id\":385,\"name\":\"KARELA JAMUN JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"500 ml\",\"price\":200},{\"id\":386,\"name\":\"KARELA JAMUN JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":300},{\"id\":387,\"name\":\"NEEM JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"500 ml\",\"price\":200},{\"id\":388,\"name\":\"NEEM KARELA JAMUN JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"1ltr\",\"price\":350},{\"id\":389,\"name\":\"NEEM GILOY TULSI JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"500 ml\",\"price\":220},{\"id\":390,\"name\":\"PAPAYA JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"500 ml\",\"price\":250},{\"id\":391,\"name\":\"TRIPHALA JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"500 ml\",\"price\":200},{\"id\":392,\"name\":\"UDAR AMRIT\",\"brand\":\"Four Seasons\",\"qty\":\"500 ML\",\"price\":250},{\"id\":393,\"name\":\"UDAR AMRIT\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":400},{\"id\":394,\"name\":\"DIABETIC CARE JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":450},{\"id\":395,\"name\":\"NEEM KARELA JAMUN JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":350},{\"id\":396,\"name\":\"ORTHO CARE\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":400},{\"id\":397,\"name\":\"KIDNEY CARE\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":400},{\"id\":398,\"name\":\"WHEAT GRASS JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"500 ml\",\"price\":250},{\"id\":399,\"name\":\"LAUKI JUICE\",\"brand\":\"Four Seasons\",\"qty\":\"500 ml\",\"price\":150},{\"id\":400,\"name\":\"PATHARCHUR\",\"brand\":\"Four Seasons\",\"qty\":\"500ml\",\"price\":250},{\"id\":401,\"name\":\"CHOLESTEROL CARE-1LTR\",\"brand\":\"Four Seasons\",\"qty\":\"1 Ltr\",\"price\":450},{\"id\":402,\"name\":\"KARELA POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":80},{\"id\":403,\"name\":\"MULETHI (LICORICE)\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":100},{\"id\":404,\"name\":\"GINGER POWDER (Sonti Powder)\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":80},{\"id\":405,\"name\":\"NEEM POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":80},{\"id\":406,\"name\":\"TULSI POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":80},{\"id\":407,\"name\":\"WHEAT GRASS POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":320},{\"id\":408,\"name\":\"MORINGA POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":150},{\"id\":409,\"name\":\"DALCHINI POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":120},{\"id\":410,\"name\":\"JAMUN POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":80},{\"id\":411,\"name\":\"INDIGO POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":112},{\"id\":412,\"name\":\"SANDALWOOD POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":80},{\"id\":413,\"name\":\"REETHA POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":60},{\"id\":414,\"name\":\"SHIKAKAI POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":60},{\"id\":415,\"name\":\"AMLA POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":80},{\"id\":416,\"name\":\"AMLA REETHA SHIKAKAI POWDER\",\"brand\":\"Four Seasons\",\"qty\":\"100 gms\",\"price\":60},{\"id\":418,\"name\":\"GILOY TABLETS\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":150},{\"id\":419,\"name\":\"HADJOD TABLET\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":180},{\"id\":420,\"name\":\"SHATAVARI TABLET\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":170},{\"id\":421,\"name\":\"NEEM TABLET\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":170},{\"id\":422,\"name\":\"SPIRULINA CAPSULE\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":235},{\"id\":423,\"name\":\"FLAXSEED OIL CAPSULE\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":328},{\"id\":424,\"name\":\"SHILAJIT CAPSULE\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":188},{\"id\":425,\"name\":\"ARJUNA TABLET\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":180},{\"id\":426,\"name\":\"BRAHMI TABLET\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":170},{\"id\":427,\"name\":\"ASWAGANDA TABLET\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":170},{\"id\":428,\"name\":\"TRIFALA TABLET\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":170},{\"id\":429,\"name\":\"AMLA TABLET\",\"brand\":\"Four Seasons\",\"qty\":\"60 Tablets\",\"price\":170},{\"id\":430,\"name\":\"DIABLISS JAGGERY POW-750G\",\"brand\":\"Four Seasons\",\"qty\":\"750G\",\"price\":225},{\"id\":431,\"name\":\"Alum Stone (Fitkari)\",\"brand\":\"Jain's\",\"qty\":\"500 gms\",\"price\":100},{\"id\":432,\"name\":\"Babul Phalli Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":80},{\"id\":433,\"name\":\"Beetroot Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":110},{\"id\":434,\"name\":\"Curry Leaf Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":90},{\"id\":435,\"name\":\"Carrot Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":150},{\"id\":436,\"name\":\"Dalchani Powder\",\"brand\":\"Jain's\",\"qty\":\"50 gms\",\"price\":90},{\"id\":437,\"name\":\"Dora Mishri\",\"brand\":\"Jain's\",\"qty\":\"500 gms\",\"price\":100},{\"id\":438,\"name\":\"Gokhru Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":120},{\"id\":439,\"name\":\"Jackfruit Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":200},{\"id\":440,\"name\":\"Moringa Leaf Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":130},{\"id\":441,\"name\":\"Mulethi Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":100},{\"id\":442,\"name\":\"Neeli (Indigo Leaf) Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":130},{\"id\":443,\"name\":\"Neem Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":90},{\"id\":444,\"name\":\"Punarnava Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":120},{\"id\":445,\"name\":\"Satawari Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":170},{\"id\":446,\"name\":\"Shankhpushpi Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":120},{\"id\":447,\"name\":\"Sounth Powder (Ginger Powder)\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":150},{\"id\":448,\"name\":\"Trikatu Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":250},{\"id\":449,\"name\":\"Tulsi Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":130},{\"id\":450,\"name\":\"Wheatgrass Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":210},{\"id\":451,\"name\":\"Hibiscus Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":120},{\"id\":452,\"name\":\"Mandara Leaf Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":80},{\"id\":453,\"name\":\"Methi Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":80},{\"id\":454,\"name\":\"Pipali powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":180},{\"id\":455,\"name\":\"Pudina Leaf Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":100},{\"id\":456,\"name\":\"Reeta Powder\",\"brand\":\"Jain's\",\"qty\":\"100 gms\",\"price\":60},{\"id\":457,\"name\":\"JASMINE CONE\",\"brand\":\"Mangalam\",\"qty\":\"60 gms\",\"price\":199},{\"id\":458,\"name\":\"MAN LAVENDER CONE\",\"brand\":\"Mangalam\",\"qty\":\"60 gms\",\"price\":199},{\"id\":459,\"name\":\"MAN MOGRA CONE\",\"brand\":\"Mangalam\",\"qty\":\"60 gms\",\"price\":199},{\"id\":460,\"name\":\"MAN ORIGINAL CONE\",\"brand\":\"Mangalam\",\"qty\":\"60 gms\",\"price\":199},{\"id\":461,\"name\":\"MAN ROSE CONE\",\"brand\":\"Mangalam\",\"qty\":\"60 gms\",\"price\":199},{\"id\":463,\"name\":\"MAN Bhimsen Jar\",\"brand\":\"Mangalam\",\"qty\":\"100 gms\",\"price\":280},{\"id\":464,\"name\":\"Millet Upma Mix\",\"brand\":\"Haritha Herbals\",\"qty\":\"250 gms\",\"price\":160},{\"id\":465,\"name\":\"Millet Dosa Mix\",\"brand\":\"Haritha Herbals\",\"qty\":\"900 gms\",\"price\":160},{\"id\":466,\"name\":\"Millet Khichdi\",\"brand\":\"Haritha Herbals\",\"qty\":\"250 gms\",\"price\":160},{\"id\":467,\"name\":\"Sprouted Ragi Malt\",\"brand\":\"Haritha Herbals\",\"qty\":\"200 gms\",\"price\":199},{\"id\":468,\"name\":\"Sprouted Ragi Dosa Mix\",\"brand\":\"Haritha Herbals\",\"qty\":\"300 gms\",\"price\":160},{\"id\":469,\"name\":\"Jeera Pepper Rasam Mix\",\"brand\":\"Haritha Herbals\",\"qty\":\"100 gms\",\"price\":105},{\"id\":470,\"name\":\"Six Spice Mix\",\"brand\":\"Haritha Herbals\",\"qty\":\"100 gms\",\"price\":105},{\"id\":471,\"name\":\"Curry Leaf Spice Powder\",\"brand\":\"Haritha Herbals\",\"qty\":\"100 gms\",\"price\":105},{\"id\":472,\"name\":\"Turmeric\",\"brand\":\"Haritha Herbals\",\"qty\":\"250 gms\",\"price\":90},{\"id\":473,\"name\":\"Turmeric\",\"brand\":\"Haritha Herbals\",\"qty\":\"100 gms\",\"price\":45},{\"id\":474,\"name\":\"Jowar Roti Mix\",\"brand\":\"Haritha Herbals\",\"qty\":\"500gms\",\"price\":85},{\"id\":475,\"name\":\"Millet Idli Rawa\",\"brand\":\"Haritha Herbals\",\"qty\":\"500gms\",\"price\":160},{\"id\":476,\"name\":\"HAR JOWAR SOUP MIX\",\"brand\":\"Haritha Herbals\",\"qty\":\"100g\",\"price\":95},{\"id\":477,\"name\":\"Sona Masuri Raw Rice 12 Months\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":125},{\"id\":478,\"name\":\"Puffed Rice\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":112},{\"id\":479,\"name\":\"White Poha\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":79},{\"id\":480,\"name\":\"Jaggery Powder\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":88},{\"id\":481,\"name\":\"Khandsari Sugar\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":149},{\"id\":482,\"name\":\"Khandsari Sugar\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":80},{\"id\":483,\"name\":\"Safe Wild Forest Honey\",\"brand\":\"Safe Harvest\",\"qty\":\"250g\",\"price\":255},{\"id\":484,\"name\":\"Sona Masuri Unpolished Brown Rice\",\"brand\":\"Safe Harvest\",\"qty\":\"1kg\",\"price\":125},{\"id\":485,\"name\":\"Sona Masuri Unpolished Brown Rice\",\"brand\":\"Safe Harvest\",\"qty\":\"5 kg\",\"price\":590},{\"id\":486,\"name\":\"Bengal Gram\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":199},{\"id\":487,\"name\":\"Bengal Gram\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":105},{\"id\":488,\"name\":\"Chana Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":179},{\"id\":489,\"name\":\"Chana Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":89},{\"id\":490,\"name\":\"Roasted Chana Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":147},{\"id\":491,\"name\":\"Groundnut\",\"brand\":\"Safe Harvest\",\"qty\":\"1kg\",\"price\":325},{\"id\":492,\"name\":\"Groundnut\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":169},{\"id\":493,\"name\":\"Kabuli Chana (Big Size)\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":325},{\"id\":494,\"name\":\"Kabuli Chana (Big Size)\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":180},{\"id\":495,\"name\":\"Masoor Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":235},{\"id\":496,\"name\":\"Masoor Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":119},{\"id\":497,\"name\":\"Moth Bean\",\"brand\":\"Safe Harvest\",\"qty\":\"200g\",\"price\":45},{\"id\":498,\"name\":\"Black masoor whole\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":120},{\"id\":499,\"name\":\"Moong Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":270},{\"id\":500,\"name\":\"Moong Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":140},{\"id\":501,\"name\":\"Mung Split\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":140},{\"id\":502,\"name\":\"Mung Whole\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":239},{\"id\":503,\"name\":\"Mung Whole\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":122},{\"id\":504,\"name\":\"Rajma Chitra\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":143},{\"id\":505,\"name\":\"Rajma Kashmiri\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":143},{\"id\":506,\"name\":\"Red Lobiya\",\"brand\":\"Safe Harvest\",\"qty\":\"200g\",\"price\":50},{\"id\":507,\"name\":\"Red Lobiya\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":115},{\"id\":508,\"name\":\"Tur Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":340},{\"id\":510,\"name\":\"Urad Black Whole\",\"brand\":\"Safe Harvest\",\"qty\":\"1kg\",\"price\":250},{\"id\":511,\"name\":\"Urad Black Whole\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":131},{\"id\":512,\"name\":\"Urad Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"1kg\",\"price\":295},{\"id\":513,\"name\":\"Urad Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":160},{\"id\":514,\"name\":\"Urad Gota\",\"brand\":\"Safe Harvest\",\"qty\":\"1kg\",\"price\":295},{\"id\":515,\"name\":\"Urad Gota\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":155},{\"id\":516,\"name\":\"Urad Black Split\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":265},{\"id\":517,\"name\":\"Urad Black Split\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":140},{\"id\":518,\"name\":\"Pancharatna Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"1 kg\",\"price\":242},{\"id\":519,\"name\":\"Pancharatna Dal\",\"brand\":\"Safe Harvest\",\"qty\":\"500g\",\"price\":128},{\"id\":520,\"name\":\"Black Pepper\",\"brand\":\"Safe Harvest\",\"qty\":\"100g\",\"price\":210},{\"id\":521,\"name\":\"Coriander Seeds\",\"brand\":\"Safe Harvest\",\"qty\":\"200g\",\"price\":95},{\"id\":522,\"name\":\"Pesticide-Free Bay Leaf\",\"brand\":\"Safe Harvest\",\"qty\":\"30g\",\"price\":35},{\"id\":523,\"name\":\"Pesticide-Free Fennel\",\"brand\":\"Safe Harvest\",\"qty\":\"100g\",\"price\":110},{\"id\":524,\"name\":\"Pesticide-Free White Sesame\",\"brand\":\"Safe Harvest\",\"qty\":\"200g\",\"price\":135},{\"id\":525,\"name\":\"Jeera\",\"brand\":\"Safe Harvest\",\"qty\":\"100g\",\"price\":120},{\"id\":526,\"name\":\"Jeera\",\"brand\":\"Safe Harvest\",\"qty\":\"200g\",\"price\":240},{\"id\":527,\"name\":\"Mustard (big)\",\"brand\":\"Safe Harvest\",\"qty\":\"100g\",\"price\":45},{\"id\":528,\"name\":\"Mustard (small)\",\"brand\":\"Safe Harvest\",\"qty\":\"200g\",\"price\":69},{\"id\":529,\"name\":\"Pesticide-Free Cloves\",\"brand\":\"Safe Harvest\",\"qty\":\"30g\",\"price\":95},{\"id\":530,\"name\":\"Pesticide-Free Cloves\",\"brand\":\"Safe Harvest\",\"qty\":\"50g\",\"price\":185},{\"id\":531,\"name\":\"Pesticide-Free Ajwain\",\"brand\":\"Safe Harvest\",\"qty\":\"100g\",\"price\":90},{\"id\":532,\"name\":\"Pesticide-Free Fenugreek\",\"brand\":\"Safe Harvest\",\"qty\":\"200g\",\"price\":75},{\"id\":533,\"name\":\"Pesticide-Free Black Cardamom\",\"brand\":\"Safe Harvest\",\"qty\":\"30g\",\"price\":156},{\"id\":534,\"name\":\"Red Chilli Long (Teja)\",\"brand\":\"Safe Harvest\",\"qty\":\"200g\",\"price\":189},{\"id\":535,\"name\":\"Red Chilli Long\",\"brand\":\"Safe Harvest\",\"qty\":\"200g\",\"price\":160},{\"id\":536,\"name\":\"Mosquito Coil Small\",\"brand\":\"Gou Ganga\",\"qty\":\"10 Coils\",\"price\":40},{\"id\":537,\"name\":\"Compost\",\"brand\":\"Gou Ganga\",\"qty\":\"1 Kg\",\"price\":30},{\"id\":538,\"name\":\"Dant Manjan\",\"brand\":\"Gou Ganga\",\"qty\":\"50 gms\",\"price\":70},{\"id\":539,\"name\":\"Floor Cleaner\",\"brand\":\"Gou Ganga\",\"qty\":\"1 Ltr\",\"price\":110},{\"id\":540,\"name\":\"Floor Cleaner\",\"brand\":\"Gou Ganga\",\"qty\":\"5 Ltr\",\"price\":380},{\"id\":541,\"name\":\"Goudhooli Mosquito Agarbatti\",\"brand\":\"Gou Ganga\",\"qty\":\"10 Nos\",\"price\":15},{\"id\":542,\"name\":\"Neem Tulsi Soap\",\"brand\":\"Gou Ganga\",\"qty\":\"100 gms\",\"price\":70},{\"id\":543,\"name\":\"Nivedana Balm\",\"brand\":\"Gou Ganga\",\"qty\":\"10 gms\",\"price\":50},{\"id\":544,\"name\":\"Sucharana Balm\",\"brand\":\"Gou Ganga\",\"qty\":\"10 gms\",\"price\":35},{\"id\":545,\"name\":\"Surbhi sambrani stick\",\"brand\":\"Gou Ganga\",\"qty\":\"20 Nos\",\"price\":35},{\"id\":546,\"name\":\"Surabhi Dhoop\",\"brand\":\"Gou Ganga\",\"qty\":\"1 Pack\",\"price\":20},{\"id\":547,\"name\":\"Tulsi Ark\",\"brand\":\"Gou Ganga\",\"qty\":\"500 ml\",\"price\":120},{\"id\":548,\"name\":\"Tulsi Ark\",\"brand\":\"Gou Ganga\",\"qty\":\"200 ml\",\"price\":55},{\"id\":549,\"name\":\"Rose Water\",\"brand\":\"Gou Ganga\",\"qty\":\"100 ml\",\"price\":30},{\"id\":550,\"name\":\"Kasturi Manjal Soap-75g\",\"brand\":\"Gou Ganga\",\"qty\":\"75g\",\"price\":60},{\"id\":551,\"name\":\"Kayakalpam Soap-75g\",\"brand\":\"Gou Ganga\",\"qty\":\"75g\",\"price\":60},{\"id\":552,\"name\":\"Rose Water Mist Spray-100ml\",\"brand\":\"Gou Ganga\",\"qty\":\"100ml\",\"price\":50},{\"id\":553,\"name\":\"GOU MOSQUITO VAPOURISER\",\"brand\":\"Gou Ganga\",\"qty\":\"35ml\",\"price\":80},{\"id\":554,\"name\":\"GOU MOSQUITO COMBO\",\"brand\":\"Gou Ganga\",\"qty\":\"35ml\",\"price\":120},{\"id\":555,\"name\":\"Prarthana Dhoop\",\"brand\":\"Gou Ganga\",\"qty\":\"20nos\",\"price\":35},{\"id\":556,\"name\":\"GOU NIRMALAGANGA\",\"brand\":\"Gou Ganga\",\"qty\":\"70g\",\"price\":40},{\"id\":557,\"name\":\"Dentone Tooth Powder\",\"brand\":\"Gou Ganga\",\"qty\":\"100 gms\",\"price\":100},{\"id\":558,\"name\":\"Kumkumadi Lepam\",\"brand\":\"Gou Ganga\",\"qty\":\"25 gms\",\"price\":205},{\"id\":559,\"name\":\"Brahmi Power Memory Booster\",\"brand\":\"Gou Ganga\",\"qty\":\"1 kg\",\"price\":850},{\"id\":560,\"name\":\"Brahmi Power Memory Booster\",\"brand\":\"Gou Ganga\",\"qty\":\"500 gms\",\"price\":450},{\"id\":561,\"name\":\"Brahmi Power Memory Booster\",\"brand\":\"Gou Ganga\",\"qty\":\"200 gms\",\"price\":200},{\"id\":562,\"name\":\"Ashwagandha Tablets\",\"brand\":\"Gou Ganga\",\"qty\":\"60 N\",\"price\":200},{\"id\":563,\"name\":\"Tulasi Tablets\",\"brand\":\"Gou Ganga\",\"qty\":\"60 N\",\"price\":150},{\"id\":564,\"name\":\"Giloy Tablets\",\"brand\":\"Gou Ganga\",\"qty\":\"60 N\",\"price\":150},{\"id\":565,\"name\":\"Kanthil (21 bottles*5gms)\",\"brand\":\"Gou Ganga\",\"qty\":\"1 box\",\"price\":72},{\"id\":566,\"name\":\"Glory Face Pack\",\"brand\":\"Gou Ganga\",\"qty\":\"30 gms\",\"price\":71},{\"id\":567,\"name\":\"Kumkumadi Thailam\",\"brand\":\"Gou Ganga\",\"qty\":\"30 ml\",\"price\":650},{\"id\":568,\"name\":\"Maha Bhringraj Oil\",\"brand\":\"Gou Ganga\",\"qty\":\"100 ml\",\"price\":190},{\"id\":569,\"name\":\"Maha Bhringraj Oil\",\"brand\":\"Gou Ganga\",\"qty\":\"200 ml\",\"price\":390},{\"id\":570,\"name\":\"Manasa Mitra Vatakam\",\"brand\":\"Gou Ganga\",\"qty\":\"60 N\",\"price\":260},{\"id\":571,\"name\":\"Shatavari Kalpa\",\"brand\":\"Gou Ganga\",\"qty\":\"250 gms\",\"price\":265},{\"id\":572,\"name\":\"Shatawari Extract Tablets\",\"brand\":\"Gou Ganga\",\"qty\":\"60 N\",\"price\":150},{\"id\":573,\"name\":\"Triphala Tablets\",\"brand\":\"Gou Ganga\",\"qty\":\"60 N\",\"price\":135},{\"id\":574,\"name\":\"GULKAND\",\"brand\":\"Gou Ganga\",\"qty\":\"1KG\",\"price\":670},{\"id\":575,\"name\":\"GULKAND\",\"brand\":\"Gou Ganga\",\"qty\":\"400G\",\"price\":315},{\"id\":578,\"name\":\"Aloe Vera Gel\",\"brand\":\"Banjara's\",\"qty\":\"100gms\",\"price\":100},{\"id\":579,\"name\":\"Skin Care Powder Orange Peel\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":80},{\"id\":580,\"name\":\"Skin Care Powder Kasturi Turmeric\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":100},{\"id\":581,\"name\":\"Natural Henna\",\"brand\":\"Banjara's\",\"qty\":\"50 gms\",\"price\":30},{\"id\":582,\"name\":\"Natural Henna\",\"brand\":\"Banjara's\",\"qty\":\"100g\",\"price\":60},{\"id\":583,\"name\":\"Rose Water\",\"brand\":\"Banjara's\",\"qty\":\"60 ml\",\"price\":30},{\"id\":584,\"name\":\"Rose Water\",\"brand\":\"Banjara's\",\"qty\":\"1 ltr\",\"price\":160},{\"id\":585,\"name\":\"Rose Water\",\"brand\":\"Banjara's\",\"qty\":\"120 ml\",\"price\":52},{\"id\":586,\"name\":\"Hibiscus Hair Care Powder\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":130},{\"id\":587,\"name\":\"Shikakai Hair Care Powder\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":80},{\"id\":588,\"name\":\"Amla Hair Care Powder\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":80},{\"id\":589,\"name\":\"Bhringraj Hair Care Powder\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":80},{\"id\":590,\"name\":\"Methi Hair Care Powder\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":80},{\"id\":591,\"name\":\"Brahmi Hair Care Powder\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":60},{\"id\":592,\"name\":\"Alovera Saffron Gel\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":120},{\"id\":593,\"name\":\"Alovera Cucumber Gel\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":120},{\"id\":594,\"name\":\"Sandal Face Powder\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":50},{\"id\":595,\"name\":\"Orange + MM Face Powder\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":60},{\"id\":596,\"name\":\"Multani Face Powder\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":50},{\"id\":597,\"name\":\"BAN MM+ORANGE FACE PACK\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":149},{\"id\":598,\"name\":\"BAN MM+PAPAYA FACE PACK-100G\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":149},{\"id\":599,\"name\":\"BAN MM+SANDAL FACEPACK-100G\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":149},{\"id\":600,\"name\":\"BAN MULTANI MITTI FACE PACK-100G\",\"brand\":\"Banjara's\",\"qty\":\"100 gms\",\"price\":149},{\"id\":601,\"name\":\"ALMONDS DAILY-250G\",\"brand\":\"Srilola\",\"qty\":\"250G\",\"price\":319},{\"id\":602,\"name\":\"CORIANDER-100GM\",\"brand\":\"Srilola\",\"qty\":\"100G\",\"price\":38},{\"id\":603,\"name\":\"DESICCATED COCONUT POWDER-250G\",\"brand\":\"Srilola\",\"qty\":\"250G\",\"price\":180},{\"id\":605,\"name\":\"GREEN CARDAMOM-10G\",\"brand\":\"Srilola\",\"qty\":\"10G\",\"price\":65},{\"id\":606,\"name\":\"JEERA-100G\",\"brand\":\"Srilola\",\"qty\":\"100G\",\"price\":65},{\"id\":607,\"name\":\"KISHMISH-100G\",\"brand\":\"Srilola\",\"qty\":\"100G\",\"price\":72},{\"id\":608,\"name\":\"MUSTARD BIG-100G\",\"brand\":\"Srilola\",\"qty\":\"100G\",\"price\":25},{\"id\":609,\"name\":\"MUSTARD SMALL-100G\",\"brand\":\"Srilola\",\"qty\":\"100G\",\"price\":29},{\"id\":610,\"name\":\"PHOOL MAKHANA-50G\",\"brand\":\"Srilola\",\"qty\":\"50G\",\"price\":125},{\"id\":611,\"name\":\"POPPY SEEDS-50G\",\"brand\":\"Srilola\",\"qty\":\"50G\",\"price\":128},{\"id\":612,\"name\":\"RED CHILLI WHOLE-100G\",\"brand\":\"Srilola\",\"qty\":\"100G\",\"price\":72},{\"id\":613,\"name\":\"SALTED PISTA-100G\",\"brand\":\"Srilola\",\"qty\":\"100G\",\"price\":176},{\"id\":614,\"name\":\"SHAJEERA-10G\",\"brand\":\"Srilola\",\"qty\":\"10G\",\"price\":26},{\"id\":615,\"name\":\"TURMERIC POWDER-250G (LAKADONG)\",\"brand\":\"Srilola\",\"qty\":\"250G\",\"price\":300},{\"id\":616,\"name\":\"Kashmiri Chili 200G\",\"brand\":\"Srilola\",\"qty\":\"200G\",\"price\":158},{\"id\":617,\"name\":\"Ajwain 100gms\",\"brand\":\"Srilola\",\"qty\":\"100G\",\"price\":62},{\"id\":618,\"name\":\"TER BASMATI BROWN RICE\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":340},{\"id\":619,\"name\":\"TER BASMATI WHITE RICE\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":330},{\"id\":620,\"name\":\"TER BLACK RICE - 1KG\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":449},{\"id\":621,\"name\":\"TER SM BROWN RICE\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":150},{\"id\":622,\"name\":\"TER BLACK PEPPER\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":260},{\"id\":623,\"name\":\"TER CHANA DAL\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":170},{\"id\":624,\"name\":\"TER CHILLI POW\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":125},{\"id\":625,\"name\":\"TER CINNAMON-50G\",\"brand\":\"Terra Green\",\"qty\":\"50G\",\"price\":150},{\"id\":626,\"name\":\"TER CLOVES-50G\",\"brand\":\"Terra Green\",\"qty\":\"50G\",\"price\":210},{\"id\":627,\"name\":\"TER CORIANDER WHOLE\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":99},{\"id\":628,\"name\":\"TER CORIANDER POW\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":125},{\"id\":629,\"name\":\"TER Cow Pea Red\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":199},{\"id\":630,\"name\":\"TER CUMIN\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":130},{\"id\":631,\"name\":\"TER FENUGREEK\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":59},{\"id\":632,\"name\":\"TER GRN MOONG\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":199},{\"id\":633,\"name\":\"TER SM HANDPOUNDED RICE\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":150},{\"id\":634,\"name\":\"TER JAGGERY POW\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":99},{\"id\":635,\"name\":\"TER JAGGERY WH\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":99},{\"id\":636,\"name\":\"TER KABULI CHANA\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":220},{\"id\":637,\"name\":\"TER KISMIS\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":119},{\"id\":638,\"name\":\"TER MASOOR DAL\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":160},{\"id\":639,\"name\":\"TER MOONG DAL\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":180},{\"id\":640,\"name\":\"TER MOONG DAL\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":310},{\"id\":641,\"name\":\"TER MUSTARD\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":69},{\"id\":642,\"name\":\"TER POHA\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":119},{\"id\":643,\"name\":\"TER RAW PEANUTS\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":199},{\"id\":644,\"name\":\"TER RAW PEANUTS\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":370},{\"id\":645,\"name\":\"TER RED CHILLY WHOLE\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":119},{\"id\":646,\"name\":\"TER RED LOBIYA\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":199},{\"id\":647,\"name\":\"TER RED POHA\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":119},{\"id\":648,\"name\":\"TER RED RAJMA\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":220},{\"id\":649,\"name\":\"TER SM BROWN RICE (Pack 2)\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":150},{\"id\":650,\"name\":\"TER SM HANDPOUNDED RICE (Pack 2)\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":150},{\"id\":651,\"name\":\"TER SM HP RICE-5KG\",\"brand\":\"Terra Green\",\"qty\":\"5KG\",\"price\":699},{\"id\":652,\"name\":\"TER SM WHITE RICE-5KG\",\"brand\":\"Terra Green\",\"qty\":\"5KG\",\"price\":699},{\"id\":653,\"name\":\"TER SM BROWN RICE 5KG\",\"brand\":\"Terra Green\",\"qty\":\"5KG\",\"price\":699},{\"id\":654,\"name\":\"TER TUR DAL\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":369},{\"id\":655,\"name\":\"TER TUR DAL\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":190},{\"id\":656,\"name\":\"TER TURMERIC POW\",\"brand\":\"Terra Green\",\"qty\":\"100G\",\"price\":75},{\"id\":657,\"name\":\"TER Urad Dal Black Split\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":199},{\"id\":658,\"name\":\"TER URAD DAL SPLIT\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":255},{\"id\":660,\"name\":\"TER URAD DAL WH\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":180},{\"id\":661,\"name\":\"TER Urad Dal Whole Black\",\"brand\":\"Terra Green\",\"qty\":\"500G\",\"price\":199},{\"id\":662,\"name\":\"TER URAD WHOLE\",\"brand\":\"Terra Green\",\"qty\":\"1KG\",\"price\":320},{\"id\":663,\"name\":\"PUR BROWN BASMATI\",\"brand\":\"Pure&Sure\",\"qty\":\"1KG\",\"price\":280},{\"id\":664,\"name\":\"PUR BASMATHI WHITE\",\"brand\":\"Pure&Sure\",\"qty\":\"1KG\",\"price\":300},{\"id\":665,\"name\":\"PUR BENGAL GRAM\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":120},{\"id\":666,\"name\":\"PUR BISIBELE BATH MASALA\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":90},{\"id\":667,\"name\":\"PUR BLACK PEPPER\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":199},{\"id\":668,\"name\":\"PUR BLACK PEPPER POW\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":199},{\"id\":669,\"name\":\"PUR BLK URAD SPLIT\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":170},{\"id\":670,\"name\":\"PUR BROWN BASMATI (Organic)\",\"brand\":\"Pure&Sure\",\"qty\":\"1KG\",\"price\":280},{\"id\":671,\"name\":\"PUR BROWN RICE\",\"brand\":\"Pure&Sure\",\"qty\":\"1KG\",\"price\":145},{\"id\":672,\"name\":\"PUR BROWN RICE\",\"brand\":\"Pure&Sure\",\"qty\":\"5KG\",\"price\":620},{\"id\":673,\"name\":\"PUR BYADGI CHILLI WHOLE\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":170},{\"id\":674,\"name\":\"PUR CARDAMOM WHOLE\",\"brand\":\"Pure&Sure\",\"qty\":\"50G\",\"price\":400},{\"id\":675,\"name\":\"PUR CASTOR OIL\",\"brand\":\"Pure&Sure\",\"qty\":\"500ML\",\"price\":260},{\"id\":676,\"name\":\"PUR CASTOR OIL\",\"brand\":\"Pure&Sure\",\"qty\":\"250ML\",\"price\":160},{\"id\":677,\"name\":\"PUR CHANA MASALA\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":130},{\"id\":678,\"name\":\"PUR CHANNA DAL\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":120},{\"id\":679,\"name\":\"PUR CHILLY POWDER\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":210},{\"id\":680,\"name\":\"PUR CHILLY WHOLE\",\"brand\":\"Pure&Sure\",\"qty\":\"200G\",\"price\":380},{\"id\":681,\"name\":\"PUR CHOLEY MASALA\",\"brand\":\"Pure&Sure\",\"qty\":\"200G\",\"price\":100},{\"id\":682,\"name\":\"PUR CINNAMON BARK\",\"brand\":\"Pure&Sure\",\"qty\":\"50G\",\"price\":65},{\"id\":683,\"name\":\"PUR CINNAMON POWDER\",\"brand\":\"Pure&Sure\",\"qty\":\"50G\",\"price\":100},{\"id\":684,\"name\":\"PUR COCONUT OIL\",\"brand\":\"Pure&Sure\",\"qty\":\"250ML\",\"price\":220},{\"id\":685,\"name\":\"PUR COCONUT OIL\",\"brand\":\"Pure&Sure\",\"qty\":\"500ML\",\"price\":690},{\"id\":686,\"name\":\"PUR COCONUT SUGAR\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":380},{\"id\":687,\"name\":\"PUR CORIANDER POWDER\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":70},{\"id\":688,\"name\":\"PUR CUMIN POWDER\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":190},{\"id\":689,\"name\":\"PUR CUMIN WHOLE\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":180},{\"id\":690,\"name\":\"PUR DESICCATED COCO\",\"brand\":\"Pure&Sure\",\"qty\":\"250G\",\"price\":250},{\"id\":691,\"name\":\"PUR FENNEL SEEDS\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":120},{\"id\":692,\"name\":\"PUR FLAXSEEDS\",\"brand\":\"Pure&Sure\",\"qty\":\"150G\",\"price\":55},{\"id\":693,\"name\":\"PUR GARAM MASALA\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":150},{\"id\":694,\"name\":\"PUR GREEN MOONG SP\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":160},{\"id\":695,\"name\":\"PUR GREEN MOONG WH\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":145},{\"id\":696,\"name\":\"Pur Green Peas Dried\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":200},{\"id\":697,\"name\":\"PUR GROUNDNUT\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":185},{\"id\":698,\"name\":\"PUR GUNTUR CHILLI WHOLE\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":99},{\"id\":699,\"name\":\"PUR HONEY\",\"brand\":\"Pure&Sure\",\"qty\":\"250G\",\"price\":185},{\"id\":700,\"name\":\"PUR KABULI CHANNA\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":200},{\"id\":701,\"name\":\"PUR KIDNEY BEANS\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":210},{\"id\":702,\"name\":\"PUR MASOOR DAL\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":145},{\"id\":703,\"name\":\"PUR MOONG DAL\",\"brand\":\"Pure&Sure\",\"qty\":\"1KG\",\"price\":285},{\"id\":704,\"name\":\"PUR MOONG DAL\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":150},{\"id\":705,\"name\":\"PUR MORINGA POWDER\",\"brand\":\"Pure&Sure\",\"qty\":\"150G\",\"price\":155},{\"id\":706,\"name\":\"PUR MUSTARD OIL\",\"brand\":\"Pure&Sure\",\"qty\":\"1LTR\",\"price\":460},{\"id\":707,\"name\":\"PUR MUSTARD OIL\",\"brand\":\"Pure&Sure\",\"qty\":\"500ML\",\"price\":253},{\"id\":708,\"name\":\"PUR PALM SUGAR\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":395},{\"id\":709,\"name\":\"PUR PANCHARATNA DAL\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":170},{\"id\":710,\"name\":\"PUR PAVBHAJI MASALA\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":130},{\"id\":711,\"name\":\"PUR PULAV MASALA\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":120},{\"id\":712,\"name\":\"PUR RASAM POW\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":130},{\"id\":713,\"name\":\"PUR RAW JACKFRUIT FLOUR\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":290},{\"id\":715,\"name\":\"PUR RED RICE\",\"brand\":\"Pure&Sure\",\"qty\":\"1 KG\",\"price\":189},{\"id\":716,\"name\":\"PUR ROASTED CHANA\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":155},{\"id\":717,\"name\":\"PUR SAFFRON\",\"brand\":\"Pure&Sure\",\"qty\":\"0.5G\",\"price\":275},{\"id\":718,\"name\":\"PUR SAMBAR POW\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":130},{\"id\":719,\"name\":\"PUR SEMI POLISH RICE\",\"brand\":\"Pure&Sure\",\"qty\":\"5KG\",\"price\":610},{\"id\":720,\"name\":\"PUR SEMI POL RICE\",\"brand\":\"Pure&Sure\",\"qty\":\"1KG\",\"price\":135},{\"id\":721,\"name\":\"PUR SESAME OIL\",\"brand\":\"Pure&Sure\",\"qty\":\"1LTR\",\"price\":650},{\"id\":722,\"name\":\"PUR SESAME OIL\",\"brand\":\"Pure&Sure\",\"qty\":\"500ML\",\"price\":357},{\"id\":723,\"name\":\"PUR TOOR DAL\",\"brand\":\"Pure&Sure\",\"qty\":\"1KG\",\"price\":345},{\"id\":724,\"name\":\"PUR TOOR DAL\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":180},{\"id\":725,\"name\":\"PUR TURMERIC POWDER\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":50},{\"id\":726,\"name\":\"PUR URAD DAL BLACK WH\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":175},{\"id\":727,\"name\":\"PUR URAD DAL SPLIT\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":175},{\"id\":728,\"name\":\"PUR URAD DAL WHOLE\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":175},{\"id\":729,\"name\":\"PUR VANGI POW\",\"brand\":\"Pure&Sure\",\"qty\":\"100G\",\"price\":110},{\"id\":730,\"name\":\"PUR BASMATHI WHITE (Organic)\",\"brand\":\"Pure&Sure\",\"qty\":\"1KG\",\"price\":300},{\"id\":731,\"name\":\"PUR WHITE BEATEN RICE\",\"brand\":\"Pure&Sure\",\"qty\":\"500G\",\"price\":90},{\"id\":732,\"name\":\"PUR WHITE RICE\",\"brand\":\"Pure&Sure\",\"qty\":\"1KG\",\"price\":125},{\"id\":733,\"name\":\"PUR WHITE RICE\",\"brand\":\"Pure&Sure\",\"qty\":\"5KG\",\"price\":595},{\"id\":774,\"name\":\"NOU PUMPKIN SEEDS\",\"brand\":\"Nourish You\",\"qty\":\"100G\",\"price\":189},{\"id\":775,\"name\":\"NOU ROASTED PUMPKIN SEEDS\",\"brand\":\"Nourish You\",\"qty\":\"100G\",\"price\":159},{\"id\":776,\"name\":\"NOU ROASTED SUNFLOWER SEEDS\",\"brand\":\"Nourish You\",\"qty\":\"100G\",\"price\":119},{\"id\":777,\"name\":\"NOU ROASTED WATERMELON SEEDS\",\"brand\":\"Nourish You\",\"qty\":\"100G\",\"price\":219},{\"id\":778,\"name\":\"NOU SUNFLOWER SEEDS\",\"brand\":\"Nourish You\",\"qty\":\"100G\",\"price\":99},{\"id\":779,\"name\":\"NOU WATERMELON SEEDS\",\"brand\":\"Nourish You\",\"qty\":\"100G\",\"price\":199},{\"id\":780,\"name\":\"TRU 5-IN-1 SUPER SEED\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":140},{\"id\":781,\"name\":\"TRU ANTIOXIDANT MIX\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":140},{\"id\":782,\"name\":\"TRU BERRIES MIX\",\"brand\":\"True Elements\",\"qty\":\"30G\",\"price\":70},{\"id\":783,\"name\":\"TRU BLUEBERRY\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":470},{\"id\":784,\"name\":\"TRU CRANBERRY WH\",\"brand\":\"True Elements\",\"qty\":\"20G\",\"price\":28},{\"id\":785,\"name\":\"TRU DAILY DOSE MIX\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":235},{\"id\":786,\"name\":\"TRU DRIED WHOLE CRANBERRIES\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":235},{\"id\":787,\"name\":\"TRU PROTEIN MIX\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":130},{\"id\":788,\"name\":\"TRU PUMPKIN RAW SEEDS\",\"brand\":\"True Elements\",\"qty\":\"250G\",\"price\":196},{\"id\":789,\"name\":\"TRU RAW SUNFLOWER SEED\",\"brand\":\"True Elements\",\"qty\":\"150G\",\"price\":118},{\"id\":790,\"name\":\"TRU ROASTED PUMPKIN\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":187},{\"id\":791,\"name\":\"TRU ROASTED SUNFLOWER\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":140},{\"id\":792,\"name\":\"TRU ROASTED WATERMELON\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":140},{\"id\":793,\"name\":\"TRU WATERMELON RAW SEEDS\",\"brand\":\"True Elements\",\"qty\":\"125G\",\"price\":258},{\"id\":794,\"name\":\"HOU ANTI DIABETIC TEA\",\"brand\":\"House of Life\",\"qty\":\"100G\",\"price\":385},{\"id\":795,\"name\":\"HOU CHAMOMILE TEA\",\"brand\":\"House of Life\",\"qty\":\"10N\",\"price\":110},{\"id\":796,\"name\":\"HOU HIBISCUS HERBAL TEA\",\"brand\":\"House of Life\",\"qty\":\"100G\",\"price\":575},{\"id\":797,\"name\":\"HOU HIBISCUS LEMONGRASS\",\"brand\":\"House of Life\",\"qty\":\"100G\",\"price\":385},{\"id\":798,\"name\":\"HOU KAHWA HERBAL TEA\",\"brand\":\"House of Life\",\"qty\":\"100G\",\"price\":425},{\"id\":799,\"name\":\"HOU MOROCCAN MINT TEA\",\"brand\":\"House of Life\",\"qty\":\"10N\",\"price\":115},{\"id\":800,\"name\":\"HOU SLIMMING HERBAL TEA\",\"brand\":\"House of Life\",\"qty\":\"100G\",\"price\":385},{\"id\":801,\"name\":\"HOU TULASI CHAMOMILE\",\"brand\":\"House of Life\",\"qty\":\"100G\",\"price\":375},{\"id\":802,\"name\":\"HOU TURMERIC SPICED TEA\",\"brand\":\"House of Life\",\"qty\":\"100G\",\"price\":385},{\"id\":803,\"name\":\"HOU THYRO CURE HERBAL TEA\",\"brand\":\"House of Life\",\"qty\":\"100G\",\"price\":385},{\"id\":804,\"name\":\"RAS CHAMOMILE CALM TEA\",\"brand\":\"Rasa\",\"qty\":\"25N\",\"price\":279},{\"id\":805,\"name\":\"RAS DAILY DETOX KAHWA\",\"brand\":\"Rasa\",\"qty\":\"25N\",\"price\":249},{\"id\":806,\"name\":\"RAS GREEN LEAN TEA\",\"brand\":\"Rasa\",\"qty\":\"25N\",\"price\":199},{\"id\":807,\"name\":\"RAS KASHAYA\",\"brand\":\"Rasa\",\"qty\":\"10N\",\"price\":99},{\"id\":808,\"name\":\"RAS KASHAYA\",\"brand\":\"Rasa\",\"qty\":\"30N\",\"price\":279},{\"id\":809,\"name\":\"RAS MINT TEA\",\"brand\":\"Rasa\",\"qty\":\"25N\",\"price\":259},{\"id\":810,\"name\":\"RAS TULASI THRIVE TEA\",\"brand\":\"Rasa\",\"qty\":\"25N\",\"price\":199},{\"id\":811,\"name\":\"GIT AMLA CANDY\",\"brand\":\"Gita Bhawan\",\"qty\":\"300G\",\"price\":110},{\"id\":812,\"name\":\"GIT AMRIT BALM\",\"brand\":\"Gita Bhawan\",\"qty\":\"10G\",\"price\":33},{\"id\":813,\"name\":\"GIT AMRIT BALM\",\"brand\":\"Gita Bhawan\",\"qty\":\"20G\",\"price\":61},{\"id\":814,\"name\":\"GIT ANARDANA\",\"brand\":\"Gita Bhawan\",\"qty\":\"100G\",\"price\":66},{\"id\":815,\"name\":\"GIT ARSHOGHNI\",\"brand\":\"Gita Bhawan\",\"qty\":\"20G\",\"price\":140},{\"id\":816,\"name\":\"GIT ARSHOGHNI VATI\",\"brand\":\"Gita Bhawan\",\"qty\":\"10G\",\"price\":80},{\"id\":817,\"name\":\"GIT BHRIN TAIL\",\"brand\":\"Gita Bhawan\",\"qty\":\"100ML\",\"price\":165},{\"id\":818,\"name\":\"GIT BHRIN TAIL\",\"brand\":\"Gita Bhawan\",\"qty\":\"200ML\",\"price\":310},{\"id\":819,\"name\":\"GIT BHRIN TAIL\",\"brand\":\"Gita Bhawan\",\"qty\":\"490ML\",\"price\":718},{\"id\":820,\"name\":\"GIT BRAHMI OIL\",\"brand\":\"Gita Bhawan\",\"qty\":\"100ML\",\"price\":76},{\"id\":821,\"name\":\"GIT BRAHMI OIL\",\"brand\":\"Gita Bhawan\",\"qty\":\"200ML\",\"price\":134},{\"id\":822,\"name\":\"GIT BRAHMI OIL\",\"brand\":\"Gita Bhawan\",\"qty\":\"500ML\",\"price\":290},{\"id\":823,\"name\":\"GIT BRAHMI VATI\",\"brand\":\"Gita Bhawan\",\"qty\":\"20G\",\"price\":150},{\"id\":824,\"name\":\"GIT CHATPATI AMLA CANDY\",\"brand\":\"Gita Bhawan\",\"qty\":\"300G\",\"price\":125},{\"id\":825,\"name\":\"GIT GOMUTRA\",\"brand\":\"Gita Bhawan\",\"qty\":\"1LTR\",\"price\":200},{\"id\":826,\"name\":\"GIT GOMUTRA\",\"brand\":\"Gita Bhawan\",\"qty\":\"200ML\",\"price\":65},{\"id\":827,\"name\":\"GIT GOMUTRA\",\"brand\":\"Gita Bhawan\",\"qty\":\"500ML\",\"price\":115},{\"id\":828,\"name\":\"GIT HERB SHMP\",\"brand\":\"Gita Bhawan\",\"qty\":\"100ML\",\"price\":49},{\"id\":829,\"name\":\"GIT HERB SHMP\",\"brand\":\"Gita Bhawan\",\"qty\":\"200ML\",\"price\":90},{\"id\":830,\"name\":\"GIT PANCHAGAVYA DHOOP CUP-12PCS\",\"brand\":\"Gita Bhawan\",\"qty\":\"12PC\",\"price\":120},{\"id\":831,\"name\":\"GIT PANCH SAKAAR\",\"brand\":\"Gita Bhawan\",\"qty\":\"100G\",\"price\":90},{\"id\":832,\"name\":\"GIT ROSE DHOOP\",\"brand\":\"Gita Bhawan\",\"qty\":\"15N\",\"price\":17},{\"id\":833,\"name\":\"GIT SANDAL DHOOP\",\"brand\":\"Gita Bhawan\",\"qty\":\"15N\",\"price\":17},{\"id\":834,\"name\":\"GIT SHILAJIT VATI\",\"brand\":\"Gita Bhawan\",\"qty\":\"50G\",\"price\":375},{\"id\":835,\"name\":\"GIT SHUDH SHILAJEET\",\"brand\":\"Gita Bhawan\",\"qty\":\"50G\",\"price\":465},{\"id\":836,\"name\":\"GIT TRIFAL VATI\",\"brand\":\"Gita Bhawan\",\"qty\":\"50G\",\"price\":43},{\"id\":837,\"name\":\"GIT TULSI ARK\",\"brand\":\"Gita Bhawan\",\"qty\":\"200ML\",\"price\":61},{\"id\":838,\"name\":\"GIT TULSI ARK\",\"brand\":\"Gita Bhawan\",\"qty\":\"500ML\",\"price\":122},{\"id\":839,\"name\":\"1UP JASMINE BATTI-80N\",\"brand\":\"Pure Day\",\"qty\":\"80N\",\"price\":99},{\"id\":840,\"name\":\"1UP ROSE&SAFFRON BATTI-80N\",\"brand\":\"Pure Day\",\"qty\":\"80N\",\"price\":99},{\"id\":841,\"name\":\"1UP SAMBRANI BATTI-80N\",\"brand\":\"Pure Day\",\"qty\":\"80N\",\"price\":99},{\"id\":842,\"name\":\"1UP SANDALWOOD BATTI-80N\",\"brand\":\"Pure Day\",\"qty\":\"80N\",\"price\":99},{\"id\":843,\"name\":\"1UP RAJNIGANDHA DHOOP CONE\",\"brand\":\"Pure Day\",\"qty\":\"30N\",\"price\":140},{\"id\":844,\"name\":\"1UP TEMPLE FLOWER CONES\",\"brand\":\"Pure Day\",\"qty\":\"30N\",\"price\":140},{\"id\":845,\"name\":\"VED BARNYARD COOKIES\",\"brand\":\"Vedamrutha Siri\",\"qty\":\"200g\",\"price\":129},{\"id\":846,\"name\":\"VED FOXTAIL COOKIES\",\"brand\":\"Vedamrutha Siri\",\"qty\":\"200g\",\"price\":129},{\"id\":847,\"name\":\"VED KODO COOKIES\",\"brand\":\"Vedamrutha Siri\",\"qty\":\"200g\",\"price\":129},{\"id\":848,\"name\":\"VED LITTLE COOKIES\",\"brand\":\"Vedamrutha Siri\",\"qty\":\"200g\",\"price\":129},{\"id\":849,\"name\":\"VED RAGI COOKIES\",\"brand\":\"Vedamrutha Siri\",\"qty\":\"200g\",\"price\":129},{\"id\":850,\"name\":\"VED MM FLAXSEED COOKIES-200G\",\"brand\":\"Vedamrutha Siri\",\"qty\":\"200g\",\"price\":129},{\"id\":851,\"name\":\"VED PEARL+WATERMELON COOKIES-200G\",\"brand\":\"Vedamrutha Siri\",\"qty\":\"200g\",\"price\":129},{\"id\":852,\"name\":\"YAT BATH POWDER\",\"brand\":\"Yathiraj\",\"qty\":\"500G\",\"price\":240},{\"id\":853,\"name\":\"YAT DISHWASH POWDER\",\"brand\":\"Yathiraj\",\"qty\":\"250G\",\"price\":150},{\"id\":854,\"name\":\"YAT FACE CLEANSER\",\"brand\":\"Yathiraj\",\"qty\":\"100G\",\"price\":130},{\"id\":855,\"name\":\"YAT HAIR GROWTH MASK\",\"brand\":\"Yathiraj\",\"qty\":\"100g\",\"price\":130},{\"id\":856,\"name\":\"YAT SHAMPOO POWDER\",\"brand\":\"Yathiraj\",\"qty\":\"250g\",\"price\":200},{\"id\":857,\"name\":\"YAT SUNBREWED HAIR OIL\",\"brand\":\"Yathiraj\",\"qty\":\"250ml\",\"price\":360},{\"id\":858,\"name\":\"GOK DISHWASH GEL\",\"brand\":\"Gokhale\",\"qty\":\"1Ltr\",\"price\":250},{\"id\":859,\"name\":\"GOK DISHWASH GEL\",\"brand\":\"Gokhale\",\"qty\":\"500ml\",\"price\":140},{\"id\":860,\"name\":\"GOK ECOGAURD LIQUID\",\"brand\":\"Gokhale\",\"qty\":\"250ml\",\"price\":125},{\"id\":861,\"name\":\"GOK FC 1LTR + WC 500ML COMBO\",\"brand\":\"Gokhale\",\"qty\":\"combo\",\"price\":240},{\"id\":862,\"name\":\"GOK FLOOR CLEANER (LAVENDER)\",\"brand\":\"Gokhale\",\"qty\":\"500ml\",\"price\":115},{\"id\":863,\"name\":\"GOK FLOOR CLEANER (LIME)\",\"brand\":\"Gokhale\",\"qty\":\"500ml\",\"price\":115},{\"id\":864,\"name\":\"GOK FRUIT & VEG. WASH\",\"brand\":\"Gokhale\",\"qty\":\"200ml\",\"price\":115},{\"id\":865,\"name\":\"GOK GLASS CLEANER\",\"brand\":\"Gokhale\",\"qty\":\"500ml\",\"price\":175},{\"id\":866,\"name\":\"GOK GOLD WASH\",\"brand\":\"Gokhale\",\"qty\":\"250ml\",\"price\":150},{\"id\":867,\"name\":\"GOK KITCHEN CLEANER\",\"brand\":\"Gokhale\",\"qty\":\"500ml\",\"price\":175},{\"id\":868,\"name\":\"GOK LAUNDRY LIQUID\",\"brand\":\"Gokhale\",\"qty\":\"1Ltr\",\"price\":250},{\"id\":869,\"name\":\"GOK LAUNDRY LIQUID\",\"brand\":\"Gokhale\",\"qty\":\"500ml\",\"price\":140},{\"id\":870,\"name\":\"GOK LIQUID SOAP (ALOE VERA)\",\"brand\":\"Gokhale\",\"qty\":\"200ml\",\"price\":95},{\"id\":871,\"name\":\"GOK LIQUID SOAP (ORANGE)\",\"brand\":\"Gokhale\",\"qty\":\"200ml\",\"price\":95},{\"id\":872,\"name\":\"GOK REETA SHIKAKAI CLEANSER\",\"brand\":\"Gokhale\",\"qty\":\"200ml\",\"price\":135},{\"id\":873,\"name\":\"GOK SHINING GEL\",\"brand\":\"Gokhale\",\"qty\":\"200ml\",\"price\":150},{\"id\":874,\"name\":\"GOK UBTAN LIQUID SOAP\",\"brand\":\"Gokhale\",\"qty\":\"200ml\",\"price\":135},{\"id\":875,\"name\":\"GOK WASHROOM CLEANER\",\"brand\":\"Gokhale\",\"qty\":\"500ml\",\"price\":125},{\"id\":876,\"name\":\"GOK WC 500ml + FC 500ml + Free Shining Gel-100ml\",\"brand\":\"Gokhale\",\"qty\":\"combo\",\"price\":215},{\"id\":877,\"name\":\"GOK UBTAN LIQUID SOAP\",\"brand\":\"Gokhale\",\"qty\":\"500ML\",\"price\":225},{\"id\":878,\"name\":\"GOK FLOOR CLEANER (LIME)\",\"brand\":\"Gokhale\",\"qty\":\"5LTR\",\"price\":1200},{\"id\":879,\"name\":\"GOK FLOOR CLEANER (LAVENDER)\",\"brand\":\"Gokhale\",\"qty\":\"5LTR\",\"price\":1200},{\"id\":880,\"name\":\"GOK LAUNDRY LIQUID\",\"brand\":\"Gokhale\",\"qty\":\"5LTR\",\"price\":1250},{\"id\":881,\"name\":\"GOK DISHWASH GEL\",\"brand\":\"Gokhale\",\"qty\":\"5LTR\",\"price\":1250},{\"id\":882,\"name\":\"GS ADILAXMI DEEPAM OIL-700ML\",\"brand\":\"Gau Sannidhi\",\"qty\":\"700ML\",\"price\":210},{\"id\":883,\"name\":\"GS ASTHAGANDHAM POW-50G\",\"brand\":\"Gau Sannidhi\",\"qty\":\"50G\",\"price\":50},{\"id\":884,\"name\":\"GS AVANTIKA BATTI-75G\",\"brand\":\"Gau Sannidhi\",\"qty\":\"75G\",\"price\":60},{\"id\":885,\"name\":\"GS CAMPHOR (PACHHA)-50G\",\"brand\":\"Gau Sannidhi\",\"qty\":\"50G\",\"price\":150},{\"id\":886,\"name\":\"GS FLOOR CLEANER-500ML\",\"brand\":\"Gau Sannidhi\",\"qty\":\"500ML\",\"price\":115},{\"id\":887,\"name\":\"GS HAVAN TIKKI-175G\",\"brand\":\"Gau Sannidhi\",\"qty\":\"175G\",\"price\":60},{\"id\":888,\"name\":\"GS KASHI BATTI-75G\",\"brand\":\"Gau Sannidhi\",\"qty\":\"75G\",\"price\":60},{\"id\":889,\"name\":\"GS KUM KUM POWDER-50G\",\"brand\":\"Gau Sannidhi\",\"qty\":\"50G\",\"price\":30},{\"id\":890,\"name\":\"GS PHENYL-1LTR\",\"brand\":\"Gau Sannidhi\",\"qty\":\"1LTR\",\"price\":95},{\"id\":891,\"name\":\"GS SANDAL BATTI-75G\",\"brand\":\"Gau Sannidhi\",\"qty\":\"75G\",\"price\":60},{\"id\":892,\"name\":\"GS TULASI BATTI-75G\",\"brand\":\"Gau Sannidhi\",\"qty\":\"75G\",\"price\":60},{\"id\":893,\"name\":\"GS TURMERIC POWDER-50G\",\"brand\":\"Gau Sannidhi\",\"qty\":\"50G\",\"price\":25}]");
var telugu_map_default = {
	"rock salt powder": "సైంధవ లవణం పొడి",
	"rock salt granules": "సైంధవ లవణం రవ్వ",
	"ter rock salt": "సైంధవ లవణం",
	"trifala churn": "త్రిఫల చూర్ణం",
	"triphala churna": "త్రిఫల చూర్ణం",
	"gomutra ark": "గోమూత్ర అర్కం",
	"gau ark distilled": "గోమూత్ర అర్కం",
	"herbal gomutra floor cleaner": "హెర్బల్ గోమూత్ర ఫ్లోర్ క్లీనర్",
	"desi cow ghee": "దేశీ ఆవు నెయ్యి",
	"desi cow ghee (glass bottle)": "దేశీ ఆవు నెయ్యి (గాజు సీసా)",
	"a2 bilona cow ghee": "A2 బిలోనా ఆవు నెయ్యి",
	"a2 gir cow ghee": "A2 గిర్ ఆవు నెయ్యి",
	"safflower oil (karadi / kusuma nune)": "కుసుమ నూనె (గానుగ నూనె)",
	"oh natural brown sugar": "సహజ బ్రౌన్ షుగర్",
	"groundnut oil": "పల్లీ నూనె (వేరుశనగ నూనె)",
	"black sesame oil": "నల్ల నువ్వుల నూనె",
	"white sesame oil": "తెల్ల నువ్వుల నూనె",
	"coconut oil": "కొబ్బరి నూనె",
	"virgin coconut oil": "వర్జిన్ కొబ్బరి నూనె",
	"mustard oil (black mustard)": "నల్ల ఆవాల నూనె",
	"aishwarya deepam oil": "ఐశ్వర్య దీపం నూనె",
	"punya deepam oil": "పుణ్య దీపం నూనె",
	"barnyard millets (oodalu)": "ఊదలు (సిరిధాన్యం)",
	"foxtail millets (korralu)": "కొర్రలు (సిరిధాన్యం)",
	"kodo millet (arikelu)": "అరికెలు (సిరిధాన్యం)",
	"little millet (samalu)": "సామలు (సిరిధాన్యం)",
	"browntop millet (andu korralu)": "అండు కొర్రలు (సిరిధాన్యం)",
	"finger millet (ragi)": "రాగులు",
	"jowar millet (sorghum)": "జొన్నలు",
	"pearl millet (bajara)": "సజ్జలు",
	"aro proso millet": "వరిగలు",
	"forest honey": "అడవి తేనె",
	"safe wild forest honey": "అడవి తేనె",
	"pur honey": "స్వచ్ఛమైన తేనె",
	"sona masuri unpolished brown rice": "సోనా మసూరి ముడి బియ్యం",
	"sona masuri raw rice 12 months": "సోనా మసూరి పాత బియ్యం",
	"ter basmati brown rice": "బాస్మతి ముడి బియ్యం",
	"ter basmati white rice": "బాస్మతి బియ్యం",
	"tur dal": "కందిపప్పు",
	"pur toor dal": "కందిపప్పు",
	"ter tur dal": "కందిపప్పు",
	"moong dal": "పెసరపప్పు",
	"pur moong dal": "పెసరపప్పు",
	"ter moong dal": "పెసరపప్పు",
	"chana dal": "శనగపప్పు",
	"pur channa dal": "శనగపప్పు",
	"ter chana dal": "శనగపప్పు",
	"urad dal": "మినప్పప్పు",
	"pur urad dal split": "మినప్పప్పు",
	"ter urad dal split": "మినప్పప్పు",
	"masoor dal": "ఎర్ర కందిపప్పు",
	groundnut: "పల్లీలు",
	"jaggery powder": "బెల్లం పొడి",
	"ter jaggery pow": "బెల్లం పొడి",
	"pur turmeric powder": "పసుపు పొడి",
	"ter turmeric pow": "పసుపు పొడి",
	"pur chilly powder": "మిరప పొడి",
	"ter chilli pow": "మిరప పొడి",
	jeera: "జీలకర్ర",
	"ter cumin": "జీలకర్ర",
	"pur cumin powder": "జీలకర్ర పొడి",
	"mustard (big)": "ఆవాలు",
	"ter mustard": "ఆవాలు",
	"ter fenugreek": "మెంతులు",
	"pesticide-free fenugreek": "మెంతులు",
	"pur coriander powder": "ధనియాల పొడి",
	"ter coriander pow": "ధనియాల పొడి",
	"coriander seeds": "ధనియాలు",
	"black pepper": "మిరియాలు",
	"pur black pepper": "మిరియాలు",
	"1up jasmine batti-80n": "జాస్మిన్ అగరబత్తీలు",
	"1up rajnigandha dhoop cone": "రజనీగంధ ధూప్ కోన్స్",
	"1up rose&saffron batti-80n": "రోజ్ & కుంకుమపువ్వు అగరబత్తీలు",
	"1up sambrani batti-80n": "సాంబ్రాణి అగరబత్తీలు",
	"1up sandalwood batti-80n": "చందనం అగరబత్తీలు"
};
var MUSHEERABAD = {
	lat: 17.4184,
	lng: 78.5015
};
var map = telugu_map_default;
function getTeluguName(en) {
	const k = en.trim().toLowerCase();
	if (map[k]) return map[k];
	if (k.includes("hand wash") || k.includes("handwash") || k.includes("liquid soap")) return "హెర్బల్ హ్యాండ్ వాష్";
	if (k.includes("soap")) return "సహజ స్నానపు సబ్బు";
	if (k.includes("agarbatti") || k.includes("agarbathi") || k.includes("batti")) return "సహజ అగరబత్తీలు";
	if (k.includes("dhoop cone") || k.includes("cone")) return "ధూప్ కోన్స్";
	if (k.includes("dhoop") || k.includes("sambrani")) return "సాంబ్రాణి / ధూప్";
	if (k.includes("camphor")) return "స్వచ్ఛమైన కర్పూరం";
	if (k.includes("idly rawa") || k.includes("idli rawa") || k.includes("rice rawa")) return "బియ్యం / ఇడ్లీ రవ్వ";
	if (k.includes("upma rawa") || k.includes("upma rava") || k.includes("upma rama") || k.includes("daliya") || k.includes("rawa") || k.includes("rava")) return "మిల్లెట్ / గోధుమ రవ్వ";
	if (k.includes("ragi")) return "రాగి ఉత్పత్తి";
	if (k.includes("jowar")) return "జొన్న ఉత్పత్తి";
	if (k.includes("millet")) return "సిరిధాన్యాల ఉత్పత్తి";
	if (k.includes("seed") || k.includes("makhana")) return "పోషక గింజలు / మఖానా";
	if (k.includes("honey")) return "స్వచ్ఛమైన తేనె";
	if (k.includes("ghee") || k.includes("ghrit")) return "దేశీ ఆవు నెయ్యి";
	if (k.includes("oil") || k.includes("tail")) return "గానుగ నూనె";
	if (k.includes("juice") || k.includes("ark") || k.includes("squash")) return "ఆయుర్వేద రసం / అర్కం";
	if (k.includes("tablet") || k.includes("vati") || k.includes("capsule")) return "ఆయుర్వేద మాత్రలు";
	return "స్వచ్ఛమైన సహజ ఉత్పత్తి";
}
function parseWeightInKg(qtyStr) {
	if (!qtyStr) return .25;
	const str = qtyStr.toLowerCase().trim();
	const numMatch = str.match(/(\d+(\.\d+)?)/);
	const val = numMatch ? parseFloat(numMatch[1]) : 1;
	if (str.includes("kg") || str.includes("ltr") || str.includes("litre") || str.includes("liter")) return val;
	if (str.includes("gm") || str.includes("ml") || /\d+\s*g\b/.test(str)) return val / 1e3;
	if (str.includes("tablet") || str.includes("nos") || str.includes("pc") || str.includes("stick") || str.includes("cone") || /\d+\s*n\b/.test(str)) return Math.max(.1, val * .015);
	return .25;
}
var products = products_default.map((p) => ({
	...p,
	teluguName: getTeluguName(p.name),
	unitWeightKg: parseWeightInKg(p.qty)
}));
var productById = new Map(products.map((p) => [p.id, p]));
var brands = [...new Set(products.map((p) => p.brand))].sort((a, b) => a.localeCompare(b));
var QUICK = [
	{
		id: "N_ALL",
		te: "అన్ని నిత్యావసరాలు",
		match: "",
		group: "quick"
	},
	{
		id: "N_GHEE",
		te: "దేశీ ఆవు నెయ్యి",
		match: "ghee|ghrit",
		group: "quick"
	},
	{
		id: "N_OILS",
		te: "వంట నూనెలు",
		match: "safflower|groundnut oil|sesame oil|coconut oil|mustard oil",
		group: "quick"
	},
	{
		id: "N_RICE",
		te: "బియ్యం",
		match: "rice|basmati|basmathi",
		group: "quick"
	},
	{
		id: "N_MILLETS",
		te: "సిరిధాన్యాలు",
		match: "foxtail|kodo|little millet|barnyard|browntop|ragi|jowar|bajra|proso",
		group: "quick"
	},
	{
		id: "N_DALS",
		te: "పప్పులు & పల్లీలు",
		match: "dal|moong|mung|urad|chana|channa|groundnut|peanuts|gram",
		group: "quick"
	},
	{
		id: "N_SPICES",
		te: "పసుపు, కారం & పోపులు",
		match: "turmeric|chilli|chilly|chili|jeera|cumin|mustard|fenugreek|coriander|pepper",
		group: "quick"
	},
	{
		id: "N_SALT_SWEET",
		te: "ఉప్పు, బెల్లం & తేనె",
		match: "rock salt|jaggery|brown sugar|khandsari|palm sugar|coconut sugar|pur honey|forest honey|safe wild forest honey",
		group: "quick"
	},
	{
		id: "N_SOAPS_CLEAN",
		te: "సబ్బులు & క్లీనర్లు",
		match: "soap|shampoo|floor cleaner|dish wash|dishwash|hand wash|liquid soap|toilet cleaner",
		group: "quick"
	},
	{
		id: "N_POOJA",
		te: "పూజ సామాగ్రి",
		match: "agarbathi|agarbatti|batti|dhoop|sambrani|camphor|wick|deepam",
		group: "quick"
	}
];
var SHELVES = [
	{
		id: "ALL",
		te: "అన్ని విభాగాలు",
		match: "",
		group: "shelf"
	},
	{
		id: "BIYYAM",
		te: "బియ్యం",
		match: "rice|basmati|basmathi",
		group: "shelf"
	},
	{
		id: "BIYYAM_RAVVA",
		te: "బియ్యం రవ్వ",
		match: "idly rawa|idli rawa|rice rawa",
		group: "shelf"
	},
	{
		id: "MILLETS",
		te: "మిల్లెట్స్",
		match: "foxtail|kodo|little millet|barnyard|browntop|ragi|jowar|bajra|proso|millet",
		group: "shelf"
	},
	{
		id: "MILLETS_RAVVA",
		te: "మిల్లెట్స్ రవ్వ",
		match: "upma rawa|upma rava|upma rama|bajra rawa|jowar rawa|makkai rawa|daliya",
		group: "shelf"
	},
	{
		id: "FLOURS_POHA",
		te: "పిండి, రవ్వ & అటుకులు",
		match: "flour|poha|beaten rice|wheat rawa|flakes|noodles|murmura",
		group: "shelf"
	},
	{
		id: "GHEE",
		te: "దేశీ ఆవు నెయ్యి",
		match: "ghee|ghrit",
		group: "shelf"
	},
	{
		id: "OILS",
		te: "వంట & దీపం నూనెలు",
		match: "safflower|groundnut oil|sesame oil|coconut oil|mustard oil|castor|deepam|neem oil",
		group: "shelf"
	},
	{
		id: "DALS",
		te: "పప్పు & పల్లీలు",
		match: "dal|moong|mung|urad|chana|channa|groundnut|peanuts|rajma|kidney beans|lobiya|gram|peas",
		group: "shelf"
	},
	{
		id: "SPICES_PODIS",
		te: "పసుపు, కారం & పోపులు",
		match: "turmeric|chilli|chilly|chili|jeera|cumin|shajeera|mustard|fenugreek|coriander|pepper|cardamom|clove|cinnamon|dalchini|garam|masala|ajwain|fennel|poppy|sonti|ginger powder|spice powder|pickle",
		group: "shelf"
	},
	{
		id: "SWEET_SALT",
		te: "ఉప్పు, బెల్లం & తేనె",
		match: "rock salt|jaggery|brown sugar|khandsari|palm sugar|coconut sugar|mishri|kalakanda|pur honey|forest honey|safe wild forest honey|gulkand",
		group: "shelf"
	},
	{
		id: "AGARBATTILU",
		te: "అగరబత్తీలు",
		match: "agarbathi|agarbatti|batti",
		group: "shelf"
	},
	{
		id: "DHOOP_CONES",
		te: "ధూప్ & సాంబ్రాణి",
		match: "dhoop|sambrani|cone",
		group: "shelf"
	},
	{
		id: "POOJA_OTHER",
		te: "కర్పూరం & పూజ",
		match: "camphor|wick|vasthram|chandan|kumkum|kum kum|ashtagandha|hawan|havan|attar|cow dung",
		group: "shelf"
	},
	{
		id: "HAND_WASH",
		te: "హ్యాండ్ వాష్",
		match: "hand wash|liquid soap",
		group: "shelf"
	},
	{
		id: "CLEANERS",
		te: "ఫ్లోర్ & డిష్ క్లీనర్లు",
		match: "floor cleaner|dish wash|dishwash|toilet cleaner|washroom cleaner|phenyl|glass cleaner|laundry|kitchen cleaner|veg. wash|shining gel|oxyjal|fc 1ltr|wc 500ml",
		group: "shelf"
	},
	{
		id: "SOAPS_CARE",
		te: "సబ్బు, షాంపూ & సున్నిపిండి",
		match: "soap|shampoo|ubtan|bath powder|manjan|tooth|multani|aloe|alovera|rose water|hair oil|bhringraj|brahmi oil|balm|gel|face|henna|kajal|loofa",
		group: "shelf"
	},
	{
		id: "SEEDS_AYUR",
		te: "గింజలు & ఆయుర్వేదం",
		match: "seed|makhana|amla|moringa|spirulina|trifala|triphala|ashwagandha|aswaganda|shatavari|satawari|giloy|ark|juice|squash|tablet|vati|capsule|churn|chawanprash|kashaya|tea|chikki|laddu|cookies",
		group: "shelf"
	},
	{
		id: "BOOKS",
		te: "పుస్తకాలు",
		match: "book",
		group: "shelf"
	}
];
var ALL_CATEGORIES = [...QUICK, ...SHELVES];
function matchesRule(productName, matchStr, catId) {
	if (!matchStr) return true;
	const n = productName.toLowerCase();
	if ((catId === "BIYYAM" || catId === "N_RICE") && (n.includes("rawa") || n.includes("ravva") || n.includes("noodles") || n.includes("puffed") || n.includes("beaten"))) return false;
	if ((catId === "MILLETS" || catId === "N_MILLETS") && (n.includes("rawa") || n.includes("rava") || n.includes("rama") || n.includes("noodles") || n.includes("cookies") || n.includes("flakes") || n.includes("chikki") || n.includes("laddu") || n.includes("papad") || n.includes("murmura") || n.includes("dosa") || n.includes("upma") || n.includes("khichdi") || n.includes("book"))) return false;
	if ((catId === "SWEET_SALT" || catId === "N_SALT_SWEET") && (n.includes("murabba") || n.includes("amla honey"))) return false;
	if (catId === "HAND_WASH" && !n.includes("hand wash") && !n.includes("liquid soap")) return false;
	return matchStr.split("|").some((k) => n.includes(k));
}
var categoryCounts = Object.fromEntries(ALL_CATEGORIES.map((c) => [c.id, c.match ? products.filter((p) => matchesRule(p.name, c.match, c.id)).length : products.length]));
var variantCache = /* @__PURE__ */ new Map();
function variantsFor(match, catId) {
	const key = `${catId}|${match}`;
	const hit = variantCache.get(key);
	if (hit) return hit;
	const list = products.filter((p) => matchesRule(p.name, match, catId)).sort((a, b) => a.name.localeCompare(b.name) || a.price - b.price);
	variantCache.set(key, list);
	return list;
}
function filterCatalog(opts) {
	const q = opts.query.trim().toLowerCase();
	const sorted = [...products.filter((p) => {
		if (opts.brand !== "ALL" && p.brand !== opts.brand) return false;
		if (!matchesRule(p.name, opts.match, opts.catId)) return false;
		if (!q) return true;
		return p.name.toLowerCase().includes(q) || p.teluguName.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.qty.toLowerCase().includes(q) || String(p.id) === q;
	})];
	if (opts.sort === "AZ") sorted.sort((a, b) => a.name.localeCompare(b.name) || a.price - b.price);
	else if (opts.sort === "ZA") sorted.sort((a, b) => b.name.localeCompare(a.name) || a.price - b.price);
	else if (opts.sort === "PRICE_LOW") sorted.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
	else if (opts.sort === "PRICE_HIGH") sorted.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
	else sorted.sort((a, b) => a.id - b.id);
	return sorted;
}
function discountRate(sub) {
	if (sub > 1e4) return 10;
	if (sub > 9e3) return 8;
	if (sub > 8e3) return 6.5;
	if (sub > 7e3) return 5;
	if (sub > 6e3) return 3.5;
	if (sub > 5e3) return 2;
	return 0;
}
function nextSlab(sub) {
	const step = [
		{
			limit: 5e3,
			target: 5001,
			pct: "2%"
		},
		{
			limit: 6e3,
			target: 6001,
			pct: "3.5%"
		},
		{
			limit: 7e3,
			target: 7001,
			pct: "5%"
		},
		{
			limit: 8e3,
			target: 8001,
			pct: "6.5%"
		},
		{
			limit: 9e3,
			target: 9001,
			pct: "8%"
		},
		{
			limit: 1e4,
			target: 10001,
			pct: "10%"
		}
	].find((s) => sub <= s.limit);
	if (!step) return null;
	return {
		need: Math.max(0, step.target - sub),
		pct: step.pct
	};
}
var SLABS = [
	{
		label: "₹5,000 పైన",
		pct: "2% OFF"
	},
	{
		label: "₹6,000 పైన",
		pct: "3.5% OFF"
	},
	{
		label: "₹7,000 పైన",
		pct: "5% OFF"
	},
	{
		label: "₹8,000 పైన",
		pct: "6.5% OFF"
	},
	{
		label: "₹9,000 పైన",
		pct: "8% OFF"
	},
	{
		label: "₹10,000 పైన",
		pct: "10% OFF"
	}
];
function cartTotals(cart) {
	let sub = 0;
	let items = 0;
	let wt = 0;
	const lines = [];
	for (const [id, qty] of Object.entries(cart)) {
		const product = productById.get(Number(id));
		if (!product || !qty || qty <= 0) continue;
		const line = product.price * qty;
		sub += line;
		items += qty;
		wt += product.unitWeightKg * qty;
		lines.push({
			product,
			qty,
			line
		});
	}
	lines.sort((a, b) => a.product.name.localeCompare(b.product.name));
	const weight = items > 0 ? +(wt * 1.05).toFixed(2) : 0;
	const rate = discountRate(sub);
	const discount = sub * rate / 100;
	return {
		sub,
		items,
		weight,
		lines,
		rate,
		discount
	};
}
function porterQuote(mode, km, weightKg) {
	if (mode === "KMR_PICKUP") return {
		charge: 0,
		vehicle: "Kamareddy Shop Pickup",
		base: 0,
		perKm: 0,
		label: "Kamareddy Pickup"
	};
	if (mode === "KMR_DOOR") return {
		charge: 30,
		vehicle: "Kamareddy Local Delivery",
		base: 30,
		perKm: 0,
		label: "Kamareddy Delivery"
	};
	let vehicle = "Two-Wheeler (≤20kg)";
	let base = 45;
	let perKm = 11;
	if (weightKg > 500) {
		vehicle = "Tata Ace (>500kg)";
		base = 280;
		perKm = 24;
	} else if (weightKg > 20) {
		vehicle = "Three-Wheeler (20–500kg)";
		base = 200;
		perKm = 20;
	}
	const dist = Number.isFinite(km) ? km : 0;
	return {
		charge: dist > 0 ? dist <= 2 ? base : Math.round(base + (dist - 2) * perKm) : 0,
		vehicle,
		base,
		perKm,
		label: "Porter Delivery"
	};
}
function payable(cart, mode, km) {
	const totals = cartTotals(cart);
	const porter = porterQuote(mode, km, totals.weight);
	const delivery = totals.sub > 0 ? porter.charge : 0;
	const total = totals.sub - totals.discount + delivery;
	return {
		...totals,
		porter,
		delivery,
		total
	};
}
function roadKmFromMusheerabad(lat, lng) {
	const R = 6371;
	const dLat = (lat - MUSHEERABAD.lat) * Math.PI / 180;
	const dLon = (lng - MUSHEERABAD.lng) * Math.PI / 180;
	const a = Math.sin(dLat / 2) ** 2 + Math.cos(MUSHEERABAD.lat * Math.PI / 180) * Math.cos(lat * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
	return Math.max(1, +(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.25).toFixed(1));
}
var AREAS = [
	{
		label: "Musheerabad (~2 km)",
		km: "2"
	},
	{
		label: "Secunderabad (~4 km)",
		km: "4"
	},
	{
		label: "Himayatnagar (~5.5 km)",
		km: "5.5"
	},
	{
		label: "Ameerpet (~8.5 km)",
		km: "8.5"
	},
	{
		label: "Banjara Hills (~11 km)",
		km: "11"
	},
	{
		label: "Kukatpally (~16 km)",
		km: "16"
	},
	{
		label: "Hitech City (~19 km)",
		km: "19"
	},
	{
		label: "Gachibowli (~22 km)",
		km: "22"
	}
];
function inr(n, digits = 2) {
	return n.toLocaleString("en-IN", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});
}
var EMPTY_FAMILY = {
	mChild: 0,
	mTeen: 0,
	mAdult: 1,
	mSenior: 0,
	fChild: 0,
	fTeen: 0,
	fAdult: 1,
	fSenior: 0
};
function familyHeadcount(c) {
	const males = c.mChild + c.mTeen + c.mAdult + c.mSenior;
	const females = c.fChild + c.fTeen + c.fAdult + c.fSenior;
	return {
		males,
		females,
		total: males + females
	};
}
function autoFamilySlots(c) {
	const { total } = familyHeadcount(c);
	if (total <= 0) return [];
	const food = (c.mChild + c.fChild) * .45 + c.mTeen * .95 + c.fTeen * .85 + c.mAdult * 1.1 + c.fAdult * .9 + (c.mSenior + c.fSenior) * .75;
	const spice = (c.mChild + c.fChild) * .25 + (c.mTeen + c.fTeen) * .85 + (c.mAdult + c.fAdult) * 1 + (c.mSenior + c.fSenior) * .65;
	const kg = (n) => Math.max(1, Math.round(n));
	const packs = (n) => Math.max(1, Math.ceil(n));
	return [
		{
			slotKey: "fam_rice",
			label: "బియ్యం (Rice)",
			qtyText: `${kg(food * 4.5)} kg అంచనా`,
			count: kg(food * 4.5),
			defaultProductId: 484,
			match: "rice|basmati|basmathi",
			catId: "BIYYAM"
		},
		{
			slotKey: "fam_millets",
			label: "సిరిధాన్యాలు",
			qtyText: `${kg(food * 1.5)} kg అంచనా`,
			count: kg(food * 1.5),
			defaultProductId: 205,
			match: "foxtail|kodo|little millet|barnyard|browntop|finger millet|jowar millet|pearl millet|proso",
			catId: "MILLETS"
		},
		{
			slotKey: "fam_oil",
			label: "వంట నూనె",
			qtyText: `${kg(food * .9)} Ltr అంచనా`,
			count: kg(food * .9),
			defaultProductId: 17,
			match: "safflower|groundnut oil|sesame oil|coconut oil|mustard oil",
			catId: "OILS"
		},
		{
			slotKey: "fam_ghee",
			label: "దేశీ ఆవు నెయ్యి",
			qtyText: `${packs(food * .6)} ప్యాక్ అంచనా`,
			count: packs(food * .6),
			defaultProductId: 16,
			match: "ghee|ghrit",
			catId: "GHEE"
		},
		{
			slotKey: "fam_turdal",
			label: "కందిపప్పు",
			qtyText: `${kg(food * .75)} kg అంచనా`,
			count: kg(food * .75),
			defaultProductId: 508,
			match: "tur dal|toor dal",
			catId: "DALS"
		},
		{
			slotKey: "fam_moongdal",
			label: "పెసరపప్పు",
			qtyText: `${kg(food * .45)} kg అంచనా`,
			count: kg(food * .45),
			defaultProductId: 499,
			match: "moong|mung",
			catId: "DALS"
		},
		{
			slotKey: "fam_uraddal",
			label: "మినప్పప్పు",
			qtyText: `${kg(food * .45)} kg అంచనా`,
			count: kg(food * .45),
			defaultProductId: 512,
			match: "urad",
			catId: "DALS"
		},
		{
			slotKey: "fam_chanadal",
			label: "శనగపప్పు & పల్లీలు",
			qtyText: `${kg(food * .45)} kg అంచనా`,
			count: kg(food * .45),
			defaultProductId: 488,
			match: "chana|channa|groundnut|peanuts",
			catId: "DALS"
		},
		{
			slotKey: "fam_turmeric",
			label: "పసుపు పొడి",
			qtyText: `${packs(food * .6) * 100} gms అంచనా`,
			count: packs(food * .6),
			defaultProductId: 725,
			match: "turmeric",
			catId: "SPICES_PODIS"
		},
		{
			slotKey: "fam_chilli",
			label: "మిరప పొడి",
			qtyText: `${packs(spice * 1.6) * 100} gms అంచనా`,
			count: packs(spice * 1.6),
			defaultProductId: 679,
			match: "chilly|chilli|chili",
			catId: "SPICES_PODIS"
		},
		{
			slotKey: "fam_jeera",
			label: "జీలకర్ర",
			qtyText: `${packs(food * .65) * 100} gms అంచనా`,
			count: packs(food * .65),
			defaultProductId: 525,
			match: "jeera|cumin",
			catId: "SPICES_PODIS"
		},
		{
			slotKey: "fam_mustard",
			label: "ఆవాలు",
			qtyText: `${packs(food * .55) * 100} gms అంచనా`,
			count: packs(food * .55),
			defaultProductId: 527,
			match: "mustard (big)|mustard (small)|mustard big|mustard small|ter mustard",
			catId: "SPICES_PODIS"
		},
		{
			slotKey: "fam_fenugreek",
			label: "మెంతులు",
			qtyText: `${packs(food * .35) * 100} gms అంచనా`,
			count: packs(food * .35),
			defaultProductId: 631,
			match: "fenugreek|methi",
			catId: "SPICES_PODIS"
		},
		{
			slotKey: "fam_coriander",
			label: "ధనియాలు",
			qtyText: `${packs(food * .8) * 100} gms అంచనా`,
			count: packs(food * .8),
			defaultProductId: 687,
			match: "coriander",
			catId: "SPICES_PODIS"
		},
		{
			slotKey: "fam_pepper",
			label: "మిరియాలు",
			qtyText: `${packs(food * .25) * 100} gms అంచనా`,
			count: packs(food * .25),
			defaultProductId: 520,
			match: "pepper",
			catId: "SPICES_PODIS"
		},
		{
			slotKey: "fam_salt",
			label: "సైంధవ లవణం",
			qtyText: `${packs(total * .25)} kg అంచనా`,
			count: packs(total * .25),
			defaultProductId: 1,
			match: "rock salt",
			catId: "SWEET_SALT"
		},
		{
			slotKey: "fam_jaggery",
			label: "బెల్లం & తేనె",
			qtyText: `${packs(food * .8) * 500} gms అంచనా`,
			count: packs(food * .8),
			defaultProductId: 480,
			match: "jaggery|brown sugar|khandsari|pur honey|forest honey|safe wild forest honey",
			catId: "SWEET_SALT"
		}
	].map((b) => ({
		slotKey: b.slotKey,
		label: b.label,
		qtyText: b.qtyText,
		count: b.count,
		defaultProductId: b.defaultProductId,
		variants: variantsFor(b.match, b.catId)
	})).filter((s) => s.variants.length > 0);
}
var nityaItems = [
	{
		id: "desi_ghee",
		cat: "OILS",
		te: "దేశీ ఆవు నెయ్యి & పంచగవ్య ఘృతం",
		match: "ghee|ghrit"
	},
	{
		id: "safflower_oil",
		cat: "OILS",
		te: "కుసుమ నూనె",
		match: "safflower oil"
	},
	{
		id: "groundnut_oil",
		cat: "OILS",
		te: "పల్లీ నూనె",
		match: "groundnut oil"
	},
	{
		id: "sesame_oil",
		cat: "OILS",
		te: "నువ్వుల నూనె",
		match: "sesame oil"
	},
	{
		id: "coconut_oil",
		cat: "OILS",
		te: "కొబ్బరి నూనె",
		match: "coconut oil"
	},
	{
		id: "mustard_deepam_oil",
		cat: "OILS",
		te: "ఆవాల, ఆముదం & దీపం నూనెలు",
		match: "mustard oil|castor oil|deepam oil"
	},
	{
		id: "brown_rice",
		cat: "RICE_MILLETS",
		te: "బియ్యం (ముడి, పాత & బాస్మతి)",
		match: "rice|basmati|basmathi"
	},
	{
		id: "biyyam_ravva",
		cat: "RICE_MILLETS",
		te: "బియ్యం & ఇడ్లీ రవ్వ",
		match: "idly rawa|idli rawa"
	},
	{
		id: "millets_all",
		cat: "RICE_MILLETS",
		te: "సిరిధాన్యాలు",
		match: "foxtail|kodo|little millet|barnyard|browntop|finger millet|jowar millet|pearl millet|proso millet"
	},
	{
		id: "millets_ravva",
		cat: "RICE_MILLETS",
		te: "మిల్లెట్స్ & గోధుమ రవ్వ",
		match: "upma rawa|upma rava|upma rama|bajra rawa|jowar rawa|makkai rawa|wheat rawa|daliya"
	},
	{
		id: "flours_poha",
		cat: "RICE_MILLETS",
		te: "పిండి, అటుకులు & ఫ్లేక్స్",
		match: "flour|poha|beaten rice|flakes"
	},
	{
		id: "tur_dal",
		cat: "PULSES",
		te: "కందిపప్పు",
		match: "tur dal|toor dal"
	},
	{
		id: "moong_dal",
		cat: "PULSES",
		te: "పెసరపప్పు & పెసలు",
		match: "moong|mung"
	},
	{
		id: "urad_dal",
		cat: "PULSES",
		te: "మినప్పప్పు & మినుములు",
		match: "urad"
	},
	{
		id: "chana_groundnut",
		cat: "PULSES",
		te: "శనగలు, పల్లీలు & రాజ్మా",
		match: "chana|channa|groundnut|peanuts|rajma|kidney beans|bengal gram"
	},
	{
		id: "turmeric_chilli",
		cat: "SPICES_SWEET",
		te: "పసుపు & మిరప పొడి",
		match: "turmeric|chilly|chilli|chili"
	},
	{
		id: "jeera_mustard",
		cat: "SPICES_SWEET",
		te: "జీలకర్ర, ఆవాలు, మెంతులు & ధనియాలు",
		match: "jeera|cumin|mustard|fenugreek|coriander"
	},
	{
		id: "garam_masala_podis",
		cat: "SPICES_SWEET",
		te: "మిరియాలు & గరం మసాలా",
		match: "pepper|cardamom|clove|cinnamon|garam|spice powder"
	},
	{
		id: "salt_jaggery_honey",
		cat: "SPICES_SWEET",
		te: "సైంధవ లవణం, బెల్లం & తేనె",
		match: "rock salt|jaggery|brown sugar|khandsari|pur honey|forest honey|safe wild forest honey"
	},
	{
		id: "agarbatti_dhoop",
		cat: "HOME_POOJA",
		te: "అగరబత్తీలు, ధూప్ & కర్పూరం",
		match: "agarbathi|agarbatti|batti|dhoop|sambrani|camphor|wicks"
	},
	{
		id: "handwash_soaps",
		cat: "HOME_POOJA",
		te: "హ్యాండ్ వాష్, సబ్బులు & క్లీనర్లు",
		match: "hand wash|liquid soap|soap|floor cleaner|dish wash|dishwash|toilet cleaner"
	}
].map((c) => {
	const variants = variantsFor(c.match, c.id);
	return {
		id: c.id,
		cat: c.cat,
		te: c.te,
		variants,
		defaultId: variants[0]?.id ?? 0
	};
}).filter((i) => i.variants.length > 0);
var NITYA_TABS = [
	{
		id: "ALL",
		te: "అన్నీ"
	},
	{
		id: "OILS",
		te: "నెయ్యి & నూనెలు"
	},
	{
		id: "RICE_MILLETS",
		te: "బియ్యం & సిరిధాన్యాలు"
	},
	{
		id: "PULSES",
		te: "పప్పులు & పల్లీలు"
	},
	{
		id: "SPICES_SWEET",
		te: "పసుపు, కారం & తీపి"
	},
	{
		id: "HOME_POOJA",
		te: "సబ్బులు & పూజ"
	}
];
var WHATSAPP_PHONE = "918885445486";
function modeLabel(mode) {
	if (mode === "KMR_PICKUP") return "Kamareddy Shop Pickup";
	if (mode === "KMR_DOOR") return "Kamareddy Door Delivery";
	return "Hyderabad Porter";
}
var useShop = create()(persist((set, get) => ({
	cart: {},
	name: "",
	phone: "",
	address: "",
	landmark: "",
	km: "",
	mode: "HYD_PORTER",
	noticeSeen: false,
	basketOpen: false,
	add: (id, delta = 1) => {
		const cart = { ...get().cart };
		const next = (Number(cart[id]) || 0) + delta;
		if (next <= 0) delete cart[id];
		else cart[id] = Math.min(999, next);
		set({ cart });
	},
	setQty: (id, qty) => {
		const cart = { ...get().cart };
		const n = Math.floor(Number(qty));
		if (!Number.isFinite(n) || n <= 0) delete cart[id];
		else cart[id] = Math.min(999, n);
		set({ cart });
	},
	clearCart: () => set({ cart: {} }),
	setField: (field, value) => {
		if (field === "name") set({ name: value });
		else if (field === "phone") set({ phone: value });
		else if (field === "address") set({ address: value });
		else if (field === "landmark") set({ landmark: value });
		else set({ km: value });
	},
	setMode: (mode) => set({ mode }),
	setKm: (km) => set({ km }),
	setNoticeSeen: (noticeSeen) => set({ noticeSeen }),
	setBasketOpen: (basketOpen) => set({ basketOpen })
}), {
	name: "vaaav-naturals-shop",
	storage: createJSONStorage(() => localStorage),
	skipHydration: true,
	partialize: (s) => ({
		cart: s.cart,
		name: s.name,
		phone: s.phone,
		address: s.address,
		landmark: s.landmark,
		km: s.km,
		mode: s.mode,
		noticeSeen: s.noticeSeen
	})
}));
function openBasket() {
	if (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches) {
		document.getElementById("basket")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
		return;
	}
	useShop.getState().setBasketOpen(true);
}
var MODES = [
	{
		id: "HYD_PORTER",
		label: "Hyd Porter"
	},
	{
		id: "KMR_PICKUP",
		label: "KMR Pickup"
	},
	{
		id: "KMR_DOOR",
		label: "KMR Delivery"
	}
];
function BasketPanel({ onClose }) {
	const cart = useShop((s) => s.cart);
	const name = useShop((s) => s.name);
	const phone = useShop((s) => s.phone);
	const address = useShop((s) => s.address);
	const landmark = useShop((s) => s.landmark);
	const km = useShop((s) => s.km);
	const mode = useShop((s) => s.mode);
	const add = useShop((s) => s.add);
	const setQty = useShop((s) => s.setQty);
	const clearCart = useShop((s) => s.clearCart);
	const setField = useShop((s) => s.setField);
	const setMode = useShop((s) => s.setMode);
	const setKm = useShop((s) => s.setKm);
	const [error, setError] = (0, import_react.useState)("");
	const [errorField, setErrorField] = (0, import_react.useState)("");
	const [lookup, setLookup] = (0, import_react.useState)("idle");
	const [gpsNote, setGpsNote] = (0, import_react.useState)("");
	const bill = payable(cart, mode, parseFloat(km) || 0);
	const fieldClass = (field) => `min-h-11 w-full rounded-xl border bg-cream px-3 text-base text-ink outline-none focus:border-leaf ${errorField === field ? "border-danger" : "border-line"}`;
	async function findKm() {
		const q = landmark.trim();
		if (q.length < 3) {
			setErrorField("landmark");
			setError("దయచేసి Landmark / Area పేరు నమోదు చేయండి.");
			return;
		}
		setLookup("loading");
		setError("");
		try {
			const data = await (await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(`${q}, Hyderabad, Telangana, India`)}`)).json();
			if (data?.[0]) {
				setKm(String(roadKmFromMusheerabad(parseFloat(data[0].lat), parseFloat(data[0].lon))));
				setLookup("idle");
				setErrorField("");
			} else setLookup("miss");
		} catch {
			setLookup("miss");
		}
	}
	function useGps() {
		if (!navigator.geolocation) {
			setGpsNote("ఈ ఫోన్‌లో GPS లేదు. ఏరియా ఎంచుకోండి.");
			return;
		}
		setGpsNote("చూస్తున్నాం…");
		navigator.geolocation.getCurrentPosition((pos) => {
			setKm(String(roadKmFromMusheerabad(pos.coords.latitude, pos.coords.longitude)));
			setGpsNote("ముషీరాబాద్ నుండి దూరం సెట్ అయింది.");
			setErrorField("");
		}, () => setGpsNote("లొకేషన్ అనుమతి లేదు. ఏరియా ఎంచుకోండి లేదా KM టైప్ చేయండి."), {
			enableHighAccuracy: true,
			timeout: 8e3
		});
	}
	function placeOrder() {
		if (bill.items === 0) {
			setErrorField("cart");
			setError("దయచేసి ముందుగా బాస్కెట్‌లో సరుకులు జోడించండి.");
			return;
		}
		if (!name.trim()) {
			setErrorField("name");
			setError("దయచేసి మీ పేరు నమోదు చేయండి.");
			return;
		}
		if (phone.length !== 10) {
			setErrorField("phone");
			setError("దయచేసి 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి.");
			return;
		}
		if (mode !== "KMR_PICKUP" && !address.trim()) {
			setErrorField("address");
			setError("దయచేసి పూర్తి చిరునామా నమోదు చేయండి.");
			return;
		}
		if (mode === "HYD_PORTER" && !(parseFloat(km) > 0)) {
			setErrorField("km");
			setError("హైదరాబాద్ డెలివరీకి దూరం (KM) నమోదు చేయండి.");
			return;
		}
		setError("");
		setErrorField("");
		const lines = [
			"*VAAAV NATURALS - STORE ORDER BILL*",
			`Name: ${name.trim()}`,
			`Phone: ${phone}`,
			`Address: ${address.trim() || "Kamareddy Shop Pickup"}`,
			`Mode: ${modeLabel(mode)}`,
			mode === "HYD_PORTER" ? `Distance: ${km} km` : "",
			`Weight: ${bill.weight} kg`,
			"--------------------------------",
			...bill.lines.map((row, i) => `${i + 1}. ${row.product.name} [${row.product.qty}] x ${row.qty} = Rs.${row.line}`),
			"--------------------------------",
			`Subtotal: Rs.${inr(bill.sub)}`,
			`Slab Discount (${bill.rate}%): - Rs.${inr(bill.discount)}`,
			`Delivery: + Rs.${inr(bill.delivery)}`,
			`*NET PAYABLE: Rs.${inr(bill.total)}*`,
			"--------------------------------",
			"Pre-Paid Order • Porter Dispatch daily 6:00 PM"
		].filter(Boolean);
		window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-paper",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 bg-leaf px-4 py-3 text-paper",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBasket, { className: "size-5 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "truncate text-base font-extrabold",
						children: [
							"Your Basket (",
							bill.items,
							")"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded-full bg-paper/15 px-2 py-1 text-xs font-bold tabular-nums",
							children: [bill.weight, " kg"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => bill.items && clearCart(),
							className: "inline-flex min-h-9 items-center gap-1 rounded-full bg-danger px-3 text-xs font-extrabold text-paper",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }), " Reset"]
						}),
						onClose ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "inline-flex min-h-9 items-center rounded-full bg-paper/15 px-3 text-xs font-extrabold",
							children: "Close"
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 space-y-3 overflow-y-auto bg-cream/70 p-3",
				children: [bill.lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-8 text-center text-sm text-muted",
					children: "Your Basket is empty. ఉత్పత్తులను జోడించండి."
				}) : bill.lines.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 rounded-2xl border border-line bg-paper p-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-extrabold text-ink",
							children: row.product.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate text-xs text-muted",
							children: [
								row.product.brand,
								" · ",
								row.product.qty,
								" · ₹",
								row.product.price
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Decrease",
								onClick: () => add(row.product.id, -1),
								className: "inline-flex size-9 items-center justify-center rounded-full bg-cream",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								"aria-label": "Quantity",
								inputMode: "numeric",
								className: "w-8 bg-transparent text-center text-sm font-extrabold tabular-nums outline-none",
								value: row.qty,
								onChange: (e) => setQty(row.product.id, Number(e.target.value))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Increase",
								onClick: () => add(row.product.id, 1),
								className: "inline-flex size-9 items-center justify-center rounded-full bg-cream",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "w-14 text-right text-sm font-extrabold tabular-nums",
								children: ["₹", row.line]
							})
						]
					})]
				}, row.product.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 rounded-2xl border border-line bg-paper p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-leaf",
								children: "కస్టమర్ & డెలివరీ వివరాలు *"
							}), error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-right text-xs font-bold text-danger",
								children: error
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass("name"),
								placeholder: "మీ పేరు (Name)*",
								value: name,
								onChange: (e) => {
									setField("name", e.target.value);
									setErrorField("");
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass("phone"),
								inputMode: "numeric",
								maxLength: 10,
								placeholder: "ఫోన్ (10 అంకెలు)*",
								value: phone,
								onChange: (e) => {
									setField("phone", e.target.value.replace(/\D/g, "").slice(0, 10));
									setErrorField("");
								}
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-1",
							children: MODES.map((m) => {
								const active = mode === m.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMode(m.id),
									className: `min-h-11 rounded-xl border px-1 text-xs font-extrabold ${active ? "border-leaf bg-leaf text-paper" : "border-line bg-paper text-ink"}`,
									children: m.label
								}, m.id);
							})
						}),
						mode === "HYD_PORTER" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-xl border border-line bg-cream p-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs font-bold text-leaf",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ముషీరాబాద్ నుండి దూరం" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: useGps,
										className: "inline-flex min-h-9 items-center gap-1 rounded-lg bg-leaf px-2 text-xs font-extrabold text-paper",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "size-3.5" }), " GPS"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass("landmark"),
										placeholder: "Landmark / Area",
										value: landmark,
										onChange: (e) => {
											setField("landmark", e.target.value);
											setErrorField("");
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void findKm(),
										className: "inline-flex min-h-11 shrink-0 items-center rounded-xl bg-gold px-3 text-xs font-extrabold text-ink",
										children: lookup === "loading" ? "…" : "Find KM"
									})]
								}),
								lookup === "miss" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-danger",
									children: "దొరకలేదు. ఏరియా ఎంచుకోండి లేదా KM టైప్ చేయండి."
								}) : null,
								gpsNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: gpsNote
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										className: "min-h-11 rounded-xl border border-line bg-paper px-2 text-sm",
										value: AREAS.some((a) => a.km === km) ? km : "",
										onChange: (e) => {
											if (e.target.value) setKm(e.target.value);
											setErrorField("");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "ఏరియా ఎంచుకోండి"
										}), AREAS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: a.km,
											children: a.label
										}, a.km))]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass("km"),
										inputMode: "decimal",
										placeholder: "KM*",
										value: km,
										onChange: (e) => {
											setKm(e.target.value.replace(/[^\d.]/g, ""));
											setErrorField("");
										}
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex justify-between text-xs font-bold text-leaf",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bill.porter.vehicle }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums",
										children: [
											"Base ₹",
											bill.porter.base,
											" + ₹",
											bill.porter.perKm,
											"/km"
										]
									})]
								})
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${fieldClass("address")} min-h-20 resize-none py-2`,
							rows: 2,
							placeholder: "పూర్తి డెలివరీ చిరునామా (ఇంటి నం., ఏరియా)*",
							value: address,
							onChange: (e) => {
								setField("address", e.target.value);
								setErrorField("");
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 rounded-xl border border-line bg-cream p-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Subtotal",
									value: `₹${inr(bill.sub)}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: `Slab Discount (${bill.rate}%)`,
									value: `− ₹${inr(bill.discount)}`,
									gold: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: bill.porter.label,
									value: `+ ₹${inr(bill.delivery)}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-t border-line pt-2 text-base font-extrabold text-leaf",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total to Pay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums",
										children: ["₹", inr(bill.total)]
									})]
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-line bg-paper p-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: placeOrder,
					className: "inline-flex min-h-12 w-full flex-col items-center justify-center rounded-2xl bg-leaf text-paper",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 text-sm font-extrabold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-5 text-gold" }), " Order on WhatsApp"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold text-gold-soft",
						children: "వాట్సాప్ ద్వారా ఆర్డర్ చేయండి (Pre-Paid)"
					})]
				})
			})
		]
	});
}
function Row({ label, value, gold = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center justify-between ${gold ? "font-bold text-gold" : "text-muted"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-bold tabular-nums text-ink",
			children: value
		})]
	});
}
function QtyControl({ id, block = false }) {
	const qty = useShop((s) => Number(s.cart[id]) || 0);
	const add = useShop((s) => s.add);
	const setQty = useShop((s) => s.setQty);
	if (qty <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: () => add(id, 1),
		className: `inline-flex min-h-11 items-center justify-center rounded-full border-2 border-leaf px-4 text-sm font-extrabold text-leaf transition hover:bg-leaf hover:text-paper ${block ? "w-full" : ""}`,
		children: "+ ADD"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `inline-flex items-center overflow-hidden rounded-full bg-leaf text-paper ${block ? "w-full justify-between" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Decrease",
				onClick: () => add(id, -1),
				className: "inline-flex size-11 items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				"aria-label": "Quantity",
				inputMode: "numeric",
				className: "w-8 bg-transparent text-center text-sm font-extrabold tabular-nums text-paper outline-none",
				value: qty,
				onChange: (e) => setQty(id, Number(e.target.value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Increase",
				onClick: () => add(id, 1),
				className: "inline-flex size-11 items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
			})
		]
	});
}
function NityaCalculator({ open, onToggle }) {
	const [tab, setTab] = (0, import_react.useState)("ALL");
	const cart = useShop((s) => s.cart);
	const mode = useShop((s) => s.mode);
	const km = useShop((s) => s.km);
	const bill = payable(cart, mode, parseFloat(km) || 0);
	const rows = tab === "ALL" ? nityaItems : nityaItems.filter((i) => i.cat === tab);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "calculator",
		className: "scroll-mt-36 overflow-hidden rounded-3xl border border-gold/40 bg-paper shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 bg-gold px-4 py-3 text-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex size-11 shrink-0 items-center justify-center rounded-xl bg-leaf text-gold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-extrabold sm:text-base",
						children: "నిత్యావసరాలు — Monthly Calculator"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold",
						children: "పరిమాణం టైప్ చేయండి లేదా +/− తో మార్చండి"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "rounded-full bg-paper px-3 py-1 text-sm font-extrabold tabular-nums text-leaf",
					children: ["₹", inr(bill.sub, 0)]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onToggle,
					className: "inline-flex min-h-11 items-center gap-1 rounded-full bg-leaf px-3 text-xs font-extrabold text-paper",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-4 transition ${open ? "rotate-180" : ""}` }), open ? "Hide" : "Open Calculator"]
				})]
			})]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3 bg-leaf p-3 text-paper sm:p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2 overflow-x-auto pb-1",
					children: NITYA_TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTab(t.id),
						className: `shrink-0 rounded-full px-3 py-2 text-xs font-extrabold ${tab === t.id ? "bg-gold text-ink" : "bg-paper/10 text-paper"}`,
						children: t.te
					}, t.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid max-h-[28rem] grid-cols-1 gap-2 overflow-y-auto xl:grid-cols-2",
					children: rows.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NityaRow, { item }, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 border-t border-paper/20 pt-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"ఎంచుకున్నవి: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-gold",
							children: bill.items
						}),
						" · ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [bill.weight, " kg"] })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: openBasket,
						className: "inline-flex min-h-11 items-center rounded-full bg-gold px-4 text-sm font-extrabold text-ink",
						children: "Calculator → Basket"
					})]
				})
			]
		}) : null]
	});
}
function NityaRow({ item }) {
	const [variantId, setVariantId] = (0, import_react.useState)(item.defaultId);
	const active = item.variants.find((v) => v.id === variantId) ?? item.variants[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2 rounded-2xl border border-leaf/10 bg-paper p-3 text-ink sm:flex-row sm:items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1 space-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-sm font-extrabold text-leaf",
					children: item.te
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "shrink-0 rounded-full bg-gold-soft px-2 py-0.5 text-xs font-extrabold text-ink",
					children: [item.variants.length, " రకాలు"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				value: active.id,
				onChange: (e) => setVariantId(Number(e.target.value)),
				className: "min-h-11 w-full rounded-lg border border-line bg-cream px-2 text-xs font-bold",
				children: item.variants.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
					value: v.id,
					children: [
						v.name,
						" (",
						v.brand,
						") [",
						v.qty,
						"] — ₹",
						v.price
					]
				}, v.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QtyControl, {
			id: active.id,
			block: true
		})]
	});
}
var ICONS = {
	ALL: LayoutGrid,
	BIYYAM: Wheat,
	BIYYAM_RAVVA: Wheat,
	MILLETS: Leaf,
	MILLETS_RAVVA: Leaf,
	FLOURS_POHA: CookingPot,
	GHEE: Droplets,
	OILS: Droplets,
	DALS: Leaf,
	SPICES_PODIS: Flame,
	SWEET_SALT: Sparkles,
	AGARBATTILU: Flame,
	DHOOP_CONES: Cloud,
	POOJA_OTHER: Sparkles,
	HAND_WASH: Hand,
	CLEANERS: SprayCan,
	SOAPS_CARE: Sparkles,
	SEEDS_AYUR: Leaf,
	BOOKS: BookOpen
};
function Catalog({ query, catId, brand, onCat, onBrand, onReset }) {
	const [sort, setSort] = (0, import_react.useState)("AZ");
	const [page, setPage] = (0, import_react.useState)(1);
	const active = [...QUICK, ...SHELVES].find((c) => c.id === catId) ?? SHELVES[0];
	const matching = (0, import_react.useMemo)(() => products.filter((p) => matchesRule(p.name, active.match, active.id)), [active.match, active.id]);
	const availableBrands = (0, import_react.useMemo)(() => brands.filter((b) => matching.some((p) => p.brand === b)), [matching]);
	const filtered = (0, import_react.useMemo)(() => filterCatalog({
		catId: active.id,
		match: active.match,
		brand,
		query,
		sort
	}), [
		active.id,
		active.match,
		brand,
		query,
		sort
	]);
	const totalPages = Math.max(1, Math.ceil(filtered.length / 24));
	const safePage = Math.min(page, totalPages);
	const start = (safePage - 1) * 24;
	const pageItems = filtered.slice(start, start + 24);
	const dirty = Boolean(query.trim()) || catId !== "ALL" && catId !== "N_ALL" || brand !== "ALL";
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [
		query,
		catId,
		brand,
		sort
	]);
	function pickCat(id) {
		onCat(id);
		setPage(1);
	}
	function go(n) {
		setPage(n);
		document.getElementById("products")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "nitya",
				className: "scroll-mt-36 rounded-3xl border border-line bg-paper p-4 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-extrabold text-leaf",
						children: "నిత్యావసరాలు"
					}), dirty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onReset,
						className: "inline-flex min-h-10 items-center rounded-full bg-gold-soft px-3 text-xs font-extrabold text-danger",
						children: "Reset filters"
					}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillGrid, { children: QUICK.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
					active: catId === c.id,
					label: c.te,
					count: categoryCounts[c.id] ?? 0,
					onClick: () => pickCat(c.id)
				}, c.id)) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "shelves",
				className: "scroll-mt-36 rounded-3xl border border-line bg-paper p-4 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex flex-wrap items-end justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-extrabold text-leaf",
						children: "సరుకుల విభాగాలు"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-extrabold text-gold",
						children: ["ఎంచుకున్నది: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-leaf",
							children: active.te
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillGrid, { children: SHELVES.map((c) => {
					const Icon = ICONS[c.id] ?? LayoutGrid;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						active: catId === c.id,
						label: c.te,
						count: categoryCounts[c.id] ?? 0,
						icon: Icon,
						onClick: () => pickCat(c.id)
					}, c.id);
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "brands",
				className: "scroll-mt-36 rounded-3xl border border-line bg-paper p-4 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex flex-wrap items-end justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-extrabold text-leaf",
						children: catId === "ALL" || catId === "N_ALL" ? `అన్ని బ్రాండ్లు (${availableBrands.length})` : `${active.te} బ్రాండ్లు (${availableBrands.length})`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold text-leaf",
						children: [
							availableBrands.length,
							" Brands · ",
							matching.length,
							" Items"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PillGrid, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
					active: brand === "ALL",
					label: "All Brands",
					count: matching.length,
					onClick: () => {
						onBrand("ALL");
						setPage(1);
					}
				}), availableBrands.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
					active: brand === b,
					label: b,
					count: matching.filter((p) => p.brand === b).length,
					onClick: () => {
						onBrand(b);
						setPage(1);
					}
				}, b))] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "products",
				className: "scroll-mt-36 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-paper px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-base font-extrabold text-leaf",
							children: ["ఉత్పత్తులు ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm text-gold",
								children: [
									"(",
									filtered.length,
									")"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-muted",
							children: filtered.length === 0 ? "No matching products." : `Showing ${start + 1}–${Math.min(start + 24, filtered.length)} of ${filtered.length}`
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-xs font-bold text-muted",
							children: ["Sort", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: sort,
								onChange: (e) => {
									setSort(e.target.value);
									setPage(1);
								},
								className: "min-h-11 rounded-xl border border-line bg-cream px-3 text-sm font-extrabold text-leaf",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "AZ",
										children: "Name A–Z"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ZA",
										children: "Name Z–A"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "PRICE_LOW",
										children: "Price Low–High"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "PRICE_HIGH",
										children: "Price High–Low"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "SKU",
										children: "SKU"
									})
								]
							})]
						})]
					}),
					pageItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-2xl border border-line bg-paper p-8 text-center text-sm text-muted",
						children: "ఈ ఫిల్టర్‌కు ఉత్పత్తులు లేవు. Reset filters నొక్కండి."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4",
						children: pageItems.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "vn-card flex flex-col justify-between rounded-2xl border border-line bg-paper p-3 shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex items-center justify-between gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "rounded-md bg-cream px-1.5 py-0.5 text-xs font-extrabold text-leaf",
										children: ["SKU #", p.id]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-leaf px-2 py-0.5 text-xs font-bold text-paper",
										children: "Organic"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs font-extrabold uppercase tracking-wide text-gold",
										children: p.brand
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 rounded-md bg-gold-soft px-2 py-0.5 text-xs font-extrabold text-ink",
										children: p.qty
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-1 line-clamp-2 text-sm font-extrabold leading-snug text-ink",
									children: p.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 truncate text-xs font-semibold text-leaf",
									children: p.teluguName
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 border-t border-line pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-base font-extrabold tabular-nums text-ink",
									children: ["₹", p.price]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QtyControl, {
										id: p.id,
										block: true
									})
								})]
							})]
						}, p.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-paper p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-muted",
							children: [
								"Page ",
								safePage,
								" of ",
								totalPages
							]
						}), totalPages > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: safePage === 1,
									onClick: () => go(safePage - 1),
									className: "inline-flex min-h-11 items-center rounded-full bg-cream px-3 text-xs font-extrabold text-leaf disabled:opacity-40",
									children: "← Prev"
								}),
								pageWindow(safePage, totalPages).map((n, i, arr) => {
									const prev = arr[i - 1];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1",
										children: [prev && n - prev > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-1 text-muted",
											children: "…"
										}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => go(n),
											className: `inline-flex size-11 items-center justify-center rounded-full text-xs font-extrabold ${n === safePage ? "bg-leaf text-paper" : "bg-cream text-leaf"}`,
											children: n
										})]
									}, n);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: safePage === totalPages,
									onClick: () => go(safePage + 1),
									className: "inline-flex min-h-11 items-center rounded-full bg-leaf px-3 text-xs font-extrabold text-paper disabled:opacity-40",
									children: "Next →"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-muted",
							children: [
								"All ",
								filtered.length,
								" items"
							]
						})]
					})
				]
			})
		]
	});
}
function pageWindow(current, total) {
	return [.../* @__PURE__ */ new Set([
		1,
		total,
		current - 2,
		current - 1,
		current,
		current + 1,
		current + 2
	])].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
}
function PillGrid({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4",
		children
	});
}
function Pill({ active, label, count, onClick, icon: Icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		title: label,
		onClick,
		className: `flex min-h-11 items-center justify-between gap-2 rounded-full border px-3 text-left text-xs font-bold ${active ? "border-leaf bg-leaf text-paper" : "border-line bg-cream text-leaf"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex min-w-0 items-center gap-1.5",
			children: [Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5 shrink-0 text-gold" }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: label
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `shrink-0 rounded-full px-1.5 py-0.5 text-xs font-extrabold tabular-nums ${active ? "bg-gold text-ink" : "bg-paper text-muted"}`,
			children: count
		})]
	});
}
function useEscape(onClose, active) {
	(0, import_react.useEffect)(() => {
		if (!active) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [active, onClose]);
}
function NoticeModal({ open, onClose }) {
	const setNoticeSeen = useShop((s) => s.setNoticeSeen);
	useEscape(onClose, open);
	if (!open) return null;
	const close = () => {
		setNoticeSeen(true);
		onClose();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-3 sm:items-center",
		onClick: (e) => e.target === e.currentTarget && close(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "notice-title",
			className: "max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-leaf/30 bg-paper p-5 shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 border-b border-line pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex size-11 items-center justify-center rounded-xl bg-leaf text-sm font-extrabold text-gold",
							children: "VN"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "notice-title",
							className: "text-lg font-extrabold text-leaf",
							children: "VAAAV NATURALS"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-gold",
							children: "100% Organic & Natural Digital Showroom"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Close notice",
						onClick: close,
						className: "inline-flex size-11 items-center justify-center rounded-full bg-cream text-ink",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 space-y-3 text-sm leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-2xl border border-leaf/20 bg-leaf-soft p-3 font-bold text-ink",
							children: "భాగ్యనగర్ / హైదరాబాద్ / సికింద్రాబాద్ / సైబరాబాద్ వాసులకు మన ఆర్గానిక్ ఉత్పత్తుల సేవలు ప్రారంభం అయ్యాయి."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-gold/40 bg-gold-soft p-3 text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "mb-1 block",
								children: "గమనిక:"
							}), "Organic Produce ధర ఎక్కువై భారం, తోడుగా Customer లకు Door Delivery రవాణా చార్జీలు భారం అవుతున్నాయి; అనే ఉద్దేశంతో మనకొరకు మనం Discount లను ప్రవేశపెట్టుకున్నాము. Compensation ఆధారంగా Comfort feel అవుదాం, మీ కృషి అవసరం. మున్ముందు Natural Farming వి మరిన్ని ఉత్పత్తులు అందించడానికి ఇదే మన తొలిమెట్టు — ధన్యవాదములు."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-danger/20 bg-cream p-3 text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "mb-1 block text-danger",
								children: "ఆర్డర్ & డెలివరీ నియమాలు"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "list-disc space-y-1 pl-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"ప్రస్తుతం ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pre Paid Order" }),
										" పద్ధతిలో పని చేస్తున్నాము."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"సరుకుల లభ్యత చూసి ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "confirmation తీసుకున్న తర్వాత" }),
										" డెలివరీ అవుతుంది."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"ప్రతి రోజు ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "6:00 PM తర్వాత" }),
										" సరుకులు ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Porter" }),
										" ద్వారా డోర్ డెలివరీకి వెళ్తాయి."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"అనుకోని పరిస్థితులలో డెలివరీకి ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1 నుంచి 2 రోజులు" }),
										" పట్టవచ్చు."
									] })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-2xl border border-line bg-leaf-soft p-3 font-bold text-ink",
							children: "Kamareddy వారికి Shop Pickup మరియు Door Delivery సదుపాయం కలదు."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: close,
					className: "mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-leaf text-sm font-extrabold text-paper",
					children: "షాపింగ్ ప్రారంభిద్దాము"
				})
			]
		})
	});
}
function OffersModal({ open, onClose }) {
	useEscape(onClose, open);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-3 sm:items-center",
		onClick: (e) => e.target === e.currentTarget && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "offers-title",
			className: "w-full max-w-md rounded-3xl border border-line bg-paper p-5 shadow-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between gap-3 border-b border-line pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "offers-title",
					className: "text-base font-extrabold text-leaf",
					children: "స్లాబ్ డిస్కౌంట్ ఆఫర్లు"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close offers",
					onClick: onClose,
					className: "inline-flex size-11 items-center justify-center rounded-full bg-cream",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2",
				children: SLABS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-leaf/15 bg-leaf-soft p-3 text-sm font-extrabold text-leaf",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-gold",
						children: s.pct
					})]
				}, s.label))
			})]
		})
	});
}
var AGE = [
	{
		key: "Child",
		label: "1–5 సం."
	},
	{
		key: "Teen",
		label: "6–17 సం."
	},
	{
		key: "Adult",
		label: "18–55 సం."
	},
	{
		key: "Senior",
		label: "56+ సం."
	}
];
function FamilyPlanner({ open, onToggle }) {
	const [counts, setCounts] = (0, import_react.useState)(EMPTY_FAMILY);
	const [picked, setPicked] = (0, import_react.useState)({});
	const [extras, setExtras] = (0, import_react.useState)([]);
	const [manualQ, setManualQ] = (0, import_react.useState)("");
	const [manualId, setManualId] = (0, import_react.useState)("");
	const [manualQty, setManualQty] = (0, import_react.useState)(1);
	const add = useShop((s) => s.add);
	const head = familyHeadcount(counts);
	const auto = (0, import_react.useMemo)(() => autoFamilySlots(counts), [counts]);
	const slots = [...extras.flatMap((ex) => {
		const product = products.find((p) => p.id === ex.id);
		if (!product) return [];
		return [{
			slotKey: `manual_${ex.id}`,
			label: product.name,
			qtyText: `${ex.count} × ${product.qty}`,
			count: ex.count,
			variants: [product],
			defaultProductId: product.id
		}];
	}), ...auto];
	const manualOptions = (0, import_react.useMemo)(() => {
		const q = manualQ.trim().toLowerCase();
		if (q.length < 2) return [];
		return products.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.teluguName.toLowerCase().includes(q)).slice(0, 30);
	}, [manualQ]);
	function setCount(key, value) {
		setCounts((c) => ({
			...c,
			[key]: Math.max(0, Math.min(20, value || 0))
		}));
	}
	function chosenId(slot) {
		const want = picked[slot.slotKey] ?? slot.defaultProductId;
		return slot.variants.some((v) => v.id === want) ? want : slot.variants[0].id;
	}
	function addManual() {
		const id = typeof manualId === "number" ? manualId : manualOptions[0]?.id;
		if (!id) return;
		const qty = Math.max(1, manualQty || 1);
		setExtras((list) => {
			if (list.find((e) => e.id === id)) return list.map((e) => e.id === id ? {
				...e,
				count: e.count + qty
			} : e);
			return [...list, {
				id,
				count: qty
			}];
		});
	}
	function applyAll() {
		for (const slot of slots) add(chosenId(slot), slot.count);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "planner",
		className: "scroll-mt-36 overflow-hidden rounded-3xl border border-leaf/25 bg-paper shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 bg-leaf px-4 py-3 text-paper",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex size-11 shrink-0 items-center justify-center rounded-xl bg-paper/15 text-gold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-extrabold sm:text-base",
						children: "కుటుంబ నెలవారీ నిత్యావసరాల అంచనా"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-gold-soft",
						children: "వయస్సు నమోదు చేసి, ప్రతి బాక్స్‌లో బ్రాండ్ / సైజ్ ఎంచుకోండి"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-full bg-paper/15 px-3 py-1 text-xs font-extrabold text-gold",
						children: [head.total, " సభ్యులు"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setCounts(EMPTY_FAMILY);
							setPicked({});
							setExtras([]);
						},
						className: "inline-flex min-h-11 items-center gap-1 rounded-full bg-gold px-3 text-xs font-extrabold text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }), " Reset"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onToggle,
						className: "inline-flex min-h-11 items-center gap-1 rounded-full bg-leaf-soft px-3 text-xs font-extrabold text-leaf",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-4 transition ${open ? "rotate-180" : ""}` }), open ? "Hide" : "Open Planner"]
					})
				]
			})]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3 border-t border-line bg-cream p-3 sm:p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgeCard, {
						title: "మగవాళ్ళు",
						tone: "leaf",
						prefix: "m",
						total: head.males,
						counts,
						onChange: setCount
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgeCard, {
						title: "ఆడవాళ్లు",
						tone: "gold",
						prefix: "f",
						total: head.females,
						counts,
						onChange: setCount
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 rounded-2xl border border-line bg-gold-soft p-3 sm:flex-row sm:items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-leaf",
							children: "మరిన్ని సరుకులు"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: manualQ,
							onChange: (e) => {
								setManualQ(e.target.value);
								setManualId("");
							},
							placeholder: "ఉత్పత్తి వెతకండి (2 అక్షరాలు)",
							className: "min-h-11 flex-1 rounded-xl border border-line bg-paper px-3 text-sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: manualId,
							onChange: (e) => setManualId(e.target.value ? Number(e.target.value) : ""),
							className: "min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-paper px-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: manualOptions.length ? "ఎంచుకోండి" : "ముందు వెతకండి"
							}), manualOptions.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: p.id,
								children: [
									p.name,
									" (",
									p.brand,
									") [",
									p.qty,
									"] — ₹",
									p.price
								]
							}, p.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							inputMode: "numeric",
							value: manualQty,
							onChange: (e) => setManualQty(Math.max(1, Number(e.target.value) || 1)),
							className: "min-h-11 w-full rounded-xl border border-line bg-paper px-2 text-center text-sm font-extrabold sm:w-20"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: addManual,
							className: "inline-flex min-h-11 items-center justify-center gap-1 rounded-xl bg-gold px-4 text-sm font-extrabold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add"]
						})
					]
				}),
				head.total === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl border border-line bg-paper p-4 text-sm text-muted",
					children: "కుటుంబ సభ్యుల సంఖ్య నమోదు చేయండి."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid max-h-[28rem] grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2 xl:grid-cols-3",
					children: slots.map((slot) => {
						const id = chosenId(slot);
						const active = slot.variants.find((v) => v.id === id) ?? slot.variants[0];
						const manual = slot.slotKey.startsWith("manual_");
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex flex-col gap-2 rounded-2xl border p-3 ${manual ? "border-gold bg-gold-soft" : "border-line bg-paper"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-ink",
										children: slot.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 rounded-full bg-leaf-soft px-2 py-0.5 text-xs font-extrabold text-leaf",
										children: slot.qtyText
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: id,
									onChange: (e) => setPicked((m) => ({
										...m,
										[slot.slotKey]: Number(e.target.value)
									})),
									className: "min-h-11 w-full rounded-lg border border-line bg-cream px-2 text-xs font-bold",
									children: slot.variants.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: v.id,
										children: [
											v.name,
											" (",
											v.brand,
											") [",
											v.qty,
											"] — ₹",
											v.price
										]
									}, v.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 border-t border-line pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-extrabold tabular-nums text-gold",
										children: [
											slot.count,
											" × ₹",
											active.price,
											" = ₹",
											slot.count * active.price
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => add(active.id, slot.count),
											className: "inline-flex min-h-9 items-center rounded-full bg-leaf px-3 text-xs font-extrabold text-paper",
											children: "+ Add"
										}), manual ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Remove",
											onClick: () => setExtras((list) => list.filter((e) => `manual_${e.id}` !== slot.slotKey)),
											className: "inline-flex size-9 items-center justify-center text-danger",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
										}) : null]
									})]
								})
							]
						}, slot.slotKey);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: applyAll,
					disabled: slots.length === 0,
					className: "inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-leaf px-4 text-sm font-extrabold text-paper disabled:opacity-40",
					children: "Create Monthly Plan & Add All to Basket"
				})
			]
		}) : null]
	});
}
function AgeCard({ title, tone, prefix, total, counts, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-line bg-paper p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-extrabold text-leaf",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: `rounded-full px-2 py-0.5 text-xs font-extrabold ${tone === "leaf" ? "bg-leaf-soft text-leaf" : "bg-gold-soft text-ink"}`,
				children: ["మొత్తం: ", total]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
			children: AGE.map((age) => {
				const key = `${prefix}${age.key}`;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "rounded-xl border border-line bg-cream p-2 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs font-bold text-muted",
						children: age.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						inputMode: "numeric",
						value: counts[key],
						onChange: (e) => onChange(key, Number(e.target.value)),
						className: "mt-1 min-h-11 w-full rounded-lg border border-line bg-paper text-center text-base font-extrabold"
					})]
				}, key);
			})
		})]
	});
}
function StorePage() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [catId, setCatId] = (0, import_react.useState)("ALL");
	const [brand, setBrand] = (0, import_react.useState)("ALL");
	const [notice, setNotice] = (0, import_react.useState)(false);
	const [offers, setOffers] = (0, import_react.useState)(false);
	const [plannerOpen, setPlannerOpen] = (0, import_react.useState)(false);
	const [calcOpen, setCalcOpen] = (0, import_react.useState)(false);
	const basketOpen = useShop((s) => s.basketOpen);
	const setBasketOpen = useShop((s) => s.setBasketOpen);
	(0, import_react.useEffect)(() => {
		const done = useShop.persist.onFinishHydration(() => {
			if (!useShop.getState().noticeSeen) setNotice(true);
		});
		useShop.persist.rehydrate();
		return () => {
			done();
		};
	}, []);
	function pickCat(id) {
		setCatId(id);
		setBrand("ALL");
	}
	function openPlanner() {
		setPlannerOpen(true);
		document.getElementById("planner")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}
	function openCalc() {
		setCalcOpen(true);
		document.getElementById("calculator")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh pb-24 lg:pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-40 shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "bg-leaf text-paper",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#products",
							className: "flex min-w-0 items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold text-sm font-extrabold text-ink",
								children: "VN"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-lg font-extrabold tracking-tight text-gold sm:text-2xl",
								children: "VAAAV NATURALS"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setOffers(true),
									className: "inline-flex min-h-11 items-center gap-1 rounded-full bg-paper/10 px-3 text-xs font-bold text-gold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "size-4" }),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: "Offers"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setNotice(true),
									className: "inline-flex min-h-11 items-center gap-1 rounded-full bg-paper/10 px-3 text-xs font-bold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "size-4" }),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: "Notice"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartButton, {})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-paper/10 bg-cream px-3 py-2 text-ink sm:px-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto flex max-w-7xl flex-col gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center overflow-hidden rounded-full border border-line bg-paper",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "ml-3 size-4 shrink-0 text-leaf" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: query,
										onChange: (e) => setQuery(e.target.value),
										placeholder: "Search organic groceries (ఉత్పత్తి లేదా బ్రాండ్)",
										className: "min-h-11 w-full bg-transparent px-3 text-base text-ink outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-3 overflow-x-auto text-xs font-extrabold text-leaf",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#products",
											className: "shrink-0 py-1",
											children: "Home"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: openPlanner,
											className: "shrink-0 py-1",
											children: "Monthly Planner"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#nitya",
											className: "shrink-0 py-1",
											children: "నిత్యావసరాలు"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: openCalc,
											className: "shrink-0 py-1",
											children: "Calculator"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#shelves",
											className: "shrink-0 py-1",
											children: "సరుకులు"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#brands",
											className: "shrink-0 py-1",
											children: "Brands"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 text-leaf" }), " Kamareddy & Hyderabad (Musheerabad Hub)"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pre-Paid · Porter daily 6:00 PM" })]
								})
							]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscountBar, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto grid max-w-7xl grid-cols-1 gap-4 px-3 py-4 sm:px-5 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 lg:col-span-8 xl:col-span-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-3xl border border-line bg-paper p-4 sm:p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold tracking-wide text-gold",
									children: "100% Organic & Natural · భాగ్యనగర్, హైదరాబాద్ & కామారెడ్డి"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-1 text-2xl font-extrabold leading-tight text-leaf sm:text-3xl",
									children: "Nourish Your Family with Nature's Best"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
									children: "Pure grains, cold-pressed oils, and traditional desi cow ghee. కుటుంబ ప్లాన్ చేసి, స్లాబ్ డిస్కౌంట్‌తో వాట్సాప్‌లో ఆర్డర్ చేయండి."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#products",
										className: "inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-sm font-extrabold text-ink",
										children: "Shop All Products"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: openPlanner,
										className: "inline-flex min-h-11 items-center rounded-full border-2 border-leaf bg-paper px-5 text-sm font-extrabold text-leaf",
										children: "Explore Monthly Plans"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FamilyPlanner, {
							open: plannerOpen,
							onToggle: () => setPlannerOpen((v) => !v)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NityaCalculator, {
							open: calcOpen,
							onToggle: () => setCalcOpen((v) => !v)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Catalog, {
							query,
							catId,
							brand,
							onCat: pickCat,
							onBrand: (b) => setBrand(b),
							onReset: () => {
								setQuery("");
								setCatId("ALL");
								setBrand("ALL");
							}
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					id: "basket",
					className: "scroll-mt-36 hidden lg:col-span-4 lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sticky top-52 flex max-h-[70vh] flex-col overflow-hidden rounded-3xl border border-line shadow-xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BasketPanel, {})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mt-6 bg-leaf py-8 text-paper",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base font-extrabold text-gold",
						children: "VAAAV NATURALS (NFPCL)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-gold-soft",
						children: "5-3-221, Vidyanagar, Kamareddy & Musheerabad Hub (Hyderabad), Telangana"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}`,
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex min-h-11 items-center rounded-full bg-gold px-4 text-sm font-extrabold text-ink",
						children: "+91 888 5445 486"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileCartBar, {}),
			basketOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-end bg-ink/70 lg:hidden",
				onClick: (e) => e.target === e.currentTarget && setBasketOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BasketPanel, { onClose: () => setBasketOpen(false) })
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoticeModal, {
				open: notice,
				onClose: () => setNotice(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OffersModal, {
				open: offers,
				onClose: () => setOffers(false)
			})
		]
	});
}
function CartButton() {
	const items = useShop((s) => Object.values(s.cart).reduce((n, q) => n + (Number(q) || 0), 0));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: openBasket,
		className: "relative inline-flex min-h-11 items-center gap-1.5 rounded-full bg-leaf-soft px-3 text-sm font-extrabold text-leaf",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBasket, { className: "size-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden sm:inline",
				children: "Cart"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full bg-gold px-1.5 text-xs font-extrabold tabular-nums text-ink",
				children: items
			})
		]
	});
}
function DiscountBar() {
	const cart = useShop((s) => s.cart);
	const mode = useShop((s) => s.mode);
	const km = useShop((s) => s.km);
	const bill = payable(cart, mode, parseFloat(km) || 0);
	const next = nextSlab(bill.sub);
	const width = Math.min(bill.sub / 10001 * 100, 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-b border-gold/30 bg-gold-soft px-3 py-2 sm:px-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-ink sm:text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "inline-flex items-center gap-1",
				children: [next ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "size-4 text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-leaf" }), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"మరో ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums",
						children: ["₹", Math.ceil(next.need)]
					}),
					" జోడిస్తే ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: next.pct }),
					" స్లాబ్ డిస్కౌంట్"
				] }) : "అభినందనలు! మీ ఆర్డర్‌పై 10% స్లాబ్ డిస్కౌంట్ వర్తించింది"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [bill.discount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "rounded-full bg-leaf px-2 py-0.5 text-xs text-paper",
					children: ["Saved ₹", inr(bill.discount, 0)]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "rounded-full bg-leaf px-2 py-0.5 text-xs text-gold-soft",
					children: [
						"Active Discount: ",
						bill.rate,
						"%"
					]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto mt-1 h-1.5 max-w-7xl overflow-hidden rounded-full bg-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full bg-leaf",
				style: { width: `${width}%` }
			})
		})]
	});
}
function MobileCartBar() {
	const cart = useShop((s) => s.cart);
	const mode = useShop((s) => s.mode);
	const km = useShop((s) => s.km);
	const bill = payable(cart, mode, parseFloat(km) || 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lg lg:hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-lg items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Your Basket"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "truncate text-sm font-extrabold tabular-nums text-ink",
					children: [
						bill.items,
						" items · ₹",
						inr(bill.total, 0)
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: openBasket,
				className: "inline-flex min-h-11 items-center rounded-full bg-leaf px-5 text-sm font-extrabold text-paper",
				children: "Open Basket"
			})]
		})
	});
}
var SplitComponent = StorePage;
//#endregion
export { SplitComponent as component };
