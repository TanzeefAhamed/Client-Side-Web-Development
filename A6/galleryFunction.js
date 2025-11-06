let imageList = [];
let current = 0;
let timer;

function displayImage() {
    let imageBox = document.getElementById("galleryImage");
    let currentImage = imageList[current];

    imageBox.style.display = "none";
    imageBox.src = currentImage.filename;

    setTimeout(function () {
        $("#galleryImage").fadeIn(300);
    }, 100);

    clearTimeout(timer);
    timer = setTimeout(nextImage, currentImage.displayTimeMs);
}

function nextImage() {
    current++;
    if (current >= imageList.length) {
        current = 0;
    }
    displayImage();
}

function previousImage() {
    current--;
    if (current < 0) {
        current = imageList.length - 1;
    }
    displayImage();
}

function loadImages(fileName) {
    fetch(fileName)
     .then(function (response) 
    {return response.json();})

    .then(function (data) {
        imageList = data.images;
        current = 0;
        displayImage();})

    .catch(function (error) 
{console.log("Error loading images:", error);});
}

window.onload = function () {
    loadImages("image_list.json");

    document.getElementById("prevBtn").onclick = previousImage;
    document.getElementById("nextBtn").onclick = nextImage;
    document.getElementById("loadBtn").onclick = function () {loadImages("image_list2.json");};
};
