-- ==============================================================================
-- VyapaarSaathi Business OS — Analytical Query Pack (Reference SQL)
-- Validated against synthetic data models.
-- ==============================================================================

-- 1. Daily Sales & Margin by Channel
SELECT 
    DATE(o.created_at) AS sale_date,
    o.channel_id,
    COUNT(DISTINCT o.order_id) AS total_orders,
    SUM(o.total_amount) AS gross_revenue,
    SUM(o.total_amount - (i.cost_price * o.quantity)) AS gross_margin,
    ROUND((SUM(o.total_amount - (i.cost_price * o.quantity)) / NULLIF(SUM(o.total_amount), 0)) * 100, 2) AS margin_percentage
FROM synthetic_orders o
JOIN synthetic_inventory i ON o.sku = i.sku
WHERE o.status NOT IN ('CANCELLED', 'REFUNDED')
GROUP BY DATE(o.created_at), o.channel_id
ORDER BY sale_date DESC;

-- 2. Inventory Aging & Stock Turnover Risk
SELECT 
    sku,
    warehouse_id,
    quantity_on_hand,
    cost_price,
    (quantity_on_hand * cost_price) AS inventory_value,
    DATEDIFF(CURRENT_DATE, last_received_date) AS days_in_stock,
    CASE 
        WHEN DATEDIFF(CURRENT_DATE, last_received_date) > 90 THEN 'SLOW_MOVING'
        WHEN DATEDIFF(CURRENT_DATE, last_received_date) > 180 THEN 'DEAD_STOCK'
        ELSE 'ACTIVE'
    END AS stock_health_status
FROM synthetic_inventory
WHERE quantity_on_hand > 0
ORDER BY inventory_value DESC;

-- 3. Supplier Lead Time & Delivery Variance
SELECT 
    v.vendor_id,
    v.vendor_name,
    COUNT(p.po_id) AS total_purchase_orders,
    AVG(DATEDIFF(p.actual_delivery_date, p.promised_delivery_date)) AS avg_delay_days,
    ROUND(SUM(CASE WHEN p.actual_delivery_date <= p.promised_delivery_date THEN 1 ELSE 0 END) * 100.0 / COUNT(p.po_id), 2) AS on_time_delivery_rate
FROM synthetic_vendors v
JOIN synthetic_purchase_orders p ON v.vendor_id = p.vendor_id
GROUP BY v.vendor_id, v.vendor_name
ORDER BY on_time_delivery_rate DESC;
