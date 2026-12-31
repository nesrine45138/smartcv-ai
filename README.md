# 🚀 [Tips Hindawi](https://www.tipshindawi.com/) Challenge (June–July) 2026

> 🏆 This repository is my official submission for the [ **Tips Hindawi** ](https://www.tipshindawi.com/) **Challenge (June–July) 2026**.

## 👤 Participant

| Field            | Value                                |
| ---------------- | ------------------------------------ |
| Full Name        | Nesrine Berrichi                     |
| Project Name     | SmartCV AI                           |
| GitHub Username  | [nesrine45138](https://github.com/nesrine45138) |
| Challenge Batch  | June–July 2026                       |
| Training Program | Large Language Models (LLMs) Program |
| Organization     | [**Edrak for Ai**](https://edrak4ai.com/en) |

---

# 📖 Project Overview

**SmartCV AI: Intelligent CV Tailoring and Job Eligibility Assessment Using RAG and Large Language Models.**

SmartCV AI compares a candidate's CV with several job offers contained in one PDF. For each selected offer it checks every requirement against evidence from the CV, then decides whether the candidate is **eligible**, **not eligible**, or whether the information **needs verification**. A tailored CV is generated only for eligible offers.

**Core principle:** the AI can improve how existing qualifications are presented, but it must never invent them.

---

# ✨ Features

* Upload of a general CV and a multi-offer PDF
* Automatic detection of individual job offers
* Extraction of essential and preferred requirements as structured data
* Requirement-by-requirement matching with CV evidence
* Deterministic eligibility decision written in Python
* Clarification questions when information is missing
* Tailored CV export in DOCX and PDF
* Responsive React dashboard

---

# 🛠️ Technologies Used

| Layer | Tools |
|---|---|
| Frontend | React, Vite |
| Backend | Python, FastAPI, ngrok (on Kaggle) |
| Workflow | LangChain, LangGraph, Pydantic |
| LLMs | Gemini 3.5 Flash-Lite, GPT-OSS 20B on Groq (summary validation) |
| RAG | `BAAI/bge-m3`, ChromaDB (BM25 and reranking tested in experiments) |
| Documents | PyMuPDF, python-docx, LibreOffice |

**Architecture:** React → FastAPI → PDF extraction → offer segmentation → requirement extraction → matching → eligibility engine → CV generation

---

# ⚙️ Installation

### Prerequisites
* A Kaggle account
* Node.js (LTS)
* API keys for Google AI Studio, Groq and ngrok

### Backend (Kaggle)
1. Import `notebooks/smartcv_ai_clean.ipynb` into Kaggle.
2. Turn **Internet** on.
3. Add the secrets `GEMINI_API_KEY`, `GROQ_API_KEY` and `NGROK_AUTHTOKEN`.
4. Run the cells in order up to the server cell, and copy the public URL.

### Frontend (local)
```bash
git clone <repository-url>
cd <repository-folder>/frontend
npm install
```
Create `frontend/.env`:
```
VITE_API_URL=https://your-ngrok-url
```
Then start the app:
```bash
npm run dev
```

---

# 🚀 Usage

1. Open `http://localhost:5173`.
2. Upload your CV and the job offers PDF (10 MB maximum each).
3. Click **Detect Job Offers**.
4. Select offers and click **Analyze selected**.
5. Open **View Details** to see the evidence and missing requirements.
6. Answer any clarification questions.
7. For eligible offers, preview or download the tailored CV.

---

# 📸 Demo
### Document upload
![Upload screen](screenshots/upload.png)

### Job offers dashboard
![Job offers dashboard](screenshots/dashboard.png)

### Eligibility details
![Eligibility details](screenshots/details.png)

### Tailored CV
![Generated CV](screenshots/cv.png)

# 📈 Results

Tested on 1 fictional CV and 4 fictional job offers.

### Eligibility

| Metric | Result |
|---|---|
| Decision accuracy | 1.00 |
| False acceptance rate | 0.00 |
| False rejection rate | 0.00 |

> ⚠️ This is a **development set**: the rules were corrected using errors found on these offers. It does not measure how well the system generalizes.

### Retrieval (16 questions, without the offer title, k = 3)

| Setup | Recall@3 | MRR | Chunks from another offer |
|---|---|---|---|
| Dense search | 0.375 | 0.229 | 75% |
| Dense search + offer filter | 1.000 | 0.833 | 0% |

Filtering by offer prevented requirements from different offers being mixed.

### Current limitations
* Small test data, in English only
* No OCR for scanned PDFs
* Offer segmentation expects numbered headings
* Demo setup without authentication: use fictional documents only

---

# 🔮 Future Improvements

* Evaluate on unseen CVs and offers, including  Arabic ,French 
* Add OCR and more flexible offer segmentation
* Add authentication and permanent deployment

---

# 📚 About the Challenge

This project was developed as part of the [**Tips Hindawi**](https://www.tipshindawi.com/) **Challenge (June–July) 2026**.

[Tips Hindawi](https://www.tipshindawi.com/) is the internships department of [**Edrak for Ai**](https://edrak4ai.com/en), and the challenge encourages participants to build real-world projects, apply practical skills, and showcase their work through GitHub.

For more information about the challenge, training programs, and upcoming batches, visit the official [Tips Hindawi](https://www.tipshindawi.com/) website.

---

# 📄 License

This project is shared for educational and portfolio purposes.
