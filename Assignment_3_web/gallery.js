"use strict";

const images = [
   { src: "images/photo01.jpg", caption: "Steam Clock | GASTOWN" },
   { src: "images/photo02.jpg", caption: "The Flatiron Building" },
   { src: "images/photo03.jpg", caption: "GRANVILLE ISLAND | Benches near the parking lot of the market" },
   { src: "images/photo04.jpg", caption: "NORTH VANCOUVER | Grouse Mountain" },
   { src: "images/photo05.jpg", caption: "Lynn Canyon Suspension Bridge" },
   { src: "images/photo06.jpg", caption: "Lynn Canyon Park" },
   { src: "images/photo07.jpg", caption: "Quarry Rock" },
   { src: "images/photo08.jpg", caption: "SEA WALL | Charleson Park" },
   { src: "images/photo09.jpg", caption: "Granville Island Sea Wall (between Go Fish and the island)" },
   { src: "images/photo10.jpg", caption: "Stanley Park near the totem poles (just past the Vancouver Rowing Club)" },
   { src: "images/photo11.jpg", caption: "STANLEY PARK | View of the park from Lion’s Gate Bridge" },
   { src: "images/photo12.jpg", caption: "Third Beach" }
];

const gallery = document.getElementById("gallery");
const favoritesContainer = document.getElementById("favorites-container");
const favoritesMessage = document.getElementById("favorites-message");

let favorites = [];

function loadGallery() {
   images.forEach((image) => {
      const img = document.createElement("img");
      img.src = image.src;
      img.alt = image.caption;
      img.addEventListener("click", () => showOverlay(image.src, image.caption));
      gallery.appendChild(img);
   });
}

function showOverlay(src, caption) {
   const existingOverlay = document.getElementById("overlay");
   if (existingOverlay) {
      existingOverlay.remove();
   }

   const overlay = document.createElement("div");
   overlay.id = "overlay";

   const overlayContent = document.createElement("div");
   overlayContent.id = "overlay-content";

   const img = document.createElement("img");
   img.src = src;
   img.alt = caption;

   const captionText = document.createElement("p");
   captionText.textContent = caption;

   const addButton = document.createElement("button");
   addButton.textContent = "Add to Favorites";
   addButton.addEventListener("click", () => {
      addToFavorites(src, caption);
      overlay.remove();
   });

   overlayContent.appendChild(img);
   overlayContent.appendChild(captionText);
   overlayContent.appendChild(addButton);
   overlay.appendChild(overlayContent);
   document.body.appendChild(overlay);

   overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
         overlay.remove();
      }
   });
}

function addToFavorites(src, caption) {
   if (favorites.length >= 3) {
      favoritesMessage.textContent = "Maximum of 3 favorites reached. Remove one to add more.";
      return;
   }

   const isAlreadyFavorited = favorites.some((favorite) => favorite.src === src);
   if (isAlreadyFavorited) {
      favoritesMessage.textContent = "This image is already in your favorites.";
      return;
   }

   const favorite = { src, caption };
   favorites.push(favorite);
   updateFavorites();
}

function updateFavorites() {
   favoritesContainer.innerHTML = "";
   favorites.forEach((favorite, index) => {
      const img = document.createElement("img");
      img.src = favorite.src;
      img.alt = favorite.caption;

      const removeButton = document.createElement("button");
      removeButton.textContent = "Remove";
      removeButton.addEventListener("click", () => removeFavorite(index));

      const favoriteItem = document.createElement("div");
      favoriteItem.appendChild(img);
      favoriteItem.appendChild(removeButton);
      favoritesContainer.appendChild(favoriteItem);
   });
}

function removeFavorite(index) {
   favorites.splice(index, 1);
   updateFavorites();
   favoritesMessage.textContent = "";
}

loadGallery();