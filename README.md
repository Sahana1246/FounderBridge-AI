# FounderBridge AI

### Every Founder Deserves a Co-Founder

**Team EquiNova | GHCI 2027 Hackathon**

## Overview

FounderBridge AI is a bilingual, AI-powered entrepreneurship
assistant designed to support first-time entrepreneurs,
women founders and underserved business communities.

The platform combines generative AI, deterministic financial
analysis, government resource retrieval and actionable
business planning in a single accessible interface.

## Problem Statement

Many aspiring entrepreneurs struggle with:

- Limited access to business mentors
- Uncertainty about pricing and profitability
- Lack of awareness of financial risks
- Difficulty finding government resources
- Language barriers
- Lack of structured execution plans

FounderBridge AI aims to reduce these barriers through
personalized and accessible business guidance.

## Key Features

### 1. AI Co-Founder
Personalized business mentorship based on the entrepreneur's
business idea, budget, experience and challenges.

### 2. Financial Simulator
Calculates revenue, expenses, profit, contribution per unit,
profit margin and break-even sales.

### 3. Business Digital Twin
Simulates low, expected and high-demand scenarios to help
entrepreneurs understand potential financial outcomes.

### 4. Business Stress Tester
Identifies financial weaknesses and provides actionable
risk-based guidance, with optional AI recommendations.

### 5. Opportunity Navigator
Uses keyword-based retrieval and generative AI to provide
guidance grounded in a curated government knowledge base.

### 6. Execution Roadmap
Generates a structured seven-day action plan based on the
entrepreneur's current business stage.

### 7. Bilingual Accessibility
Supports English and Kannada interface labels, AI mentorship,
localized financial summaries and execution roadmaps.

### 8. Entrepreneur Personalization
Stores entrepreneur profiles locally using SQLite.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | FastAPI |
| Programming language | Python 3.13 |
| Database | SQLite |
| Local LLM | Qwen 2.5 3B |
| Model runtime | Ollama |
| Translation | Indic-Translate-Mini |
| Translation inference | ONNX Runtime |
| Tokenization | SentencePiece |
| Retrieval | Keyword-based RAG |
| API validation | Pydantic |
| Server | Uvicorn |

## System Architecture

```mermaid
flowchart TD
    A[Entrepreneur] --> B[Bilingual Web Dashboard]
    B --> C[FastAPI Backend]

    C --> D[Profile Management]
    D --> E[(SQLite Database)]

    C --> F[AI Co-Founder]
    C --> G[Financial Simulator]
    C --> H[Business Digital Twin]
    C --> I[Business Stress Tester]
    C --> J[Opportunity Navigator]
    C --> K[Execution Roadmap]

    F --> L[Ollama - Qwen 2.5]
    I --> L
    J --> L

    H --> G
    I --> H
    I --> G

    J --> M[Government Knowledge Base]
    K --> M

    F --> N[Kannada Translation Engine]
    I --> N
    J --> N

    N --> O[Indic-Translate-Mini]
```

## Installation Guide

The current prototype is developed and tested on Windows.

### Prerequisites

- Python 3.13
- Git
- Ollama
- Modern web browser
- Internet connection for initial dependency and model downloads

### Step 1: Clone the repository

```powershell
git clone <repository-url>
cd FounderBridge-AI
```

### Step 2: Create the main Python environment

```powershell
py -3.13 -m venv .venv

.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### Step 3: Create the translation environment

```powershell
py -3.13 -m venv .translation-venv

