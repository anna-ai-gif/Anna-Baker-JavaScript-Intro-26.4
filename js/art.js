const artworksButton = document.getElementById("artworksButton");
const artistsButton = document.getElementById("artistsButton");
const artContent = document.getElementById("artContent");
const galleryTitle = document.getElementById("galleryTitle");


// Fetch artworks

function getArtworks() {

    galleryTitle.innerText = "Artworks";
    artContent.innerText = "Loading artworks...";

    fetch("https://api.artic.edu/api/v1/artworks/search?query[term][is_public_domain]=true&limit=12&fields=title,artist_display,date_display,image_id")

        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to fetch artworks");
            }

            return response.json();
        })

        .then(function(data) {
            const artworks = data.data;
            console.log(artworks);

            artContent.innerText = "";

            for (let i = 0; i < artworks.length; i++) {

                const card = document.createElement("div");
                card.className = "artCard";

                const title = document.createElement("h3");
                title.innerText = artworks[i].title;

                const artist = document.createElement("p");
                artist.innerText = artworks[i].artist_display || "Unknown artist";

                const date = document.createElement("p");
                date.innerText = artworks[i].date_display || "Unknown date";

                if (artworks[i].image_id) {
                    const image = document.createElement("img");

                    image.src = data.config.iiif_url + "/" +
                        artworks[i].image_id +
                        "/full/843,/0/default.jpg";

                    image.alt = artworks[i].title;

                    card.appendChild(image);
                }

                card.appendChild(title);
                card.appendChild(artist);
                card.appendChild(date);

                artContent.appendChild(card);
            }
        })

        .catch(function(error) {
            console.log(error);
            artContent.innerText = "Unable to load artworks.";
        });
}


// Fetch artists

function getArtists() {

    galleryTitle.innerText = "Artists";
    artContent.innerText = "Loading artists...";

    fetch("https://api.artic.edu/api/v1/artists?limit=12&fields=title,birth_date,death_date")

        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to fetch artists");
            }

            return response.json();
        })

        .then(function(data) {
            const artists = data.data;
            console.log(artists);

            artContent.innerText = "";

            for (let i = 0; i < artists.length; i++) {

                const card = document.createElement("div");
                card.className = "artCard";

                const name = document.createElement("h3");
                name.innerText = artists[i].title;

                const birth = document.createElement("p");
                birth.innerText = "Born: " +
                    (artists[i].birth_date || "Unknown");

                const death = document.createElement("p");
                death.innerText = "Died: " +
                    (artists[i].death_date || "Not recorded");

                card.appendChild(name);
                card.appendChild(birth);
                card.appendChild(death);

                artContent.appendChild(card);
            }
        })

        .catch(function(error) {
            console.log(error);
            artContent.innerText = "Unable to load artists.";
        });
}


// Button event listeners

artworksButton.addEventListener("click", getArtworks);
artistsButton.addEventListener("click", getArtists);


// Load artworks when the page opens

getArtworks();