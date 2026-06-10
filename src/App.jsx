import { useState, useEffect } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: 1, name: "Fresh Fruits", icon: "🍎", color: "#4CAF50", count: 124 },
  { id: 2, name: "Vegetables", icon: "🥦", color: "#8BC34A", count: 98 },
  { id: 3, name: "Men's Fashion", icon: "👔", color: "#2196F3", count: 215 },
  { id: 4, name: "Women's Fashion", icon: "👗", color: "#E91E63", count: 312 },
  { id: 5, name: "Electronics", icon: "💻", color: "#FF5722", count: 87 },
  { id: 6, name: "Footwear", icon: "👟", color: "#9C27B0", count: 143 },
  { id: 7, name: "Accessories", icon: "👜", color: "#FF9800", count: 201 },
  { id: 8, name: "Home & Living", icon: "🏠", color: "#00BCD4", count: 76 },
];

const BRANDS = [
  { id: 1, name: "Nike", logo: "👟", products: 89, country: "USA" },
  { id: 2, name: "Adidas", logo: "🏃", products: 74, country: "Germany" },
  { id: 3, name: "Apple", logo: "🍎", products: 32, country: "USA" },
  { id: 4, name: "Samsung", logo: "📱", products: 56, country: "South Korea" },
  { id: 5, name: "Zara", logo: "👚", products: 120, country: "Spain" },
  { id: 6, name: "H&M", logo: "🧥", products: 98, country: "Sweden" },
  { id: 7, name: "Puma", logo: "🐆", products: 61, country: "Germany" },
  { id: 8, name: "Sony", logo: "🎧", products: 44, country: "Japan" },
  { id: 9, name: "Levi's", logo: "👖", products: 55, country: "USA" },
  { id: 10, name: "Gucci", logo: "💎", products: 28, country: "Italy" },
  { id: 11, name: "Reebok", logo: "⚡", products: 47, country: "USA" },
  { id: 12, name: "New Balance", logo: "🏅", products: 39, country: "USA" },
];

const PRODUCTS = [
  { id: 1, name: "Classic Silk Scarf", price: 89.99, oldPrice: 149.99, image: "🧣", category: "Accessories", brand: "Zara", rating: 4.5, reviews: 128, badge: "SALE", inStock: true },
  { id: 2, name: "Wool Blend Coat", price: 199.99, oldPrice: null, image: "🧥", category: "Men's Fashion", brand: "H&M", rating: 4.8, reviews: 89, badge: "NEW", inStock: true },
  { id: 3, name: "Running Sneakers Pro", price: 129.99, oldPrice: 179.99, image: "👟", category: "Footwear", brand: "Nike", rating: 4.7, reviews: 312, badge: "SALE", inStock: true },
  { id: 4, name: "Wireless Headphones", price: 249.99, oldPrice: null, image: "🎧", category: "Electronics", brand: "Sony", rating: 4.9, reviews: 445, badge: "HOT", inStock: true },
  { id: 5, name: "Slim Fit Jeans", price: 69.99, oldPrice: 89.99, image: "👖", category: "Men's Fashion", brand: "Levi's", rating: 4.3, reviews: 201, badge: null, inStock: true },
  { id: 6, name: "Floral Summer Dress", price: 54.99, oldPrice: 79.99, image: "👗", category: "Women's Fashion", brand: "Zara", rating: 4.6, reviews: 156, badge: "SALE", inStock: true },
  { id: 7, name: "Leather Crossbody Bag", price: 149.99, oldPrice: null, image: "👜", category: "Accessories", brand: "Gucci", rating: 4.8, reviews: 78, badge: "NEW", inStock: true },
  { id: 8, name: "Sport Track Jacket", price: 89.99, oldPrice: 119.99, image: "🧤", category: "Men's Fashion", brand: "Adidas", rating: 4.4, reviews: 234, badge: "SALE", inStock: false },
  { id: 9, name: "Canvas Tote Bag", price: 34.99, oldPrice: null, image: "🛍️", category: "Accessories", brand: "H&M", rating: 4.2, reviews: 89, badge: null, inStock: true },
  { id: 10, name: "Smart Watch Series X", price: 399.99, oldPrice: 499.99, image: "⌚", category: "Electronics", brand: "Apple", rating: 4.9, reviews: 567, badge: "SALE", inStock: true },
  { id: 11, name: "High Waist Leggings", price: 44.99, oldPrice: null, image: "🩱", category: "Women's Fashion", brand: "Nike", rating: 4.7, reviews: 389, badge: "HOT", inStock: true },
  { id: 12, name: "Desert Boot", price: 119.99, oldPrice: 159.99, image: "🥾", category: "Footwear", brand: "New Balance", rating: 4.5, reviews: 112, badge: "SALE", inStock: true },
];

