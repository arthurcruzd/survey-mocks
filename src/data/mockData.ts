export interface Product {
  code: string;
  name: string;
  brand: string;
}

export interface Survey {
  id: string;
  name: string;
  createdAt: string;
  sections: string[];
  products: Product[];
  brandReveal: boolean;
  characteristics: string[];
}

export interface Study {
  id: string;
  name: string;
  background: string;
  objectives: string;
  productType: string;
  products: Product[];
  createdAt: string;
  status: 'draft' | 'in_progress' | 'completed';
  surveys: Survey[];
  referenceSurveyId?: string;
}

export interface Customer {
  id: string;
  name: string;
  logoInitials: string;
  customerSince: string;
  preferences: string;
  notes: string;
  studies: Study[];
}

export const productTypes = [
  "Waffles",
  "Pancakes",
  "Cereals",
  "Cookies",
  "Crackers",
  "Snack Bars",
  "Frozen Meals",
  "Ice Cream",
  "Yogurt",
  "Beverages",
  "Chips",
  "Pretzels",
  "Popcorn",
  "Candy",
  "Chocolate",
];

export const defaultSections = [
  "Pre-Trial",
  "Concept",
  "Product Trial",
  "Visual",
  "Visual Stations",
  "Brand Reveal",
  "Ingredients / Nutritional Panel",
  "Packaging",
  "Naming",
  "Demographics",
];

export const customers: Customer[] = [
  {
    id: "kellanova",
    name: "Kellanova",
    logoInitials: "K",
    customerSince: "2018",
    preferences: "Prefers 9-point hedonic scales, typically includes JAR attributes",
    notes: "Key contact: Sarah Mitchell. Usually requires Spanish translation.",
    studies: [
      {
        id: "study-1",
        name: "Buttermilk Waffles Competitive 2025",
        background: "Kellanova is looking to understand consumer perception of their new buttermilk waffle formula compared to key competitors in the frozen breakfast category.",
        objectives: "Evaluate overall liking, texture attributes, and purchase intent for new buttermilk waffle formulation vs. 2 competitor products.",
        productType: "Waffles",
        products: [
          { code: "905", name: "Kellanova Buttermilk", brand: "Eggo" },
          { code: "412", name: "Competitor A Original", brand: "Aunt Jemima" },
          { code: "738", name: "Competitor B Homestyle", brand: "Krusteaz" },
        ],
        createdAt: "2025-01-15",
        status: "in_progress",
        surveys: [
          {
            id: "survey-1a",
            name: "CLT Main Study",
            createdAt: "2025-01-16",
            sections: ["Pre-Trial", "Product Trial", "Visual", "Brand Reveal", "Demographics"],
            products: [
              { code: "905", name: "Kellanova Buttermilk", brand: "Eggo" },
              { code: "412", name: "Competitor A Original", brand: "Aunt Jemima" },
              { code: "738", name: "Competitor B Homestyle", brand: "Krusteaz" },
            ],
            brandReveal: true,
            characteristics: ["Crunchiness", "Sweetness", "Butter flavor", "Texture", "Color", "Overall appearance"],
          },
        ],
      },
      {
        id: "study-2",
        name: "Chocolate Chip Waffles Reformulation",
        background: "Testing reformulated chocolate chip waffle with reduced sugar.",
        objectives: "Determine if reduced sugar formula maintains taste appeal.",
        productType: "Waffles",
        products: [
          { code: "221", name: "Current Formula", brand: "Eggo" },
          { code: "222", name: "Reduced Sugar v1", brand: "Eggo" },
          { code: "223", name: "Reduced Sugar v2", brand: "Eggo" },
        ],
        createdAt: "2024-11-20",
        status: "completed",
        surveys: [
          {
            id: "survey-2a",
            name: "Taste Test - Round 1",
            createdAt: "2024-11-22",
            sections: ["Pre-Trial", "Product Trial", "Demographics"],
            products: [
              { code: "221", name: "Current Formula", brand: "Eggo" },
              { code: "222", name: "Reduced Sugar v1", brand: "Eggo" },
              { code: "223", name: "Reduced Sugar v2", brand: "Eggo" },
            ],
            brandReveal: false,
            characteristics: ["Sweetness", "Chocolate flavor", "Overall taste", "Texture"],
          },
        ],
      },
      {
        id: "study-3",
        name: "Blueberry Pancakes Launch",
        background: "New blueberry pancake product launch evaluation.",
        objectives: "Assess market readiness and consumer acceptance.",
        productType: "Pancakes",
        products: [
          { code: "550", name: "Blueberry Burst", brand: "Eggo" },
          { code: "551", name: "Wild Blueberry", brand: "Eggo" },
        ],
        createdAt: "2024-09-05",
        status: "completed",
        surveys: [],
      },
    ],
  },
  {
    id: "general-mills",
    name: "General Mills",
    logoInitials: "GM",
    customerSince: "2015",
    preferences: "Uses custom 7-point scales, prefers monadic sequential design",
    notes: "Quarterly review meetings. Primary lab: Minneapolis facility.",
    studies: [
      {
        id: "gm-study-1",
        name: "Cheerios Honey Nut Optimization",
        background: "Optimizing honey flavor profile in Honey Nut Cheerios.",
        objectives: "Find optimal honey level that maximizes liking while managing costs.",
        productType: "Cereals",
        products: [
          { code: "101", name: "Control", brand: "Cheerios" },
          { code: "102", name: "Honey +10%", brand: "Cheerios" },
          { code: "103", name: "Honey +20%", brand: "Cheerios" },
          { code: "104", name: "Honey -10%", brand: "Cheerios" },
        ],
        createdAt: "2025-01-08",
        status: "in_progress",
        surveys: [
          {
            id: "gm-survey-1a",
            name: "Home Use Test",
            createdAt: "2025-01-10",
            sections: ["Pre-Trial", "Product Trial", "Packaging", "Demographics"],
            products: [
              { code: "101", name: "Control", brand: "Cheerios" },
              { code: "102", name: "Honey +10%", brand: "Cheerios" },
              { code: "103", name: "Honey +20%", brand: "Cheerios" },
              { code: "104", name: "Honey -10%", brand: "Cheerios" },
            ],
            brandReveal: false,
            characteristics: ["Honey sweetness", "Crunchiness", "Cereal flavor", "Aftertaste"],
          },
        ],
      },
      {
        id: "gm-study-2",
        name: "Nature Valley Bar Texture Study",
        background: "Investigating texture preferences for granola bars.",
        objectives: "Determine ideal crunchiness level for new bar formulation.",
        productType: "Snack Bars",
        products: [
          { code: "301", name: "Crunchy", brand: "Nature Valley" },
          { code: "302", name: "Chewy", brand: "Nature Valley" },
        ],
        createdAt: "2024-12-01",
        status: "completed",
        surveys: [],
      },
    ],
  },
  {
    id: "pepsico",
    name: "PepsiCo",
    logoInitials: "P",
    customerSince: "2019",
    preferences: "Requires bilingual surveys (EN/ES), uses proprietary scales",
    notes: "Fast turnaround expectations. Contact: Mike Chen.",
    studies: [
      {
        id: "pepsi-study-1",
        name: "Lay's New Flavor Concepts",
        background: "Testing 4 new limited edition flavor concepts for summer launch.",
        objectives: "Identify top 2 flavors for market launch based on appeal and purchase intent.",
        productType: "Chips",
        products: [
          { code: "601", name: "Sriracha Lime", brand: "Lay's" },
          { code: "602", name: "Nashville Hot", brand: "Lay's" },
          { code: "603", name: "Korean BBQ", brand: "Lay's" },
          { code: "604", name: "Mango Habanero", brand: "Lay's" },
        ],
        createdAt: "2025-01-20",
        status: "draft",
        surveys: [],
      },
    ],
  },
  {
    id: "nestle",
    name: "Nestlé",
    logoInitials: "N",
    customerSince: "2016",
    preferences: "Global studies require multi-language support",
    notes: "Annual contract renewal in Q4. Multiple divisions.",
    studies: [
      {
        id: "nestle-study-1",
        name: "DiGiorno Pizza Crust Comparison",
        background: "Evaluating new thin crust option against rising crust.",
        objectives: "Assess preference and identify target consumer segments.",
        productType: "Frozen Meals",
        products: [
          { code: "801", name: "Rising Crust Pepperoni", brand: "DiGiorno" },
          { code: "802", name: "Thin Crust Pepperoni", brand: "DiGiorno" },
          { code: "803", name: "Stuffed Crust Pepperoni", brand: "DiGiorno" },
        ],
        createdAt: "2024-10-15",
        status: "completed",
        surveys: [
          {
            id: "nestle-survey-1a",
            name: "CLT Taste Test",
            createdAt: "2024-10-18",
            sections: ["Pre-Trial", "Visual", "Product Trial", "Brand Reveal", "Demographics"],
            products: [
              { code: "801", name: "Rising Crust Pepperoni", brand: "DiGiorno" },
              { code: "802", name: "Thin Crust Pepperoni", brand: "DiGiorno" },
              { code: "803", name: "Stuffed Crust Pepperoni", brand: "DiGiorno" },
            ],
            brandReveal: true,
            characteristics: ["Crust crispiness", "Cheese stretch", "Sauce flavor", "Overall satisfaction"],
          },
        ],
      },
    ],
  },
];

