const imagesArray = [
    {
        image: "images/shirt-image.webp",
        text: "Shirts"
    },
    {
        image: "images/trouser-image.webp",
        text: "Trousers"
    },
    {
        image: "images/jeans-image.webp",
        text: "Jeans"
    },
    {
        image: "images/t-shirt-image.webp",
        text: "T-shirts"
    },
    {
        image: "images/essentials-image.webp",
        text: "Essentials"
    },
    {
        image: "images/shirts-@999.webp",
        text: ''
    },
    {
        image: "images/winter-wear-image.webp",
        text: "Winterwear"
    },
    {
        image: "images/over_sized-image.webp",
        text: "Plus size"
    },
    {
        image: "images/round-neck-shirt-image.webp",
        text: "Snitch Luxe"
    },
    {
        image: "images/trend-image-6.avif",
        text: "Polo"
    },
    {
        image: "images/jacket-image-1.avif",
        text: "Jackets"
    },
    {
        image: "images/price-drop-image.webp",
        text: ''
    }
]

function trendingContainerRendering() {
    var trendingContainer = document.querySelector('.trending-container');
    trendingContainer.innerHTML = '';
    imagesArray.forEach((item) => {
        var trending = document.createElement('div');
        trending.classList.add('trending');
        trending.innerHTML = `
            <img src="${item.image}" alt="shirt-image">
            <div class="text">${item.text}</div>
        `
        trendingContainer.appendChild(trending);
    })

}
trendingContainerRendering()


const bannerImageArray = {
    image: "images/section-banner.webp",
    alt: "section-banner"
}

function bannerImage() {
    var bannerContainer = document.querySelector('.banner-container');
    bannerContainer.innerHTML = '';
    var imageTag = document.createElement('img');
    imageTag.classList.add('img');
    imageTag.setAttribute('src', bannerImageArray.image);
    imageTag.setAttribute('alt', bannerImageArray.alt);
    bannerContainer.appendChild(imageTag);
}
bannerImage()

const bestSellerArray = [
    {
        id: 1,
        image: "images/shirt-image-1.avif",
        alt: "shirt-image-1",
        quick: "Quick View",
        brandName: "Buda Jeans Co",
        type: "Men Stripes Regular Fit Shirt",
        rating: 3.8,
        review: 4,
        price: 550,
        markedPrice: "2,489",
        offer: "78% off",
        addtoCart: "add to cart"
    },
    {
        id: 2,
        image: "images/trend-image-6.avif",
        alt: "trend-image-6",
        quick: "Quick View",
        brandName: "Campus Sutra",
        type: "Men Striped Regular Fit Shirt",
        rating: 2.9,
        review: 54,
        price: "1,995",
        markedPrice: "1,365",
        offer: "75% off"
    },
    {
        id: 3,
        image: "images/shirt-image-2.avif",
        alt: "shirt-image-2",
        quick: "Quick View",
        brandName: "Campus Sutra",
        type: "Men Graphic Regular Fit Shirt",
        rating: 3.6,
        review: 104,
        price: 760,
        markedPrice: "2,489",
        offer: "78% off"
    },
    {
        id: 4,
        image: "images/shirt-image-3.avif",
        alt: "shirt-image-3",
        quick: "Quick View",
        brandName: "Buda Jeans Co",
        type: "Men Regular Fit Spread-Collar Shirt",
        rating: 3.1,
        review: 194,
        price: 578,
        markedPrice: "1,699",
        offer: "66% off"
    },
    {
        id: 5,
        image: "images/shirt-image-4.avif",
        alt: "shirt-image-4",
        quick: "Quick View",
        brandName: "Buda Jeans Co",
        type: "Men Regular Fit Sweatshirt with Half-Zip Closure",
        rating: 2.9,
        review: 164,
        price: 468,
        markedPrice: "1,799",
        offer: "74% off"
    },
    {
        id: 6,
        image: "images/pant-image-1.avif",
        alt: "pant-image-1",
        quick: "Quick View",
        brandName: "Buda Jeans Co",
        type: "Men Ribbed Relaxed Fit Mid-Rise pants",
        rating: 3.2,
        review: 114,
        price: 351,
        markedPrice: "1,299",
        offer: "73% off"
    },
    {
        id: 7,
        image: "images/pant-image-2.avif",
        alt: "pant-image-2",
        quick: "Quick View",
        brandName: "Kotty",
        type: "Men Cotton Low-Rise Straight Clean Jeans",
        rating: 3.1,
        review: 34,
        price: 500,
        markedPrice: "1,999",
        offer: "75% off"
    },
    {
        id: 8,
        image: "images/trend-image-5.avif",
        alt: "shirt-image-1",
        quick: "Quick View",
        brandName: "Buda Jeans Co",
        type: "Men Stripes Regular Fit Shirt",
        rating: 3.8,
        review: 564,
        price: 550,
        markedPrice: "2,489",
        offer: "78% off"
    }
]

