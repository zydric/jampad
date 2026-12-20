from django.shortcuts import render
from listings.models import Listing


def landing_page(request):
    """Landing page — Live Editorial Stage Preview showing active open gigs."""
    active_listings = Listing.objects.filter(is_active=True).order_by('-created_at')
    preview_listings = active_listings[:4]
    open_gigs_count = active_listings.count()
    active_bands_count = active_listings.values('band_admin').distinct().count()

    context = {
        'preview_listings': preview_listings,
        'open_gigs_count': open_gigs_count,
        'active_bands_count': active_bands_count,
    }
    return render(request, 'landing.html', context)
