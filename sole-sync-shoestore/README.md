# SoleStep - Premium Footwear Store

A modern e-commerce application built with React, TypeScript, and integrated with Yagout Pay payment gateway for seamless online transactions.

## 🚀 Project Overview

SoleStep is a premium footwear e-commerce platform that demonstrates seamless integration with Yagout Pay's payment gateway. The application features a modern, responsive design with a complete shopping experience including product browsing, cart management, and secure payment processing.

### Key Features

- **🛍️ Product Catalog**: Browse premium footwear with detailed product information
- **🛒 Shopping Cart**: Add/remove items with real-time cart management
- **💳 Secure Payments**: Integrated with Yagout Pay for secure transactions
- **📱 Responsive Design**: Optimized for desktop and mobile devices
- **🎨 Modern UI**: Built with Shadcn/ui components and Tailwind CSS
- **⚡ Fast Performance**: Built with Vite for optimal development experience

## 🛠️ Technology Stack

### Frontend

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - Modern component library
- **React Router** - Client-side routing
- **React Hook Form** - Form handling and validation
- **Zod** - Schema validation

### Backend Integration

- **Node.js** - Backend runtime
- **NestJS** - Backend framework
- **Yagout Pay SDK** - Payment gateway integration

## 📁 Project Structure

```
sole-sync-shoestore/
├── public/                 # Static assets
│   ├── favicon.svg        # Application favicon
│   └── placeholder.svg    # Placeholder images
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # Shadcn/ui components
│   │   ├── Header.tsx    # Navigation header
│   │   ├── Footer.tsx    # Site footer
│   │   ├── Hero.tsx      # Landing page hero
│   │   ├── ProductCard.tsx # Product display component
│   │   └── CartSheet.tsx # Shopping cart sidebar
│   ├── pages/            # Application pages
│   │   ├── Index.tsx     # Home page
│   │   ├── Checkout.tsx  # Payment checkout
│   │   ├── OrderSuccess.tsx # Success page
│   │   ├── PaymentFailure.tsx # Failure page
│   │   └── PaymentResponse.tsx # Payment response handler
│   ├── contexts/         # React contexts
│   │   └── CartContext.tsx # Shopping cart state management
│   ├── services/         # API services
│   │   └── paymentService.ts # Yagout Pay integration
│   ├── types/           # TypeScript type definitions
│   │   └── product.ts   # Product interface
│   ├── data/            # Static data
│   │   └── products.ts  # Product catalog
│   └── lib/             # Utility functions
│       └── utils.ts     # Common utilities
├── backend2/            # Backend API server
│   ├── src/
│   │   ├── payments/    # Payment processing
│   │   │   ├── payments.controller.ts
│   │   │   ├── payments.service.ts
│   │   │   └── utils/
│   │   │       └── crypto.util.ts
│   │   └── config/      # Configuration
│   └── package.json
├── package.json         # Frontend dependencies
├── vite.config.ts       # Vite configuration
└── tailwind.config.ts   # Tailwind CSS configuration
```

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Git**
- **serve** (will be installed automatically via npx)

### Frontend Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd sole-sync-shoestore
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:

   ```env
   VITE_API_URL=http://localhost:4000
   ```

4. **Build and serve the application**

   ```bash
   npm run build
   npx serve -s dist -l 8080
   ```

   The application will be available at `http://localhost:8080`

### Backend Setup

1. **Navigate to backend directory**

   ```bash
   cd backend2
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the backend directory:

   ```env
   PORT=4000
   YAGOUT_MERCHANT_ID=your_merchant_id
   YAGOUT_ENCRYPTION_KEY_BASE64=your_encryption_key
   YAGOUT_UAT_POST_URL=https://uatcheckout.yagoutpay.com/ms-transaction-core-1-0/paymentRedirection/processRequest
   ```

4. **Start the backend server**

   ```bash
   npm run start:dev
   ```

   The API will be available at `http://localhost:4000`

## 💳 Yagout Pay Integration

### Payment Flow

1. **Product Selection**: Users browse and add products to cart
2. **Checkout Process**: Users fill in billing information
3. **Payment Initiation**: Frontend calls backend to create payment
4. **Yagout Pay Redirect**: User is redirected to Yagout Pay gateway
5. **Payment Processing**: User completes payment on Yagout Pay
6. **Response Handling**: User is redirected back with payment status
7. **Success/Failure**: Application displays appropriate response

### Key Integration Points

- **Payment Service** (`src/services/paymentService.ts`): Handles payment creation and form submission
- **Backend API** (`backend2/src/payments/`): Processes payment requests and communicates with Yagout Pay
- **Response Handler** (`src/pages/PaymentResponse.tsx`): Manages payment responses and redirects
- **Error Handling** (`src/pages/PaymentFailure.tsx`): Displays payment failures with detailed error messages

### Environment Variables

| Variable                       | Description                   | Example                                 |
| ------------------------------ | ----------------------------- | --------------------------------------- |
| `YAGOUT_MERCHANT_ID`           | Your Yagout Pay merchant ID   | `MERCHANT123`                           |
| `YAGOUT_ENCRYPTION_KEY_BASE64` | Base64 encoded encryption key | `base64_encoded_key`                    |
| `YAGOUT_UAT_POST_URL`          | Yagout Pay UAT endpoint       | `https://uatcheckout.yagoutpay.com/...` |

## 🧪 Testing the Application

### 1. Start Both Servers

```bash
# Terminal 1 - Frontend
cd sole-sync-shoestore
npm run build
npx serve -s dist -l 8080

# Terminal 2 - Backend
cd backend2
npm run start:dev
```

### 2. Test Payment Flow

1. Open `http://localhost:8080`
2. Browse products and add items to cart
3. Proceed to checkout
4. Fill in billing information
5. Submit payment
6. Test both success and failure scenarios

### 3. Test Error Handling

- Use invalid credentials to test failure scenarios
- Check error message display on failure page
- Verify proper error handling in console

## 📱 Available Scripts

### Frontend

```bash
npm run build        # Build for production
npx serve -s dist -l 8080  # Serve built application
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend

```bash
npm run start:dev    # Start development server
npm run build        # Build for production
npm run start        # Start production server
```

## 🔧 Configuration

### Frontend Configuration

- **Port**: 8080 (configurable in `vite.config.ts`)
- **API URL**: Configurable via `VITE_API_URL` environment variable
- **Routing**: Hash-based routing for SPA compatibility

### Backend Configuration

- **Port**: 4000 (configurable in environment)
- **CORS**: Configured for localhost development
- **Encryption**: AES-256-CBC encryption for Yagout Pay communication

## 🚨 Troubleshooting

### Common Issues

1. **Payment Not Processing**

   - Verify backend server is running
   - Check environment variables are set correctly
   - Ensure Yagout Pay credentials are valid

2. **CORS Errors**

   - Verify backend CORS configuration
   - Check API URL in frontend environment

3. **Build Errors**
   - Clear node_modules and reinstall dependencies
   - Check TypeScript configuration
   - Verify all imports are correct

### Debug Mode

Enable debug logging by checking browser console for detailed payment flow information.

## 📄 License

This project is created for the Yagout Pay SDK Code Sprint Challenge 2025.

## 🤝 Support

For technical support or questions about this implementation:

- **Email**: devsupport@yagoutpay.com
- **Challenge**: Yagout Pay SDK Code Sprint Challenge 2025

---

**Built with ❤️ for the Yagout Pay SDK Code Sprint Challenge 2025**