function bestSeller() {
    var bestSellerContainer = document.querySelector('.best-seller-container');
    bestSellerContainer.innerHTML = '';
    bestSellerArray.forEach((seller) => {
        var bestSellerCard = document.createElement('div');
        bestSellerCard.classList.add('best-seller-card');
        bestSellerCard.innerHTML = `
                <div class="image-container">
                    <img src="${seller.image}" alt="${seller.alt}">
                    <div class="quick-view-container">${seller.quick}</div>
                </div>
                <div class="card-body">
                    <span class="brand-name">${seller.brandName}</span>
                    <span class="type">${seller.type}</span>
                    <span class="rating">${seller.rating}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                            class="bi bi-star-fill" viewBox="0 0 16 16">
                            <path
                            d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                        </svg> | ${seller.review}
                    </span>
                        <div class="price-section">
                            <span>
                                MRP: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                        class="bi bi-currency-rupee" viewBox="0 0 16 16">
                                        <path
                                        d="M4 3.06h2.726c1.22 0 2.12.575 2.325 1.724H4v1.051h5.051C8.855 7.001 8 7.558 6.788 7.558H4v1.317L8.437 14h2.11L6.095 8.884h.855c2.316-.018 3.465-1.476 3.688-3.049H12V4.784h-1.345c-.08-.778-.357-1.335-.793-1.732H12V2H4z" />
                                    </svg>${seller.price}
                                    <span class="marked-price">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                            class="bi bi-currency-rupee" viewBox="0 0 16 16">
                                            <path
                                                d="M4 3.06h2.726c1.22 0 2.12.575 2.325 1.724H4v1.051h5.051C8.855 7.001 8 7.558 6.788 7.558H4v1.317L8.437 14h2.11L6.095 8.884h.855c2.316-.018 3.465-1.476 3.688-3.049H12V4.784h-1.345c-.08-.778-.357-1.335-.793-1.732H12V2H4z" />
                                        </svg>${seller.markedPrice}
                                    </span>
                                    <span class="offer-percentage">(${seller.offer})</span>
                                </span>
                            </div>
                        </div>
                </div>
                <div class="card-footer">
                    <button class="btn" type="button">add to cart</button>
                </div>
        `
            bestSellerContainer.appendChild(bestSellerCard)
        })
}
bestSeller()

