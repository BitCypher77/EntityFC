-- EntityFashionCloset Seed Data

-- Insert currencies
INSERT INTO public.currencies (code, name, symbol, exchange_rate, is_active) VALUES
('USD', 'US Dollar', '$', 1.00, true),
('EUR', 'Euro', '€', 0.92, true),
('GBP', 'British Pound', '£', 0.79, true),
('KES', 'Kenyan Shilling', 'KSh', 129.50, true),
('NGN', 'Nigerian Naira', '₦', 1550.00, true),
('ZAR', 'South African Rand', 'R', 18.50, true),
('AED', 'UAE Dirham', 'د.إ', 3.67, true),
('INR', 'Indian Rupee', '₹', 83.00, true)
ON CONFLICT (code) DO UPDATE SET exchange_rate = EXCLUDED.exchange_rate, updated_at = NOW();

-- Insert categories
INSERT INTO public.categories (id, name, slug, description, image_url, sort_order) VALUES
('c1000000-0000-0000-0000-000000000001', 'Clothing', 'clothing', 'Designer clothing and apparel', '/images/category-clothing.jpg', 1),
('c1000000-0000-0000-0000-000000000002', 'Bags', 'bags', 'Luxury handbags and accessories', '/images/category-bags.jpg', 2),
('c1000000-0000-0000-0000-000000000003', 'Shoes', 'shoes', 'Designer footwear collection', '/images/category-shoes.jpg', 3),
('c1000000-0000-0000-0000-000000000004', 'Accessories', 'accessories', 'Fashion accessories and jewelry', '/images/category-accessories.jpg', 4)
ON CONFLICT (slug) DO NOTHING;

-- Insert subcategories
INSERT INTO public.categories (name, slug, description, parent_id, sort_order) VALUES
('Dresses', 'dresses', 'Designer dresses', 'c1000000-0000-0000-0000-000000000001', 1),
('Tops', 'tops', 'Blouses and tops', 'c1000000-0000-0000-0000-000000000001', 2),
('Coats & Jackets', 'coats-jackets', 'Outerwear collection', 'c1000000-0000-0000-0000-000000000001', 3),
('Pants & Skirts', 'pants-skirts', 'Bottoms collection', 'c1000000-0000-0000-0000-000000000001', 4),
('Shoulder Bags', 'shoulder-bags', 'Designer shoulder bags', 'c1000000-0000-0000-0000-000000000002', 1),
('Tote Bags', 'tote-bags', 'Luxury tote bags', 'c1000000-0000-0000-0000-000000000002', 2),
('Crossbody Bags', 'crossbody-bags', 'Crossbody collections', 'c1000000-0000-0000-0000-000000000002', 3),
('Clutches', 'clutches', 'Evening clutches', 'c1000000-0000-0000-0000-000000000002', 4),
('Heels', 'heels', 'Designer heels', 'c1000000-0000-0000-0000-000000000003', 1),
('Flats', 'flats', 'Comfortable flats', 'c1000000-0000-0000-0000-000000000003', 2),
('Boots', 'boots', 'Designer boots', 'c1000000-0000-0000-0000-000000000003', 3),
('Sneakers', 'sneakers', 'Luxury sneakers', 'c1000000-0000-0000-0000-000000000003', 4),
('Jewelry', 'jewelry', 'Fine jewelry', 'c1000000-0000-0000-0000-000000000004', 1),
('Sunglasses', 'sunglasses', 'Designer eyewear', 'c1000000-0000-0000-0000-000000000004', 2),
('Scarves', 'scarves', 'Silk scarves', 'c1000000-0000-0000-0000-000000000004', 3),
('Belts', 'belts', 'Designer belts', 'c1000000-0000-0000-0000-000000000004', 4)
ON CONFLICT (slug) DO NOTHING;

