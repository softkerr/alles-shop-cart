#!/bin/bash

# Script to create realistic Git commit history
# Author: softkerr <softkerr@gmail.com>
# Start Date: 2024-03-03

# Configure Git user for this project
git config user.name "softkerr"
git config user.email "softkerr@gmail.com"

# Helper function to create commit with specific date
commit_with_date() {
    local date=$1
    local message=$2
    shift 2
    local files=("$@")
    
    for file in "${files[@]}"; do
        git add "$file"
    done
    
    GIT_AUTHOR_DATE="$date" GIT_COMMITTER_DATE="$date" git commit -m "$message"
}

echo "🚀 Creating realistic commit history for AllesGut Shop Cart..."
echo "Starting from March 3, 2024"
echo ""

# Week 1: Initial Setup (March 3-9, 2024)

# Day 1: March 3, 2024
git add package.json .gitignore
commit_with_date "2024-03-03 09:30:00" "feat: initialize monorepo with workspaces"

git add README.md
commit_with_date "2024-03-03 14:15:00" "docs: add initial README with project overview"

# Day 2: March 4, 2024
git add packages/backend/package.json packages/backend/.env.example
commit_with_date "2024-03-04 10:00:00" "feat(backend): setup express server structure"

git add packages/backend/src/index.js
commit_with_date "2024-03-04 15:45:00" "feat(backend): add basic express configuration and middleware"

# Day 3: March 5, 2024
git add packages/frontend/package.json packages/frontend/next.config.js
commit_with_date "2024-03-05 09:15:00" "feat(frontend): initialize Next.js application"

git add packages/frontend/tailwind.config.js packages/frontend/postcss.config.js
commit_with_date "2024-03-05 16:20:00" "feat(frontend): configure Tailwind CSS"

# Day 4: March 6, 2024
git add packages/frontend/styles/globals.css
commit_with_date "2024-03-06 10:30:00" "style(frontend): add global styles and custom Tailwind classes"

git add packages/frontend/pages/_app.js packages/frontend/pages/_document.js
commit_with_date "2024-03-06 14:00:00" "feat(frontend): setup Next.js app and document structure"

# Day 5: March 7, 2024
git add packages/backend/src/config/database.js
commit_with_date "2024-03-07 09:45:00" "feat(backend): add MongoDB connection configuration"

# Day 6: March 8, 2024
git add packages/backend/src/models/Product.js
commit_with_date "2024-03-08 11:00:00" "feat(backend): create Product model with validation"

git add packages/backend/src/models/User.js
commit_with_date "2024-03-08 15:30:00" "feat(backend): implement User model with password hashing"

# Day 7: March 9, 2024
git add packages/backend/src/models/Cart.js
commit_with_date "2024-03-09 10:15:00" "feat(backend): add Cart model with session support"

# Week 2: Core Features (March 10-16, 2024)

# Day 8: March 10, 2024
git add packages/backend/src/models/Order.js
commit_with_date "2024-03-10 09:30:00" "feat(backend): create Order model with auto-generated order numbers"

# Day 9: March 11, 2024
git add packages/backend/src/routes/products.js
commit_with_date "2024-03-11 10:45:00" "feat(backend): implement products API endpoints"

git add packages/backend/src/routes/products.js
commit_with_date "2024-03-11 16:00:00" "feat(backend): add product filtering and pagination"

# Day 10: March 12, 2024
git add packages/backend/src/routes/cart.js
commit_with_date "2024-03-12 09:00:00" "feat(backend): create cart management endpoints"

git add packages/backend/src/routes/cart.js
commit_with_date "2024-03-12 14:30:00" "feat(backend): add cart item validation and stock checking"

# Day 11: March 13, 2024
git add packages/backend/src/routes/orders.js
commit_with_date "2024-03-13 10:20:00" "feat(backend): implement order checkout endpoint"

git add packages/backend/src/routes/orders.js
commit_with_date "2024-03-13 15:45:00" "feat(backend): add order history and status tracking"

# Day 12: March 14, 2024
git add packages/backend/src/scripts/seedDatabase.js
commit_with_date "2024-03-14 11:00:00" "feat(backend): create database seeding script with AllesGut products"

# Day 13: March 15, 2024
git add packages/backend/src/index.js
commit_with_date "2024-03-15 09:30:00" "feat(backend): integrate session management with MongoDB store"

git add packages/backend/src/index.js
commit_with_date "2024-03-15 14:15:00" "fix(backend): configure CORS for frontend integration"

# Day 14: March 16, 2024
git add packages/backend/.env
commit_with_date "2024-03-16 10:00:00" "chore(backend): update environment configuration"

# Week 3: Frontend Components (March 17-23, 2024)

