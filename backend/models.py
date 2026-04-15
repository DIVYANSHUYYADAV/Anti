from sqlalchemy import Column, Integer, String, Float
from database import Base

class Property(Base):
    __tablename__ = "properties"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    property_type = Column(String, index=True) # "flat", "house"
    listing_type = Column(String, index=True) # "buy", "rent"
    city = Column(String, index=True) # "Mirzapur", "Varanasi", "Prayagraj"
    price = Column(Float)
    area = Column(Float) # Area in sq ft
    bedrooms = Column(Integer)
    bathrooms = Column(Integer)
    image_url = Column(String)