// ─── STYLES ─────────────────────────────────────────────────────────────────
const styles = `

  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  :root {
    --green: #0aad0a;
    --green-dark: #088a08;
    --green-light: #e8f5e9;
    --orange: #f37b24;
    --red: #e53935;
    --dark: #1a1a2e;
    --text: #333;
    --muted: #777;
    --border: #e8e8e8;
    --bg: #f5f5f5;
    --white: #fff;
    --card-shadow: 0 2px 15px rgba(0,0,0,0.08);
  }

  body { font-family: 'Outfit', sans-serif; background: var(--bg); color: var(--text); }

  /* HEADER */
  .header { background: var(--white); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 1000; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
  .header-top { background: var(--dark); color: white; text-align: center; padding: 6px; font-size: 13px; }
  .header-top span { color: var(--orange); font-weight: 600; }
  .header-main { display: flex; align-items: center; gap: 20px; padding: 12px 40px; }
  .logo { font-size: 22px; font-weight: 800; color: var(--green); text-decoration: none; display: flex; align-items: center; gap: 6px; white-space: nowrap; }
  .logo-dot { color: var(--orange); }
  .search-bar { flex: 1; display: flex; border: 2px solid var(--green); border-radius: 8px; overflow: hidden; }
  .search-bar input { flex: 1; padding: 10px 16px; border: none; outline: none; font-size: 14px; font-family: 'Outfit', sans-serif; }
  .search-bar button { background: var(--green); color: white; border: none; padding: 10px 20px; cursor: pointer; font-size: 15px; }
  .header-actions { display: flex; gap: 8px; align-items: center; }
  .header-btn { background: none; border: none; cursor: pointer; padding: 8px 12px; border-radius: 8px; display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: 11px; color: var(--muted); transition: all 0.2s; position: relative; }
  .header-btn:hover { background: var(--green-light); color: var(--green); }
  .header-btn .icon { font-size: 20px; }
  .badge { position: absolute; top: 2px; right: 6px; background: var(--red); color: white; font-size: 10px; font-weight: 700; width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }

  /* NAV */
  .nav { background: var(--white); border-bottom: 1px solid var(--border); }
  .nav-inner { display: flex; align-items: center; padding: 0 40px; gap: 4px; overflow-x: auto; }
  .nav-btn { padding: 12px 16px; border: none; background: none; cursor: pointer; font-size: 13px; font-weight: 500; color: var(--muted); white-space: nowrap; border-bottom: 2px solid transparent; transition: all 0.2s; font-family: 'Outfit', sans-serif; }
  .nav-btn:hover, .nav-btn.active { color: var(--green); border-bottom-color: var(--green); }

  /* HERO */
  .hero { background: linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #40916c 100%); color: white; padding: 60px 40px; display: flex; align-items: center; justify-content: space-between; position: relative; overflow: hidden; }
  .hero::before { content: ''; position: absolute; top: -50%; right: -10%; width: 500px; height: 500px; background: rgba(255,255,255,0.05); border-radius: 50%; }
  .hero-text h1 { font-size: 42px; font-weight: 800; line-height: 1.2; margin-bottom: 12px; }
  .hero-text h1 span { color: #a8e6cf; }
  .hero-text p { font-size: 16px; opacity: 0.85; margin-bottom: 24px; }
  .hero-btns { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn-primary { background: var(--green); color: white; border: none; padding: 12px 28px; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: 'Outfit', sans-serif; }
  .btn-primary:hover { background: var(--green-dark); transform: translateY(-1px); }
  .btn-outline { background: transparent; color: white; border: 2px solid rgba(255,255,255,0.5); padding: 12px 28px; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: 'Outfit', sans-serif; }
  .btn-outline:hover { border-color: white; background: rgba(255,255,255,0.1); }
  .hero-emoji { font-size: 120px; animation: float 3s ease-in-out infinite; }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-15px)} }

  /* PROMO BANNERS */
  .promo-banners { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 24px 40px; }
  .promo-card { border-radius: 12px; padding: 24px; color: white; display: flex; align-items: center; justify-content: space-between; position: relative; overflow: hidden; cursor: pointer; transition: transform 0.2s; }
  .promo-card:hover { transform: translateY(-2px); }
  .promo-card.green { background: linear-gradient(135deg, #1b4332, #2d6a4f); }
  .promo-card.orange { background: linear-gradient(135deg, #f37b24, #e65c00); }
  .promo-card h3 { font-size: 18px; font-weight: 700; margin-bottom: 4px; }
  .promo-card p { font-size: 13px; opacity: 0.85; margin-bottom: 12px; }
  .promo-card .discount { font-size: 28px; font-weight: 800; color: #a8e6cf; }
  .promo-card .emoji { font-size: 60px; }
  .promo-card .shop-now { background: white; color: var(--dark); border: none; padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'Outfit', sans-serif; }

  /* SECTION */
  .section { padding: 0 40px 40px; }
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .section-title { font-size: 20px; font-weight: 700; color: var(--dark); }
  .section-title span { color: var(--green); }
  .view-all { color: var(--green); font-size: 13px; font-weight: 600; cursor: pointer; background: none; border: none; display: flex; align-items: center; gap: 4px; }

  /* CATEGORIES GRID */
  .cat-grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 12px; }
  .cat-item { background: white; border-radius: 12px; padding: 16px 8px; text-align: center; cursor: pointer; transition: all 0.2s; border: 2px solid transparent; }
  .cat-item:hover { border-color: var(--green); transform: translateY(-3px); box-shadow: var(--card-shadow); }
  .cat-item .cat-icon { width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 8px; font-size: 26px; }
  .cat-item .cat-name { font-size: 12px; font-weight: 600; color: var(--dark); }

  /* PRODUCT GRID */
  .product-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
  .product-card { background: white; border-radius: 12px; overflow: hidden; box-shadow: var(--card-shadow); transition: all 0.2s; position: relative; cursor: pointer; }
  .product-card:hover { transform: translateY(-4px); box-shadow: 0 8px 30px rgba(0,0,0,0.12); }
  .product-img { height: 180px; display: flex; align-items: center; justify-content: center; font-size: 70px; background: #f9f9f9; position: relative; }
  .product-badge { position: absolute; top: 10px; left: 10px; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: 700; color: white; }
  .product-badge.SALE { background: var(--red); }
  .product-badge.NEW { background: var(--green); }
  .product-badge.HOT { background: var(--orange); }
  .product-actions { position: absolute; top: 10px; right: 10px; display: flex; flex-direction: column; gap: 6px; opacity: 0; transition: opacity 0.2s; }
  .product-card:hover .product-actions { opacity: 1; }
  .action-btn { width: 32px; height: 32px; border-radius: 50%; background: white; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 14px; box-shadow: 0 2px 8px rgba(0,0,0,0.15); transition: all 0.2s; }
  .action-btn:hover { background: var(--green); }
  .product-info { padding: 14px; }
  .product-name { font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--dark); line-height: 1.3; }
  .product-brand { font-size: 11px; color: var(--muted); margin-bottom: 8px; }
  .stars { color: #FFB300; font-size: 12px; margin-bottom: 6px; }
  .stars span { color: var(--muted); font-size: 11px; margin-left: 4px; }
  .price-row { display: flex; align-items: center; gap: 8px; justify-content: space-between; }
  .price { font-size: 16px; font-weight: 700; color: var(--green); }
  .old-price { font-size: 12px; color: var(--muted); text-decoration: line-through; }
  .add-cart-btn { background: var(--green); color: white; border: none; width: 30px; height: 30px; border-radius: 6px; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
  .add-cart-btn:hover { background: var(--green-dark); }
  .out-of-stock { opacity: 0.6; }

  /* CART SIDEBAR */
  .cart-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 2000; }
  .cart-sidebar { position: fixed; right: 0; top: 0; bottom: 0; width: 380px; background: white; z-index: 2001; display: flex; flex-direction: column; box-shadow: -4px 0 20px rgba(0,0,0,0.15); animation: slideIn 0.3s ease; }
  @keyframes slideIn { from{transform:translateX(100%)} to{transform:translateX(0)} }
  .cart-header { padding: 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .cart-header h3 { font-size: 18px; font-weight: 700; }
  .cart-close { background: none; border: none; font-size: 22px; cursor: pointer; color: var(--muted); }
  .cart-items { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
  .cart-item { display: flex; gap: 12px; padding: 12px; background: var(--bg); border-radius: 10px; }
  .cart-item-img { width: 60px; height: 60px; background: white; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 30px; flex-shrink: 0; }
  .cart-item-info { flex: 1; }
  .cart-item-name { font-size: 13px; font-weight: 600; margin-bottom: 4px; }
  .cart-item-price { color: var(--green); font-weight: 700; margin-bottom: 8px; font-size: 14px; }
  .qty-control { display: flex; align-items: center; gap: 8px; }
  .qty-btn { width: 26px; height: 26px; border: 1px solid var(--border); background: white; cursor: pointer; border-radius: 4px; font-size: 16px; display: flex; align-items: center; justify-content: center; }
  .qty-btn:hover { border-color: var(--green); color: var(--green); }
  .qty-num { font-size: 14px; font-weight: 600; min-width: 20px; text-align: center; }
  .cart-remove { background: none; border: none; cursor: pointer; color: var(--red); font-size: 16px; padding: 4px; }
  .cart-footer { padding: 20px; border-top: 1px solid var(--border); }
  .cart-subtotal { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; }
  .cart-total { display: flex; justify-content: space-between; font-size: 18px; font-weight: 700; margin-bottom: 16px; }
  .checkout-btn { width: 100%; background: var(--green); color: white; border: none; padding: 14px; border-radius: 10px; font-size: 15px; font-weight: 700; cursor: pointer; font-family: 'Outfit', sans-serif; transition: all 0.2s; }
  .checkout-btn:hover { background: var(--green-dark); }
  .empty-cart { text-align: center; padding: 60px 20px; color: var(--muted); }
  .empty-cart .icon { font-size: 60px; margin-bottom: 16px; }

  /* PAGE LAYOUT */
  .page { padding: 30px 40px; }
  .page-title { font-size: 28px; font-weight: 800; color: var(--dark); margin-bottom: 6px; }
  .page-sub { color: var(--muted); font-size: 14px; margin-bottom: 30px; }
  .breadcrumb { font-size: 13px; color: var(--muted); margin-bottom: 20px; }
  .breadcrumb span { color: var(--green); cursor: pointer; }

  /* PRODUCT DETAIL */
  .product-detail { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; background: white; border-radius: 16px; padding: 40px; box-shadow: var(--card-shadow); }
  .detail-img { display: flex; align-items: center; justify-content: center; font-size: 150px; background: var(--bg); border-radius: 12px; height: 400px; }
  .detail-info h1 { font-size: 26px; font-weight: 800; margin-bottom: 10px; }
  .detail-brand { color: var(--muted); font-size: 14px; margin-bottom: 12px; }
  .detail-stars { margin-bottom: 16px; font-size: 14px; color: #FFB300; }
  .detail-price { font-size: 32px; font-weight: 800; color: var(--green); margin-bottom: 6px; }
  .detail-old-price { font-size: 16px; color: var(--muted); text-decoration: line-through; margin-bottom: 20px; }
  .detail-desc { font-size: 14px; line-height: 1.7; color: var(--muted); margin-bottom: 24px; }
  .detail-qty { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
  .detail-qty-ctrl { display: flex; align-items: center; gap: 12px; border: 1px solid var(--border); border-radius: 8px; padding: 6px 12px; }
  .detail-qty-btn { background: none; border: none; font-size: 20px; cursor: pointer; color: var(--green); font-weight: 700; }
  .detail-actions { display: flex; gap: 12px; }
  .btn-add-cart { flex: 1; background: var(--green); color: white; border: none; padding: 14px; border-radius: 10px; font-size: 15px; font-weight: 700; cursor: pointer; font-family: 'Outfit', sans-serif; }
  .btn-wishlist { width: 50px; height: 50px; border: 2px solid var(--border); background: white; border-radius: 10px; font-size: 20px; cursor: pointer; transition: all 0.2s; }
  .btn-wishlist:hover, .btn-wishlist.active { border-color: var(--red); color: var(--red); }
  .detail-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 20px; }
  .tag { padding: 4px 12px; background: var(--green-light); color: var(--green); border-radius: 20px; font-size: 12px; font-weight: 600; }

  /* CHECKOUT */
  .checkout-grid { display: grid; grid-template-columns: 1fr 380px; gap: 24px; }
  .checkout-card { background: white; border-radius: 16px; padding: 28px; box-shadow: var(--card-shadow); margin-bottom: 20px; }
  .checkout-card h3 { font-size: 18px; font-weight: 700; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .form-full { grid-column: 1 / -1; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-group label { font-size: 13px; font-weight: 600; color: var(--dark); }
  .form-group input, .form-group select { padding: 10px 14px; border: 1.5px solid var(--border); border-radius: 8px; font-size: 14px; font-family: 'Outfit', sans-serif; outline: none; transition: border-color 0.2s; }
  .form-group input:focus, .form-group select:focus { border-color: var(--green); }
  .payment-methods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .payment-method { border: 2px solid var(--border); border-radius: 10px; padding: 14px; text-align: center; cursor: pointer; transition: all 0.2s; }
  .payment-method.active { border-color: var(--green); background: var(--green-light); }
  .payment-method .pm-icon { font-size: 28px; margin-bottom: 6px; }
  .payment-method .pm-name { font-size: 13px; font-weight: 600; }
  .order-summary { background: white; border-radius: 16px; padding: 28px; box-shadow: var(--card-shadow); position: sticky; top: 100px; }
  .order-summary h3 { font-size: 18px; font-weight: 700; margin-bottom: 20px; }
  .order-items { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
  .order-item { display: flex; align-items: center; gap: 10px; }
  .order-item-img { width: 48px; height: 48px; background: var(--bg); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 22px; }
  .order-item-info { flex: 1; font-size: 13px; }
  .order-item-price { font-weight: 700; font-size: 14px; }
  .divider { border: none; border-top: 1px solid var(--border); margin: 16px 0; }
  .summary-row { display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 10px; }
  .summary-row.total { font-size: 18px; font-weight: 700; }
  .summary-row.total .price { color: var(--green); }
  .place-order-btn { width: 100%; background: var(--green); color: white; border: none; padding: 16px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; font-family: 'Outfit', sans-serif; margin-top: 16px; transition: all 0.2s; }
  .place-order-btn:hover { background: var(--green-dark); transform: translateY(-1px); }

  /* WISHLIST */
  .wishlist-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

  /* BRANDS */
  .brands-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .brand-card { background: white; border-radius: 16px; padding: 28px; text-align: center; box-shadow: var(--card-shadow); cursor: pointer; transition: all 0.2s; border: 2px solid transparent; }
  .brand-card:hover { border-color: var(--green); transform: translateY(-3px); }
  .brand-logo { font-size: 48px; margin-bottom: 12px; }
  .brand-name { font-size: 18px; font-weight: 700; margin-bottom: 4px; }
  .brand-country { font-size: 12px; color: var(--muted); margin-bottom: 12px; }
  .brand-count { display: inline-block; background: var(--green-light); color: var(--green); padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }

  /* ALL CATEGORIES */
  .all-cat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .all-cat-card { background: white; border-radius: 16px; padding: 30px; text-align: center; box-shadow: var(--card-shadow); cursor: pointer; transition: all 0.2s; }
  .all-cat-card:hover { transform: translateY(-3px); box-shadow: 0 8px 30px rgba(0,0,0,0.12); }
  .all-cat-icon { width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; font-size: 36px; }
  .all-cat-name { font-size: 17px; font-weight: 700; margin-bottom: 6px; }
  .all-cat-count { font-size: 13px; color: var(--muted); }

  /* SHOP PAGE */
  .shop-layout { display: grid; grid-template-columns: 240px 1fr; gap: 24px; }
  .sidebar { background: white; border-radius: 16px; padding: 24px; box-shadow: var(--card-shadow); align-self: start; position: sticky; top: 100px; }
  .sidebar-title { font-size: 16px; font-weight: 700; margin-bottom: 16px; }
  .filter-group { margin-bottom: 24px; }
  .filter-group h4 { font-size: 14px; font-weight: 600; margin-bottom: 12px; color: var(--dark); }
  .filter-option { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 13px; }
  .filter-option input { accent-color: var(--green); }
  .price-range { display: flex; gap: 8px; align-items: center; font-size: 13px; }
  .price-range input { width: 80px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 6px; font-size: 12px; text-align: center; }
  .apply-filter { width: 100%; background: var(--green); color: white; border: none; padding: 10px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'Outfit', sans-serif; margin-top: 8px; }
  .shop-products { }
  .shop-toolbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; background: white; padding: 14px 20px; border-radius: 12px; box-shadow: var(--card-shadow); }
  .results-count { font-size: 14px; color: var(--muted); }
  .sort-select { padding: 8px 12px; border: 1px solid var(--border); border-radius: 8px; font-size: 13px; font-family: 'Outfit', sans-serif; outline: none; }
  .shop-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }

  /* FOOTER */
  .footer { background: var(--dark); color: white; margin-top: 60px; }
  .footer-main { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; padding: 50px 40px 30px; }
  .footer-brand p { font-size: 14px; opacity: 0.7; margin-top: 12px; margin-bottom: 20px; line-height: 1.7; }
  .footer-social { display: flex; gap: 10px; }
  .social-btn { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.1); border: none; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
  .social-btn:hover { background: var(--green); }
  .footer-col h4 { font-size: 15px; font-weight: 700; margin-bottom: 16px; }
  .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .footer-col ul li { font-size: 13px; opacity: 0.7; cursor: pointer; transition: opacity 0.2s; }
  .footer-col ul li:hover { opacity: 1; color: #a8e6cf; }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding: 20px 40px; display: flex; justify-content: space-between; align-items: center; font-size: 13px; opacity: 0.7; }

  /* TOAST */
  .toast { position: fixed; bottom: 24px; right: 24px; background: var(--dark); color: white; padding: 14px 20px; border-radius: 10px; font-size: 14px; font-weight: 500; z-index: 9999; box-shadow: 0 4px 20px rgba(0,0,0,0.3); animation: toastIn 0.3s ease; display: flex; align-items: center; gap: 10px; }
  @keyframes toastIn { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
  .toast .t-icon { font-size: 18px; }

  /* SUCCESS */
  .success-page { text-align: center; padding: 80px 40px; }
  .success-icon { font-size: 80px; margin-bottom: 20px; animation: bounceIn 0.5s ease; }
  @keyframes bounceIn { 0%{transform:scale(0)} 70%{transform:scale(1.1)} 100%{transform:scale(1)} }
  .success-page h2 { font-size: 32px; font-weight: 800; margin-bottom: 12px; color: var(--dark); }
  .success-page p { color: var(--muted); font-size: 16px; margin-bottom: 30px; }

  /* APP BANNER */
  .app-banner { background: var(--dark); color: white; margin: 0 40px 40px; border-radius: 16px; padding: 40px; display: flex; align-items: center; justify-content: space-between; }
  .app-banner h2 { font-size: 28px; font-weight: 800; margin-bottom: 8px; }
  .app-banner h2 span { color: #a8e6cf; }
  .app-banner p { font-size: 14px; opacity: 0.7; margin-bottom: 20px; }
  .app-btns { display: flex; gap: 12px; }
  .app-store-btn { display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 10px 18px; border-radius: 10px; cursor: pointer; font-size: 13px; font-weight: 600; }
  .app-phone { font-size: 80px; }

  @media (max-width: 768px) {
    .header-main { padding: 12px 16px; }
    .hero { padding: 30px 16px; flex-direction: column; text-align: center; }
    .hero-text h1 { font-size: 28px; }
    .hero-emoji { font-size: 70px; }
    .promo-banners { grid-template-columns: 1fr; padding: 16px; }
    .cat-grid { grid-template-columns: repeat(4, 1fr); }
    .product-grid, .shop-grid { grid-template-columns: repeat(2, 1fr); }
    .section { padding: 0 16px 30px; }
    .checkout-grid { grid-template-columns: 1fr; }
    .shop-layout { grid-template-columns: 1fr; }
    .brands-grid, .all-cat-grid, .wishlist-grid { grid-template-columns: repeat(2, 1fr); }
    .footer-main { grid-template-columns: 1fr 1fr; }
    .app-banner { flex-direction: column; margin: 0 16px 30px; text-align: center; }
    .page { padding: 20px 16px; }
    .product-detail { grid-template-columns: 1fr; }
  }
`;

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function StarRating({ rating }) {
  return (
    <div className="stars">
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </div>
  );
}

