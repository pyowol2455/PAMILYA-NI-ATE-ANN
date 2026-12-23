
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
                name: "Family Pictures 2",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%204.jpeg"
            },
            {
                name: "PUP QC Obelisk",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%209.jpg"
            },
            {
                name: "Ninoy Aquino Parks",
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
                name: "Random Memory",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%206.jpeg"
            },
            {
                name: "Taganakaw ng kawayan sa PUP QC",
                image: "https://i.postimg.cc/Sj0KkS0n/PIC-12-BOCO.jpg"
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
            },
            {
                name: "Painter Yarn???",
                image: "https://i.postimg.cc/mDvc2NCH/PIC-14.jpg"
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
                name: "FOOODDDSS",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%201.jpeg"
            },
            {
                name: "Another Foods",
                image: "https://raw.githubusercontent.com/pyowol2455/PAMILYA-NI-ATE-ANN/refs/heads/main/images/PIC%203.jpeg"
            }
        ]
    },
    {
        id: 5,
        name: "Our Videos",
        icon: "🎬",
        photos: [
            {
                name: "Luto Yarn???",
                image: "https://drive.google.com/file/d/1VuBQUjp03qCvbLeynqOvH9DqStMReVpo/preview",
                type: "video"
            },
            {
                name: "Bida Bida Ampt",
                image: "https://drive.google.com/file/d/1y_vBMNSmPrsfIcWiXA2WWpc4fTITumoH/preview",
                type: "video"
            },
            {
                name: "Jenga with Family Manangat",
                image: "https://drive.google.com/file/d/1EO1bSrs88KSIgwPZh1cgHl5XL9pG3xh4/preview",
                type: "video"
            }
        ]
    }
];

let currentAlbum = null;


// CHECK IF VIDEO IS FROM GOOGLE DRIVE
function isGoogleDrive(url) {
    return url.includes("drive.google.com");
}


// SHOW ALBUMS PAGE
function showAlbums() {
    const landing = document.getElementById("landing");
    const albumsPage = document.getElementById("albums");

    if (!landing || !albumsPage) return;

    landing.style.display = "none";
    albumsPage.style.display = "block";

    document.getElementById("folderView").style.display = "block";
    document.getElementById("albumView").style.display = "none";

    renderFolders();
}


// DISPLAY FOLDERS
function renderFolders() {
    const folderGrid = document.getElementById("folderGrid");

    if (!folderGrid) return;

    folderGrid.innerHTML = "";

    albums.forEach(album => {
        const photoCount = album.photos.filter(
            photo => photo.type !== "video"
        ).length;

        const videoCount = album.photos.filter(
            photo => photo.type === "video"
        ).length;

        const countText = [];

        if (photoCount > 0) {
            countText.push(`${photoCount} photos`);
        }

        if (videoCount > 0) {
            countText.push(`${videoCount} videos`);
        }

        const folder = document.createElement("div");
        folder.className = "folder";

        folder.innerHTML = `
            <div class="folder-icon">${album.icon}</div>
            <h3>${album.name}</h3>
            <p>${countText.join(" · ")}</p>
        `;

        folder.addEventListener("click", function () {
            openAlbum(album.id);
        });

        folderGrid.appendChild(folder);
    });
}


// OPEN SELECTED ALBUM
function openAlbum(id) {
    const selectedAlbum = albums.find(album => album.id === id);

    if (!selectedAlbum) return;

    currentAlbum = selectedAlbum;

    document.getElementById("folderView").style.display = "none";
    document.getElementById("albumView").style.display = "block";

    document.getElementById("albumTitle").textContent = currentAlbum.name;

    renderPhotos();
}


