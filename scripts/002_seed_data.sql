-- EntityFashionCloset Seed Data
-- Sample categories, brands, and products

-- ============================================
-- CATEGORIES
-- ============================================
INSERT INTO public.categories (id, name, slug, description, image_url, sort_order) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Clothing', 'clothing', 'Designer clothing and apparel', '/images/category-clothing.jpg', 1),
  ('c1000000-0000-0000-0000-000000000002', 'Bags', 'bags', 'Luxury handbags and accessories', '/images/category-bags.jpg', 2),
  ('c1000000-0000-0000-0000-000000000003', 'Shoes', 'shoes', 'Designer footwear', '/images/category-shoes.jpg', 3),
  ('c1000000-0000-0000-0000-000000000004', 'Accessories', 'accessories', 'Jewelry, scarves, and more', '/images/category-accessories.jpg', 4),
  ('c1000000-0000-0000-0000-000000000005', 'Dresses', 'dresses', 'Elegant dresses for every occasion', '/images/category-clothing.jpg', 5),
  ('c1000000-0000-0000-0000-000000000006', 'Coats', 'coats', 'Luxury outerwear', '/images/category-clothing.jpg', 6)
ON CONFLICT (slug) DO NOTHING;

-- Subcategories
INSERT INTO public.categories (name, slug, description, parent_id, sort_order) VALUES
  ('Evening Dresses', 'evening-dresses', 'Formal evening wear', 'c1000000-0000-0000-0000-000000000005', 1),
  ('Cocktail Dresses', 'cocktail-dresses', 'Semi-formal cocktail attire', 'c1000000-0000-0000-0000-000000000005', 2),
  ('Casual Dresses', 'casual-dresses', 'Everyday elegance', 'c1000000-0000-0000-0000-000000000005', 3),
  ('Shoulder Bags', 'shoulder-bags', 'Classic shoulder bags', 'c1000000-0000-0000-0000-000000000002', 1),
  ('Crossbody Bags', 'crossbody-bags', 'Hands-free convenience', 'c1000000-0000-0000-0000-000000000002', 2),
  ('Tote Bags', 'tote-bags', 'Spacious everyday totes', 'c1000000-0000-0000-0000-000000000002', 3),
  ('Heels', 'heels', 'Elegant high heels', 'c1000000-0000-0000-0000-000000000003', 1),
  ('Flats', 'flats', 'Comfortable flats', 'c1000000-0000-0000-0000-000000000003', 2),
  ('Boots', 'boots', 'Designer boots', 'c1000000-0000-0000-0000-000000000003', 3)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- BRANDS / DESIGNERS
-- ============================================
INSERT INTO public.brands (id, name, slug, description, country, is_luxury) VALUES
  ('b1000000-0000-0000-0000-000000000001', 'Valentino', 'valentino', 'Italian luxury fashion house known for romantic elegance', 'Italy', true),
  ('b1000000-0000-0000-0000-000000000002', 'Gucci', 'gucci', 'Contemporary Italian luxury brand', 'Italy', true),
  ('b1000000-0000-0000-0000-000000000003', 'Bottega Veneta', 'bottega-veneta', 'Italian luxury goods house famous for its leather goods', 'Italy', true),
  ('b1000000-0000-0000-0000-000000000004', 'Max Mara', 'max-mara', 'Italian fashion house known for luxury coats', 'Italy', true),
  ('b1000000-0000-0000-0000-000000000005', 'Prada', 'prada', 'Italian luxury fashion house', 'Italy', true),
  ('b1000000-0000-0000-0000-000000000006', 'Chloé', 'chloe', 'French luxury fashion house', 'France', true),
  ('b1000000-0000-0000-0000-000000000007', 'Saint Laurent', 'saint-laurent', 'French luxury fashion house', 'France', true),
  ('b1000000-0000-0000-0000-000000000008', 'Balenciaga', 'balenciaga', 'Spanish luxury fashion house', 'Spain', true)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- DEFAULT SELLER (EntityFashionCloset Direct)
-- ============================================
INSERT INTO public.sellers (id, business_name, slug, description, email, country, is_verified, is_active, commission_rate) VALUES
  ('s1000000-0000-0000-0000-000000000001', 'EntityFashionCloset Direct', 'entityfashioncloset-direct', 'Official EntityFashionCloset curated collection', 'direct@entityfashioncloset.com', 'Kenya', true, true, 0)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS
-- ============================================
INSERT INTO public.products (id, seller_id, brand_id, category_id, name, slug, description, short_description, base_price, sale_price, is_on_sale, is_featured, is_new, stock_quantity, tags) VALUES
  ('p1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000005', 'Embroidered Silk Midi Dress', 'embroidered-silk-midi-dress', 'Exquisite silk midi dress featuring delicate floral embroidery. A timeless piece that embodies romantic elegance with a modern silhouette.', 'Silk midi dress with floral embroidery', 2450.00, NULL, false, true, true, 15, ARRAY['dress', 'silk', 'embroidered', 'midi', 'evening']),
  
  ('p1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000002', 'Studded Leather Shoulder Bag', 'studded-leather-shoulder-bag', 'Luxurious black leather shoulder bag adorned with signature studs and chain strap. A bold statement piece for the modern woman.', 'Studded leather shoulder bag with chain', 1890.00, 1512.00, true, true, false, 8, ARRAY['bag', 'leather', 'shoulder', 'studded', 'chain']),
  
  ('p1000000-0000-0000-0000-000000000003', 's1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000003', 'Intrecciato Woven Leather Pumps', 'intrecciato-woven-leather-pumps', 'Signature intrecciato woven leather pumps with elegant kitten heel. Handcrafted in Italy with meticulous attention to detail.', 'Woven leather pumps with kitten heel', 1150.00, NULL, false, true, true, 12, ARRAY['shoes', 'heels', 'leather', 'woven', 'italian']),
  
  ('p1000000-0000-0000-0000-000000000004', 's1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000006', 'Cashmere Oversized Coat', 'cashmere-oversized-coat', 'Luxurious camel cashmere oversized coat with clean lines and impeccable tailoring. An investment piece for the discerning wardrobe.', 'Oversized camel cashmere coat', 3200.00, NULL, false, true, true, 6, ARRAY['coat', 'cashmere', 'outerwear', 'camel', 'oversized']),
  
  ('p1000000-0000-0000-0000-000000000005', 's1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000002', 'Quilted Leather Crossbody', 'quilted-leather-crossbody', 'Iconic quilted leather crossbody bag with gold hardware. A versatile piece that transitions seamlessly from day to night.', 'Quilted leather crossbody with gold hardware', 1650.00, NULL, false, true, false, 10, ARRAY['bag', 'crossbody', 'quilted', 'leather', 'gold']),
  
  ('p1000000-0000-0000-0000-000000000006', 's1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000002', 'Triangle Nylon Pouch', 'triangle-nylon-pouch', 'Minimalist triangle nylon pouch with logo plaque. A contemporary accessory that defines understated luxury.', 'Minimalist nylon triangle pouch', 890.00, 712.00, true, false, true, 20, ARRAY['bag', 'pouch', 'nylon', 'minimalist', 'triangle']),
  
  ('p1000000-0000-0000-0000-000000000007', 's1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000003', 'Slingback Kitten Heels', 'slingback-kitten-heels', 'Elegant nude leather slingback kitten heels with pointed toe. Perfect for both professional and evening occasions.', 'Nude leather slingback kitten heels', 750.00, NULL, false, false, true, 18, ARRAY['shoes', 'heels', 'slingback', 'nude', 'leather']),
  
  ('p1000000-0000-0000-0000-000000000008', 's1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000001', 'Tailored Wool Blazer', 'tailored-wool-blazer', 'Impeccably tailored black wool blazer with structured shoulders. A power dressing essential for the modern professional.', 'Structured black wool blazer', 2100.00, 1680.00, true, true, false, 9, ARRAY['blazer', 'wool', 'tailored', 'black', 'professional'])
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCT IMAGES
-- ============================================
INSERT INTO public.product_images (product_id, url, alt_text, is_primary, sort_order) VALUES
  ('p1000000-0000-0000-0000-000000000001', '/images/product-1.jpg', 'Embroidered Silk Midi Dress - Front', true, 1),
  ('p1000000-0000-0000-0000-000000000001', '/images/product-1-hover.jpg', 'Embroidered Silk Midi Dress - Back', false, 2),
  ('p1000000-0000-0000-0000-000000000002', '/images/product-2.jpg', 'Studded Leather Shoulder Bag - Front', true, 1),
  ('p1000000-0000-0000-0000-000000000002', '/images/product-2-hover.jpg', 'Studded Leather Shoulder Bag - Interior', false, 2),
  ('p1000000-0000-0000-0000-000000000003', '/images/product-3.jpg', 'Intrecciato Woven Leather Pumps - Front', true, 1),
  ('p1000000-0000-0000-0000-000000000003', '/images/product-3-hover.jpg', 'Intrecciato Woven Leather Pumps - Side', false, 2),
  ('p1000000-0000-0000-0000-000000000004', '/images/product-4.jpg', 'Cashmere Oversized Coat - Front', true, 1),
  ('p1000000-0000-0000-0000-000000000004', '/images/product-4-hover.jpg', 'Cashmere Oversized Coat - Back', false, 2),
  ('p1000000-0000-0000-0000-000000000005', '/images/product-5.jpg', 'Quilted Leather Crossbody - Front', true, 1),
  ('p1000000-0000-0000-0000-000000000005', '/images/product-5-hover.jpg', 'Quilted Leather Crossbody - Angle', false, 2),
  ('p1000000-0000-0000-0000-000000000006', '/images/product-6.jpg', 'Triangle Nylon Pouch - Front', true, 1),
  ('p1000000-0000-0000-0000-000000000006', '/images/product-6-hover.jpg', 'Triangle Nylon Pouch - Open', false, 2),
  ('p1000000-0000-0000-0000-000000000007', '/images/product-7.jpg', 'Slingback Kitten Heels - Front', true, 1),
  ('p1000000-0000-0000-0000-000000000007', '/images/product-7-hover.jpg', 'Slingback Kitten Heels - Side', false, 2),
  ('p1000000-0000-0000-0000-000000000008', '/images/product-8.jpg', 'Tailored Wool Blazer - Front', true, 1),
  ('p1000000-0000-0000-0000-000000000008', '/images/product-8-hover.jpg', 'Tailored Wool Blazer - Back', false, 2);

