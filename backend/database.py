from fastapi import FastAPI
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv
import os
from pydantic import Field, BaseModel
from pymysql.constants import CLIENT

load_dotenv()

db_url = f"mysql+pymysql://{os.getenv('db_user')}:{os.getenv('db_password')}@{os.getenv('db_host')}:{os.getenv('db_port')}/{os.getenv('db_name')}"

engine= create_engine(
    db_url,
    connect_args={"client_flag": CLIENT.MULTI_STATEMENTS}
)

session= sessionmaker(bind=engine)
db = session()

create_tables = text("""
    CREATE TABLE IF NOT EXISTS users(
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(200) NOT NULL,
        email VARCHAR (100) UNIQUE NOT NULL,
        password_hash VARCHAR (255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
                     
    
    CREATE TABLE IF NOT EXISTS states(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    capital VARCHAR (50)  NOT NULL,
    region VARCHAR (20) NOT NULL,
    slogan VARCHAR (200),
    population INT,
    landmarks TEXT
    );
""")

db.execute(create_tables)
db.commit()
print("Tables created successfully")