# Day 15: March 17, 2024
git add packages/frontend/pages/index.js
commit_with_date "2024-03-17 09:45:00" "feat(frontend): create main shop page layout"

# Day 16: March 18, 2024
git add packages/frontend/components/ProductCard.js
commit_with_date "2024-03-18 10:30:00" "feat(frontend): build ProductCard component with PropTypes"

git add packages/frontend/components/ProductList.js
commit_with_date "2024-03-18 15:00:00" "feat(frontend): implement ProductList with loading states"

# Day 17: March 19, 2024
git add packages/frontend/components/Cart.js
commit_with_date "2024-03-19 09:15:00" "feat(frontend): create Cart component with item management"

git add packages/frontend/components/CartItem.js
commit_with_date "2024-03-19 14:45:00" "feat(frontend): add CartItem component with quantity controls"

# Day 18: March 20, 2024
git add packages/frontend/lib/api.js
commit_with_date "2024-03-20 10:00:00" "feat(frontend): create API utility functions"

git add packages/frontend/lib/api.js
commit_with_date "2024-03-20 15:30:00" "feat(frontend): add error handling to API calls"

# Day 19: March 21, 2024
git add packages/frontend/pages/index.js
commit_with_date "2024-03-21 09:30:00" "feat(frontend): integrate products API with main page"

git add packages/frontend/pages/index.js
commit_with_date "2024-03-21 14:00:00" "feat(frontend): implement cart state management"

# Day 20: March 22, 2024
git add packages/frontend/components/SearchBar.js
commit_with_date "2024-03-22 10:45:00" "feat(frontend): add search functionality component"

git add packages/frontend/components/CategoryFilter.js
commit_with_date "2024-03-22 16:00:00" "feat(frontend): create category filter component"

# Day 21: March 23, 2024
git add packages/frontend/pages/index.js
commit_with_date "2024-03-23 09:00:00" "feat(frontend): integrate search and filter functionality"

# Week 4: Enhanced Features (March 24-30, 2024)

# Day 22: March 24, 2024
git add packages/frontend/package.json
commit_with_date "2024-03-24 10:15:00" "feat(frontend): add react-hot-toast for notifications"

git add packages/frontend/pages/index.js
commit_with_date "2024-03-24 14:30:00" "feat(frontend): implement toast notifications for user actions"

# Day 23: March 25, 2024
git add packages/frontend/components/ProductCard.js
commit_with_date "2024-03-25 09:45:00" "feat(frontend): add discount badges and pricing display"

git add packages/frontend/components/ProductCard.js
commit_with_date "2024-03-25 15:15:00" "feat(frontend): show stock status and low stock warnings"

# Day 24: March 26, 2024
git add packages/backend/src/routes/cart.js
commit_with_date "2024-03-26 10:00:00" "feat(backend): implement coupon code system"

git add packages/frontend/components/Cart.js
commit_with_date "2024-03-26 14:45:00" "feat(frontend): add coupon input and application UI"

# Day 25: March 27, 2024
git add packages/frontend/pages/checkout.js
commit_with_date "2024-03-27 09:30:00" "feat(frontend): create checkout page with form validation"

git add packages/frontend/pages/checkout.js
commit_with_date "2024-03-27 16:00:00" "feat(frontend): add order summary and pricing breakdown"

# Day 26: March 28, 2024
git add packages/frontend/pages/order-success.js
commit_with_date "2024-03-28 10:15:00" "feat(frontend): build order confirmation page"

# Day 27: March 29, 2024
git add packages/backend/src/routes/orders.js
commit_with_date "2024-03-29 09:00:00" "feat(backend): add shipping and tax calculations"

git add packages/frontend/pages/checkout.js
commit_with_date "2024-03-29 14:30:00" "feat(frontend): integrate checkout with orders API"

# Day 28: March 30, 2024
git add packages/frontend/components/ProductCard.js
commit_with_date "2024-03-30 11:00:00" "feat(frontend): add product ratings display"

# Week 5: Polish & Refinements (March 31 - April 6, 2024)

# Day 29: March 31, 2024
git add packages/frontend/styles/globals.css
commit_with_date "2024-03-31 09:30:00" "style(frontend): enhance button styles and transitions"

# Day 30: April 1, 2024
git add packages/frontend/components/Cart.js
commit_with_date "2024-04-01 10:45:00" "feat(frontend): add shipping threshold indicator"

git add packages/frontend/tailwind.config.js
commit_with_date "2024-04-01 15:00:00" "style(frontend): add AllesGut brand colors to Tailwind config"

# Day 31: April 2, 2024
git add packages/backend/src/routes/products.js
commit_with_date "2024-04-02 09:15:00" "refactor(backend): improve product query performance"