// DISPLAY PHOTOS AND VIDEOS
function renderPhotos() {
    const photoGrid = document.getElementById("photoGrid");

    if (!photoGrid || !currentAlbum) return;

    photoGrid.innerHTML = "";

    if (currentAlbum.photos.length === 0) {
        photoGrid.innerHTML = `
            <div class="empty">
                No memories added yet ♡
            </div>
        `;
        return;
    }

    currentAlbum.photos.forEach(photo => {
        const photoCard = document.createElement("div");
        photoCard.className = "photo";

        if (photo.type === "video") {
            const banner = document.createElement("div");
            banner.className = "video-banner";

            banner.innerHTML = `
                <span class="video-icon">▶</span>
                <span class="video-label">WATCH VIDEO</span>
            `;

            // Direct click handler for the purple banner
            banner.addEventListener("click", function (event) {
                event.stopPropagation();
                openLightbox(photo);
            });

            photoCard.appendChild(banner);

        } else {
            const img = document.createElement("img");

            img.src = photo.image;
            img.alt = photo.name;

            photoCard.appendChild(img);
        }

        const caption = document.createElement("span");
        caption.textContent = photo.name;

        photoCard.appendChild(caption);

        // Entire card remains clickable
        photoCard.addEventListener("click", function () {
            openLightbox(photo);
        });

        photoGrid.appendChild(photoCard);
    });
}


// OPEN PHOTO OR VIDEO VIEWER
function openLightbox(photo) {
    const lightbox = document.getElementById("lightbox");
    const largePhoto = document.getElementById("largePhoto");
    const largeVideo = document.getElementById("largeVideo");
    const largeVideoFrame = document.getElementById("largeVideoFrame");
    const caption = document.getElementById("lightCaption");

    if (!lightbox || !largePhoto || !caption) return;

    caption.textContent = photo.name;

    // Hide all media first
    largePhoto.style.display = "none";

    if (largeVideo) {
        largeVideo.pause();
        largeVideo.removeAttribute("src");
        largeVideo.load();
        largeVideo.style.display = "none";
    }

    if (largeVideoFrame) {
        largeVideoFrame.style.display = "none";
        largeVideoFrame.src = "";
    }

    // Show the lightbox
    lightbox.style.display = "flex";

    if (photo.type === "video") {

        if (isGoogleDrive(photo.image)) {
            if (!largeVideoFrame) {
                console.error("Google Drive video frame not found in HTML.");
                return;
            }

            largeVideoFrame.style.display = "block";
            largeVideoFrame.src = photo.image;

        } else {
            if (!largeVideo) return;

            largeVideo.src = photo.image;
            largeVideo.style.display = "block";
            largeVideo.load();

            largeVideo.play().catch(() => {});
        }

    } else {
        largePhoto.src = photo.image;
        largePhoto.alt = photo.name;
        largePhoto.style.display = "block";
    }
}


// CLOSE PHOTO OR VIDEO VIEWER
function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    const largeVideo = document.getElementById("largeVideo");
    const largeVideoFrame = document.getElementById("largeVideoFrame");

    if (largeVideo) {
        largeVideo.pause();
        largeVideo.removeAttribute("src");
        largeVideo.load();
    }

    if (largeVideoFrame) {
        largeVideoFrame.src = "";
    }

    if (lightbox) {
        lightbox.style.display = "none";
    }
}


// RETURN TO FOLDER LIST
function backToFolders() {
    closeLightbox();

    document.getElementById("albumView").style.display = "none";
    document.getElementById("folderView").style.display = "block";
}


// RETURN TO LANDING PAGE
function goHome() {
    closeLightbox();

    document.getElementById("albums").style.display = "none";
    document.getElementById("landing").style.display = "flex";

    document.getElementById("folderView").style.display = "block";
    document.getElementById("albumView").style.display = "none";
}


// SPARKLES
function createSparkles() {
    const container = document.getElementById("sparkles");

    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < 35; i++) {
        const sparkle = document.createElement("span");

        sparkle.className = "sparkle";
        sparkle.textContent = "✦";

        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.fontSize = (Math.random() * 10 + 8) + "px";
        sparkle.style.animationDelay = Math.random() * 3 + "s";

        container.appendChild(sparkle);
    }
}


// INITIALIZE WEBSITE
document.addEventListener("DOMContentLoaded", function () {
    renderFolders();
    createSparkles();
});
