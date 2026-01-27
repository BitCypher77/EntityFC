-- EntityFashionCloset Seed Data

-- ============================================
-- CURRENCIES
-- ============================================
INSERT INTO public.currencies (code, name, symbol, exchange_rate, is_active) VALUES
  ('USD', 'US Dollar', '$', 1.00, true),
  ('EUR', 'Euro', '€', 0.92, true),
  ('GBP', 'British Pound', '£', 0.79, true),
  ('KES', 'Kenyan Shilling', 'KSh', 153.50, true),
  ('NGN', 'Nigerian Naira', '₦', 1550.00, true),
  ('ZAR', 'South African Rand', 'R', 18.50, true),
  ('AED', 'UAE Dirham', 'د.إ', 3.67, true),
  ('JPY', 'Japanese Yen', '¥', 149.50, true),
  ('CNY', 'Chinese Yuan', '¥', 7.24, true),
  ('AUD', 'Australian Dollar', 'A$', 1.53, true),
  ('CAD', 'Canadian Dollar', 'C$', 1.36, true)
ON CONFLICT (code) DO UPDATE SET exchange_rate = EXCLUDED.exchange_rate, updated_at = NOW();

-- ============================================
-- CATEGORIES
-- ============================================
INSERT INTO public.categories (id, name, slug, description, image_url, sort_order, is_active) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Clothing', 'clothing', 'Designer clothing and apparel', '/images/category-clothing.jpg', 1, true),
  ('c1000000-0000-0000-0000-000000000002', 'Bags', 'bags', 'Luxury handbags and accessories', '/images/category-bags.jpg', 2, true),
  ('c1000000-0000-0000-0000-000000000003', 'Shoes', 'shoes', 'Designer footwear', '/images/category-shoes.jpg', 3, true),
  ('c1000000-0000-0000-0000-000000000004', 'Accessories', 'accessories', 'Jewelry, scarves, and more', '/images/category-accessories.jpg', 4, true),
  ('c1000000-0000-0000-0000-000000000005', 'Dresses', 'dresses', 'Elegant dresses for every occasion', '/images/category-clothing.jpg', 5, true),
  ('c1000000-0000-0000-0000-000000000006', 'Coats', 'coats', 'Luxury outerwear', '/images/category-clothing.jpg', 6, true)
ON CONFLICT (slug) DO NOTHING;

-- Subcategories
INSERT INTO public.categories (name, slug, description, parent_id, sort_order, is_active) VALUES
  ('Evening Dresses', 'evening-dresses', 'Formal evening wear', 'c1000000-0000-0000-0000-000000000005', 1, true),
  ('Cocktail Dresses', 'cocktail-dresses', 'Semi-formal cocktail attire', 'c1000000-0000-0000-0000-000000000005', 2, true),
  ('Casual Dresses', 'casual-dresses', 'Everyday elegance', 'c1000000-0000-0000-0000-000000000005', 3, true),
  ('Shoulder Bags', 'shoulder-bags', 'Classic shoulder bags', 'c1000000-0000-0000-0000-000000000002', 1, true),
  ('Crossbody Bags', 'crossbody-bags', 'Hands-free convenience', 'c1000000-0000-0000-0000-000000000002', 2, true),
  ('Tote Bags', 'tote-bags', 'Spacious everyday totes', 'c1000000-0000-0000-0000-000000000002', 3, true),
  ('Heels', 'heels', 'Elegant high heels', 'c1000000-0000-0000-0000-000000000003', 1, true),
  ('Flats', 'flats', 'Comfortable flats', 'c1000000-0000-0000-0000-000000000003', 2, true),
  ('Boots', 'boots', 'Designer boots', 'c1000000-0000-0000-0000-000000000003', 3, true)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- BRANDS
-- ============================================
INSERT INTO public.brands (id, name, slug, description, is_active) VALUES
  ('b1000000-0000-0000-0000-000000000001', 'Valentino', 'valentino', 'Italian luxury fashion house known for romantic elegance', true),
  ('b1000000-0000-0000-0000-000000000002', 'Gucci', 'gucci', 'Contemporary Italian luxury brand', true),
  ('b1000000-0000-0000-0000-000000000003', 'Bottega Veneta', 'bottega-veneta', 'Italian luxury goods house famous for its leather goods', true),
  ('b1000000-0000-0000-0000-000000000004', 'Max Mara', 'max-mara', 'Italian fashion house known for luxury coats', true),
  ('b1000000-0000-0000-0000-000000000005', 'Prada', 'prada', 'Italian luxury fashion house', true),
  ('b1000000-0000-0000-0000-000000000006', 'Chloé', 'chloe', 'French luxury fashion house', true),
  ('b1000000-0000-0000-0000-000000000007', 'Saint Laurent', 'saint-laurent', 'French luxury fashion house', true),
  ('b1000000-0000-0000-0000-000000000008', 'Balenciaga', 'balenciaga', 'Spanish luxury fashion house', true)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- SHIPPING ZONES
