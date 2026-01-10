import os
from fastapi import FastAPI, UploadFile, File
from ingest import extract_text, chunk_document
from rag import add_documents, answer_query, delete_document
from query_categorizer import categorize_query

app = FastAPI(title="AI HR Onboarding Assistant")

UPLOAD_DIR = "data/documents"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as f:
        f.write(await file.read())

    text = extract_text(file_path)
    docs = chunk_document(text, file.filename)
    add_documents(docs)

    return {"status": "uploaded", "document": file.filename}


@app.post("/ask")
async def ask_question(query: str):
    category = categorize_query(query)
    result = answer_query(query)

    return {
        "question": query,
        "category": category,
        "answer": result["answer"],
        "sources": result["sources"]
    }


@app.delete("/delete")
async def delete_doc(document_name: str):
    delete_document(document_name)
    return {"status": "deleted", "document": document_name}
