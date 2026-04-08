export interface Bill {
  bill_id: number;
  bill_file: string;
  bill_name: string;
  bill_title: string;
  matter_type_name: string;
  matter_status_name: string;
  intro_date: string;
  topics: {
    topic: string;
    score: number;
  }[];
  plain_language: {
    one_sentence_summary: string;
    plain_language_summary: string;
    who_benefits: string;
    who_may_pay: string;
    jargon_terms: { term: string; definition: string }[];
  };
  snapshot: {
    next_event_date: string | null;
    next_event_body_name: string | null;
    sponsor_count: number;
    momentum_score: number;
    is_upcoming_hearing: boolean;
    is_upcoming_vote: boolean;
  };
  impact: {
    geography_type: string;
    geography_id: string;
    impact_score: number;
    impact_reason: string;
    population_estimate: number;
  };
}

export interface Testimony {
  id: string;
  bill_id: number;
  user_name: string;
  user_photo?: string;
  content: string;
  timestamp: string;
  position: "support" | "oppose" | "neutral";
}
