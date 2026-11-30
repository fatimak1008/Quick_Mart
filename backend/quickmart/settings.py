"""
Django settings for the QuickMart project (shared by the whole team).

Secrets and machine-specific values are read from backend/.env
(copy .env.example to .env and fill in your own values).

Edit this file carefully - it is shared by all 17 members.
Add only your own app's lines and tell the team when you change it.
"""

import os
from pathlib import Path

from dotenv import load_dotenv

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# Load environment variables from backend/.env
load_dotenv(BASE_DIR / '.env')


# ---------------------------------------------------------------------------
# Core
# ---------------------------------------------------------------------------

SECRET_KEY = os.getenv('DJANGO_SECRET_KEY', 'change-me-in-env-file')

DEBUG = os.getenv('DJANGO_DEBUG', 'True') == 'True'

ALLOWED_HOSTS = os.getenv('DJANGO_ALLOWED_HOSTS', 'localhost,127.0.0.1').split(',')


# ---------------------------------------------------------------------------
# Applications
# ---------------------------------------------------------------------------

DJANGO_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
]

THIRD_PARTY_APPS = [
    'rest_framework',
    'corsheaders',
]

# One app per team module (see README.md for the owner of each app)
LOCAL_APPS = [
    'apps.homepage',         # 1  Adithya     - Homepage
    'apps.accounts',         # 2  Bhanu       - Authentication
    'apps.categories',       # 3  Poojitha    - Product Categories
    'apps.products',         # 4  Fatima      - Product Management
    'apps.cart',             # 5  Lakshmi     - Shopping Cart
    'apps.wishlist',         # 6  Moru Durga  - Wishlist
    'apps.search',           # 7  Neeraj      - Search & Filters
    'apps.checkout',         # 8  Nihash      - Checkout
    'apps.profiles',         # 9  Safiya      - User Profile
    'apps.orders',           # 10 Sai Chandu  - Order Management
    'apps.payments',         # 11 Sai Teja    - Payment Management
    'apps.offers',           # 12 Sapalya     - Offers & Coupons
    'apps.reviews',          # 13 Sathvik     - Reviews & Ratings
    'apps.inventory',        # 14 Mukunda     - Inventory Management
    'apps.admin_dashboard',  # 15 Ajay        - Admin Dashboard
    'apps.delivery',         # 16 Pranav Sai  - Delivery Management
    'apps.notifications',    # 17 Dhikesh     - Notifications
]

INSTALLED_APPS = DJANGO_APPS + THIRD_PARTY_APPS + LOCAL_APPS


MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # must stay at the top
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'quickmart.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'quickmart.wsgi.application'


# ---------------------------------------------------------------------------
# Database - PostgreSQL (values come from .env)
# ---------------------------------------------------------------------------

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv('DB_NAME', 'quickmart_db'),
        'USER': os.getenv('DB_USER', 'postgres'),
        'PASSWORD': os.getenv('DB_PASSWORD', ''),
        'HOST': os.getenv('DB_HOST', 'localhost'),
        'PORT': os.getenv('DB_PORT', '5432'),
    }
}


# ---------------------------------------------------------------------------
# Authentication
# ---------------------------------------------------------------------------

# TEAM DECISION (Bhanu - Authentication): if a custom User model is used,
# set AUTH_USER_MODEL here BEFORE anyone runs the first `migrate`.
# Example: AUTH_USER_MODEL = 'accounts.User'

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]


# ---------------------------------------------------------------------------
# Django REST Framework
# ---------------------------------------------------------------------------

# Authentication classes (JWT) are configured by the Authentication module owner.
REST_FRAMEWORK = {}


# ---------------------------------------------------------------------------
# CORS - allow the React dev server to call the API
# ---------------------------------------------------------------------------

CORS_ALLOWED_ORIGINS = os.getenv(
    'CORS_ALLOWED_ORIGINS', 'http://localhost:5173,http://127.0.0.1:5173'
).split(',')


# ---------------------------------------------------------------------------
# Internationalization
# ---------------------------------------------------------------------------

LANGUAGE_CODE = 'en-us'

TIME_ZONE = 'Asia/Kolkata'

USE_I18N = True

USE_TZ = True


# ---------------------------------------------------------------------------
# Static & media files
# ---------------------------------------------------------------------------

STATIC_URL = 'static/'

# Uploaded files (product images, profile photos, ...)
MEDIA_URL = 'media/'
MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'


# ---------------------------------------------------------------------------
# Email (console backend prints emails in the terminal during development)
# ---------------------------------------------------------------------------

MAILERS = {
    'default': {
        'BACKEND': 'django.core.mail.backends.console.EmailBackend',
    },
}
