import pandas as pd
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app=FastAPI(title="Dictionary API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CSV_FILE_PATH = os.path.join(os.path.dirname(__file__), 'words.csv')

try:
    df= pd.read_csv(CSV_FILE_PATH)
    #Pre_Processing
    df['word'] = df['word'].astype(str).str.strip().str.lower()
    df['meaning'] = df['meaning'].astype(str).str.strip().str.lower()
    

except Exception as e:
    print(f"Error in loading CSV File:{e}")


@app.get("/api/dictionary/{word}")
def get_definition(word: str) -> dict[str, str]:
    search_word=word.strip().lower()
    result=df[df['word']==search_word]
    if result.empty:
        raise HTTPException(404, detail="Word not found in dataset")
    meaning=result.iloc[0]['meaning']
    return {"word":word, "meaning":meaning}