const beautyArray = [
    {
        image: "images/beauty-image-1.avif",
        alt: "beauty-image-1",
        quick: "Quick View",
        brandName: "Cetaphil",
        type: "Gentle Skin Cleanser",
        rating: 4.4,
        review: "2.9K",
        price: 390,
        markedPrice: 429,
        offer: "9% off"
    },
    {
        image: "images/beauty-image-2.avif",
        alt: "beauty-image-2",
        quick: "Quick View",
        brandName: "Daily Life Forever52",
        type: "Ultra Definition Liquid Foundation FLF011",
        rating: 4,
        review: 104,
        price: 944,
        markedPrice: "1049",
        offer: "10% off"
    },
    {
        image: "images/beauty-image-3.avif",
        alt: "beauty-image-3",
        quick: "Quick View",
        brandName: "LakeMe",
        type: "Xtraordin-airy Mattereal Mousse Foundation Matte Finish Has SPF8 - 03 Golden Sand",
        rating: 4.1,
        review: "1.1K",
        price: 500,
        markedPrice: "999",
        offer: "50% off"
    },
    {
        image: "images/beauty-image-4.avif",
        alt: "beauty-image-4",
        quick: "Quick View",
        brandName: "Pilgrim",
        type: "Squalane Glow Moisturizer",
        rating: 4.3,
        review: 425,
        price: 325,
        markedPrice: 550,
        offer: "41% off"
    },
    {
        image: "images/beauty-image-5.avif",
        alt: "beauty-image-5",
        quick: "Quick View",
        brandName: "Charmacy Milano",
        type: "Matte Foundation - 03",
        rating: 4.1,
        review: 129,
        price: "1,044",
        markedPrice: "1,099",
        offer: "5% off"
    },
    {
        image: "images/beauty-image-6.avif",
        alt: "beauty-image-6",
        quick: "Quick View",
        brandName: "LAKME",
        type: "9 to 5 Powerplay Priming Foundation Built in Primer SPF 20 - Neutral Nude",
        rating: 4,
        review: "1k",
        price: 377,
        markedPrice: "699",
        offer: "46% off"
    },
    {
        image: "images/beauty-image-7.avif",
        alt: "beauty-image-7",
        quick: "Quick View",
        brandName: "Pilgrim",
        type: "3 Redensyl & 4 Anagain Advanced Hair Growth Serum | 100.0 ml",
        rating: 4.3,
        review: 201,
        price: 877,
        markedPrice: "1,595",
        offer: "45% off"
    },
    {
        image: "images/beauty-image-8.avif",
        alt: "beauty-image-8",
        quick: "Quick View",
        brandName: "BEAUTY OF JOSEON",
        type: "Revive Eye Serum Ginseng Retinal Reduces Dark Circles Fine Lines & Puffiness | 30.0 ml",
        rating: 4.4,
        review: 190,
        price: "1,429",
        markedPrice: "",
        offer: ""
    }
]

function beauty() {
    var beautyContainer = document.querySelector('.beauty-container');
    beautyContainer.innerHTML='';
    beautyArray.forEach((beauty) => {
        var beautyCard = document.createElement('div');
        beautyCard.classList.add('beauty-products-card');
        beautyCard.innerHTML = `
            <div class="image-section">
                <img src="${beauty.image}" alt="${beauty.alt}">
                <div class="quick-view-container">${beauty.quick}</div>
            </div>
            <div class="card-body">
                        <span class="brand-name">${beauty.brandName}</span>
                        <span class="text">${beauty.type}</span>
                        <span class="ratings">
                            ${beauty.rating}<span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                    class="bi bi-star-fill" viewBox="0 0 16 16">
                                    <path
                                        d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                </svg>
                            </span> | ${beauty.review}
                        </span>
                        <div class="price-details">
                            <span>
                                MRP: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                    class="bi bi-currency-rupee" viewBox="0 0 16 16">
                                    <path
                                        d="M4 3.06h2.726c1.22 0 2.12.575 2.325 1.724H4v1.051h5.051C8.855 7.001 8 7.558 6.788 7.558H4v1.317L8.437 14h2.11L6.095 8.884h.855c2.316-.018 3.465-1.476 3.688-3.049H12V4.784h-1.345c-.08-.778-.357-1.335-.793-1.732H12V2H4z" />
                                </svg>${beauty.price}
                                <span class="marked-price">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                        class="bi bi-currency-rupee" viewBox="0 0 16 16">
                                        <path
                                            d="M4 3.06h2.726c1.22 0 2.12.575 2.325 1.724H4v1.051h5.051C8.855 7.001 8 7.558 6.788 7.558H4v1.317L8.437 14h2.11L6.095 8.884h.855c2.316-.018 3.465-1.476 3.688-3.049H12V4.784h-1.345c-.08-.778-.357-1.335-.793-1.732H12V2H4z" />
                                    </svg>${beauty.markedPrice}
                                </span>
                                <span class="offer-percentage">(${beauty.offer})</span>
                            </span>
                        </div>
                    </div>
                <div class="card-footer">
                    <button class="btn" type="button">add to cart</button>
                </div>
        `
        beautyContainer.appendChild(beautyCard);
    })
}
beauty()