-- ============================================
-- PRODUCT VARIANTS
-- ============================================
-- Dress variants (sizes)
INSERT INTO public.product_variants (product_id, name, size, stock_quantity) VALUES
  ('p1000000-0000-0000-0000-000000000001', 'XS', 'XS', 3),
  ('p1000000-0000-0000-0000-000000000001', 'S', 'S', 4),
  ('p1000000-0000-0000-0000-000000000001', 'M', 'M', 5),
  ('p1000000-0000-0000-0000-000000000001', 'L', 'L', 3);

-- Bag variants (colors)
INSERT INTO public.product_variants (product_id, name, color, color_hex, stock_quantity) VALUES
  ('p1000000-0000-0000-0000-000000000002', 'Black', 'Black', '#000000', 5),
  ('p1000000-0000-0000-0000-000000000002', 'Burgundy', 'Burgundy', '#800020', 3);

-- Shoes variants (sizes)
INSERT INTO public.product_variants (product_id, name, size, stock_quantity) VALUES
  ('p1000000-0000-0000-0000-000000000003', 'EU 36', '36', 2),
  ('p1000000-0000-0000-0000-000000000003', 'EU 37', '37', 3),
  ('p1000000-0000-0000-0000-000000000003', 'EU 38', '38', 4),
  ('p1000000-0000-0000-0000-000000000003', 'EU 39', '39', 2),
  ('p1000000-0000-0000-0000-000000000003', 'EU 40', '40', 1);

-- Coat variants (sizes)
INSERT INTO public.product_variants (product_id, name, size, stock_quantity) VALUES
  ('p1000000-0000-0000-0000-000000000004', 'S', 'S', 2),
  ('p1000000-0000-0000-0000-000000000004', 'M', 'M', 2),
  ('p1000000-0000-0000-0000-000000000004', 'L', 'L', 2);

-- Crossbody variants (colors)
INSERT INTO public.product_variants (product_id, name, color, color_hex, stock_quantity) VALUES
  ('p1000000-0000-0000-0000-000000000005', 'Black', 'Black', '#000000', 4),
  ('p1000000-0000-0000-0000-000000000005', 'Dusty Pink', 'Dusty Pink', '#D4A5A5', 3),
  ('p1000000-0000-0000-0000-000000000005', 'Cream', 'Cream', '#FFFDD0', 3);

-- Blazer variants (sizes)
INSERT INTO public.product_variants (product_id, name, size, stock_quantity) VALUES
  ('p1000000-0000-0000-0000-000000000008', 'XS', 'XS', 2),
  ('p1000000-0000-0000-0000-000000000008', 'S', 'S', 3),
  ('p1000000-0000-0000-0000-000000000008', 'M', 'M', 2),
  ('p1000000-0000-0000-0000-000000000008', 'L', 'L', 2);

-- ============================================
-- EXCHANGE RATES (Base: USD)
-- ============================================
INSERT INTO public.exchange_rates (base_currency, target_currency, rate) VALUES
  ('USD', 'USD', 1.00000000),
  ('USD', 'EUR', 0.92000000),
  ('USD', 'GBP', 0.79000000),
  ('USD', 'KES', 153.50000000),
  ('USD', 'NGN', 1550.00000000),
  ('USD', 'ZAR', 18.50000000),
  ('USD', 'AED', 3.67000000),
  ('USD', 'JPY', 149.50000000),
  ('USD', 'CNY', 7.24000000),
  ('USD', 'AUD', 1.53000000),
  ('USD', 'CAD', 1.36000000)