export function getCustomerById(id: string): Customer | undefined {
  return customers.find(c => c.id === id);
}

export function getStudyById(customerId: string, studyId: string): Study | undefined {
  const customer = getCustomerById(customerId);
  return customer?.studies.find(s => s.id === studyId);
}

export function getSurveyById(customerId: string, studyId: string, surveyId: string): Survey | undefined {
  const study = getStudyById(customerId, studyId);
  return study?.surveys.find(s => s.id === surveyId);
}

export function getAllSurveys(): Array<Survey & { customerName: string; studyName: string; customerId: string; studyId: string }> {
  const allSurveys: Array<Survey & { customerName: string; studyName: string; customerId: string; studyId: string }> = [];

  for (const customer of customers) {
    for (const study of customer.studies) {
      for (const survey of study.surveys) {
        allSurveys.push({
          ...survey,
          customerName: customer.name,
          studyName: study.name,
          customerId: customer.id,
          studyId: study.id,
        });
      }
    }
  }

  return allSurveys.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getSurveysByCustomer(customerId: string): Array<Survey & { studyName: string; studyId: string }> {
  const customer = getCustomerById(customerId);
  if (!customer) return [];

  const surveys: Array<Survey & { studyName: string; studyId: string }> = [];

  for (const study of customer.studies) {
    for (const survey of study.surveys) {
      surveys.push({
        ...survey,
        studyName: study.name,
        studyId: study.id,
      });
    }
  }

  return surveys.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
