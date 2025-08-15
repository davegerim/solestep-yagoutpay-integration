# SoleStep - Yagout Pay SDK Integration Project

## 📁 Project Structure

This project demonstrates a complete e-commerce application with Yagout Pay payment gateway integration.

```
Yagout-pay-project/
├── sole-sync-shoestore/          # Frontend React Application
│   ├── src/                      # Source code
│   │   ├── components/           # Reusable UI components
│   │   ├── pages/               # Application pages
│   │   ├── services/            # API services
│   │   ├── contexts/            # React contexts
│   │   ├── types/               # TypeScript definitions
│   │   ├── data/                # Static data
│   │   └── lib/                 # Utilities
│   ├── public/                  # Static assets
│   ├── package.json             # Frontend dependencies
│   ├── vite.config.ts           # Build configuration
│   └── README.md                # Frontend setup guide
│
└── backend2/                    # Backend NestJS API
    ├── src/                     # Source code
    │   ├── payments/            # Payment processing
    │   ├── config/              # Configuration
    │   └── main.ts              # Application entry
    ├── test/                    # Test files
    ├── package.json             # Backend dependencies
    └── README.md                # Backend setup guide
```

## 🚀 Quick Start

### Frontend Setup

```bash
cd sole-sync-shoestore
npm install
npm run build
npx serve -s dist -l 8080
```

### Backend Setup

```bash
cd backend2
npm install
npm run start:dev
```

## 📋 Submission Contents

This submission includes:

1. **✅ Source Code with Clear Folder Structure**

   - Well-organized frontend and backend code
   - Clear separation of concerns
   - Proper file naming conventions

2. **✅ README Files with Setup Instructions**

   - Detailed installation guides
   - Environment configuration
   - Testing instructions

3. **✅ Yagout Pay Integration**

   - Complete payment flow implementation
   - Error handling and response management
   - Security best practices

4. **✅ Modern Tech Stack**
   - React 18 + TypeScript
   - NestJS backend
   - Tailwind CSS + Shadcn/ui
   - Vite build system

## 🎯 Key Features Demonstrated

- **E-commerce Functionality**: Product catalog, shopping cart, checkout
- **Payment Integration**: Yagout Pay gateway integration
- **Error Handling**: Comprehensive error management
- **Responsive Design**: Mobile-first approach
- **Type Safety**: Full TypeScript implementation

## 📞 Support

For questions about this implementation:

- **Email**: devsupport@yagoutpay.com
- **Challenge**: Yagout Pay SDK Code Sprint Challenge 2025

---

**Built for the Yagout Pay SDK Code Sprint Challenge 2025**
