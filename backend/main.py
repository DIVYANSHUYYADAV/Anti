from fastapi import FastAPI, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from fastapi.middleware.cors import CORSMiddleware

import models
import schemas
from database import engine, get_db
from seed_data import seed_db

models.Base.metadata.create_all(bind=engine)
seed_db()  # Auto-seed on startup if DB is empty

app = FastAPI(title="MagicBricks API")

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Since it's local development, allow all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/properties", response_model=List[schemas.Property])
def get_properties(
    city: Optional[str] = Query(None, description="City to search in"),
    listing_type: Optional[str] = Query(None, description="buy or rent"),
    property_type: Optional[str] = Query(None, description="flat or house"),
    db: Session = Depends(get_db)
):
    query = db.query(models.Property)
    
    if city:
        query = query.filter(models.Property.city.ilike(city))
        
    if listing_type:
        query = query.filter(models.Property.listing_type.ilike(listing_type))
        
    if property_type:
        query = query.filter(models.Property.property_type.ilike(property_type))
    
    properties = query.all()
    return properties
