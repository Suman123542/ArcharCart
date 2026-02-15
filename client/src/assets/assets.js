// ===== ICONS & UI =====
import logo from "./acharcart_logo.svg";
import search_icon from "./search_icon.svg";
import remove_icon from "./remove_icon.svg";
import arrow_right_icon_colored from "./arrow_right_icon_colored.svg";
import star_icon from "./star_icon.svg";
import star_dull_icon from "./star_dull_icon.svg";
import cart_icon from "./cart_icon.svg";
import nav_cart_icon from "./nav_cart_icon.svg";
import add_icon from "./add_icon.svg";
import refresh_icon from "./refresh_icon.svg";
import product_list_icon from "./product_list_icon.svg";
import order_icon from "./order_icon.svg";
import upload_area from "./upload_area.png";
import profile_icon from "./profile_icon.png";
import menu_icon from "./menu_icon.svg";
import delivery_truck_icon from "./delivery_truck_icon.svg";
import leaf_icon from "./leaf_icon.svg";
import coin_icon from "./coin_icon.svg";
import box_icon from "./box_icon.svg";
import trust_icon from "./trust_icon.svg";
import black_arrow_icon from "./black_arrow_icon.svg";
import white_arrow_icon from "./white_arrow_icon.svg";
import add_address_iamge from "./add_address_image.svg";



// ===== BANNERS =====
import main_banner_bg from "./main_banner1.png";
import main_banner_bg_sm from "./main_banner_sm.png";
import bottom_banner_image from "./bottom_banner_image.png";
import bottom_banner_image_sm from "./bottom_banner_image_sm.png";

// ===== ACHAR IMAGES =====
// Mango
import raw_mango1 from "./raw_mango1.jpg";
import raw_mango2 from "./raw_mango2.jpg";
import raw_mango3 from "./raw_mango3.jpg";

// Lemon
import lemon1 from "./lemon1.jpg";
import lemon2 from "./lemon2.jpg";
import lemon3 from "./lemon3.jpg";

// Garlic
import garlic1 from "./garlic1.jpeg";
import garlic2 from "./garlic4.jpg";
import garlic3 from "./garlic3.avif";

// Chilli
import chilli1 from "./chilli1.jpg";
import chilli2 from "./chilli2.jpg";
import chilli3 from "./chilli3.jpg";

// ===== PAPAD =====
import rice_papad from "./rice_papad.jpg";
import ragi_papad from "./ragi_papad.jpg";
import ragi_papad2 from "./ragi_papad.jpg";
import sabudana_papad from "./sabudana_papad.jpeg";

import moong_papad1 from "./moong_papad.jpg";
import moong_papad2 from "./moong_papad2.jpg";
import moong_papad3 from "./moong_papad3.jpg"


//namkeen
import mixture from "./mixture.jpg";
import mixture2 from "./mixture2.jpg";
import dantakili from "./dankakili.jpg"


//categries
import achar from "./Achar.png";
import papad from "./Papad.png";
import namkeen from "./Namkeen.png"
// ================= ASSETS ================

export const assets = {
    logo,
    search_icon,
    remove_icon,
    arrow_right_icon_colored,
    star_icon,
    star_dull_icon,
    cart_icon,
    nav_cart_icon,
    add_icon,
    refresh_icon,
    product_list_icon,
    order_icon,
    upload_area,
    profile_icon,
    menu_icon,
    delivery_truck_icon,
    leaf_icon,
    coin_icon,
    trust_icon,
    black_arrow_icon,
    white_arrow_icon,
    main_banner_bg,
    main_banner_bg_sm,
    bottom_banner_image,
    bottom_banner_image_sm,
    add_address_iamge,
    box_icon,
};

// ================= CATEGORIES =================
export const categories = [
    {
        text: " Pickles Products",
        path: "Achar",
        image: achar,
        bgColor: "#FFE6A7",
    },
    {
        text: "Papad",
        path: "Papad",
        image: papad,
        bgColor: "#E8F8F5",
    },
    {
        text: "Namkeen Products",
        path: "Namkeen",
        image: namkeen,
        bgColor: "#E0F6FE",
    },
];

//footer links
export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { text: "Home", url: "#" },
            { text: "Best Sellers", url: "#" },
            { text: "Offers & Deals", url: "#" },
            { text: "Contact Us", url: "#" },
            { text: "FAQs", url: "#" },
        ],
    },
    {
        title: "Need help?",
        links: [
            { text: "Delivery Information", url: "#" },
            { text: "Return & Refund Policy", url: "#" },
            { text: "Payment Methods", url: "#" },
            { text: "Track your Order", url: "#" },
            { text: "Contact Us", url: "#" },
        ],
    },
    {
        title: "Follow Us",
        links: [
            { text: "Instagram", url: "#" },
            { text: "Twitter", url: "#" },
            { text: "Facebook", url: "#" },
            { text: "YouTube", url: "#" },
        ],
    },
];

