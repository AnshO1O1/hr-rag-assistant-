# AI HR Onboarding Assistant (RAG-Based System)

A production-ready **Retrieval-Augmented Generation (RAG)** system for HR onboarding.  
Supports document upload, semantic search, query categorization, and source-grounded AI answers.

---

## 🏗 System Architecture

```
Client (Frontend)
     |
     v
FastAPI Backend
     |
     ├── Document Ingestion
     │     ├── Text Extraction
     │     ├── Chunking
     │     └── Embeddings (HuggingFace)
     |
     ├── ChromaDB (Persistent Vector Store)
     |
     ├── Query Categorizer
     |
     └── OpenAI LLM (gpt-4o-mini)
```

---

## 🧰 Tech Stack

- **Language**: Python 3.12
- **Backend**: FastAPI
- **LLM Framework**: LangChain (v0.2+)
- **Vector Database**: ChromaDB
- **Embeddings**: HuggingFace Sentence Transformers
- **LLM**: OpenAI GPT-4o-mini
- **Server**: Uvicorn

---

## 📁 Project Structure

```
backend/
├── main.py
├── rag.py
├── ingest.py
├── query_categorizer.py
├── data/
│   └── documents/
├── db/                     # Chroma persistent storage
├── venv/
└── README.md
```

> ⚠️ `venv/`, `db/`, and uploaded documents are runtime-generated and **must not be committed**.

---

## 🔑 Environment Variables (Mandatory)

This application **will not run** without an OpenAI API key.

**Linux / macOS**
```
export OPENAI_API_KEY="sk-xxxxxxxxxxxxxxxx"
```

**Windows PowerShell**
```
setx OPENAI_API_KEY "sk-xxxxxxxxxxxxxxxx"
```

Restart the terminal after setting the key.

---

## ⚙️ Backend Setup

### 1️⃣ Create Virtual Environment
```
python3.12 -m venv venv
source venv/bin/activate
# Windows: venv\Scripts\activate
```

### 2️⃣ Install Dependencies
```
pip install --upgrade pip
pip install fastapi uvicorn langchain langchain-core langchain-community \
langchain-openai langchain-huggingface chromadb sentence-transformers \
python-multipart pypdf
```

### 3️⃣ Run the Backend
```
uvicorn main:app --reload
```

Server will be available at:
```
http://127.0.0.1:8000
```

---

## 🔌 API Endpoints

### 📤 Upload Document
```
POST /upload
```
**Form-Data**
- `file`: PDF / DOCX / TXT

---

### ❓ Ask Question
```
POST /ask
```
**Query Parameter**
```
query=What is the leave policy?
```

**Response**
```
{
  "question": "...",
  "category": "HR Policy",
  "answer": "...",
  "sources": ["employee_handbook.pdf"]
}
```

---

### 🗑 Delete Document
```
DELETE /delete
```
**Query Parameter**
```
document_name=employee_handbook.pdf
```

---

## 🧠 RAG Flow (How Answers Are Generated)

1. User query is categorized
2. Relevant chunks are retrieved from ChromaDB
3. Context is injected into the LLM prompt
4. LLM answers strictly from provided documents
5. Sources are returned with the answer

If no relevant context is found:
```
"I don’t have information on this in the provided documents."
```

---

## 🌐 Frontend Usage (Basic)

Example fetch request:
```
fetch("http://localhost:8000/ask?query=Leave policy")
  .then(res => res.json())
  .then(data => console.log(data));
```

Enable CORS if frontend runs separately.

---

## 🚀 Future Improvements

- Lazy-load LLM to avoid startup crashes
- Add rate limiting
- Add structured logging
- Dockerize backend
- Add Redis caching
- Add authentication & authorization
