from langchain_openai import ChatOpenAI

llm = ChatOpenAI(temperature=0, model="gpt-4o-mini")

def categorize_query(query: str):
    prompt = f"""
Categorize the following HR-related question into ONE category only:
Benefits, Leave, Legal, Conduct, Culture, Remote Work, Other.

Question: {query}
Category:
"""
    response = llm.invoke(prompt)
    return response.content.strip()
