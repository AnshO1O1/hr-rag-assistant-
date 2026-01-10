import os
from langchain_community.vectorstores import Chroma
from langchain_openai import ChatOpenAI
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnablePassthrough


DB_DIR = "db"

# 1. Setup Embeddings
embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

# 2. Setup Vector DB
vector_db = Chroma(
    persist_directory=DB_DIR,
    embedding_function=embedding_model
)

# 3. Setup LLM
llm = ChatOpenAI(
    temperature=0,
    model="gpt-4o-mini"
)

def add_documents(docs):
    vector_db.add_documents(docs)
    # vector_db.persist()  <-- REMOVED: Auto-saves in newer versions

def delete_document(source_name: str):
    # Depending on chroma version, getting the collection might vary, 
    # but this is the standard community way:
    ids_to_delete = []
    # Search for docs with this source to get their IDs
    results = vector_db.get(where={"source": source_name})
    if results['ids']:
        vector_db.delete(ids=results['ids'])

def answer_query(query: str):
    retriever = vector_db.as_retriever(search_kwargs={"k": 4})

    prompt = PromptTemplate.from_template(
        """Use the following context to answer the question.
If you don't know the answer, say you don't know.

Context:
{context}

Question:
{question}

Answer:"""
    )

    chain = (
        {
            "context": retriever,
            "question": RunnablePassthrough()
        }
        | prompt
        | llm
    )

    result = chain.invoke(query)

    docs = retriever.get_relevant_documents(query)
    sources = list(set(doc.metadata.get("source", "Unknown") for doc in docs))

    return {
        "answer": result.content if hasattr(result, "content") else result,
        "sources": sources
    }
