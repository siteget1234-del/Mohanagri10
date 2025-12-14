# Delivery Charges - Visual Guide

## 🎯 Feature Overview

This feature automatically calculates delivery charges based on the total weight of products in the customer's cart.

---

## 📊 How It Works

```
┌─────────────────────────────────────────────────────────────┐
│                    CUSTOMER ADDS TO CART                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  Product 1: 500g × 2 qty = 1000g                            │
│  Product 2: 1500g × 1 qty = 1500g                           │
│  ─────────────────────────────────────────                  │
│  TOTAL WEIGHT: 2500g (2.5kg)                                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              FIND APPROPRIATE DELIVERY SLAB                  │
│                                                              │
│  Configured Slabs:                                          │
│  • 0.5kg → ₹40                                              │
│  • 1kg → ₹50                                                │
│  • 2kg → ₹70                                                │
│  • 5kg → ₹120  ← MATCHES (2.5kg ≤ 5kg)                      │
│                                                              │
│  Selected: ₹120                                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    DISPLAY IN CART                           │
│                                                              │
│  విలువ:                                    ₹500             │
│  తగ్గింపు:                               -₹50             │
│  ─────────────────────────────────────────                  │
│  ఉత్పత్తుల మొత్తం:                            ₹450             │
│  📦 డెలివరీ ఛార్జీలు (2.50kg):              ₹120             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━                  │
│  చెల్లించవలసిన మొత్తం:                           ₹570             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│               WHATSAPP ORDER MESSAGE                         │
│                                                              │
│  దుకాణం: మోహన్ అగ్రి బిజినెస్ సెంటర్                            │
│                                                              │
│  కస్టమర్ పేరు: రాజ్ పాటిల్                                      │
│  చిరునామా: పుంగనూర్ – తిరుపతి రోడ్, చోడేపల్లె, జి. చిత్తూర్, ఆంధ్ర ప్రదేశ్ – 517257 │
│                                                              │
│  నాకు కొనుగోలు చేయాలి:                                     │
│                                                              │
│  1) Product 1 - ₹120 × 2 = ₹240                            │
│  2) Product 2 - ₹250 × 1 = ₹250                            │
│                                                              │
│  ఉత్పత్తుల మొత్తం: ₹490                                        │
│  డెలివరీ ఛార్జీలు (2.50kg): ₹120                             │
│                                                              │
│  చెల్లించవలసిన మొత్తం: ₹610                                       │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 Admin Configuration

### Step 1: Navigate to Delivery Setup
```
Admin Dashboard → Shop Info Tab → Delivery Setup Section
```

### Step 2: Add Delivery Slabs
```
┌───────────────────────────────────────────┐
│      ADD DELIVERY SLAB                    │
├───────────────────────────────────────────┤
│  Weight: [1kg ▼]    Price: [₹50]  [Add]  │
└───────────────────────────────────────────┘

Current Slabs:
┌──────────────────────────────────┐
│ 📦 0.5kg         ₹40        [×]  │
│ 📦 1kg           ₹50        [×]  │
│ 📦 2kg           ₹70        [×]  │
│ 📦 5kg           ₹120       [×]  │
│ 📦 10kg          ₹200       [×]  │
└──────────────────────────────────┘
```

### Step 3: Save Configuration
```
Click "Save Shop Information" button
```

---

## 💡 Examples

### Example 1: Light Order
```
Cart:
• Seed Packet (100g) × 5 = 500g

Calculation:
Total Weight: 0.5kg
Matches Slab: 0.5kg → ₹40
Delivery Charge: ₹40
```

### Example 2: Medium Order
```
Cart:
• Fertilizer (1kg) × 2 = 2kg
• Pesticide (500g) × 1 = 0.5kg

Calculation:
Total Weight: 2.5kg
Matches Slab: 5kg → ₹120
Delivery Charge: ₹120
```

### Example 3: Bulk Order
```
Cart:
• Fertilizer (5kg) × 3 = 15kg
• Seeds (250g) × 4 = 1kg

Calculation:
Total Weight: 16kg
Exceeds All Slabs
Uses Highest: 10kg → ₹200
Delivery Charge: ₹200
```

### Example 4: No Slabs Configured
```
Cart:
• Any products

Calculation:
No delivery slabs found
Delivery Charge: ₹0 (FREE)
Display: "विनामूल्य"
```

---

## 🎨 UI Elements

### Cart Drawer - Delivery Line Item
```
┌─────────────────────────────────────────┐
│  📦 डिलिव्हरी शुल्क (2.50kg)    ₹120   │
└─────────────────────────────────────────┘
    │         │             │          │
    │         │             │          └─ Price in ₹
    │         │             └─ Weight in kg (2 decimals)
    │         └─ "Delivery Charge" in Marathi
    └─ Package icon
```

### Free Delivery Display
```
┌─────────────────────────────────────────┐
│  📦 डिलिव्हरी शुल्क (0.50kg)  विनामूल्य│
└─────────────────────────────────────────┘
                                  │
                                  └─ "Free" in Marathi
```

---

## ⚙️ Technical Details

### Weight Calculation Formula
```javascript
totalWeight = Σ (product.weight × product.quantity)

// Example:
Product A: 500g × 2 = 1000g
Product B: 1500g × 1 = 1500g
─────────────────────────────
Total: 2500g = 2.5kg
```

### Slab Matching Logic
```javascript
1. Convert total weight to kg
2. Sort slabs by weight (ascending)
3. Find first slab where: cartWeight ≤ slabWeight
4. If no match, use highest slab
5. If no slabs, return ₹0
```

### Display Format
```javascript
Weight: (cartWeight / 1000).toFixed(2) + "kg"
// Examples: 0.50kg, 1.25kg, 10.00kg

Price: deliveryCharge > 0 ? "₹" + deliveryCharge : "विनामूल्य"
// Examples: ₹50, ₹120, विनामूल्य
```

---

## ✅ Success Criteria

- ✓ Delivery charges automatically calculated based on weight
- ✓ Display shows weight and charge clearly in cart
- ✓ WhatsApp message includes delivery details
- ✓ Admin can configure flexible weight slabs
- ✓ Handles edge cases (no slabs, overweight, etc.)
- ✓ Real-time updates when cart changes
- ✓ All text in Marathi for local users

---

## 🚀 Next Steps (Optional Enhancements)

1. **Location-based Delivery**
   - Different rates for different pin codes/cities
   
2. **Free Delivery Threshold**
   - "Free delivery above ₹500" promotion
   
3. **Delivery Time Estimation**
   - Based on weight and location
   
4. **Multiple Delivery Options**
   - Standard, Express, Same-day delivery
   
5. **Delivery Partner Integration**
   - Real-time tracking via API

---

## 📞 Support

For any issues or questions:
- Check admin delivery setup
- Verify products have weight field
- Ensure delivery slabs are configured
- Test with different product combinations
