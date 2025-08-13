console.clear();

let id = location.search.split('?')[1];
console.log(id);

// Check if a counter exists in cookies and update the badge
if (document.cookie.indexOf(',counter=') >= 0) {
    let counter = document.cookie.split(',')[1].split('=')[1];
    document.getElementById("badge").innerHTML = counter;
}

// Function to dynamically populate product details
function dynamicContentDetails(ob) {
    // Create a container for the product details
    let mainContainer = document.createElement('div');
    mainContainer.id = 'containerD';
    document.getElementById('containerProduct').appendChild(mainContainer);

    // Create and append image section
    let imageSectionDiv = document.createElement('div');
    imageSectionDiv.id = 'imageSection';
    let imgTag = document.createElement('img');
    imgTag.id = 'imgDetails';
    imgTag.src = ob.preview; // Use the preview image from the object
    imageSectionDiv.appendChild(imgTag);

    // Create product details section
    let productDetailsDiv = document.createElement('div');
    productDetailsDiv.id = 'productDetails';

    let h1 = document.createElement('h1');
    h1.textContent = ob.name; // Set product name
    let h4 = document.createElement('h4');
    h4.textContent = ob.brand; // Set brand name

    // Create pricing and description section
    let detailsDiv = document.createElement('div');
    detailsDiv.id = 'details';
    let h3DetailsDiv = document.createElement('h3');
    h3DetailsDiv.textContent = 'Rs ' + ob.price; // Set price
    let h3 = document.createElement('h3');
    h3.textContent = 'Description';
    let para = document.createElement('p');
    para.textContent = ob.description; // Set product description

    // Product preview images
    let productPreviewDiv = document.createElement('div');
    productPreviewDiv.id = 'productPreview';
    let h3ProductPreviewDiv = document.createElement('h3');
    h3ProductPreviewDiv.textContent = 'Product Preview';
    productPreviewDiv.appendChild(h3ProductPreviewDiv);

    // Loop through product preview images and add them
    ob.photos.forEach((photo, index) => {
        let imgTagProductPreviewDiv = document.createElement('img');
        imgTagProductPreviewDiv.id = 'previewImg';
        imgTagProductPreviewDiv.src = photo;
        imgTagProductPreviewDiv.onclick = function () {
            imgTag.src = photo; // Change main image when preview is clicked
        };
        productPreviewDiv.appendChild(imgTagProductPreviewDiv);
    });

    // Add "Add to Cart" button
    let buttonDiv = document.createElement('div');
    buttonDiv.id = 'button';
    let buttonTag = document.createElement('button');
    buttonTag.textContent = 'Add to Cart';
    buttonTag.onclick = function () {
        let order = id + " ";
        let counter = 1;

        // Check if the product has been added before in cookies
        if (document.cookie.indexOf(',counter=') >= 0) {
            order = id + " " + document.cookie.split(',')[0].split('=')[1];
            counter = Number(document.cookie.split(',')[1].split('=')[1]) + 1;
        }

        // Set the cookie with updated cart info
        document.cookie = "orderId=" + order + ",counter=" + counter;
        document.getElementById("badge").innerHTML = counter;
        console.log(document.cookie); // For debugging
    };
    buttonDiv.appendChild(buttonTag);

    // Add AR Model Viewer if available
    if (ob.ar_model_url) {
        let arViewer = document.createElement('model-viewer');
        arViewer.setAttribute('src', ob.ar_model_url); // 3D model URL
        arViewer.setAttribute('alt', 'A 3D model of the product');
        arViewer.setAttribute('ar', ''); // Enable AR functionality
        arViewer.setAttribute('ar-modes', 'webxr scene-viewer quick-look'); // AR modes
        arViewer.setAttribute('environment-image', 'neutral'); // Optional lighting
        arViewer.setAttribute('auto-rotate', '');
        arViewer.setAttribute('camera-controls', '');
        arViewer.style.width = '100%';
        arViewer.style.height = '500px';
        productDetailsDiv.appendChild(arViewer);
    }

    // Append all sections to main container
    mainContainer.appendChild(imageSectionDiv);
    mainContainer.appendChild(productDetailsDiv);
    productDetailsDiv.appendChild(h1);
    productDetailsDiv.appendChild(h4);
    productDetailsDiv.appendChild(detailsDiv);
    detailsDiv.appendChild(h3DetailsDiv);
    detailsDiv.appendChild(h3);
    detailsDiv.appendChild(para);
    productDetailsDiv.appendChild(productPreviewDiv);
    productDetailsDiv.appendChild(buttonDiv);

    return mainContainer;
}

// Fetch product details from the backend API
let httpRequest = new XMLHttpRequest();
httpRequest.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
        console.log('Connected to backend API!');
        let contentDetails = JSON.parse(this.responseText);
        console.log(contentDetails);
        dynamicContentDetails(contentDetails); // Render product details dynamically
    } else if (this.readyState === 4) {
        console.log('Failed to fetch product details!');
    }
};

httpRequest.open('GET', 'http://localhost:3000/products' + id, true);
httpRequest.send();
