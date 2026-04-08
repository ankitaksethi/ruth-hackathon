import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Data based on the new PostgreSQL schema
  const MOCK_BILLS = [
    {
      bill_id: 1,
      bill_file: "Int 0123-2026",
      bill_name: "Prohibiting the use of certain pesticides in city parks.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to prohibiting the use of certain pesticides by city agencies.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-03-15",
      topics: [
        { topic: "Environment & Climate", score: 0.95 },
        { topic: "Parks & Open Space", score: 0.88 }
      ],
      plain_language: {
        one_sentence_summary: "Bans toxic pesticides in NYC parks to protect public health.",
        plain_language_summary: "This bill would prohibit city agencies from using synthetic pesticides on city property, including parks and playgrounds. It aims to reduce exposure to chemicals linked to health issues for residents and workers.",
        who_benefits: "Children, park workers, and local wildlife.",
        who_may_pay: "City agencies (transition costs to organic alternatives).",
        jargon_terms: [
          { term: "Administrative Code", definition: "The collection of laws that govern how NYC agencies operate." },
          { term: "Synthetic Pesticides", definition: "Man-made chemicals designed to kill pests, which can have unintended health effects." }
        ]
      },
      snapshot: {
        next_event_date: "2026-04-20",
        next_event_body_name: "Committee on Environmental Protection",
        sponsor_count: 12,
        momentum_score: 7,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 8.5,
        impact_reason: "Directly affects all public recreational spaces used by millions of residents.",
        population_estimate: 8800000
      }
    },
    {
      bill_id: 2,
      bill_file: "Int 0456-2026",
      bill_name: "Expanding rent stabilization protections.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to expanding rent stabilization to buildings with 3 or more units.",
      matter_type_name: "Introduction",
      matter_status_name: "Hearing Held",
      intro_date: "2026-02-10",
      topics: [
        { topic: "Housing & Rent", score: 0.99 }
      ],
      plain_language: {
        one_sentence_summary: "Expands rent control to smaller apartment buildings.",
        plain_language_summary: "Currently, rent stabilization mostly applies to buildings with 6+ units built before 1974. This bill would lower that threshold to buildings with 3+ units, bringing thousands more apartments under price protection.",
        who_benefits: "Tenants in small buildings who face high rent hikes.",
        who_may_pay: "Small landlords and developers.",
        jargon_terms: [
          { term: "Rent Stabilization", definition: "A form of rent regulation that limits the amount a landlord can increase rent each year." },
          { term: "Units", definition: "Individual apartments within a building." }
        ]
      },
      snapshot: {
        next_event_date: "2026-04-15",
        next_event_body_name: "City Council Stated Meeting",
        sponsor_count: 28,
        momentum_score: 9.2,
        is_upcoming_hearing: false,
        is_upcoming_vote: true
      },
      impact: {
        geography_type: "Borough",
        geography_id: "Brooklyn/Queens",
        impact_score: 9.8,
        impact_reason: "High concentration of small multi-unit buildings in these areas will see immediate rent protection.",
        population_estimate: 340000
      }
    },
    {
      bill_id: 3,
      bill_file: "Int 0789-2026",
      bill_name: "Mandatory protected bike lanes on major transit corridors.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to requiring the department of transportation to install protected bike lanes on all major corridors by 2030.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-04-01",
      topics: [
        { topic: "Transportation", score: 0.97 },
        { topic: "Public Safety", score: 0.82 }
      ],
      plain_language: {
        one_sentence_summary: "Requires the city to build more protected bike lanes faster.",
        plain_language_summary: "This bill mandates that the Department of Transportation (DOT) install physical barriers for bike lanes on all major streets. It aims to reduce cyclist fatalities and encourage green transit.",
        who_benefits: "Cyclists, pedestrians, and commuters.",
        who_may_pay: "Drivers (potential loss of parking or traffic lanes).",
        jargon_terms: [
          { term: "Protected Bike Lane", definition: "A bike lane that is physically separated from car traffic by bollards, planters, or parked cars." },
          { term: "Transit Corridor", definition: "A major street or highway used by a high volume of commuters." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-10",
        next_event_body_name: "Committee on Transportation and Infrastructure",
        sponsor_count: 15,
        momentum_score: 6.5,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Borough",
        geography_id: "Manhattan",
        impact_score: 7.2,
        impact_reason: "Manhattan has the highest density of major corridors and cyclist traffic.",
        population_estimate: 1600000
      }
    },
    {
      bill_id: 4,
      bill_file: "Int 1011-2026",
      bill_name: "Small business recovery and grant program.",
      bill_title: "A Local Law in relation to establishing a grant program for small businesses impacted by long-term construction projects.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-03-20",
      topics: [
        { topic: "Small Business", score: 0.94 },
        { topic: "Economic Development", score: 0.89 }
      ],
      plain_language: {
        one_sentence_summary: "Gives money to small shops hurt by city construction.",
        plain_language_summary: "When the city does major roadwork or utility repairs, local shops often lose customers. This bill creates a fund to provide direct financial relief to these businesses during construction.",
        who_benefits: "Local shop owners and employees.",
        who_may_pay: "The city budget (taxpayer funded).",
        jargon_terms: [
          { term: "Grant Program", definition: "A financial award given by the government that does not need to be paid back." },
          { term: "Utility Repairs", definition: "Work done on essential services like water, gas, or electricity lines." }
        ]
      },
      snapshot: {
        next_event_date: "2026-04-25",
        next_event_body_name: "Committee on Small Business",
        sponsor_count: 22,
        momentum_score: 8.1,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Borough",
        geography_id: "Bronx/Staten Island",
        impact_score: 6.8,
        impact_reason: "Aims to support commercial corridors in under-invested areas.",
        population_estimate: 450000
      }
    },
    {
      bill_id: 5,
      bill_file: "Int 1234-2026",
      bill_name: "Improved lighting in NYCHA housing complexes.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to requiring enhanced security lighting in all NYCHA developments.",
      matter_type_name: "Introduction",
      matter_status_name: "Hearing Held",
      intro_date: "2026-01-15",
      topics: [
        { topic: "Public Safety", score: 0.92 },
        { topic: "Housing", score: 0.85 }
      ],
      plain_language: {
        one_sentence_summary: "Requires brighter, better lights in public housing for safety.",
        plain_language_summary: "This bill requires the New York City Housing Authority (NYCHA) to upgrade all outdoor and hallway lighting to high-efficiency LED lights to improve visibility and deter crime.",
        who_benefits: "NYCHA residents and visitors.",
        who_may_pay: "NYCHA (federal and city funding).",
        jargon_terms: [
          { term: "NYCHA", definition: "New York City Housing Authority, the agency that manages public housing." },
          { term: "Developments", definition: "The specific apartment complexes or buildings managed by NYCHA." }
        ]
      },
      snapshot: {
        next_event_date: "2026-04-30",
        next_event_body_name: "Committee on Public Housing",
        sponsor_count: 35,
        momentum_score: 9.5,
        is_upcoming_hearing: false,
        is_upcoming_vote: true
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 9.1,
        impact_reason: "Directly improves safety for over 400,000 public housing residents citywide.",
        population_estimate: 400000
      }
    }
  ];

  const MOCK_TESTIMONIES: any[] = [
    {
      id: "1",
      bill_id: 1,
      user_name: "Jane Doe",
      user_photo: "https://picsum.photos/seed/jane/100/100",
      content: "As a parent, I am deeply concerned about the use of pesticides in our parks. This bill is a necessary step to protect our children's health.",
      timestamp: new Date().toISOString(),
      position: "support"
    },
    {
      id: "2",
      bill_id: 2,
      user_name: "John Smith",
      user_photo: "https://picsum.photos/seed/john/100/100",
      content: "Expanding rent stabilization will help keep our communities diverse and affordable. I fully support this initiative.",
      timestamp: new Date().toISOString(),
      position: "support"
    }
  ];

  // API Routes
  app.get("/api/bills", (req, res) => {
    res.json(MOCK_BILLS);
  });

  app.get("/api/bills/:id", (req, res) => {
    const bill = MOCK_BILLS.find(b => b.bill_id === parseInt(req.params.id));
    if (bill) {
      res.json(bill);
    } else {
      res.status(404).json({ error: "Bill not found" });
    }
  });

  app.get("/api/bills/:id/testimonies", (req, res) => {
    const testimonies = MOCK_TESTIMONIES.filter(t => t.bill_id === parseInt(req.params.id));
    res.json(testimonies);
  });

  app.post("/api/bills/:id/testimonies", (req, res) => {
    const { user_name, user_photo, content, position } = req.body;
    const newTestimony = {
      id: Math.random().toString(36).substr(2, 9),
      bill_id: parseInt(req.params.id),
      user_name,
      user_photo,
      content,
      timestamp: new Date().toISOString(),
      position
    };
    MOCK_TESTIMONIES.push(newTestimony);
    res.status(201).json(newTestimony);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
