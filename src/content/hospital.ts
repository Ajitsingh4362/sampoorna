// Every fact on the website lives in this file. Change it here and every page follows.

export type Dept = "eye" | "dental";

export const hospital = {
  name: "Sampoorna Eye and Dental Hospital",
  shortName: "Sampoorna",
  tagline: "See better. Smile brighter.",
  phones: ["7903742347", "9163426891"],
  // Appointment messages open in WhatsApp to this number (country code + number)
  whatsapp: "917903742347",
  address: {
    line1: "2nd Floor, Shri Bala Ji Seva Sadan, Bandar Bagicha",
    line2: "Opposite Pollution Testing Centre, Patna Arwal Main Road",
    line3: "Paliganj, Patna, Bihar 801110",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Shri Bala Ji Seva Sadan, Bandar Bagicha, Patna Arwal Main Road, Paliganj, Bihar 801110"),
  hours: "11 AM to 5 PM",
  closesAt: 17,
};

export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

// days: 0 = Sunday ... 6 = Saturday
export const clinics: Record<Dept, { label: string; href: string; days: number[]; daysText: string; daysShort: string; doctor: string }> = {
  eye: { label: "Eye care", href: "/eye-care", days: [0], daysText: "Sunday", daysShort: "Sunday", doctor: "Dr. Kundan Kumar" },
  dental: { label: "Dental care", href: "/dental-care", days: [2, 4, 6], daysText: "Tuesday, Thursday and Saturday", daysShort: "Tue, Thu, Sat", doctor: "Dr. Sushmita Suman" },
};

export const doctors = [
  {
    dept: "eye" as Dept,
    name: "Dr. Kundan Kumar",
    role: "Ophthalmologist (eye specialist)",
    photo: "/images/dr-kundan-kumar.webp" as string | null,
    qualifications: ["MBBS (Kolkata)", "DOMS (Kolkata)", "Fellowship in Cataract and Comprehensive Ophthalmology"],
    sees: ["Cataract", "Glaucoma and eye pressure", "Diabetic and BP related retina problems", "Glasses and refractive error", "Dry and allergic eyes"],
  },
  {
    dept: "dental" as Dept,
    name: "Dr. Sushmita Suman",
    role: "Dentist",
    // Add the photo to public/images and write its path here
    photo: null as string | null,
    qualifications: ["BDS (RGUHS, Bangalore)", "MDS (RGUHS, Bangalore)"],
    sees: ["Root canal treatment", "Implants and bridges", "Gum disease", "Fillings and extraction", "Cleaning and cosmetic dentistry"],
  },
];

export type Service = { slug: string; part: string; title: string; text: string; signs: string };

export const eyeServices: Service[] = [
  { slug: "eye-test", part: "all", title: "Comprehensive eye test", text: "A full check of both eyes: how clearly you see, the front of the eye, the lens, the pressure and the retina at the back.", signs: "Good for anyone over 40, and for children who sit close to the TV or board." },
  { slug: "glasses", part: "focus", title: "Refractive error and glasses prescription", text: "When light does not focus exactly on the retina, things look blurred near or far. We measure the power and write the right prescription.", signs: "Come if you get headaches, squint, or hold the phone far away to read." },
  { slug: "cataract-surgery", part: "lens", title: "Cataract examination and surgery", text: "A cataract is the eye's own lens turning cloudy. The cloudy lens is removed and a clear artificial one is placed, by phacoemulsification or SICS. The doctor advises which suits your eye.", signs: "Come if vision is hazy, lights glare at night, or glasses no longer help." },
  { slug: "diabetic-retina-check", part: "retina", title: "Diabetic and hypertensive retinopathy", text: "Sugar and high blood pressure can damage the fine blood vessels of the retina. Screening finds it early, and treatment protects the sight you have.", signs: "If you have diabetes or BP, get a retina check every year, even if you see well." },
  { slug: "glaucoma", part: "nerve", title: "Detailed glaucoma evaluation", text: "Glaucoma slowly harms the nerve that carries sight to the brain. Lost vision does not come back, so finding it early matters most.", signs: "Come if someone in your family has glaucoma, or if side vision feels reduced." },
  { slug: "dry-eye", part: "tear", title: "Dry eye test and treatment", text: "The thin film of tears that keeps the eye smooth can dry up. We test the tears, then treat the cause as well as the burning.", signs: "Come if eyes burn, feel gritty, or water after long phone or computer use." },
  { slug: "eye-allergy", part: "conj", title: "Allergic eye disease treatment", text: "Dust, pollen and smoke can inflame the clear skin over the white of the eye. The right drops settle it. Avoid buying steroid drops on your own.", signs: "Come if eyes itch, turn red or swell, mainly when the season changes." },
  { slug: "eye-pressure-check", part: "aqueous", title: "IOP check-up", text: "IOP is the pressure of the fluid inside the eye. The check takes a few minutes, and high pressure is a main risk for glaucoma.", signs: "Advised after 40, and for anyone using steroid drops or tablets." },
];

export const dentalServices: Service[] = [
  { slug: "teeth-cleaning", part: "tartar", title: "Scaling and cleaning of teeth", text: "Hard yellow tartar cannot be brushed away. Scaling lifts it off the teeth and from the gum line, and polishing leaves them smooth.", signs: "Come if you see yellow or brown deposits, or have bad breath. Usually advised every 6 to 12 months." },
  { slug: "root-canal", part: "pulp", title: "Root canal treatment (RCT)", text: "When decay reaches the nerve, the infected pulp is cleaned out and the root is sealed. The tooth is numbed first, and in most cases it can be saved.", signs: "Come if a tooth aches at night, or hot and cold pain stays for long." },
  { slug: "gum-treatment", part: "gum", title: "Gum disease treatment", text: "Germs under the gum line make gums swell and slowly loosen healthy teeth. Deep cleaning and home care bring the gums back under control.", signs: "Come if gums bleed while brushing, or teeth feel loose." },
  { slug: "tooth-extraction", part: "root", title: "Tooth extraction", text: "A tooth that cannot be saved is removed gently after numbing. You go home with clear instructions for the first few days.", signs: "Come if a tooth is badly broken, very loose, or a wisdom tooth keeps hurting." },
  { slug: "dental-implants", part: "implant", title: "Dental implants and bridges", text: "An implant is a small metal root set in the jawbone with a new tooth on top. A bridge fills the gap using the teeth beside it.", signs: "For one or more missing teeth, or if you cannot chew on one side." },
  { slug: "dental-filling", part: "filling", title: "Dental filling", text: "The decayed part is cleaned and the hole is filled. Done early, it stops decay from reaching the nerve and saves you a root canal.", signs: "Come if you see a black spot or hole, or food gets stuck in one place." },
  { slug: "cosmetic-dentistry", part: "enamel", title: "Cosmetic dentistry", text: "Improves the colour, shape and gaps of the teeth you show when you smile. The doctor explains the options that suit your teeth.", signs: "For stained, chipped or uneven front teeth." },
];

export const eyeFaqs = [
  { q: "What is the difference between phaco and SICS?", a: "Both remove the cloudy lens and place a clear artificial lens. Phaco breaks the lens with ultrasound through a very small cut. SICS uses a slightly larger cut that usually seals without stitches, and is often chosen for very hard cataracts." },
  { q: "Should I wait for the cataract to ripen?", a: "No. Surgery is advised when the cataract starts troubling your daily work. Waiting too long can make the operation harder." },
  { q: "Can I drive after the eye check?", a: "If drops are used to widen the pupil, vision stays blurred for a few hours. Bring someone with you and do not drive yourself home." },
];

export const dentalFaqs = [
  { q: "Is a root canal painful?", a: "The tooth is numbed first, so most people feel little during treatment. Mild soreness for a day or two after is common." },
  { q: "Does scaling loosen the teeth?", a: "No. Tartar can hide gaps and gum loss that were already there. Removing it lets the gums heal." },
  { q: "How often should I get a dental check-up?", a: "Every six months suits most people. The doctor may call you sooner if you have gum disease or diabetes." },
];

export type SymptomIcon = "haze" | "book" | "tears" | "itch" | "sugar" | "pain" | "blood" | "hole" | "missing" | "stain";

// t is the position of the matching treatment in eyeServices or dentalServices
export const symptoms: { icon: SymptomIcon; en: string; hi: string; dept: Dept; t: number }[] = [
  { icon: "haze", en: "Hazy or blurred vision", hi: "धुंधला दिखना", dept: "eye", t: 2 },
  { icon: "book", en: "Headache while reading", hi: "पढ़ते समय सिरदर्द", dept: "eye", t: 1 },
  { icon: "tears", en: "Burning, watery eyes", hi: "आँखों में जलन, पानी", dept: "eye", t: 5 },
  { icon: "itch", en: "Red, itchy eyes", hi: "लाल आँखें, खुजली", dept: "eye", t: 6 },
  { icon: "sugar", en: "Diabetes or high BP", hi: "शुगर या बीपी", dept: "eye", t: 3 },
  { icon: "pain", en: "Tooth pain", hi: "दाँत में दर्द", dept: "dental", t: 1 },
  { icon: "blood", en: "Bleeding gums", hi: "मसूड़ों से खून", dept: "dental", t: 2 },
  { icon: "hole", en: "Hole or black spot", hi: "दाँत में छेद या कालापन", dept: "dental", t: 5 },
  { icon: "missing", en: "Missing tooth", hi: "दाँत न होना", dept: "dental", t: 4 },
  { icon: "stain", en: "Yellow teeth", hi: "पीले दाँत", dept: "dental", t: 0 },
];
