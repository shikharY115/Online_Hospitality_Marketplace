(() => {
    'use strict'
  
    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')
  
    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }
  
        form.classList.add('was-validated')
      }, false)
    })
  })()
  
  const filterButtons = document.querySelectorAll(".filter");
  const listings = document.querySelectorAll(".listingcard");
  const searchInput = document.getElementById("searchInput");
  const searchForm = document.getElementById("searchForm");

  let activeCategory = null;
  let searchTriggered = false; 

  filterButtons.forEach(filter => {
    filter.addEventListener("click", () => {
      activeCategory = filter.dataset.filter;

      filterButtons.forEach(btn => btn.classList.remove("active"));
      filter.classList.add("active");

      applyFilters();
    });
  });

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault(); 
    searchTriggered = true;
    applyFilters();
  });

  function applyFilters() {
    const searchText = searchInput.value.toLowerCase();

    listings.forEach(listing => {
      const categories = listing.dataset.category.split(",");
      const searchData = listing.dataset.search;

      const matchCategory =
        !activeCategory || categories.includes(activeCategory);

      const matchSearch =
        !searchTriggered || searchData.includes(searchText);

      if (matchCategory && matchSearch) {
        listing.closest(".listing-link").style.display = "block";
      } else {
        listing.closest(".listing-link").style.display = "none";
      }
    });
  }