function ProductCard({ product, onAddCart, onAddWishlist, onView, inWishlist }) {
  return (
    <div className={`product-card ${!product.inStock ? "out-of-stock" : ""}`} onClick={() => onView(product)}>
      <div className="product-img">
        {product.badge && <span className={`product-badge ${product.badge}`}>{product.badge}</span>}
        <div className="product-actions" onClick={e => e.stopPropagation()}>
          <button className="action-btn" onClick={() => onAddWishlist(product)} title="Wishlist">
            {inWishlist ? "❤️" : "🤍"}
          </button>
        </div>
        {product.image}
      </div>
      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <div className="product-name">{product.name}</div>
        <StarRating rating={product.rating} />
        <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 8 }}>({product.reviews} reviews)</div>
        <div className="price-row">
          <div>
            <span className="price">${product.price}</span>
            {product.oldPrice && <span className="old-price"> ${product.oldPrice}</span>}
          </div>
          {product.inStock ? (
            <button className="add-cart-btn" onClick={e => { e.stopPropagation(); onAddCart(product); }} title="Add to cart">+</button>
          ) : (
            <span style={{ fontSize: 11, color: "var(--red)" }}>Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  );
}

function Header({ page, setPage, cartCount, wishlistCount, setCartOpen }) {
  const navItems = ["Home", "Shop", "Categories", "Brands", "WishList"];
  return (
    <header className="header">
      <div className="header-top">
        🚚 Free delivery on orders over <span>$50</span> — Limited time offer!
      </div>
      <div className="header-main">
        <div className="logo" onClick={() => setPage("home")} style={{ cursor: "pointer" }}>
          🛒 Fresh<span className="logo-dot">cart</span>
        </div>
        <div className="search-bar">
          <input placeholder="Search for products, brands and more..." />
          <button>🔍</button>
        </div>
        <div className="header-actions">
          <button className="header-btn" onClick={() => setPage("wishlist")}>
            <span className="icon">🤍</span>
            {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
            <span>Wishlist</span>
          </button>
          <button className="header-btn" onClick={() => setCartOpen(true)}>
            <span className="icon">🛒</span>
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
            <span>Cart</span>
          </button>
          <button className="header-btn">
            <span className="icon">👤</span>
            <span>Account</span>
          </button>
        </div>
      </div>
      <nav className="nav">
        <div className="nav-inner">
          {navItems.map(n => (
            <button
              key={n}
              className={`nav-btn ${page === n.toLowerCase() ? "active" : ""}`}
              onClick={() => setPage(n.toLowerCase())}
            >
              {n}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}

function CartSidebar({ cart, setCart, setCartOpen, setPage }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const updateQty = (id, delta) => {
    setCart(cart.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };
  const remove = (id) => setCart(cart.filter(i => i.id !== id));
  return (
    <>
      <div className="cart-overlay" onClick={() => setCartOpen(false)} />
      <div className="cart-sidebar">
        <div className="cart-header">
          <h3>🛒 Shopping Cart ({cart.length})</h3>
          <button className="cart-close" onClick={() => setCartOpen(false)}>✕</button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="icon">🛒</div>
              <p>Your cart is empty</p>
              <p style={{ fontSize: 13, marginTop: 8 }}>Add items to start shopping!</p>
            </div>
          ) : cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-img">{item.image}</div>
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">${item.price}</div>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                  <button className="cart-remove" onClick={() => remove(item.id)}>🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
            <div className="cart-subtotal"><span>Shipping</span><span style={{ color: "var(--green)" }}>Free</span></div>
            <div className="cart-total"><span>Total</span><span className="price">${total.toFixed(2)}</span></div>
            <button className="checkout-btn" onClick={() => { setCartOpen(false); setPage("checkout"); }}>
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── PAGES ───────────────────────────────────────────────────────────────────

function HomePage({ onAddCart, onAddWishlist, wishlist, onViewProduct, setPage }) {
  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <div className="hero-text">
          <h1>Fresh Products Delivered<br /><span>to your Door</span></h1>
          <p>Shop from thousands of products across all categories.<br />Fast delivery, great prices, guaranteed quality.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => setPage("shop")}>Shop Now →</button>
            <button className="btn-outline" onClick={() => setPage("categories")}>Browse Categories</button>
          </div>
        </div>
        <div className="hero-emoji">🛒</div>
      </div>

      {/* Promo Banners */}
      <div className="promo-banners">
        <div className="promo-card green">
          <div>
            <p style={{ opacity: 0.8, fontSize: 12, fontWeight: 600, marginBottom: 4 }}>COMBO OFFER</p>
            <h3>Fresh Organic Fruits</h3>
            <div className="discount">42% OFF</div>
            <button className="shop-now" style={{ marginTop: 12 }} onClick={() => setPage("shop")}>Shop Now →</button>
          </div>
          <div className="emoji">🍎</div>
        </div>
        <div className="promo-card orange">
          <div>
            <p style={{ opacity: 0.8, fontSize: 12, fontWeight: 600, marginBottom: 4 }}>COMBO OFFER</p>
            <h3>Exotic Vegetables</h3>
            <div className="discount" style={{ color: "#ffe0b2" }}>25% OFF</div>
            <button className="shop-now" style={{ marginTop: 12 }} onClick={() => setPage("shop")}>Shop Now →</button>
          </div>
          <div className="emoji">🥦</div>
        </div>
      </div>

      {/* Categories */}
      <div className="section">
        <div className="section-header">
          <h2 className="section-title">| Shop By <span>Category</span></h2>
          <button className="view-all" onClick={() => setPage("categories")}>View All Categories →</button>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map(cat => (
            <div key={cat.id} className="cat-item" onClick={() => setPage("shop")}>
              <div className="cat-icon" style={{ background: cat.color + "20" }}>
                <span style={{ fontSize: 26 }}>{cat.icon}</span>
              </div>
              <div className="cat-name">{cat.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="section">
        <div className="section-header">
          <h2 className="section-title">| Featured <span>Products</span></h2>
          <button className="view-all" onClick={() => setPage("shop")}>View All Products →</button>
        </div>
        <div className="product-grid">
          {PRODUCTS.map(p => (
            <ProductCard key={p.id} product={p} onAddCart={onAddCart} onAddWishlist={onAddWishlist}
              onView={onViewProduct} inWishlist={wishlist.some(w => w.id === p.id)} />
          ))}
        </div>
      </div>

      {/* App Banner */}
      <div className="app-banner">
        <div>
          <h2>Get the Freshest Updates<br /><span>Delivered Free</span></h2>
          <p>Subscribe to our newsletter and get exclusive deals,<br />new arrivals and special offers directly in your inbox.</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input placeholder="Enter your email address" style={{ padding: "10px 16px", borderRadius: 8, border: "none", outline: "none", fontSize: 14, fontFamily: "Outfit, sans-serif", width: 260 }} />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>
        <div>
          <p style={{ fontSize: 14, opacity: 0.7, marginBottom: 16 }}>Shop Faster on Our App</p>
          <div className="app-btns">
            <button className="app-store-btn">📱 App Store</button>
            <button className="app-store-btn">🤖 Google Play</button>
          </div>
        </div>
        <div className="app-phone">📱</div>
      </div>
    </div>
  );
}

function ShopPage({ onAddCart, onAddWishlist, wishlist, onViewProduct }) {
  const [search, setSearch] = useState("");
  const [selectedCats, setSelectedCats] = useState([]);
  const [sort, setSort] = useState("featured");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(500);

  let filtered = PRODUCTS.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCats.length === 0 || selectedCats.includes(p.category);
    const matchPrice = p.price >= minPrice && p.price <= maxPrice;
    return matchSearch && matchCat && matchPrice;
  });

  if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const toggleCat = (cat) => {
    setSelectedCats(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  return (
    <div className="page">
      <div className="breadcrumb"><span>Home</span> / Shop</div>
      <div className="shop-layout">
        <aside className="sidebar">
          <div className="sidebar-title">🔍 Filters</div>
          <div className="filter-group">
            <h4>Categories</h4>
            {CATEGORIES.map(c => (
              <label key={c.id} className="filter-option">
                <input type="checkbox" checked={selectedCats.includes(c.name)} onChange={() => toggleCat(c.name)} />
                {c.icon} {c.name}
              </label>
            ))}
          </div>
          <div className="filter-group">
            <h4>Price Range</h4>
            <div className="price-range">
              <input type="number" value={minPrice} onChange={e => setMinPrice(+e.target.value)} placeholder="Min" />
              <span>—</span>
              <input type="number" value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} placeholder="Max" />
            </div>
          </div>
          <div className="filter-group">
            <h4>Rating</h4>
            {[4, 3, 2].map(r => (
              <label key={r} className="filter-option">
                <input type="checkbox" />
                {"★".repeat(r)}{"☆".repeat(5 - r)} & up
              </label>
            ))}
          </div>
          <button className="apply-filter">Apply Filters</button>
        </aside>
        <div className="shop-products">
          <div className="shop-toolbar">
            <span className="results-count">Showing {filtered.length} products</span>
            <div style={{ display: "flex", gap: 10 }}>
              <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ padding: "8px 12px", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, fontFamily: "Outfit" }} />
              <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
          <div className="shop-grid">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onAddCart={onAddCart} onAddWishlist={onAddWishlist}
                onView={onViewProduct} inWishlist={wishlist.some(w => w.id === p.id)} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>
              <div style={{ fontSize: 48 }}>😕</div>
              <p style={{ marginTop: 12 }}>No products found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CategoriesPage({ setPage }) {
  return (
    <div className="page">
      <div className="breadcrumb"><span>Home</span> / Categories</div>
      <h1 className="page-title">All Categories</h1>
      <p className="page-sub">Browse all {CATEGORIES.length} product categories available in our store</p>
      <div className="all-cat-grid">
        {CATEGORIES.map(cat => (
          <div key={cat.id} className="all-cat-card" onClick={() => setPage("shop")}>
            <div className="all-cat-icon" style={{ background: cat.color + "20" }}>
              <span>{cat.icon}</span>
            </div>
            <div className="all-cat-name">{cat.name}</div>
            <div className="all-cat-count">{cat.count} Products</div>
            <button className="btn-primary" style={{ marginTop: 16, width: "100%", fontSize: 13 }}>
              Shop Now →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrandsPage({ setPage }) {
  return (
    <div className="page">
      <div className="breadcrumb"><span>Home</span> / Brands</div>
      <h1 className="page-title">Top Brands</h1>
      <p className="page-sub">Discover {BRANDS.length} premium brands available at Freshcart</p>
      <div className="brands-grid">
        {BRANDS.map(brand => (
          <div key={brand.id} className="brand-card" onClick={() => setPage("shop")}>
            <div className="brand-logo">{brand.logo}</div>
            <div className="brand-name">{brand.name}</div>
            <div className="brand-country">🌍 {brand.country}</div>
            <div className="brand-count">{brand.products} Products</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WishlistPage({ wishlist, onAddCart, onAddWishlist, onViewProduct }) {
  return (
    <div className="page">
      <div className="breadcrumb"><span>Home</span> / Wishlist</div>
      <h1 className="page-title">My Wishlist ❤️</h1>
      <p className="page-sub">{wishlist.length} item{wishlist.length !== 1 ? "s" : ""} saved to your wishlist</p>
      {wishlist.length === 0 ? (
        <div style={{ textAlign: "center", padding: 80, color: "var(--muted)" }}>
          <div style={{ fontSize: 64 }}>🤍</div>
          <h3 style={{ marginTop: 16, marginBottom: 8 }}>Your wishlist is empty</h3>
          <p>Save items you love by clicking the heart icon on any product.</p>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map(p => (
            <ProductCard key={p.id} product={p} onAddCart={onAddCart} onAddWishlist={onAddWishlist}
              onView={onViewProduct} inWishlist={true} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProductDetailPage({ product, onAddCart, onAddWishlist, wishlist, setPage }) {
  const [qty, setQty] = useState(1);
  const inWish = wishlist.some(w => w.id === product.id);
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  return (
    <div className="page">
      <div className="breadcrumb">
        <span onClick={() => setPage("home")}>Home</span> / <span onClick={() => setPage("shop")}>Shop</span> / {product.name}
      </div>
      <div className="product-detail">
        <div className="detail-img">{product.image}</div>
        <div className="detail-info">
          <div className="detail-brand">Brand: <strong>{product.brand}</strong> | Category: <strong>{product.category}</strong></div>
          <h1>{product.name}</h1>
          <div className="detail-stars">
            {"★".repeat(Math.floor(product.rating))}{"☆".repeat(5 - Math.floor(product.rating))}
            <span style={{ color: "var(--muted)", fontSize: 14, marginLeft: 8 }}>({product.reviews} reviews)</span>
          </div>
          <div className="detail-price">${product.price}</div>
          {product.oldPrice && <div className="detail-old-price">${product.oldPrice} <span style={{ background: "var(--red)", color: "white", padding: "2px 8px", borderRadius: 4, fontSize: 12 }}>{Math.round((1 - product.price / product.oldPrice) * 100)}% OFF</span></div>}
          <div className="detail-desc">
            A premium quality {product.name.toLowerCase()} from {product.brand}. 
            Perfect for everyday use with superior craftsmanship and materials. 
            This item features excellent durability and a modern design that suits any style.
            Available in multiple sizes and colors to match your preference.
          </div>
          <div style={{ marginBottom: 16 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Availability: </span>
            {product.inStock ? <span style={{ color: "var(--green)" }}>✓ In Stock</span> : <span style={{ color: "var(--red)" }}>✗ Out of Stock</span>}
          </div>
          <div className="detail-qty">
            <span style={{ fontSize: 14, fontWeight: 600 }}>Quantity:</span>
            <div className="detail-qty-ctrl">
              <button className="detail-qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span style={{ fontSize: 16, fontWeight: 700, minWidth: 30, textAlign: "center" }}>{qty}</span>
              <button className="detail-qty-btn" onClick={() => setQty(qty + 1)}>+</button>
            </div>
          </div>
          <div className="detail-actions">
            <button className="btn-add-cart" onClick={() => { for (let i = 0; i < qty; i++) onAddCart(product); }}>
              🛒 Add to Cart
            </button>
            <button className={`btn-wishlist ${inWish ? "active" : ""}`} onClick={() => onAddWishlist(product)}>
              {inWish ? "❤️" : "🤍"}
            </button>
          </div>
          <div className="detail-tags">
            <span className="tag">{product.category}</span>
            <span className="tag">{product.brand}</span>
            <span className="tag">Free Shipping</span>
            <span className="tag">Easy Returns</span>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h2 className="section-title" style={{ marginBottom: 20 }}>| You May Also <span style={{ color: "var(--green)" }}>Like</span></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {related.map(p => (
              <ProductCard key={p.id} product={p} onAddCart={onAddCart} onAddWishlist={onAddWishlist}
                onView={() => {}} inWishlist={wishlist.some(w => w.id === p.id)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CheckoutPage({ cart, setPage, setCart, showToast }) {
  const [payMethod, setPayMethod] = useState("card");
  const [ordered, setOrdered] = useState(false);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (ordered) return (
    <div className="success-page">
      <div className="success-icon">🎉</div>
      <h2>Order Placed Successfully!</h2>
      <p>Thank you for your purchase. Your order is confirmed and<br />will be delivered within 3-5 business days.</p>
      <p style={{ fontWeight: 600, color: "var(--green)", fontSize: 18 }}>Order #FC{Math.floor(Math.random() * 90000) + 10000}</p>
      <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => { setCart([]); setPage("home"); }}>
        Continue Shopping →
      </button>
    </div>
  );

  return (
    <div className="page">
      <div className="breadcrumb"><span>Home</span> / <span>Cart</span> / Checkout</div>
      <h1 className="page-title">Checkout</h1>
      <div className="checkout-grid">
        <div>
          {/* Shipping */}
          <div className="checkout-card">
            <h3>📦 Shipping Information</h3>
            <div className="form-grid">
              <div className="form-group"><label>First Name</label><input placeholder="John" /></div>
              <div className="form-group"><label>Last Name</label><input placeholder="Doe" /></div>
              <div className="form-group form-full"><label>Email Address</label><input placeholder="john@example.com" type="email" /></div>
              <div className="form-group form-full"><label>Phone Number</label><input placeholder="+1 234 567 890" /></div>
              <div className="form-group form-full"><label>Street Address</label><input placeholder="123 Main Street, Apt 4B" /></div>
              <div className="form-group"><label>City</label><input placeholder="New York" /></div>
              <div className="form-group"><label>ZIP Code</label><input placeholder="10001" /></div>
              <div className="form-group form-full">
                <label>Country</label>
                <select><option>United States</option><option>Egypt</option><option>United Kingdom</option><option>Germany</option></select>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="checkout-card">
            <h3>💳 Payment Method</h3>
            <div className="payment-methods">
              {[{ id: "card", icon: "💳", name: "Credit/Debit Card" }, { id: "paypal", icon: "🅿️", name: "PayPal" }, { id: "cash", icon: "💵", name: "Cash on Delivery" }].map(m => (
                <div key={m.id} className={`payment-method ${payMethod === m.id ? "active" : ""}`} onClick={() => setPayMethod(m.id)}>
                  <div className="pm-icon">{m.icon}</div>
                  <div className="pm-name">{m.name}</div>
                </div>
              ))}
            </div>
            {payMethod === "card" && (
              <div className="form-grid" style={{ marginTop: 20 }}>
                <div className="form-group form-full"><label>Card Number</label><input placeholder="1234 5678 9012 3456" /></div>
                <div className="form-group"><label>Expiry Date</label><input placeholder="MM/YY" /></div>
                <div className="form-group"><label>CVV</label><input placeholder="123" /></div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h3>🧾 Order Summary</h3>
          <div className="order-items">
            {cart.map(item => (
              <div key={item.id} className="order-item">
                <div className="order-item-img">{item.image}</div>
                <div className="order-item-info">
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ color: "var(--muted)", fontSize: 12 }}>Qty: {item.qty}</div>
                </div>
                <div className="order-item-price">${(item.price * item.qty).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <hr className="divider" />
          <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span style={{ color: shipping === 0 ? "var(--green)" : "inherit" }}>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
          <div className="summary-row"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
          <hr className="divider" />
          <div className="summary-row total"><span>Total</span><span className="price">${total.toFixed(2)}</span></div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <input placeholder="Promo code" style={{ flex: 1, padding: "10px 12px", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, fontFamily: "Outfit" }} />
            <button style={{ background: "var(--dark)", color: "white", border: "none", padding: "10px 14px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>Apply</button>
          </div>
          <button className="place-order-btn" onClick={() => { setOrdered(true); showToast("🎉 Order placed successfully!"); }}>
            Place Order — ${total.toFixed(2)}
          </button>
          <p style={{ fontSize: 12, color: "var(--muted)", textAlign: "center", marginTop: 12 }}>
            🔒 Secure checkout powered by SSL encryption
          </p>
        </div>
      </div>
    </div>
  );
}

function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div style={{ fontSize: 22, fontWeight: 800, color: "#4CAF50" }}>🛒 Freshcart</div>
          <p>Your one-stop destination for fresh groceries, fashion, electronics and more. Quality products delivered fast to your doorstep.</p>
          <div className="footer-social">
            {["📘", "🐦", "📸", "▶️"].map((icon, i) => (
              <button key={i} className="social-btn">{icon}</button>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            {["Fresh Fruits", "Vegetables", "Men's Fashion", "Women's Fashion", "Electronics"].map(l => (
              <li key={l} onClick={() => setPage("shop")}>{l}</li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            {["Help Center", "Track My Order", "Returns & Refunds", "Contact Us", "FAQ"].map(l => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"].map(l => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2024 Freshcart. All rights reserved.</span>
        <span>Made with ❤️ for fresh shopping</span>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleAddCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`🛒 ${product.name} added to cart!`);
  };

  const handleAddWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) { showToast(`💔 Removed from wishlist`); return prev.filter(i => i.id !== product.id); }
      showToast(`❤️ Added to wishlist!`); return [...prev, product];
    });
  };

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setPage("product");
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const renderPage = () => {
    if (page === "product" && selectedProduct) {
      return <ProductDetailPage product={selectedProduct} onAddCart={handleAddCart} onAddWishlist={handleAddWishlist}
        wishlist={wishlist} setPage={setPage} />;
    }
    switch (page) {
      case "home": return <HomePage onAddCart={handleAddCart} onAddWishlist={handleAddWishlist} wishlist={wishlist} onViewProduct={handleViewProduct} setPage={setPage} />;
      case "shop": return <ShopPage onAddCart={handleAddCart} onAddWishlist={handleAddWishlist} wishlist={wishlist} onViewProduct={handleViewProduct} />;
      case "categories": return <CategoriesPage setPage={setPage} />;
      case "brands": return <BrandsPage setPage={setPage} />;
      case "wishlist": return <WishlistPage wishlist={wishlist} onAddCart={handleAddCart} onAddWishlist={handleAddWishlist} onViewProduct={handleViewProduct} />;
      case "checkout": return cart.length === 0 ? <div className="page" style={{ textAlign: "center", padding: 80 }}><div style={{ fontSize: 60 }}>🛒</div><h2>Your cart is empty</h2><button className="btn-primary" style={{ marginTop: 20 }} onClick={() => setPage("shop")}>Start Shopping</button></div> : <CheckoutPage cart={cart} setPage={setPage} setCart={setCart} showToast={showToast} />;
      default: return null;
    }
  };

  return (
    <>
      <style>{styles}</style>
      <Header page={page} setPage={setPage} cartCount={cartCount} wishlistCount={wishlist.length} setCartOpen={setCartOpen} />
      <main style={{ minHeight: "70vh" }}>
        {renderPage()}
      </main>
      {!["home"].includes(page) || true ? <Footer setPage={setPage} /> : null}
      {cartOpen && <CartSidebar cart={cart} setCart={setCart} setCartOpen={setCartOpen} setPage={setPage} />}
      {toast && <div className="toast"><span className="t-icon">✓</span>{toast}</div>}
    </>
  );
}
