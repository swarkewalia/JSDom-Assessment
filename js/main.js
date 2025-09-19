async function loadListings() {
  const listingsElement = document.querySelector("#listings");
  
  try {
    const response = await fetch("./airbnb_sf_listings_500.json");
    const listings = await response.json();
    
    listingsElement.innerHTML = "";
    
    listings.slice(0, 50).forEach(listing => {
      const name = listing.name;
      const description = listing.description;
      const price = listing.price;
      const hostName = listing.host_name;
      const amenities = listing.amenities;
      const pictureUrl = listing.picture_url;
      const hostPhoto = listing.host_picture_url;
      
      listingsElement.innerHTML += `
        <div class="col-md-4 mb-3">
          <div class="card">
            <img src="${pictureUrl}" class="card-img-top" style="height: 200px; object-fit: cover;">
            <div class="card-body">
              <h5>${name}</h5>
              <p class="text-success">${price}</p>
              <p>${description.substring(0, 100)}...</p>
              <p><strong>Amenities:</strong> ${amenities.substring(0, 50)}...</p>
              <div class="d-flex align-items-center">
                <img src="${hostPhoto}" class="rounded-circle me-2" style="width: 30px; height: 30px; object-fit: cover;">
                <span><strong>Host:</strong> ${hostName}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    });
    
  } catch (error) {
    listingsElement.innerHTML = '<div class="alert alert-danger">Error loading listings</div>';
  }
}

loadListings();