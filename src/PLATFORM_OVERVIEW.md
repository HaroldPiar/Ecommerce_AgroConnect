# AgroConnect - Logistics Marketplace Platform

## Overview
A complete logistics marketplace connecting **Farmers**, **Buyers**, and **Transporters** in Colombia's agricultural sector.

## User Flows & Features

### 🌍 Global Screens
- **Landing Page**: Role introduction, CTA buttons for registration/login
- **Registration**: Multi-role signup with email verification simulation
- **Login**: Role-based authentication with error handling

### 👨‍🌾 Farmer Flow (Agricultor)
**Dashboard Features:**
- Publish new products (form with images, price, quantity, location)
- Manage product catalog (edit/delete products)
- View and manage received offers (accept/reject)
- Product availability toggle

**User Stories Covered:** HU-010, HU-011, HU-012, HU-013

### 🛒 Buyer Flow (Comprador)
**Dashboard Features:**
- Browse product catalog with filters (category, location)
- Search functionality
- Product detail view with farmer info
- Add to cart / favorites
- Make custom offers to farmers
- View offer status (pending/accepted/rejected)
- Purchase history tracking

**User Stories Covered:** HU-003, HU-004, HU-005, HU-006, HU-007, HU-008, HU-009

### 🚚 Transporter Flow (Transportista)
**Dashboard Features:**
- View automatic delivery assignments
- Assignment details (pickup/delivery locations, date, payment)
- Accept/reject assignments
- Track assignment status

**User Stories Covered:** HU-014, HU-015

### 👔 Admin Flow (Administrador)
**Dashboard Features:**
- Transaction monitoring (table view with filters)
- Financial metrics and analytics
- Incident management system
- User blocking capabilities
- Resolve reported issues

**User Stories Covered:** HU-016, HU-017

## Component Structure

```
/components
  /buyer
    - BuyerDashboard.tsx
    - BuyerCatalog.tsx
    - ProductDetailModal.tsx
    - ShoppingCart.tsx
    - MakeOfferModal.tsx
    - BuyerOffers.tsx
    - BuyerPurchaseHistory.tsx
    - BuyerFavorites.tsx
  /farmer
    - FarmerDashboard.tsx
    - PublishProductModal.tsx
    - FarmerProducts.tsx
    - EditProductModal.tsx
    - FarmerOffers.tsx
  /transporter
    - TransporterDashboard.tsx
    - TransporterAssignments.tsx
  /admin
    - AdminDashboard.tsx
    - AdminTransactions.tsx
    - AdminIncidents.tsx
  /ui (shadcn components)
  - Landing.tsx
  - AuthScreen.tsx
```

## Data Models

### Product
- id, name, price, image, category
- description, quantity, unit, location
- farmerId, farmerName, rating, inStock

### Offer
- id, productId, buyerId, farmerId
- quantity, offerPrice, status
- createdAt, message

### Assignment (Transporter)
- id, orderId, transporterId
- pickupLocation, deliveryLocation
- product, quantity, status
- scheduledDate, payment

### Transaction (Admin)
- id, date, amount, userId
- userName, type, status

### Incident (Admin)
- id, reportedBy, type
- description, status, createdAt

## Quick Start Guide

1. **Landing Page**: Start here to explore the platform
2. **Register/Login**: Choose your role (Farmer/Buyer/Transporter/Admin)
3. **Role-Based Dashboard**: Each role has custom interface and functionality
4. **Explore Products**: Click "Explorar productos" for guest access as Buyer

## Demo Credentials
- Any email works for demo
- Password: minimum 6 characters
- Select role during registration/login

## Features Highlights
✅ Responsive design for mobile/tablet/desktop
✅ Real-time toast notifications
✅ Interactive product catalog with search & filters
✅ Shopping cart management
✅ Offer negotiation system
✅ Assignment management for transporters
✅ Admin analytics and incident handling
✅ Clean, modern UI with shadcn components
