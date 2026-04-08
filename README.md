# CivicPulse NYC

## Environment Variables
- `GEMINI_API_KEY`: Required for the AI-powered testimony drafter and jargon explainer.
- `APP_URL`: Automatically set.

## Database Schema (Implied by ETL)
The application expects a PostgreSQL database with tables for:
- `matters`: Core bill data.
- `bill_summaries`: AI-generated plain language summaries.
- `bill_topics`: Categorization.
- `bill_impact`: Impact analysis.
- `bill_jargon`: Definitions of complex terms.
- `bill_velocity`: Momentum tracking.
- `persons`: Council members.
- `votes`: Voting records.
