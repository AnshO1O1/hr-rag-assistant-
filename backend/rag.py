from langchain_community.vectorstores import Chroma
from langchain_openai import ChatOpenAI
from langchain.embeddings import HuggingFaceEmbeddings
from langchain.chains import RetrievalQA
import os

DB_DIR = "db"

embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

vector_db = Chroma(
    persist_directory=DB_DIR,
    embedding_function=embedding_model
)

llm = ChatOpenAI(
    temperature=0,
    model="gpt-4o-mini"  # can change later
)

def add_documents(docs):
    vector_db.add_documents(docs)
    vector_db.persist()


def delete_document(source_name: str):
    vector_db._collection.delete(where={"source": source_name})
    vector_db.persist()


def answer_query(query: str):
    retriever = vector_db.as_retriever(
        search_kwargs={"k": 4}
    )

    qa = RetrievalQA.from_chain_type(
        llm=llm,
        retriever=retriever,
        return_source_documents=True
    )

    result = qa.invoke(query)

    if not result["source_documents"]:
        return {
            "answer": "I don’t have information on this in the provided documents.",
            "sources": []
        }

    sources = list(
        set(
            doc.metadata["source"]
            for doc in result["source_documents"]
        )
    )

    return {
        "answer": result["result"],
        "sources": sources
    }