ON CONFLICT (base_currency, target_currency) DO UPDATE SET rate = EXCLUDED.rate, updated_at = NOW();

-- ============================================
-- SHIPPING ZONES & RATES
-- ============================================
INSERT INTO public.shipping_zones (id, name, countries) VALUES
  ('sz100000-0000-0000-0000-000000000001', 'East Africa', ARRAY['KE', 'UG', 'TZ', 'RW', 'ET']),
  ('sz100000-0000-0000-0000-000000000002', 'West Africa', ARRAY['NG', 'GH', 'SN', 'CI']),
  ('sz100000-0000-0000-0000-000000000003', 'Southern Africa', ARRAY['ZA', 'ZW', 'BW', 'NA']),
  ('sz100000-0000-0000-0000-000000000004', 'Europe', ARRAY['GB', 'FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'PT']),
  ('sz100000-0000-0000-0000-000000000005', 'North America', ARRAY['US', 'CA']),
  ('sz100000-0000-0000-0000-000000000006', 'Middle East', ARRAY['AE', 'SA', 'QA', 'KW', 'BH']),
  ('sz100000-0000-0000-0000-000000000007', 'Asia Pacific', ARRAY['JP', 'CN', 'SG', 'AU', 'NZ', 'KR']);

INSERT INTO public.shipping_rates (zone_id, name, description, min_order_amount, price, estimated_days_min, estimated_days_max) VALUES
  -- East Africa
  ('sz100000-0000-0000-0000-000000000001', 'Standard', 'Standard delivery', 0, 15.00, 5, 7),
  ('sz100000-0000-0000-0000-000000000001', 'Express', 'Express delivery', 0, 35.00, 2, 3),
  ('sz100000-0000-0000-0000-000000000001', 'Free Shipping', 'Free on orders over $200', 200, 0.00, 5, 7),
  -- West Africa
  ('sz100000-0000-0000-0000-000000000002', 'Standard', 'Standard delivery', 0, 25.00, 7, 10),
  ('sz100000-0000-0000-0000-000000000002', 'Express', 'Express delivery', 0, 50.00, 3, 5),
  -- Southern Africa
  ('sz100000-0000-0000-0000-000000000003', 'Standard', 'Standard delivery', 0, 20.00, 5, 8),
  ('sz100000-0000-0000-0000-000000000003', 'Express', 'Express delivery', 0, 45.00, 2, 4),
  -- Europe
  ('sz100000-0000-0000-0000-000000000004', 'Standard', 'Standard delivery', 0, 30.00, 7, 12),
  ('sz100000-0000-0000-0000-000000000004', 'Express', 'Express delivery', 0, 65.00, 3, 5),
  ('sz100000-0000-0000-0000-000000000004', 'Free Shipping', 'Free on orders over $500', 500, 0.00, 7, 12),
  -- North America
  ('sz100000-0000-0000-0000-000000000005', 'Standard', 'Standard delivery', 0, 35.00, 10, 14),
  ('sz100000-0000-0000-0000-000000000005', 'Express', 'Express delivery', 0, 75.00, 4, 6),
  -- Middle East
  ('sz100000-0000-0000-0000-000000000006', 'Standard', 'Standard delivery', 0, 25.00, 5, 8),
  ('sz100000-0000-0000-0000-000000000006', 'Express', 'Express delivery', 0, 55.00, 2, 4),
  -- Asia Pacific
  ('sz100000-0000-0000-0000-000000000007', 'Standard', 'Standard delivery', 0, 40.00, 10, 15),
  ('sz100000-0000-0000-0000-000000000007', 'Express', 'Express delivery', 0, 85.00, 4, 7);

-- ============================================
-- SAMPLE COUPONS
-- ============================================
INSERT INTO public.coupons (code, description, discount_type, discount_value, min_order_amount, max_discount_amount, usage_limit, expires_at) VALUES
  ('WELCOME10', 'Welcome discount - 10% off your first order', 'percentage', 10.00, 100.00, 100.00, 1000, '2026-12-31'),
  ('SUMMER25', 'Summer sale - 25% off', 'percentage', 25.00, 200.00, 500.00, 500, '2026-08-31'),
  ('FREESHIP', 'Free shipping on orders over $150', 'fixed', 50.00, 150.00, 50.00, NULL, '2026-12-31');
