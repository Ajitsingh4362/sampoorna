import { dentalServices, eyeServices, type Dept } from "./hospital";

type Detail = { steps: [string, string][]; care: string[] };

// Longer text for each treatment page, matched to the services by slug
const details: Record<string, Detail> = {
  "eye-test": {
    steps: [["Your story", "Tell the doctor what troubles you, your medicines and any eye disease in the family."], ["Reading the chart", "Each eye is checked on its own, for far and for near."], ["Looking inside", "The front of the eye, the lens, the pressure and the retina are examined. Drops may be used to widen the pupil."], ["Clear advice", "You are told what was found and what to do next."]],
    care: ["If drops were used, near vision stays blurred for a few hours. Do not drive.", "Keep the report safe and bring it next time.", "Repeat the check when the doctor advises, sooner if vision changes."],
  },
  glasses: {
    steps: [["Measuring the power", "The power of each eye is measured first with the instrument."], ["Trying lenses", "You look through different lenses and choose what is clearest."], ["Checking comfort", "Reading and distance are both tested before the number is written."], ["Your prescription", "You get a written number that any optician can use."]],
    care: ["New glasses can feel strange for a few days.", "If headache or blur continues after two weeks, come back for a recheck.", "Children need their number checked more often than adults."],
  },
  "cataract-surgery": {
    steps: [["Check and measurement", "The doctor confirms the cataract and measures the eye to choose the power of the new lens."], ["Numbing the eye", "Drops or a small injection numb the eye. Most people stay awake and comfortable."], ["Changing the lens", "The cloudy lens is taken out by phaco or SICS and a clear artificial lens is placed."], ["Going home", "Most people go home the same day with drops, a shield and a date for the next check."]],
    care: ["Use the drops exactly as written, for the full time.", "Do not rub the eye or let tap water enter it until the doctor allows.", "Come at once if there is strong pain, more redness or a sudden drop in vision."],
  },
  "diabetic-retina-check": {
    steps: [["Your sugar and BP", "Bring your latest readings. They tell the doctor how much risk the eyes carry."], ["Widening the pupil", "Drops open the pupil so the whole retina can be seen."], ["Examining the retina", "The doctor looks for leaking, swelling or new weak blood vessels."], ["Plan for you", "You are told if yearly checks are enough or if treatment is needed."]],
    care: ["Good control of sugar and BP protects the eyes more than anything else.", "Get checked every year even if you see well.", "Come at once if you see new black spots, flashes or a curtain over vision."],
  },
  glaucoma: {
    steps: [["Pressure check", "The pressure inside each eye is measured."], ["Optic nerve check", "The doctor looks at the nerve at the back of the eye for damage."], ["Further tests", "Side vision and other tests are advised if anything looks doubtful."], ["Starting control", "Most people begin with daily drops that lower the pressure."]],
    care: ["Never stop the drops on your own, even if you feel fine.", "Keep every follow-up date, because glaucoma gives no pain as a warning.", "Ask your brothers, sisters and children to get checked too."],
  },
  "dry-eye": {
    steps: [["Finding the cause", "Screens, dust, age, medicines and eyelid problems can all dry the eyes."], ["Testing the tears", "The doctor checks how much tear there is and how fast it dries."], ["Treating it", "Lubricating drops, eyelid care and changes in habit are matched to the cause."]],
    care: ["Look away from the screen every 20 minutes and blink fully.", "Keep the fan or cooler from blowing straight at your face.", "Use only the drops the doctor has written."],
  },
  "eye-allergy": {
    steps: [["Knowing the trigger", "Dust, pollen, smoke, pets and cosmetics are the usual ones."], ["Checking the eye", "The inner side of the lids and the clear front of the eye are examined."], ["Calming it", "The right drops settle the itching, and a plan is made for the season when it returns."]],
    care: ["Do not rub. A cold clean cloth on closed eyes gives relief.", "Wear glasses on dusty roads.", "Never buy steroid drops on your own. They can raise eye pressure and harm sight."],
  },
  "eye-pressure-check": {
    steps: [["Numbing drops", "If the instrument has to touch the eye, a drop numbs it first."], ["Taking the reading", "The reading takes a few seconds for each eye."], ["What it means", "The doctor reads the number together with the look of your optic nerve."]],
    care: ["If the eye was numbed, do not rub it for about half an hour.", "One normal reading does not rule out glaucoma for life.", "Tell the doctor if you use steroid drops, tablets, creams or inhalers."],
  },
  "teeth-cleaning": {
    steps: [["Checking teeth and gums", "The dentist sees where tartar has collected and how healthy the gums are."], ["Scaling", "Tartar is lifted off the teeth and from the gum line."], ["Polishing", "The surface is made smooth so that new deposits stick less."]],
    care: ["Teeth may feel sensitive to cold for a few days.", "Brush twice a day with a soft brush.", "Tobacco, gutkha and paan bring the stains back quickly."],
  },
  "root-canal": {
    steps: [["X-ray and numbing", "An X-ray shows the roots. The tooth is then numbed."], ["Opening the tooth", "A small opening is made to reach the infected nerve."], ["Cleaning the canals", "The infected pulp is removed and the canals are cleaned and shaped."], ["Sealing and crown", "The canals are filled and closed. A crown is often advised so the tooth does not break."]],
    care: ["Do not chew hard food on that side until the final filling or crown is done.", "Mild soreness for a day or two is common. Take only the medicine advised.", "Come back soon if there is swelling, fever or pain that grows."],
  },
  "gum-treatment": {
    steps: [["Measuring the gums", "The dentist checks how deep the gap between gum and tooth has become."], ["Deep cleaning", "Deposits under the gum line are removed. The area can be numbed."], ["Review", "Healing is checked after some weeks and more care is planned if needed."]],
    care: ["Keep brushing gently even if the gums bleed a little at first.", "Clean between the teeth every day, as the dentist shows you.", "Diabetes and tobacco both slow the healing of gums."],
  },
  "tooth-extraction": {
    steps: [["Checking and X-ray", "The dentist first sees whether the tooth can still be saved."], ["Numbing", "The area is numbed fully before anything begins."], ["Removing the tooth", "The tooth is loosened and taken out. You feel pressure, not sharp pain."], ["Stopping the bleeding", "You bite on cotton until a clot forms."]],
    care: ["Do not spit hard, rinse or use a straw for 24 hours.", "Eat soft, cool food on the first day. No tobacco or alcohol.", "Come back if bleeding does not stop or pain gets worse after two or three days."],
  },
  "dental-implants": {
    steps: [["Planning", "X-rays or a scan show whether there is enough bone, and whether an implant or a bridge suits you."], ["Placing the implant", "Under numbing, a small metal root is set in the jawbone."], ["Healing", "The bone joins with the implant. This usually takes a few months."], ["The new tooth", "A crown is fixed on top, matched to the teeth beside it."]],
    care: ["Clean the implant every day, just like a natural tooth.", "Smoking and uncontrolled diabetes lower the chance of success.", "Keep the check-up dates even when nothing hurts."],
  },
  "dental-filling": {
    steps: [["Finding the decay", "The dentist checks how deep the hole goes."], ["Cleaning it", "The decayed part is removed. The tooth is numbed if needed."], ["Filling and shaping", "The hole is filled and shaped so that your bite feels normal."]],
    care: ["If the bite feels high, come back. It takes a minute to correct.", "Mild sensitivity can last a few days.", "Cut down on sweets between meals to protect the other teeth."],
  },
  "cosmetic-dentistry": {
    steps: [["What you want", "Show the dentist what bothers you: colour, gap, shape or a chip."], ["Making teeth healthy", "Decay and gum problems are treated first."], ["Choosing the option", "Whitening, tooth coloured filling, veneer or crown. You hear the good and the limits of each."], ["The change", "The work is done in one or more visits, matched to your face and teeth."]],
    care: ["Tea, coffee, paan and tobacco stain teeth and fillings.", "Do not bite nails, pens or bottle caps.", "Regular cleaning keeps the result looking good for longer."],
  },
};

const build = (dept: Dept, list: typeof eyeServices) => list.map((s) => ({ ...s, dept, ...details[s.slug] }));

export const treatments = [...build("eye", eyeServices), ...build("dental", dentalServices)];
export type Treatment = (typeof treatments)[number];