-- Insert brands
INSERT INTO public.brands (id, name, slug, description) VALUES
('b1000000-0000-0000-0000-000000000001', 'Valentino', 'valentino', 'Italian luxury fashion house'),
('b1000000-0000-0000-0000-000000000002', 'Bottega Veneta', 'bottega-veneta', 'Italian luxury goods brand'),
('b1000000-0000-0000-0000-000000000003', 'Gucci', 'gucci', 'Italian high-end luxury fashion house'),
('b1000000-0000-0000-0000-000000000004', 'Prada', 'prada', 'Italian luxury fashion house'),
('b1000000-0000-0000-0000-000000000005', 'Saint Laurent', 'saint-laurent', 'French luxury fashion house'),
('b1000000-0000-0000-0000-000000000006', 'Balenciaga', 'balenciaga', 'Spanish luxury fashion house'),
('b1000000-0000-0000-0000-000000000007', 'Celine', 'celine', 'French luxury goods brand'),
('b1000000-0000-0000-0000-000000000008', 'Loewe', 'loewe', 'Spanish luxury fashion house'),
('b1000000-0000-0000-0000-000000000009', 'Dior', 'dior', 'French luxury goods company'),
('b1000000-0000-0000-0000-000000000010', 'Chanel', 'chanel', 'French luxury fashion house'),
('b1000000-0000-0000-0000-000000000011', 'Burberry', 'burberry', 'British luxury fashion house'),
('b1000000-0000-0000-0000-000000000012', 'Max Mara', 'max-mara', 'Italian fashion house')
ON CONFLICT (slug) DO NOTHING;

-- Insert products
INSERT INTO public.products (id, sku, name, slug, description, short_description, brand_id, category_id, base_price, sale_price, is_featured, is_new, tags) VALUES
-- Dresses
('p1000000-0000-0000-0000-000000000001', 'VAL-DRS-001', 'Embroidered Silk Midi Dress', 'embroidered-silk-midi-dress', 'Exquisite embroidered silk midi dress featuring delicate floral patterns and a flattering silhouette. Perfect for special occasions.', 'Elegant embroidered silk dress', 'b1000000-0000-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000001', 2890.00, NULL, true, true, ARRAY['new-arrival', 'party', 'evening']),

-- Bags
('p1000000-0000-0000-0000-000000000002', 'SL-BAG-001', 'Studded Leather Shoulder Bag', 'studded-leather-shoulder-bag', 'Rock-inspired shoulder bag in premium black leather with silver stud detailing and chain strap.', 'Edgy studded shoulder bag', 'b1000000-0000-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000002', 1850.00, 1480.00, true, false, ARRAY['sale', 'trending']),

-- Shoes
('p1000000-0000-0000-0000-000000000003', 'BV-SHO-001', 'Intrecciato Woven Leather Pumps', 'intrecciato-woven-leather-pumps', 'Iconic intrecciato woven leather pumps with elegant 85mm heel. Handcrafted in Italy.', 'Signature woven leather pumps', 'b1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000003', 1150.00, NULL, true, false, ARRAY['bestseller', 'classic']),

-- Coats
('p1000000-0000-0000-0000-000000000004', 'MM-COA-001', 'Cashmere Oversized Coat', 'cashmere-oversized-coat', 'Luxurious camel cashmere coat with oversized silhouette. The perfect investment piece for any wardrobe.', 'Timeless cashmere coat', 'b1000000-0000-0000-0000-000000000012', 'c1000000-0000-0000-0000-000000000001', 3450.00, NULL, true, true, ARRAY['new-arrival', 'investment-piece']),

-- More bags
('p1000000-0000-0000-0000-000000000005', 'GU-BAG-001', 'GG Marmont Quilted Crossbody', 'gg-marmont-quilted-crossbody', 'Iconic quilted leather crossbody bag with gold-tone Double G hardware. A timeless piece.', 'Iconic quilted crossbody', 'b1000000-0000-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000002', 2350.00, NULL, false, false, ARRAY['iconic', 'everyday']),

('p1000000-0000-0000-0000-000000000006', 'PR-BAG-001', 'Re-Nylon Triangle Pouch', 're-nylon-triangle-pouch', 'Sustainable Re-Nylon pouch with iconic triangle logo. Modern minimalist design.', 'Sustainable nylon pouch', 'b1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000002', 1290.00, 1032.00, false, true, ARRAY['sustainable', 'sale']),