const shoesArray = [
    {
        image: "images/shoe-image-1.avif",
        alt: "shoe-image-1",
        quick: "Quick View",
        brandName: "Red Tape",
        type: "Men Casual Shoes",
        rating: 4.1,
        review: "669",
        price: "1,080",
        markedPrice: "2,595",
        offer: "55% off"
    },
    {
        image: "images/shoe-image-2.avif",
        alt: "shoe-image-2",
        quick: "Quick View",
        brandName: "Adidias Originals",
        type: "Campus OOs Lace-Up Sneakers",
        rating: 3.5,
        review: "93",
        price: "6,709",
        markedPrice: "1,595",
        offer: "39% off"
    },
    {
        image: "images/shoe-image-3.avif",
        alt: "shoe-image-3",
        quick: "Quick View",
        brandName: "Styli",
        type: "Men Low-Top Lace-Up Casual Shoes",
        rating: 4,
        review: "667",
        price: 471,
        markedPrice: 799,
        offer: "41% off"
    },
    {
        image: "images/shoe-image-4.avif",
        alt: "shoe-image-4",
        quick: "Quick View",
        brandName: "Nike",
        type: "Court Shot Low-Top Lace-Up Shoes",
        rating: 3.7,
        review: 90,
        price: "4,469",
        markedPrice: "6,295",
        offer: "29% off"
    }
]

function shoes() {
    var shoeContainer = document.querySelector('.shoe-container');
    shoeContainer.innerHTML='';
    shoesArray.forEach((shoe) => {
    var shoeCard = document.createElement('div');
    shoeCard.classList.add('shoe-product-card');
    shoeCard.innerHTML = `
        <div class="shoe-product-card">
                    <div class="image-container">
                        <img src="${shoe.image}" alt="${shoe.alt}">
                        <div class="quick-view-container">${shoe.quick}</div>
                    </div>
                    <div class="card-body">
                        <span class="brand-name">${shoe.brandName}</span>
                        <span class="text">${shoe.type}</span>
                        <span class="ratings">
                            ${shoe.rating} <span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                    class="bi bi-star-fill" viewBox="0 0 16 16">
                                    <path
                                        d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                </svg>
                            </span> | ${shoe.review}
                        </span>
                        <div class="price-details">
                            <span>
                                MRP: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                    class="bi bi-currency-rupee" viewBox="0 0 16 16">
                                    <path
                                        d="M4 3.06h2.726c1.22 0 2.12.575 2.325 1.724H4v1.051h5.051C8.855 7.001 8 7.558 6.788 7.558H4v1.317L8.437 14h2.11L6.095 8.884h.855c2.316-.018 3.465-1.476 3.688-3.049H12V4.784h-1.345c-.08-.778-.357-1.335-.793-1.732H12V2H4z" />
                                </svg>${shoe.price}
                            </span>
                            <span class="marked-price">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                    class="bi bi-currency-rupee" viewBox="0 0 16 16">
                                    <path
                                        d="M4 3.06h2.726c1.22 0 2.12.575 2.325 1.724H4v1.051h5.051C8.855 7.001 8 7.558 6.788 7.558H4v1.317L8.437 14h2.11L6.095 8.884h.855c2.316-.018 3.465-1.476 3.688-3.049H12V4.784h-1.345c-.08-.778-.357-1.335-.793-1.732H12V2H4z" />
                                </svg>${shoe.markedPrice}
                            </span>
                            <span class="offer-percentage">(${shoe.offer})</span>
                        </div>
                    </div>
                </div>
                <div class="card-footer">
                    <button class="btn" type="button">add to cart</button>
                </div>
    `
    shoeContainer.appendChild(shoeCard);
    })
}
shoes()

// let cart = [];
// function addToCart(id) {
//     // var buttonCart = document.querySelector('.button-cart');
//     var selectedCard = bestSellerArray.find((seller) => seller.id === id);
//     cart.push({ ...selectedCard, quantity: 1});
//     console.log(cart)
// }