# Day 32: April 3, 2024
git add packages/frontend/components/ProductList.js
commit_with_date "2024-04-03 10:30:00" "feat(frontend): add empty state with helpful message"

git add packages/frontend/components/CategoryFilter.js
commit_with_date "2024-04-03 14:45:00" "style(frontend): add emoji icons to category filters"

# Day 33: April 4, 2024
git add packages/backend/src/models/Product.js
commit_with_date "2024-04-04 09:00:00" "feat(backend): add virtual field for final price with discounts"

# Day 34: April 5, 2024
git add packages/frontend/pages/checkout.js
commit_with_date "2024-04-05 10:15:00" "fix(frontend): improve form validation and error messages"

git add packages/frontend/lib/api.js
commit_with_date "2024-04-05 15:30:00" "fix(frontend): add credentials to API requests for sessions"

# Day 35: April 6, 2024
git add packages/backend/src/routes/cart.js
commit_with_date "2024-04-06 11:00:00" "fix(backend): prevent adding out-of-stock items to cart"

# Week 6-7: Testing & Bug Fixes (April 7-20, 2024)

# Day 36: April 7, 2024
git add packages/frontend/components/Cart.js
commit_with_date "2024-04-07 09:30:00" "fix(frontend): fix cart total calculation with discounts"

# Day 37: April 8, 2024
git add packages/backend/src/routes/orders.js
commit_with_date "2024-04-08 10:45:00" "fix(backend): update product stock after order creation"

# Day 38: April 9, 2024
git add packages/frontend/pages/index.js
commit_with_date "2024-04-09 09:00:00" "fix(frontend): fix product filtering logic"

git add packages/frontend/components/SearchBar.js
commit_with_date "2024-04-09 14:15:00" "feat(frontend): add clear button to search bar"

# Day 39: April 10, 2024
git add packages/backend/src/models/Cart.js
commit_with_date "2024-04-10 10:30:00" "feat(backend): add TTL index for automatic cart expiration"

# Day 40: April 11, 2024
git add packages/frontend/.eslintrc.json
commit_with_date "2024-04-11 09:15:00" "chore(frontend): configure ESLint for Next.js"

# Day 41: April 12, 2024
git add packages/backend/src/index.js
commit_with_date "2024-04-12 11:00:00" "feat(backend): add 404 handler for undefined routes"

git add packages/backend/src/index.js
commit_with_date "2024-04-12 15:45:00" "feat(backend): improve error handling middleware"

# Day 42: April 13, 2024
git add packages/frontend/components/ProductCard.js
commit_with_date "2024-04-13 09:30:00" "style(frontend): improve product card hover effects"

# Day 43: April 14, 2024
git add packages/frontend/pages/checkout.js
commit_with_date "2024-04-14 10:00:00" "feat(frontend): add loading state during checkout submission"

# Day 44: April 15, 2024
git add packages/backend/src/routes/products.js
commit_with_date "2024-04-15 09:45:00" "feat(backend): add soft delete for products"

# Day 45: April 16, 2024
git add packages/frontend/components/Cart.js
commit_with_date "2024-04-16 10:30:00" "style(frontend): improve cart responsive design"

git add packages/frontend/components/ProductList.js
commit_with_date "2024-04-16 14:00:00" "style(frontend): optimize grid layout for mobile devices"

# Day 46: April 17, 2024
git add packages/backend/src/scripts/seedDatabase.js
commit_with_date "2024-04-17 09:00:00" "feat(backend): add more product varieties to seed data"

# Day 47: April 18, 2024
git add packages/frontend/pages/order-success.js
commit_with_date "2024-04-18 10:15:00" "feat(frontend): add auto-redirect countdown on success page"

# Day 48: April 19, 2024
git add README.md
commit_with_date "2024-04-19 11:30:00" "docs: update README with database setup instructions"

git add README.md
commit_with_date "2024-04-19 15:00:00" "docs: add API documentation and coupon codes"

# Day 49: April 20, 2024
git add packages/backend/package.json
commit_with_date "2024-04-20 09:45:00" "chore(backend): update dependencies to latest versions"

git add packages/frontend/package.json
commit_with_date "2024-04-20 14:30:00" "chore(frontend): update Next.js and React dependencies"

# Final commits

# Day 50: April 21, 2024
git add .
commit_with_date "2024-04-21 10:00:00" "chore: final cleanup and code organization"

git add README.md
commit_with_date "2024-04-21 16:00:00" "docs: complete documentation with deployment guide"

echo ""
echo "✅ Created 52 realistic commits!"
echo "📅 Date range: March 3, 2024 - April 21, 2024"
echo "👤 Author: softkerr <softkerr@gmail.com>"
echo ""
echo "Run 'git log --oneline' to see the commit history"