-- More shoes
('p1000000-0000-0000-0000-000000000007', 'DI-SHO-001', 'J''Adior Slingback Kitten Heels', 'jadior-slingback-kitten-heels', 'Elegant slingback pumps with embroidered J''Adior ribbon and kitten heel.', 'Elegant slingback pumps', 'b1000000-0000-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000003', 1150.00, NULL, false, false, ARRAY['classic', 'elegant']),

-- Blazer
('p1000000-0000-0000-0000-000000000008', 'SL-BLZ-001', 'Structured Wool Blazer', 'structured-wool-blazer', 'Impeccably tailored wool blazer with sharp shoulders and satin lapels. Power dressing essential.', 'Sharp tailored blazer', 'b1000000-0000-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000001', 2790.00, 2232.00, true, false, ARRAY['sale', 'power-dressing'])
ON CONFLICT (slug) DO NOTHING;

-- Insert product images
INSERT INTO public.product_images (product_id, url, alt_text, sort_order, is_primary) VALUES
('p1000000-0000-0000-0000-000000000001', '/images/product-1.jpg', 'Embroidered Silk Midi Dress - Front', 0, true),
('p1000000-0000-0000-0000-000000000001', '/images/product-1-hover.jpg', 'Embroidered Silk Midi Dress - Back', 1, false),
('p1000000-0000-0000-0000-000000000002', '/images/product-2.jpg', 'Studded Leather Shoulder Bag - Front', 0, true),
('p1000000-0000-0000-0000-000000000002', '/images/product-2-hover.jpg', 'Studded Leather Shoulder Bag - Interior', 1, false),
('p1000000-0000-0000-0000-000000000003', '/images/product-3.jpg', 'Intrecciato Woven Pumps - Front', 0, true),
('p1000000-0000-0000-0000-000000000003', '/images/product-3-hover.jpg', 'Intrecciato Woven Pumps - Side', 1, false),
('p1000000-0000-0000-0000-000000000004', '/images/product-4.jpg', 'Cashmere Oversized Coat - Front', 0, true),
('p1000000-0000-0000-0000-000000000004', '/images/product-4-hover.jpg', 'Cashmere Oversized Coat - Back', 1, false),
('p1000000-0000-0000-0000-000000000005', '/images/product-5.jpg', 'GG Marmont Crossbody - Front', 0, true),
('p1000000-0000-0000-0000-000000000005', '/images/product-5-hover.jpg', 'GG Marmont Crossbody - Angle', 1, false),
('p1000000-0000-0000-0000-000000000006', '/images/product-6.jpg', 'Re-Nylon Triangle Pouch - Front', 0, true),
('p1000000-0000-0000-0000-000000000006', '/images/product-6-hover.jpg', 'Re-Nylon Triangle Pouch - Interior', 1, false),
('p1000000-0000-0000-0000-000000000007', '/images/product-7.jpg', 'J''Adior Slingback Heels - Front', 0, true),
('p1000000-0000-0000-0000-000000000007', '/images/product-7-hover.jpg', 'J''Adior Slingback Heels - Side', 1, false),
('p1000000-0000-0000-0000-000000000008', '/images/product-8.jpg', 'Structured Wool Blazer - Front', 0, true),
('p1000000-0000-0000-0000-000000000008', '/images/product-8-hover.jpg', 'Structured Wool Blazer - Back', 1, false);

-- Insert product variants
INSERT INTO public.product_variants (product_id, sku, name, size, color, color_hex, stock_quantity) VALUES
-- Dress variants
('p1000000-0000-0000-0000-000000000001', 'VAL-DRS-001-XS-IVY', 'XS / Ivory', 'XS', 'Ivory', '#FFFFF0', 5),
('p1000000-0000-0000-0000-000000000001', 'VAL-DRS-001-S-IVY', 'S / Ivory', 'S', 'Ivory', '#FFFFF0', 8),
('p1000000-0000-0000-0000-000000000001', 'VAL-DRS-001-M-IVY', 'M / Ivory', 'M', 'Ivory', '#FFFFF0', 12),
('p1000000-0000-0000-0000-000000000001', 'VAL-DRS-001-L-IVY', 'L / Ivory', 'L', 'Ivory', '#FFFFF0', 6),
('p1000000-0000-0000-0000-000000000001', 'VAL-DRS-001-XL-IVY', 'XL / Ivory', 'XL', 'Ivory', '#FFFFF0', 3),

