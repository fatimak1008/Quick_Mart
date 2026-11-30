"""
Main URL configuration for QuickMart.

Every module adds ONE line below that includes its own urls.py, e.g.
    path('api/cart/', include('apps.cart.urls')),
Create apps/<module>/urls.py first, then uncomment your line.
"""

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path  # noqa: F401  (include is used by modules)

urlpatterns = [
    path('admin/', admin.site.urls),

    # ---- Module APIs (uncomment your line when your urls.py is ready) ----
    # path('api/home/', include('apps.homepage.urls')),
    # path('api/auth/', include('apps.accounts.urls')),
    # path('api/categories/', include('apps.categories.urls')),
    # path('api/products/', include('apps.products.urls')),
    # path('api/cart/', include('apps.cart.urls')),
    # path('api/wishlist/', include('apps.wishlist.urls')),
    # path('api/search/', include('apps.search.urls')),
    # path('api/checkout/', include('apps.checkout.urls')),
    # path('api/profile/', include('apps.profiles.urls')),
    # path('api/orders/', include('apps.orders.urls')),
    # path('api/payments/', include('apps.payments.urls')),
    # path('api/offers/', include('apps.offers.urls')),
    # path('api/reviews/', include('apps.reviews.urls')),
    # path('api/inventory/', include('apps.inventory.urls')),
    # path('api/admin-dashboard/', include('apps.admin_dashboard.urls')),
    # path('api/delivery/', include('apps.delivery.urls')),
    # path('api/notifications/', include('apps.notifications.urls')),
]

# Serve uploaded media files during development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
