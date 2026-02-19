from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import List
from datetime import timedelta
from fastapi.middleware.cors import CORSMiddleware

from . import models, schemas, database, auth

app = FastAPI(title="Adonis Lookmaxxing API")

# Setup CORS for the Expo frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database
database.init_db()

@app.post("/token", response_model=schemas.Token)
async def login_for_access_token(db: Session = Depends(database.get_db), form_data: OAuth2PasswordRequestForm = Depends()):
    user = db.query(models.User).filter(models.User.username == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/users/", response_model=schemas.UserResponse)
def create_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    hashed_password = auth.get_password_hash(user.password)
    db_user = models.User(username=user.username, email=user.email, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.get("/users/me/", response_model=schemas.UserResponse)
async def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

@app.get("/progress/", response_model=List[schemas.ProgressResponse])
def read_progress(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    return db.query(models.ProgressEntry).filter(models.ProgressEntry.user_id == current_user.id).all()

@app.post("/progress/", response_model=schemas.ProgressResponse)
def create_progress(progress: schemas.ProgressCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    db_progress = models.ProgressEntry(**progress.dict(), user_id=current_user.id)
    db.add(db_progress)
    db.commit()
    db.refresh(db_progress)
    return db_progress

@app.get("/products/", response_model=List[schemas.ProductResponse])
def read_products(db: Session = Depends(database.get_db)):
    # Seed data if empty
    if db.query(models.Product).count() == 0:
        seed_products = [
            models.Product(name="WIDE_FRAME_BAR", price="$49.99", description="Symmetrical grip optimization.", icon="box-open"),
            models.Product(name="POSTURE_CORRECTOR_V3", price="$35.00", description="Clavicular alignment tool.", icon="box-open"),
            models.Product(name="IONIC_MAGNESIUM", price="$22.50", description="Muscle density booster.", icon="box-open"),
        ]
        db.bulk_save_objects(seed_products)
        db.commit()
    return db.query(models.Product).all()

@app.get("/")
def read_root():
    return {"status": "Adonis API Online", "version": "2026.1"}