-- Bag variants (one size, multiple colors)
('p1000000-0000-0000-0000-000000000002', 'SL-BAG-001-OS-BLK', 'One Size / Black', 'One Size', 'Black', '#000000', 15),
('p1000000-0000-0000-0000-000000000002', 'SL-BAG-001-OS-RED', 'One Size / Red', 'One Size', 'Red', '#8B0000', 8),

-- Shoe variants
('p1000000-0000-0000-0000-000000000003', 'BV-SHO-001-36-NDE', '36 / Nude', '36', 'Nude', '#E3BC9A', 4),
('p1000000-0000-0000-0000-000000000003', 'BV-SHO-001-37-NDE', '37 / Nude', '37', 'Nude', '#E3BC9A', 6),
('p1000000-0000-0000-0000-000000000003', 'BV-SHO-001-38-NDE', '38 / Nude', '38', 'Nude', '#E3BC9A', 8),
('p1000000-0000-0000-0000-000000000003', 'BV-SHO-001-39-NDE', '39 / Nude', '39', 'Nude', '#E3BC9A', 10),
('p1000000-0000-0000-0000-000000000003', 'BV-SHO-001-40-NDE', '40 / Nude', '40', 'Nude', '#E3BC9A', 5),
('p1000000-0000-0000-0000-000000000003', 'BV-SHO-001-41-NDE', '41 / Nude', '41', 'Nude', '#E3BC9A', 3),

-- Coat variants
('p1000000-0000-0000-0000-000000000004', 'MM-COA-001-XS-CAM', 'XS / Camel', 'XS', 'Camel', '#C19A6B', 4),
('p1000000-0000-0000-0000-000000000004', 'MM-COA-001-S-CAM', 'S / Camel', 'S', 'Camel', '#C19A6B', 7),
('p1000000-0000-0000-0000-000000000004', 'MM-COA-001-M-CAM', 'M / Camel', 'M', 'Camel', '#C19A6B', 10),
('p1000000-0000-0000-0000-000000000004', 'MM-COA-001-L-CAM', 'L / Camel', 'L', 'Camel', '#C19A6B', 6),

-- More bag variants
('p1000000-0000-0000-0000-000000000005', 'GU-BAG-001-OS-BLK', 'One Size / Black', 'One Size', 'Black', '#000000', 12),
('p1000000-0000-0000-0000-000000000005', 'GU-BAG-001-OS-WHT', 'One Size / White', 'One Size', 'White', '#FFFFFF', 8),
('p1000000-0000-0000-0000-000000000006', 'PR-BAG-001-OS-BLK', 'One Size / Black', 'One Size', 'Black', '#000000', 20),

-- Slingback variants
('p1000000-0000-0000-0000-000000000007', 'DI-SHO-001-36-NDE', '36 / Nude', '36', 'Nude', '#E3BC9A', 5),
('p1000000-0000-0000-0000-000000000007', 'DI-SHO-001-37-NDE', '37 / Nude', '37', 'Nude', '#E3BC9A', 7),
('p1000000-0000-0000-0000-000000000007', 'DI-SHO-001-38-NDE', '38 / Nude', '38', 'Nude', '#E3BC9A', 9),
('p1000000-0000-0000-0000-000000000007', 'DI-SHO-001-39-NDE', '39 / Nude', '39', 'Nude', '#E3BC9A', 8),
('p1000000-0000-0000-0000-000000000007', 'DI-SHO-001-40-NDE', '40 / Nude', '40', 'Nude', '#E3BC9A', 4),