.\.translation-venv\Scripts\python.exe -m pip install -r requirements-translation.txt
```

### Step 4: Install the language model

Install Ollama from https://ollama.com/download.

```powershell
ollama pull qwen2.5:3b
ollama list
```

Ensure Ollama is running locally.

### Step 5: Download the translation model

Review the model documentation and applicable license terms:

https://huggingface.co/sulabhkatiyar/indic-translate-mini

```powershell
.\.translation-venv\Scripts\python.exe -c "from huggingface_hub import snapshot_download; snapshot_download(repo_id='sulabhkatiyar/indic-translate-mini', local_dir='models/indic-translate-mini', ignore_patterns=['fp32/*','examples/*'])"
```

The translation model and its inference package are downloaded
separately and are not distributed in this repository.

### Step 6: Start the application

From the project root:

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

Dashboard:

http://127.0.0.1:8000/ui/

API documentation:

http://127.0.0.1:8000/docs

Health check:

http://127.0.0.1:8000/health

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /health | Application health |
| POST | /entrepreneur/profile | Create entrepreneur |
| GET | /entrepreneur/profiles | Retrieve profiles |
| POST | /mentor/chat | AI mentorship |
| POST | /finance/simulate | Financial calculations |
| POST | /digital-twin/simulate | Scenario simulation |
| POST | /stress-tester/analyze | Financial risk analysis |
| POST | /opportunities/search | Resource retrieval |
| GET | /execution/plan/{profile_id} | Execution roadmap |
| GET | /language/supported | Supported languages |

## Demonstration Scenario

Create a fictional entrepreneur profile using these values:

- Name: Priya
- Location: Bengaluru
- Language: Kannada
- Business idea: Homemade chocolate business
- Budget: INR 10,000
- Experience: Beginner
- Business stage: Idea
- Challenge: Finding customers and setting prices

Financial simulation inputs:

- Selling price per unit: INR 100
- Variable cost per unit: INR 80
- Monthly sales: 150 units
- Monthly fixed expenses: INR 2,500

Expected results:

| Metric | Result |
|---|---:|
| Monthly revenue | INR 15,000 |
| Monthly expenses | INR 14,500 |
| Monthly profit | INR 500 |
| Profit margin | 3.33% |
| Break-even sales | 125 units |
| Low-demand profit | -INR 400 |
| High-demand profit | INR 1,400 |
| Demand risk | Moderate |

## Testing

Financial Simulator and Digital Twin APIs were tested using
profitable, demand-sensitive and unprofitable scenarios.

| Test case | Expected profit | Risk | Result |
|---|---:|---|---|
| Profitable | INR 3,500 | Low | Passed |
| Demand-sensitive | INR 500 | Moderate | Passed |
| Unprofitable | -INR 5,500 | High | Passed |

Six financial API checks passed.

The Kannada mentor, Stress Tester, Opportunity Navigator
fallback and Idea-stage Kannada roadmap were also tested
through the frontend.

## Privacy and Responsible AI

- Entrepreneur records are stored in a local SQLite database.
- AI inference runs through a local Ollama instance.
- Financial calculations use deterministic Python logic.
- Government resource links are provided for verification.
- AI-generated advice is separated from calculated results.
- Local databases and downloaded models are excluded from Git.
- Use fictional profiles for public demonstrations.

## Current Limitations

- Dynamic Kannada AI translation can fail.
- Source-based Kannada fallback guidance is available.
- The government knowledge base contains four resources.
- The Digital Twin is scenario-based, not predictive ML.
- Voice accessibility is not yet implemented.
- Secure authentication is not yet implemented.
- Chat history and roadmap task completion are not persisted.
- Local model inference may be slow on CPU-only computers.
- Clean installation on an independent computer is pending.
- Model versions are not yet locked to exact revisions.

The prototype should be run locally and should not be
publicly deployed without appropriate access controls.

## Future Scope

- Voice-enabled multilingual interaction
- Expanded verified government knowledge base
- Mentor and investor discovery
- Persistent business progress tracking
- Pitch and business plan generation
- Secure authentication
- Additional Indian languages

## Third-Party Acknowledgements

- Qwen language model
- Ollama
- Indic-Translate-Mini by Sulabh Katiyar
- FastAPI
- ONNX Runtime
- Hugging Face

Third-party components remain subject to their respective
licenses and usage terms.

## Team

**Team EquiNova**

FounderBridge AI — GHCI 2027 Hackathon Prototype

## Disclaimer

FounderBridge AI provides informational business planning
assistance. Financial results are projections, not guarantees.
Users should verify regulatory requirements and important
business decisions independently.