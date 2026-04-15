from pydantic import BaseModel
from typing import Optional

class PropertyBase(BaseModel):
    title: str
    property_type: str
    listing_type: str
    city: str
    price: float
    area: float
    bedrooms: int
    bathrooms: int
    image_url: str

class PropertyCreate(PropertyBase):
    pass

class Property(PropertyBase):
    id: int

    class Config:
        from_attributes = True
