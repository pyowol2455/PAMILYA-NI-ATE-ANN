
/* =================================
   ALBUM DATA
================================= */

// Add your albums and pictures here.

const albums = [

    {
        id: 1,
        name: "The Whole Family",
        icon: "💜",

        photos: [

            {
                name: "Family Picture",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%205.jpeg"
            },

           {
                name: "Family Picture",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%204.jpeg"
            },

           {
                name: "Family Picture ( With Adopted Childrens) ",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%209.jpg"
            },

            {
                name: "Our Group Picture ( With Adopted Childrens) ",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%208.jpg"
            }

        ]
    },


    {
        id: 2,
        name: "Random Memories",
        icon: "📸",

        photos: [

            {
                name: "Random Moment",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%206.jpeg"
            }
           
        ]
    },


    {
        id: 3,
        name: "Hangouts & Gala",
        icon: "🌷",

        photos: [

            {
                name: "Our Gala",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%2011.jpeg"
            },

            {
                name: "Another Gala",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%2010.jpg"
            }

        ]
    },


    {
        id: 4,
        name: "Special Moments",
        icon: "✨",

        photos: [

           {
                name: "Pesto Pasta",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%207.jpeg"
            },

           {
                name: "FOOODDS",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%201.jpeg"
            },

           {
                name: "Another Foods",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%203.jpeg"
            },
        ]

    }

];


let activeAlbum = null;


/* =================================
   RANDOM SPARKLES
================================= */

const sparkles = document.getElementById("sparkles");

for (let i = 0; i < 32; i++) {

    const s = document.createElement("span");

    s.className = "sparkle";

    s.textContent = i % 3 === 0 ? "✦" : "·";

    s.style.left = Math.random() * 100 + "%";

    s.style.top = Math.random() * 100 + "%";

    s.style.fontSize =
        (10 + Math.random() * 18) + "px";

    s.style.animationDelay =
        (Math.random() * 3) + "s";

    sparkles.appendChild(s);

}


/* =================================
   SHOW ALBUMS
================================= */

function showAlbums() {

    document.getElementById("landing").style.display = "none";

    document.getElementById("albums").style.display = "block";

    renderFolders();

    window.scrollTo(0, 0);

}


/* =================================
   BACK TO HOME
================================= */

function goHome() {

    document.getElementById("albums").style.display = "none";

    document.getElementById("landing").style.display = "flex";

    window.scrollTo(0, 0);

}


/* =================================
   DISPLAY FOLDERS
================================= */

function renderFolders() {

    const grid = document.getElementById("folderGrid");

    grid.innerHTML = "";

    albums.forEach(album => {

        const button = document.createElement("button");

        button.className = "folder";

        button.innerHTML = `

            <span class="folder-count">
                ${album.photos.length} photos
            </span>

            <span class="folder-icon">
                ${album.icon}
            </span>

            <h3></h3>

            <p>Open this album →</p>

        `;

        button.querySelector("h3").textContent = album.name;

        button.onclick = () => openAlbum(album.id);

        grid.appendChild(button);

    });

}


/* =================================
   OPEN ALBUM
================================= */

function openAlbum(id) {

    activeAlbum = albums.find(album => album.id === id);

    document.getElementById("folderView").style.display = "none";

    document.getElementById("albumView").style.display = "block";

    document.getElementById("albumTitle").textContent =
        activeAlbum.name;

    renderPhotos();

    window.scrollTo(0, 0);

}


/* =================================
   BACK TO FOLDERS
================================= */

function backToFolders() {

    document.getElementById("albumView").style.display = "none";

    document.getElementById("folderView").style.display = "block";

    activeAlbum = null;

    renderFolders();

}


/* =================================
   DISPLAY PHOTOS
================================= */

function renderPhotos() {

    const grid = document.getElementById("photoGrid");

    grid.innerHTML = "";

    if (activeAlbum.photos.length === 0) {

        grid.innerHTML = `

            <div class="empty">

                No pictures here yet ♡

            </div>

        `;

        return;

    }


    activeAlbum.photos.forEach(photo => {

        const button = document.createElement("button");

        button.className = "photo";


        const img = document.createElement("img");

        img.src = photo.image;

        img.alt = photo.name;

        img.loading = "lazy";


        const label = document.createElement("span");

        label.textContent = photo.name;


        button.appendChild(img);

        button.appendChild(label);


        button.onclick = () => openLightbox(photo);


        grid.appendChild(button);

    });

}


/* =================================
   OPEN PHOTO VIEWER
================================= */

function openLightbox(photo) {

    document.getElementById("largePhoto").src = photo.image;

    document.getElementById("lightCaption").textContent =
        photo.name;

    document.getElementById("lightbox").style.display = "flex";

}


/* =================================
   CLOSE PHOTO VIEWER
================================= */

function closeLightbox() {

    document.getElementById("lightbox").style.display = "none";

}


/* =================================
   ESCAPE KEY
================================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeLightbox();

    }

});


/* =================================
   INITIALIZE
================================= */

renderFolders();
