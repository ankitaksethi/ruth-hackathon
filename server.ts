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
    },
    {
      bill_id: 6,
      bill_file: "Int 1450-2026",
      bill_name: "Universal free school lunch quality standards.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to establishing nutritional and sourcing standards for school meals.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-02-20",
      topics: [
        { topic: "Education", score: 0.91 },
        { topic: "Health", score: 0.84 }
      ],
      plain_language: {
        one_sentence_summary: "Sets higher health and local-sourcing rules for school food.",
        plain_language_summary: "This bill mandates that NYC public schools source at least 30% of their ingredients from local New York State farms and eliminates highly processed foods from daily menus.",
        who_benefits: "Students and local farmers.",
        who_may_pay: "Department of Education (increased food procurement costs).",
        jargon_terms: [
          { term: "Sourcing Standards", definition: "Rules about where the government must buy its goods from." },
          { term: "Processed Foods", definition: "Foods that have been significantly altered from their natural state, often containing additives." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-05",
        next_event_body_name: "Committee on Education",
        sponsor_count: 18,
        momentum_score: 7.8,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 8.2,
        impact_reason: "Affects nearly 1 million students in the NYC public school system.",
        population_estimate: 1100000
      }
    },
    {
      bill_id: 7,
      bill_file: "Int 1670-2026",
      bill_name: "Air quality monitoring in heavy-traffic corridors.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to installing real-time air quality sensors near major highways.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-03-05",
      topics: [
        { topic: "Environment & Climate", score: 0.96 },
        { topic: "Health", score: 0.89 }
      ],
      plain_language: {
        one_sentence_summary: "Puts air sensors near highways to track pollution in real-time.",
        plain_language_summary: "This bill requires the city to install and maintain air quality sensors every half-mile along major highways like the BQE and Cross Bronx Expressway to monitor asthma-triggering pollutants.",
        who_benefits: "Residents living near highways, particularly in the Bronx and Brooklyn.",
        who_may_pay: "Department of Environmental Protection.",
        jargon_terms: [
          { term: "Real-time Sensors", definition: "Devices that provide data immediately as it is collected." },
          { term: "Pollutants", definition: "Substances that make the air or water dirty and unhealthy." }
        ]
      },
      snapshot: {
        next_event_date: "2026-04-28",
        next_event_body_name: "Committee on Environmental Protection",
        sponsor_count: 14,
        momentum_score: 6.9,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Borough",
        geography_id: "Bronx",
        impact_score: 9.4,
        impact_reason: "The Bronx has some of the highest asthma rates due to highway proximity.",
        population_estimate: 1400000
      }
    },
    {
      bill_id: 8,
      bill_file: "Int 1890-2026",
      bill_name: "Small business property tax credit for local hiring.",
      bill_title: "A Local Law in relation to creating a property tax credit for small businesses that hire residents from their own community districts.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-03-10",
      topics: [
        { topic: "Small Business", score: 0.93 },
        { topic: "Economic Development", score: 0.87 }
      ],
      plain_language: {
        one_sentence_summary: "Gives tax breaks to shops that hire people from the neighborhood.",
        plain_language_summary: "Small businesses with fewer than 50 employees would receive a $2,000 property tax credit for every full-time employee they hire who lives within the same community district.",
        who_benefits: "Local job seekers and small business owners.",
        who_may_pay: "The city (reduction in tax revenue).",
        jargon_terms: [
          { term: "Tax Credit", definition: "An amount of money that taxpayers can subtract from taxes they owe to the government." },
          { term: "Community District", definition: "One of 59 administrative districts in NYC, each with its own community board." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-15",
        next_event_body_name: "Committee on Finance",
        sponsor_count: 25,
        momentum_score: 8.4,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 7.5,
        impact_reason: "Encourages hyper-local economic growth and reduces commute times.",
        population_estimate: 8800000
      }
    },
    {
      bill_id: 9,
      bill_file: "Int 2110-2026",
      bill_name: "Mental health crisis response pilot expansion.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to expanding the B-HEARD program citywide.",
      matter_type_name: "Introduction",
      matter_status_name: "Hearing Held",
      intro_date: "2026-01-25",
      topics: [
        { topic: "Health", score: 0.95 },
        { topic: "Public Safety", score: 0.88 }
      ],
      plain_language: {
        one_sentence_summary: "Sends health professionals instead of police to mental health calls.",
        plain_language_summary: "This bill would expand the Behavioral Health Emergency Assistance Response Division (B-HEARD) to all 77 police precincts, ensuring social workers and EMTs respond to non-violent mental health crises.",
        who_benefits: "People in crisis and the police (who can focus on crime).",
        who_may_pay: "Department of Health and Mental Hygiene.",
        jargon_terms: [
          { term: "Precinct", definition: "A specific geographic area that a police station is responsible for." },
          { term: "EMT", definition: "Emergency Medical Technician, a professional trained to provide emergency medical care." }
        ]
      },
      snapshot: {
        next_event_date: "2026-04-22",
        next_event_body_name: "Committee on Mental Health, Disabilities and Addiction",
        sponsor_count: 31,
        momentum_score: 9.0,
        is_upcoming_hearing: false,
        is_upcoming_vote: true
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 9.6,
        impact_reason: "Fundamental shift in how the city handles thousands of emergency calls every month.",
        population_estimate: 8800000
      }
    },
    {
      bill_id: 10,
      bill_file: "Int 2330-2026",
      bill_name: "Subway elevator maintenance and transparency act.",
      bill_title: "A Local Law in relation to requiring real-time reporting of elevator and escalator outages in the transit system.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-03-25",
      topics: [
        { topic: "Transportation", score: 0.92 },
        { topic: "Public Safety", score: 0.81 }
      ],
      plain_language: {
        one_sentence_summary: "Forces the city to show live updates for broken subway elevators.",
        plain_language_summary: "This bill requires the city to integrate real-time elevator and escalator status data into all major navigation apps and station displays, with strict penalties for inaccurate reporting.",
        who_benefits: "People with disabilities, seniors, and parents with strollers.",
        who_may_pay: "MTA/City (technology integration costs).",
        jargon_terms: [
          { term: "Outages", definition: "Periods when a service or piece of equipment is not working." },
          { term: "Transparency", definition: "The quality of being open and honest about how things are working." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-20",
        next_event_body_name: "Committee on Transportation and Infrastructure",
        sponsor_count: 19,
        momentum_score: 7.4,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 8.8,
        impact_reason: "Critical for the mobility of over 1 million New Yorkers with physical disabilities.",
        population_estimate: 1200000
      }
    },
    {
      bill_id: 11,
      bill_file: "Int 2550-2026",
      bill_name: "Tree canopy expansion in heat-vulnerable neighborhoods.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to prioritizing tree planting in areas with high heat vulnerability indices.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-04-05",
      topics: [
        { topic: "Environment & Climate", score: 0.98 },
        { topic: "Parks & Open Space", score: 0.85 }
      ],
      plain_language: {
        one_sentence_summary: "Plants more trees in the hottest neighborhoods to cool them down.",
        plain_language_summary: "This bill directs the Parks Department to plant 50,000 new trees specifically in neighborhoods that lack shade and suffer from the 'urban heat island' effect.",
        who_benefits: "Residents in Queens and the Bronx who face extreme summer heat.",
        who_may_pay: "Department of Parks and Recreation.",
        jargon_terms: [
          { term: "Tree Canopy", definition: "The layer of leaves and branches that cover the ground when viewed from above." },
          { term: "Heat Vulnerability Index", definition: "A measure of how much a neighborhood's residents are at risk during extreme heat." }
        ]
      },
      snapshot: {
        next_event_date: "2026-06-01",
        next_event_body_name: "Committee on Parks and Recreation",
        sponsor_count: 21,
        momentum_score: 8.0,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Borough",
        geography_id: "Queens",
        impact_score: 8.9,
        impact_reason: "Queens has several 'heat deserts' that will be prioritized for new planting.",
        population_estimate: 2300000
      }
    },
    {
      bill_id: 12,
      bill_file: "Int 2770-2026",
      bill_name: "Year-round youth employment program.",
      bill_title: "A Local Law in relation to expanding the Summer Youth Employment Program to a year-round model.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-02-15",
      topics: [
        { topic: "Education", score: 0.88 },
        { topic: "Economic Development", score: 0.92 }
      ],
      plain_language: {
        one_sentence_summary: "Makes the summer job program for teens last all year.",
        plain_language_summary: "This bill would provide funding to keep 20,000 youth positions open during the school year, providing part-time work and mentorship to students aged 14-24.",
        who_benefits: "NYC youth and local non-profits.",
        who_may_pay: "Department of Youth and Community Development.",
        jargon_terms: [
          { term: "Mentorship", definition: "A relationship where a more experienced person helps guide a less experienced person." },
          { term: "Non-profits", definition: "Organizations that work for a social cause rather than to make money." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-12",
        next_event_body_name: "Committee on Youth Services",
        sponsor_count: 26,
        momentum_score: 8.7,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 8.4,
        impact_reason: "Provides stable income and experience for thousands of young New Yorkers.",
        population_estimate: 800000
      }
    },
    {
      bill_id: 13,
      bill_file: "Int 2990-2026",
      bill_name: "Senior center funding and technology upgrades.",
      bill_title: "A Local Law in relation to establishing a minimum funding floor for senior centers and providing high-speed Wi-Fi.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-03-12",
      topics: [
        { topic: "Social Services", score: 0.94 },
        { topic: "Technology", score: 0.82 }
      ],
      plain_language: {
        one_sentence_summary: "Guarantees money for senior centers and adds free fast Wi-Fi.",
        plain_language_summary: "This bill ensures that no senior center receives less than $500,000 in annual city funding and mandates the installation of free, high-speed Wi-Fi in all common areas.",
        who_benefits: "Seniors and their families.",
        who_may_pay: "Department for the Aging.",
        jargon_terms: [
          { term: "Funding Floor", definition: "A minimum amount of money that must be provided." },
          { term: "Common Areas", definition: "Spaces in a building that are shared by all residents or visitors." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-18",
        next_event_body_name: "Committee on Aging",
        sponsor_count: 23,
        momentum_score: 7.9,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 7.8,
        impact_reason: "Supports the growing population of New Yorkers aged 65 and older.",
        population_estimate: 1100000
      }
    },
    {
      bill_id: 14,
      bill_file: "Int 3210-2026",
      bill_name: "Coastal flood protection and drainage upgrades.",
      bill_title: "A Local Law in relation to requiring the installation of backflow preventers in flood-prone coastal areas.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-04-02",
      topics: [
        { topic: "Environment & Climate", score: 0.97 },
        { topic: "Infrastructure", score: 0.91 }
      ],
      plain_language: {
        one_sentence_summary: "Installs valves to stop sewage from backing up into homes during floods.",
        plain_language_summary: "This bill mandates that the city install backflow preventers on all sewer lines in 'Zone A' flood areas to prevent basement flooding during high tides and storms.",
        who_benefits: "Homeowners in Staten Island, Queens, and Southern Brooklyn.",
        who_may_pay: "Department of Environmental Protection.",
        jargon_terms: [
          { term: "Backflow Preventer", definition: "A valve that only allows water to flow in one direction, preventing sewage from coming back into a house." },
          { term: "Zone A", definition: "The areas at highest risk of flooding during a major storm." }
        ]
      },
      snapshot: {
        next_event_date: "2026-06-05",
        next_event_body_name: "Committee on Resiliency and Waterfronts",
        sponsor_count: 17,
        momentum_score: 7.1,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Borough",
        geography_id: "Staten Island",
        impact_score: 9.7,
        impact_reason: "Staten Island has extensive low-lying coastal areas that are highly vulnerable to flooding.",
        population_estimate: 475000
      }
    },
    {
      bill_id: 15,
      bill_file: "Int 3430-2026",
      bill_name: "Illegal moped and e-bike enforcement task force.",
      bill_title: "A Local Law in relation to establishing a task force to address the use of unregistered motorized scooters on sidewalks.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-03-28",
      topics: [
        { topic: "Public Safety", score: 0.90 },
        { topic: "Transportation", score: 0.86 }
      ],
      plain_language: {
        one_sentence_summary: "Creates a team to stop people from riding illegal mopeds on sidewalks.",
        plain_language_summary: "This bill creates a joint task force between the NYPD and DOT to seize unregistered mopeds and fine riders who use motorized vehicles on pedestrian sidewalks.",
        who_benefits: "Pedestrians, seniors, and parents with children.",
        who_may_pay: "Moped owners (fines and seizures).",
        jargon_terms: [
          { term: "Task Force", definition: "A group of people brought together to work on a specific problem." },
          { term: "Seize", definition: "When the government takes away property because a law was broken." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-25",
        next_event_body_name: "Committee on Public Safety",
        sponsor_count: 30,
        momentum_score: 9.3,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 8.7,
        impact_reason: "Addresses a major quality-of-life and safety concern for pedestrians citywide.",
        population_estimate: 8800000
      }
    },
    {
      bill_id: 16,
      bill_file: "Int 3650-2026",
      bill_name: "Public Wi-Fi expansion in low-income housing.",
      bill_title: "A Local Law in relation to requiring the provision of free high-speed internet in all city-subsidized affordable housing.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-04-08",
      topics: [
        { topic: "Technology", score: 0.95 },
        { topic: "Equity", score: 0.91 }
      ],
      plain_language: {
        one_sentence_summary: "Requires free fast internet in all affordable housing buildings.",
        plain_language_summary: "This bill mandates that any building receiving city tax breaks or subsidies for affordable housing must provide free, high-speed Wi-Fi to all tenants.",
        who_benefits: "Low-income families and students.",
        who_may_pay: "Building owners and developers.",
        jargon_terms: [
          { term: "Subsidized", definition: "When the government pays for part of the cost of something." },
          { term: "Affordable Housing", definition: "Housing that is priced so that people with low or moderate incomes can afford it." }
        ]
      },
      snapshot: {
        next_event_date: "2026-06-10",
        next_event_body_name: "Committee on Technology",
        sponsor_count: 24,
        momentum_score: 8.5,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 9.3,
        impact_reason: "Aims to close the 'digital divide' for hundreds of thousands of New Yorkers.",
        population_estimate: 500000
      }
    },
    {
      bill_id: 17,
      bill_file: "Int 3870-2026",
      bill_name: "Mandatory residential composting citywide.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to requiring all residential buildings to separate organic waste.",
      matter_type_name: "Introduction",
      matter_status_name: "Hearing Held",
      intro_date: "2026-01-10",
      topics: [
        { topic: "Environment & Climate", score: 0.99 }
      ],
      plain_language: {
        one_sentence_summary: "Makes it a law for everyone to separate food scraps from trash.",
        plain_language_summary: "This bill makes the city's composting program mandatory for all residential buildings, requiring residents to put food scraps and yard waste in separate brown bins.",
        who_benefits: "The environment (reduces landfill waste and methane).",
        who_may_pay: "Building owners (potential fines for non-compliance).",
        jargon_terms: [
          { term: "Organic Waste", definition: "Waste that comes from plants or animals, like food scraps or leaves." },
          { term: "Composting", definition: "The process of turning organic waste into nutrient-rich soil." }
        ]
      },
      snapshot: {
        next_event_date: "2026-04-18",
        next_event_body_name: "City Council Stated Meeting",
        sponsor_count: 33,
        momentum_score: 9.7,
        is_upcoming_hearing: false,
        is_upcoming_vote: true
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 9.5,
        impact_reason: "Massive reduction in the city's carbon footprint and trash sent to landfills.",
        population_estimate: 8800000
      }
    },
    {
      bill_id: 18,
      bill_file: "Int 4090-2026",
      bill_name: "Public library hours restoration act.",
      bill_title: "A Local Law in relation to requiring all public library branches to be open seven days a week.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-03-01",
      topics: [
        { topic: "Education", score: 0.85 },
        { topic: "Culture", score: 0.90 }
      ],
      plain_language: {
        one_sentence_summary: "Requires all public libraries to be open every day of the week.",
        plain_language_summary: "This bill mandates that all branches of the NYPL, BPL, and QPL remain open on Saturdays and Sundays, reversing previous budget cuts to library hours.",
        who_benefits: "Students, families, and job seekers.",
        who_may_pay: "The city budget (increased library operating costs).",
        jargon_terms: [
          { term: "Branches", definition: "Individual library locations within the larger system." },
          { term: "Operating Costs", definition: "The money needed to keep a service running day-to-day." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-28",
        next_event_body_name: "Committee on Cultural Affairs, Libraries and International Intergroup Relations",
        sponsor_count: 38,
        momentum_score: 9.8,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 8.9,
        impact_reason: "Restores a vital community resource for millions of residents.",
        population_estimate: 8800000
      }
    },
    {
      bill_id: 19,
      bill_file: "Int 4310-2026",
      bill_name: "Permanent sidewalk cafe and outdoor dining regulations.",
      bill_title: "A Local Law to amend the administrative code of the city of New York, in relation to establishing permanent rules for the 'Dining Out NYC' program.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-02-28",
      topics: [
        { topic: "Small Business", score: 0.96 }
      ],
      plain_language: {
        one_sentence_summary: "Sets final rules for how restaurants can have outdoor seating.",
        plain_language_summary: "This bill establishes the permanent fees, design standards, and seasonal rules for restaurants to operate outdoor dining sheds and sidewalk cafes.",
        who_benefits: "Restaurant owners and diners.",
        who_may_pay: "Restaurant owners (license fees).",
        jargon_terms: [
          { term: "Administrative Code", definition: "The collection of laws that govern how NYC agencies operate." },
          { term: "Design Standards", definition: "Rules about how something must look or be built." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-02",
        next_event_body_name: "Committee on Consumer and Worker Protection",
        sponsor_count: 20,
        momentum_score: 7.6,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 8.1,
        impact_reason: "Affects thousands of restaurants and the use of public street space.",
        population_estimate: 8800000
      }
    },
    {
      bill_id: 20,
      bill_file: "Int 4530-2026",
      bill_name: "Affordable childcare subsidy expansion.",
      bill_title: "A Local Law in relation to increasing the income eligibility for city-funded childcare vouchers.",
      matter_type_name: "Introduction",
      matter_status_name: "In Committee",
      intro_date: "2026-03-18",
      topics: [
        { topic: "Social Services", score: 0.95 },
        { topic: "Economic Development", score: 0.88 }
      ],
      plain_language: {
        one_sentence_summary: "Allows more middle-income families to get help paying for childcare.",
        plain_language_summary: "This bill raises the income limit for families to qualify for city childcare vouchers, allowing a family of four earning up to $100,000 to receive assistance.",
        who_benefits: "Working parents and young children.",
        who_may_pay: "The city budget (increased subsidy costs).",
        jargon_terms: [
          { term: "Subsidy", definition: "A sum of money granted by the government to help an industry or business keep the price of a service low." },
          { term: "Vouchers", definition: "A document that can be used to pay for a specific service, like childcare." }
        ]
      },
      snapshot: {
        next_event_date: "2026-05-22",
        next_event_body_name: "Committee on Women and Gender Equity",
        sponsor_count: 27,
        momentum_score: 8.9,
        is_upcoming_hearing: true,
        is_upcoming_vote: false
      },
      impact: {
        geography_type: "Citywide",
        geography_id: "NYC",
        impact_score: 9.2,
        impact_reason: "Critical for workforce participation and early childhood development.",
        population_estimate: 200000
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