-- ============================================
INSERT INTO public.shipping_zones (id, name, countries, is_active) VALUES
  ('sz100000-0000-0000-0000-000000000001', 'East Africa', ARRAY['KE', 'UG', 'TZ', 'RW', 'ET'], true),
  ('sz100000-0000-0000-0000-000000000002', 'West Africa', ARRAY['NG', 'GH', 'SN', 'CI'], true),
  ('sz100000-0000-0000-0000-000000000003', 'Southern Africa', ARRAY['ZA', 'ZW', 'BW', 'NA'], true),
  ('sz100000-0000-0000-0000-000000000004', 'Europe', ARRAY['GB', 'FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'PT'], true),
  ('sz100000-0000-0000-0000-000000000005', 'North America', ARRAY['US', 'CA'], true),
  ('sz100000-0000-0000-0000-000000000006', 'Middle East', ARRAY['AE', 'SA', 'QA', 'KW', 'BH'], true),
  ('sz100000-0000-0000-0000-000000000007', 'Asia Pacific', ARRAY['JP', 'CN', 'SG', 'AU', 'NZ', 'KR'], true)
ON CONFLICT DO NOTHING;

-- ============================================
-- SHIPPING RATES
-- ============================================
INSERT INTO public.shipping_rates (zone_id, name, description, min_order_amount, rate, estimated_days_min, estimated_days_max, is_active) VALUES
  ('sz100000-0000-0000-0000-000000000001', 'Standard', 'Standard delivery', 0, 15.00, 5, 7, true),
  ('sz100000-0000-0000-0000-000000000001', 'Express', 'Express delivery', 0, 35.00, 2, 3, true),
  ('sz100000-0000-0000-0000-000000000001', 'Free Shipping', 'Free on orders over $200', 200, 0.00, 5, 7, true),
  ('sz100000-0000-0000-0000-000000000002', 'Standard', 'Standard delivery', 0, 25.00, 7, 10, true),
  ('sz100000-0000-0000-0000-000000000002', 'Express', 'Express delivery', 0, 50.00, 3, 5, true),
  ('sz100000-0000-0000-0000-000000000003', 'Standard', 'Standard delivery', 0, 20.00, 5, 8, true),
  ('sz100000-0000-0000-0000-000000000003', 'Express', 'Express delivery', 0, 45.00, 2, 4, true),
  ('sz100000-0000-0000-0000-000000000004', 'Standard', 'Standard delivery', 0, 30.00, 7, 12, true),
  ('sz100000-0000-0000-0000-000000000004', 'Express', 'Express delivery', 0, 65.00, 3, 5, true),
  ('sz100000-0000-0000-0000-000000000004', 'Free Shipping', 'Free on orders over $500', 500, 0.00, 7, 12, true),
  ('sz100000-0000-0000-0000-000000000005', 'Standard', 'Standard delivery', 0, 35.00, 10, 14, true),
  ('sz100000-0000-0000-0000-000000000005', 'Express', 'Express delivery', 0, 75.00, 4, 6, true),
  ('sz100000-0000-0000-0000-000000000006', 'Standard', 'Standard delivery', 0, 25.00, 5, 8, true),
  ('sz100000-0000-0000-0000-000000000006', 'Express', 'Express delivery', 0, 55.00, 2, 4, true),
  ('sz100000-0000-0000-0000-000000000007', 'Standard', 'Standard delivery', 0, 40.00, 10, 15, true),
  ('sz100000-0000-0000-0000-000000000007', 'Express', 'Express delivery', 0, 85.00, 4, 7, true)
ON CONFLICT DO NOTHING;

-- ============================================
-- PRODUCTS (without seller_id for demo - nullable)
-- ============================================
INSERT INTO public.products (id, brand_id, category_id, name, slug, description, short_description, base_price, compare_at_price, sku, is_active, is_featured, is_new, tags, rating, review_count) VALUES
  ('p1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000005', 'Embroidered Silk Midi Dress', 'embroidered-silk-midi-dress', 'Exquisite silk midi dress featuring delicate floral embroidery. A timeless piece that embodies romantic elegance with a modern silhouette.', 'Silk midi dress with floral embroidery', 2450.00, 2950.00, 'VAL-DRS-001', true, true, true, ARRAY['dress', 'silk', 'embroidered', 'midi', 'evening'], 4.8, 24),
  
  ('p1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000002', 'Studded Leather Shoulder Bag', 'studded-leather-shoulder-bag', 'Luxurious black leather shoulder bag adorned with signature studs and chain strap. A bold statement piece for the modern woman.', 'Studded leather shoulder bag with chain', 1890.00, 2100.00, 'GUC-BAG-001', true, true, false, ARRAY['bag', 'leather', 'shoulder', 'studded', 'chain'], 4.9, 56),
  
  ('p1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000003', 'Intrecciato Woven Leather Pumps', 'intrecciato-woven-leather-pumps', 'Signature intrecciato woven leather pumps with elegant kitten heel. Handcrafted in Italy with meticulous attention to detail.', 'Woven leather pumps with kitten heel', 1150.00, 1350.00, 'BV-SHO-001', true, true, true, ARRAY['shoes', 'heels', 'leather', 'woven', 'italian'], 4.7, 38),
  
  ('p1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000006', 'Cashmere Oversized Coat', 'cashmere-oversized-coat', 'Luxurious camel cashmere oversized coat with clean lines and impeccable tailoring. An investment piece for the discerning wardrobe.', 'Oversized camel cashmere coat', 3200.00, NULL, 'MM-COT-001', true, true, true, ARRAY['coat', 'cashmere', 'outerwear', 'camel', 'oversized'], 5.0, 18),
  
  ('p1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000002', 'Quilted Leather Crossbody', 'quilted-leather-crossbody', 'Iconic quilted leather crossbody bag with gold hardware. A versatile piece that transitions seamlessly from day to night.', 'Quilted leather crossbody with gold hardware', 1650.00, NULL, 'GUC-BAG-002', true, true, false, ARRAY['bag', 'crossbody', 'quilted', 'leather', 'gold'], 4.8, 89),
  
  ('p1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000002', 'Triangle Nylon Pouch', 'triangle-nylon-pouch', 'Minimalist triangle nylon pouch with logo plaque. A contemporary accessory that defines understated luxury.', 'Minimalist nylon triangle pouch', 890.00, 1050.00, 'PRA-BAG-001', true, false, true, ARRAY['bag', 'pouch', 'nylon', 'minimalist', 'triangle'], 4.6, 42),
  
  ('p1000000-0000-0000-0000-000000000007', 'b1000000-0000-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000003', 'Slingback Kitten Heels', 'slingback-kitten-heels', 'Elegant nude leather slingback kitten heels with pointed toe. Perfect for both professional and evening occasions.', 'Nude leather slingback kitten heels', 750.00, NULL, 'CHL-SHO-001', true, false, true, ARRAY['shoes', 'heels', 'slingback', 'nude', 'leather'], 4.5, 31),
  
  ('p1000000-0000-0000-0000-000000000008', 'b1000000-0000-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000001', 'Tailored Wool Blazer', 'tailored-wool-blazer', 'Impeccably tailored black wool blazer with structured shoulders. A power dressing essential for the modern professional.', 'Structured black wool blazer', 2100.00, 2500.00, 'SL-BLZ-001', true, true, false, ARRAY['blazer', 'wool', 'tailored', 'black', 'professional'], 4.9, 27)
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
  ('p1000000-0000-0000-0000-000000000008', '/images/product-8-hover.jpg', 'Tailored Wool Blazer - Back', false, 2)
ON CONFLICT DO NOTHING;

-- ============================================
-- PRODUCT VARIANTS
-- ============================================
INSERT INTO public.product_variants (product_id, name, sku, size, color, color_hex, stock_quantity, is_active) VALUES
  -- Dress variants (sizes)
  ('p1000000-0000-0000-0000-000000000001', 'XS - Ivory', 'VAL-DRS-001-XS', 'XS', 'Ivory', '#FFFFF0', 3, true),
  ('p1000000-0000-0000-0000-000000000001', 'S - Ivory', 'VAL-DRS-001-S', 'S', 'Ivory', '#FFFFF0', 4, true),
  ('p1000000-0000-0000-0000-000000000001', 'M - Ivory', 'VAL-DRS-001-M', 'M', 'Ivory', '#FFFFF0', 5, true),
  ('p1000000-0000-0000-0000-000000000001', 'L - Ivory', 'VAL-DRS-001-L', 'L', 'Ivory', '#FFFFF0', 3, true),
  -- Bag variants (colors)
  ('p1000000-0000-0000-0000-000000000002', 'Black', 'GUC-BAG-001-BLK', NULL, 'Black', '#000000', 5, true),
  ('p1000000-0000-0000-0000-000000000002', 'Burgundy', 'GUC-BAG-001-BUR', NULL, 'Burgundy', '#800020', 3, true),
  -- Shoes variants (sizes)
  ('p1000000-0000-0000-0000-000000000003', 'EU 36', 'BV-SHO-001-36', '36', NULL, NULL, 2, true),
  ('p1000000-0000-0000-0000-000000000003', 'EU 37', 'BV-SHO-001-37', '37', NULL, NULL, 3, true),
  ('p1000000-0000-0000-0000-000000000003', 'EU 38', 'BV-SHO-001-38', '38', NULL, NULL, 4, true),
  ('p1000000-0000-0000-0000-000000000003', 'EU 39', 'BV-SHO-001-39', '39', NULL, NULL, 2, true),
  ('p1000000-0000-0000-0000-000000000003', 'EU 40', 'BV-SHO-001-40', '40', NULL, NULL, 1, true),
  -- Coat variants (sizes)
  ('p1000000-0000-0000-0000-000000000004', 'S - Camel', 'MM-COT-001-S', 'S', 'Camel', '#C19A6B', 2, true),
  ('p1000000-0000-0000-0000-000000000004', 'M - Camel', 'MM-COT-001-M', 'M', 'Camel', '#C19A6B', 2, true),
  ('p1000000-0000-0000-0000-000000000004', 'L - Camel', 'MM-COT-001-L', 'L', 'Camel', '#C19A6B', 2, true),
  -- Crossbody variants (colors)
  ('p1000000-0000-0000-0000-000000000005', 'Black', 'GUC-BAG-002-BLK', NULL, 'Black', '#000000', 4, true),
  ('p1000000-0000-0000-0000-000000000005', 'Dusty Pink', 'GUC-BAG-002-PNK', NULL, 'Dusty Pink', '#D4A5A5', 3, true),
  ('p1000000-0000-0000-0000-000000000005', 'Cream', 'GUC-BAG-002-CRM', NULL, 'Cream', '#FFFDD0', 3, true),
  -- Triangle Pouch variants
  ('p1000000-0000-0000-0000-000000000006', 'Black', 'PRA-BAG-001-BLK', NULL, 'Black', '#000000', 8, true),
  ('p1000000-0000-0000-0000-000000000006', 'White', 'PRA-BAG-001-WHT', NULL, 'White', '#FFFFFF', 5, true),
  -- Slingback variants
  ('p1000000-0000-0000-0000-000000000007', 'EU 36', 'CHL-SHO-001-36', '36', 'Nude', '#E8D0C4', 3, true),
  ('p1000000-0000-0000-0000-000000000007', 'EU 37', 'CHL-SHO-001-37', '37', 'Nude', '#E8D0C4', 4, true),
  ('p1000000-0000-0000-0000-000000000007', 'EU 38', 'CHL-SHO-001-38', '38', 'Nude', '#E8D0C4', 5, true),
  ('p1000000-0000-0000-0000-000000000007', 'EU 39', 'CHL-SHO-001-39', '39', 'Nude', '#E8D0C4', 4, true),
  ('p1000000-0000-0000-0000-000000000007', 'EU 40', 'CHL-SHO-001-40', '40', 'Nude', '#E8D0C4', 2, true),
  -- Blazer variants (sizes)
  ('p1000000-0000-0000-0000-000000000008', 'XS', 'SL-BLZ-001-XS', 'XS', 'Black', '#000000', 2, true),
  ('p1000000-0000-0000-0000-000000000008', 'S', 'SL-BLZ-001-S', 'S', 'Black', '#000000', 3, true),
  ('p1000000-0000-0000-0000-000000000008', 'M', 'SL-BLZ-001-M', 'M', 'Black', '#000000', 2, true),
  ('p1000000-0000-0000-0000-000000000008', 'L', 'SL-BLZ-001-L', 'L', 'Black', '#000000', 2, true)
ON CONFLICT DO NOTHING;

-- ============================================
-- COUPONS
-- ============================================
INSERT INTO public.coupons (code, description, discount_type, discount_value, min_order_amount, max_discount_amount, usage_limit, expires_at, is_active) VALUES
  ('WELCOME10', 'Welcome discount - 10% off your first order', 'percentage', 10.00, 100.00, 100.00, 1000, '2026-12-31', true),
  ('SUMMER25', 'Summer sale - 25% off', 'percentage', 25.00, 200.00, 500.00, 500, '2026-08-31', true),
  ('FREESHIP', 'Free shipping on orders over $150', 'fixed', 50.00, 150.00, 50.00, NULL, '2026-12-31', true)
ON CONFLICT (code) DO NOTHING;
