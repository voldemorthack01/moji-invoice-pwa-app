# Moji's Invoice PWA App

A robust, offline-first Progressive Web Application (PWA) designed for **Ava Supermarket** to streamline wholesale operations. Optimized for iPad usage, this application manages product inventory, client databases, and generates professional PDF invoices instantly—even without an internet connection.

## 🚀 Features

### 🛒 Inventory Management
- **Product Grid**: Visual inventory with product images.
- **Search & Filter**: Instantly find products by name or category (Rice, Spices, Tea, etc.).
- **CRUD Operations**: Add, Edit, and Delete products with ease.
- **Image Upload**: Upload product images directly from the device (persisted locally).

### 👥 Client Management
- **Client Database**: Manage wholesale client details including ABN and addresses.
- **Order Mode**: dedicated interface for building orders for specific clients.

### 📄 Invoicing & Cart
- **Smart Cart**: Add items with quantity controls.
- **PDF Generation**: One-click generation of professional Tax Invoices.
- **Automatic Calculations**: Handles GST, subtotals, and totals automatically.

### ⚡ Technical Highlights
- **Offline First**: Works without internet access. All data changes are synced to local storage.
- **Persistence**: Products, Clients, and Categories are saved locally and survive browser refreshes.
- **PWA Ready**: Installable on iPad/Desktop like a native app.
- **Defensive Design**: Graceful error handling for missing data or images.

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **PDF Engine**: jsPDF & jspdf-autotable
- **State Management**: React Context API + LocalStorage

## 📦 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/voldemorthack01/moji-invoice-pwa-app.git
    cd moji-invoice-pwa-app
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```

4.  **Build for Production**
    ```bash
    npm run build
    ```

    Username: Moji
    Password: 123

## 🔒 License

**Copyright © 2026 Ava Supermarket. All Rights Reserved.**

This project is proprietary and confidential. Unauthorized copying or distribution is strictly prohibited.