//features
export const features = [
    {
        icon: delivery_truck_icon,
        title: "Fastest Delivery",
        description: "Groceries delivered in under 30 minutes.",
    },
    {
        icon: leaf_icon,
        title: "Freshness Guaranteed",
        description: "Fresh produce straight from the source.",
    },
    {
        icon: coin_icon,
        title: "Affordable Prices",
        description: "Quality groceries at unbeatable prices.",
    },
    {
        icon: trust_icon,
        title: "Trusted by Thousands",
        description: "Loved by 10,000+ happy customers.",
    },
];
// ================= PRODUCTS =================
export const dummyProducts = [
    {
        _id: "ac01",
        name: "Mango Achar 500g",
        category: "Achar",
        price: 250,
        offerPrice: 220,
        image: [ raw_mango3,raw_mango1,raw_mango2],
        description: [
            "Traditional Berhampur style",
            "Mustard oil based",
            "No preservatives",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },
    {
        _id: "ac02",
        name: "Lemon Achar 500g",
        category: "Achar",
        price: 230,
        offerPrice: 210,
        image: [ lemon2, lemon3.lemon1],
        description: [
            "Tangy and spicy",
            "Sun-cured lemons",
            "Authentic Odisha taste",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },
    {
        _id: "ac03",
        name: "Garlic Achar 250g",
        category: "Achar",
        price: 180,
        offerPrice: 160,
        image: [garlic1, garlic2, garlic3],
        description: [
            "Strong garlic flavor",
            "Mustard & chilli blend",
            "Best with rice & dal",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },
    {
        _id: "nm01",
        name: "Traditional Mixture Namkeen",
        category: "Namkeen",
        price: 180,
        offerPrice: 160,
        image: [mixture, mixture2],
        description: [
            "Classic crunchy mixture",
            "Balanced spicy and salty taste",
            "Freshly prepared in small batches",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },
     {
        _id: "pp04",
        name: "Moong Papad",
        category: "Papad",
        price: 120,
        offerPrice: 100,
        image: [moong_papad1, moong_papad2, moong_papad3],
        description: [
            "Light & crispy",
            "Traditional homemade",
            "Perfect side dish",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },
    {
        _id: "ac04",
        name: "Green Chilli Achar 250g",
        category: "Achar",
        price: 170,
        offerPrice: 150,
        image: [chilli1, chilli2, chilli3],
        description: [
            "Extra spicy",
            "Mustard oil infused",
            "For spice lovers",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },
    {
        _id: "pp01",
        name: "Rice Papad",
        category: "Papad",
        price: 120,
        offerPrice: 100,
        image: [rice_papad],
        description: [
            "Light & crispy",
            "Traditional homemade",
            "Perfect side dish",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },
    {
        _id: "pp02",
        name: "Ragi Papad",
        category: "Papad",
        price: 140,
        offerPrice: 120,
        image: [ragi_papad, ragi_papad2],
        description: [
            "Healthy ragi base",
            "Crunchy texture",
            "No artificial colors",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },
    {
        _id: "pp03",
        name: "Sabudana Papad",
        category: "Papad",
        price: 130,
        offerPrice: 110,
        image: [sabudana_papad],
        description: [
            "Crispy sabudana papad",
            "Fasting friendly",
            "Easy to fry",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },
   
    
    {
        _id: "nm02",
        name: "Dantikili Namkeen",
        category: "Namkeen",
        price: 170,
        offerPrice: 150,
        image: [dantakili],
        description: [
            "Traditional Odisha-style namkeen",
            "Perfect festive snack",
            "Authentic homemade taste",
        ],
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
        inStock: true,
    },

];


export const dummyAddress = [
    {
        _id: "67b5b9e54ea97f71bbc196a0",
        userId: "67b5880e4d09769c5ca61644",
        firstName: "Great",
        lastName: "Stack",
        email: "user.greatstack@gmail.com",
        street: "Street 123",
        city: "Main City",
        state: "New State",
        zipcode: 123456,
        country: "IN",
        phone: "1234567890",
    },
];

export const dummyOrders = [
    {
        _id: "67e2589a8f87e63366786400",
        userId: "67b5880e4d09769c5ca61644",
        items: [
            {
                product: dummyProducts[3],
                quantity: 2,
                _id: "67e2589a8f87e63366786401",
            },
        ],
        amount: 320,
        address: dummyAddress[0],
        status: "Order Placed",
        paymentType: "Online",
        isPaid: true,
        createdAt: "2025-03-25T07:17:46.018Z",
        updatedAt: "2025-03-25T07:18:13.103Z",
    },
    {
        _id: "67e258798f87e633667863f2",
        userId: "67b5880e4d09769c5ca61644",
        items: [
            {
                product: dummyProducts[0],
                quantity: 1,
                _id: "67e258798f87e633667863f3",
            },
            {
                product: dummyProducts[1],
                quantity: 1,
                _id: "67e258798f87e633667863f4",
            },
        ],
        amount: 450,
        address: dummyAddress[0],
        status: "Order Placed",
        paymentType: "COD",
        isPaid: false,
        createdAt: "2025-03-25T07:17:13.068Z",
        updatedAt: "2025-03-25T07:17:13.068Z",
    },
];


