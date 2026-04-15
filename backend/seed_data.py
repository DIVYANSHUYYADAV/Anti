import random
from database import SessionLocal, engine, Base
import models

# Create the database tables
Base.metadata.create_all(bind=engine)

db = SessionLocal()

CITIES = ["Mirzapur", "Varanasi", "Prayagraj"]
PROPERTY_TYPES = ["flat", "house"]
LISTING_TYPES = ["buy", "rent"]

# Mock images based on property type
MOCK_IMAGES = {
    "flat": [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
        "https://images.unsplash.com/photo-1502672260266-1c1de2d93688",
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858"
    ],
    "house": [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6"
    ]
}

def seed_db():
    if db.query(models.Property).count() > 0:
        print("Database already seeded.")
        return

    properties = []
    
    for city in CITIES:
        for i in range(15):
            prop_type = random.choice(PROPERTY_TYPES)
            listing_type = random.choice(LISTING_TYPES)
            
            if listing_type == "buy":
                price = random.randint(30, 250) * 100000  # 30 Lakhs to 2.5 CR
            else:
                price = random.randint(8, 45) * 1000      # 8k to 45k
                
            area = random.randint(600, 3500)
            bedrooms = random.randint(1, 5)
            bathrooms = random.randint(1, 4)
            image_url = random.choice(MOCK_IMAGES[prop_type]) + "?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            
            title = f"{bedrooms} BHK {prop_type.capitalize()} for {listing_type.capitalize()} in {city}"
            
            prop = models.Property(
                title=title,
                property_type=prop_type,
                listing_type=listing_type,
                city=city,
                price=price,
                area=float(area),
                bedrooms=bedrooms,
                bathrooms=bathrooms,
                image_url=image_url
            )
            properties.append(prop)
            
    db.bulk_save_objects(properties)
    db.commit()
    print("Database seeded with 45 properties.")

if __name__ == "__main__":
    seed_db()
