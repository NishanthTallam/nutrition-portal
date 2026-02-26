import { Droplet, Wheat, Fish, Flame, Sparkles, Activity, LucideIcon } from 'lucide-react';

export interface NutrientDetail {
  id: string;
  name: string;
  description: string;
  dos: string[];
  donts: string[];
  icon: LucideIcon;
  color: string;
  bg: string;
}

export const nutrientsData: Record<string, NutrientDetail> = {
  carbohydrates: {
    id: 'carbohydrates',
    name: 'Carbohydrates',
    description: "The body's primary energy source. They fuel your brain, kidneys, heart muscles, and central nervous system.",
    dos: [
      'Focus on complex carbohydrates like whole grains, oats, brown rice, and quinoa.',
      'Eat plenty of fiber-rich fruits and vegetables.',
      'Consume carbs around your physical activities for sustained energy.',
      'Pair carbs with protein or healthy fats to prevent rapid blood sugar spikes.'
    ],
    donts: [
      'Avoid excessive consumption of refined sugars, candies, and sweets.',
      "Don't rely heavily on highly processed foods like white bread and pastries.",
      'Avoid sugary drinks and sodas which provide empty calories without satiety.',
      "Don't completely eliminate carbs from your diet, as they are essential for optimal brain function."
    ],
    icon: Wheat,
    color: 'text-amber-600',
    bg: 'bg-amber-100',
  },
  proteins: {
    id: 'proteins',
    name: 'Proteins',
    description: 'Essential for building and repairing tissues, making enzymes and hormones, and supporting immune function.',
    dos: [
      'Include a source of protein in every meal to help maintain muscle mass and keep you full.',
      'Choose lean sources like chicken breast, turkey, fish, tofu, and legumes.',
      'Vary your protein sources to ensure you get all essential amino acids.',
      'Consume protein shortly after resistance training to aid muscle recovery.'
    ],
    donts: [
      'Avoid relying solely on highly processed meats like sausages, hot dogs, and bacon.',
      "Don't consume excessive amounts of protein beyond your body's needs, as it can strain the kidneys over time.",
      'Avoid deep-fried protein sources which add unnecessary unhealthy fats.',
      "Don't forget plant-based proteins; you don't need meat at every meal to meet your protein goals."
    ],
    icon: Fish,
    color: 'text-rose-600',
    bg: 'bg-rose-100',
  },
  fats: {
    id: 'fats',
    name: 'Fats',
    description: 'Crucial for brain health, hormone production, protecting organs, and absorbing fat-soluble vitamins (A, D, E, and K).',
    dos: [
      'Opt for healthy unsaturated fats found in avocados, nuts, seeds, and olive oil.',
      'Include sources of Omega-3 fatty acids like salmon, chia seeds, and walnuts.',
      'Use fats in moderation to add flavor and satiety to your meals.',
      'Store oils in cool, dark places to prevent them from going rancid.'
    ],
    donts: [
      'Avoid trans fats entirely (often found in partially hydrogenated oils and some processed baked goods).',
      "Don't overconsume saturated fats found in fatty cuts of meat, butter, and full-fat dairy.",
      'Avoid heating oils past their smoke point, which can create harmful compounds.',
      "Don't adopt a \"zero-fat\" diet, as your body absolutely needs dietary fat to function."
    ],
    icon: Flame,
    color: 'text-orange-600',
    bg: 'bg-orange-100',
  },
  vitamins: {
    id: 'vitamins',
    name: 'Vitamins',
    description: 'Organic compounds vital for immune function, energy production, blood clotting, and maintaining healthy skin and eyes.',
    dos: [
      'Eat a "rainbow" of fruits and vegetables to get a wide variety of vitamins.',
      'Get regular, safe sun exposure for Vitamin D synthesis.',
      'Consider a B12 supplement if you follow a strict vegan or vegetarian diet.',
      'Cook vegetables lightly (like steaming) to preserve water-soluble vitamins like Vitamin C and B vitamins.'
    ],
    donts: [
      "Don't rely on supplements to replace a poor diet; whole foods provide synergistic benefits.",
      'Avoid taking mega-doses of fat-soluble vitamins (A, D, E, K) without medical supervision, as they can build up to toxic levels.',
      "Don't boil vegetables for long periods and throw away the water, as you lose many vitamins.",
      'Avoid highly processed foods which are often stripped of their natural vitamins.'
    ],
    icon: Sparkles,
    color: 'text-purple-600',
    bg: 'bg-purple-100',
  },
  minerals: {
    id: 'minerals',
    name: 'Minerals',
    description: 'Inorganic elements like calcium, iron, potassium, and zinc that support bone health, oxygen transport, and fluid balance.',
    dos: [
      'Consume dairy, leafy greens, or fortified alternatives for adequate calcium.',
      'Pair iron-rich plant foods (like spinach or lentils) with Vitamin C (like citrus) to boost absorption.',
      'Eat potassium-rich foods like bananas, potatoes, and beans to help regulate blood pressure.',
      'Use iodized salt in moderation to ensure adequate iodine intake for thyroid health.'
    ],
    donts: [
      'Avoid excessive sodium intake from highly processed and packaged foods.',
      "Don't take high-dose mineral supplements (like iron or calcium) unless prescribed by a doctor.",
      'Avoid drinking tea or coffee immediately with iron-rich meals, as tannins can inhibit iron absorption.',
      "Don't ignore signs of mineral deficiencies like chronic fatigue (iron) or muscle cramps (magnesium/potassium)."
    ],
    icon: Activity,
    color: 'text-blue-600',
    bg: 'bg-blue-100',
  },
  water: {
    id: 'water',
    name: 'Water',
    description: 'The most critical nutrient. It regulates body temperature, transports nutrients, lubricates joints, and flushes waste.',
    dos: [
      'Drink water consistently throughout the day, not just when you feel thirsty.',
      'Increase your water intake during hot weather, exercise, or when you are sick.',
      'Start your day with a glass of water to rehydrate after sleeping.',
      'Eat water-rich foods like cucumbers, watermelon, and oranges.'
    ],
    donts: [
      "Don't substitute water with sugary sodas, energy drinks, or excessive amounts of fruit juice.",
      'Avoid drinking massive amounts of water in a very short time, which can lead to water intoxication (hyponatremia).',
      "Don't rely solely on thirst as an indicator of hydration, especially as you age.",
      'Avoid excessive alcohol and high-caffeine drinks as your primary fluid sources, as they can have a diuretic effect.'
    ],
    icon: Droplet,
    color: 'text-cyan-600',
    bg: 'bg-cyan-100',
  }
};