-- Blazer variants
('p1000000-0000-0000-0000-000000000008', 'SL-BLZ-001-XS-BLK', 'XS / Black', 'XS', 'Black', '#000000', 5),
('p1000000-0000-0000-0000-000000000008', 'SL-BLZ-001-S-BLK', 'S / Black', 'S', 'Black', '#000000', 8),
('p1000000-0000-0000-0000-000000000008', 'SL-BLZ-001-M-BLK', 'M / Black', 'M', 'Black', '#000000', 12),
('p1000000-0000-0000-0000-000000000008', 'SL-BLZ-001-L-BLK', 'L / Black', 'L', 'Black', '#000000', 7);

-- Insert shipping zones
INSERT INTO public.shipping_zones (id, name, countries) VALUES
('sz100000-0000-0000-0000-000000000001', 'East Africa', ARRAY['KE', 'UG', 'TZ', 'RW', 'ET']),
('sz100000-0000-0000-0000-000000000002', 'West Africa', ARRAY['NG', 'GH', 'SN', 'CI']),
('sz100000-0000-0000-0000-000000000003', 'Southern Africa', ARRAY['ZA', 'ZW', 'BW', 'MW']),
('sz100000-0000-0000-0000-000000000004', 'Europe', ARRAY['GB', 'FR', 'DE', 'IT', 'ES', 'NL']),
('sz100000-0000-0000-0000-000000000005', 'North America', ARRAY['US', 'CA']),
('sz100000-0000-0000-0000-000000000006', 'Middle East', ARRAY['AE', 'SA', 'QA', 'KW']),
('sz100000-0000-0000-0000-000000000007', 'Asia Pacific', ARRAY['IN', 'SG', 'MY', 'AU', 'JP']);

-- Insert shipping methods
INSERT INTO public.shipping_methods (zone_id, name, description, base_rate, per_kg_rate, estimated_days_min, estimated_days_max) VALUES
('sz100000-0000-0000-0000-000000000001', 'Standard Delivery', 'Delivered within 3-5 business days', 8.00, 2.00, 3, 5),
('sz100000-0000-0000-0000-000000000001', 'Express Delivery', 'Next day delivery', 15.00, 3.00, 1, 2),
('sz100000-0000-0000-0000-000000000002', 'Standard Delivery', 'Delivered within 5-7 business days', 12.00, 2.50, 5, 7),
('sz100000-0000-0000-0000-000000000002', 'Express Delivery', '2-3 day delivery', 25.00, 4.00, 2, 3),
('sz100000-0000-0000-0000-000000000004', 'Standard Delivery', 'Delivered within 5-7 business days', 15.00, 3.00, 5, 7),
('sz100000-0000-0000-0000-000000000004', 'Express Delivery', '2-3 day delivery', 35.00, 5.00, 2, 3),
('sz100000-0000-0000-0000-000000000005', 'Standard Delivery', 'Delivered within 7-10 business days', 20.00, 4.00, 7, 10),
('sz100000-0000-0000-0000-000000000005', 'Express Delivery', '3-5 day delivery', 45.00, 6.00, 3, 5);

-- Insert tax rates
INSERT INTO public.tax_rates (country, state, rate, name) VALUES
('KE', NULL, 16.00, 'VAT'),
('NG', NULL, 7.50, 'VAT'),
('ZA', NULL, 15.00, 'VAT'),
('GB', NULL, 20.00, 'VAT'),
('DE', NULL, 19.00, 'VAT'),
('FR', NULL, 20.00, 'VAT'),
('US', 'CA', 7.25, 'Sales Tax'),
('US', 'NY', 8.00, 'Sales Tax'),
('US', 'TX', 6.25, 'Sales Tax'),
('AE', NULL, 5.00, 'VAT');

-- Insert sample coupons
INSERT INTO public.coupons (code, description, discount_type, discount_value, minimum_order, maximum_discount, usage_limit, starts_at, expires_at) VALUES
('WELCOME10', 'Welcome discount for new customers', 'percentage', 10.00, 100.00, 200.00, 1000, NOW(), NOW() + INTERVAL '1 year'),
('SUMMER25', 'Summer sale 25% off', 'percentage', 25.00, 200.00, 500.00, 500, NOW(), NOW() + INTERVAL '3 months'),
('FREESHIP', 'Free shipping on orders over $300', 'fixed', 50.00, 300.00, 50.00, NULL, NOW(), NOW() + INTERVAL '6 months');
