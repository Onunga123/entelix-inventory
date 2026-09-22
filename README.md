# Entelix Inventory

Entelix Inventory is a full-stack inventory management application for managing products through a web interface and REST API.

The application allows users to:

- Add new products
- View all products
- Search products by name or description
- Filter products by price range
- Edit product details
- Delete products
- Track total stock value based on product price and quantity

## Tech Stack

### Backend

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Axios

## Project Structure

```text
entelix-inventory/
├── controllers/
│   └── productController.js
├── models/
│   └── product.js
├── routes/
│   └── product.js
├── entelix-frontend/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── package.json
│   ├── next.config.ts
│   └── tsconfig.json
├── server.js
├── package.json
└── package-lock.json
```

## Features

### Product Management

Each product includes:

- Name
- Description
- Price
- Quantity
- Total stock value
- Creation and update timestamps

The total stock value is calculated automatically:

```text
totalStockValue = price × quantity
```

### Search and Filtering

The frontend supports:

- Searching by product name
- Searching by product description
- Filtering by minimum price
- Filtering by maximum price

### Automatic Refresh

The frontend refreshes the product list every five seconds so that inventory changes are reflected automatically.

## Requirements

Before running the project, install:

- Node.js 18 or later
- npm
- A MongoDB Atlas database or local MongoDB instance

## Installation

Clone the repository:

```bash
git clone https://github.com/Onunga123/entelix-inventory.git
cd entelix-inventory
```

Install the backend dependencies:

```bash
npm install
```

Install the frontend dependencies:

```bash
cd entelix-frontend
npm install
cd ..
```

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

The frontend uses the backend API at:

```text
http://localhost:5000
```

To configure a different backend URL, create `entelix-frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Do not commit real database credentials or secrets to the repository. Add `.env` and `.env.local` to `.gitignore`.

## Running the Application

The backend and frontend run as separate processes.

### Start the Backend

From the repository root:

```bash
npm start
```

The backend starts on:

```text
http://localhost:5000
```

### Start the Frontend

Open another terminal:

```bash
cd entelix-frontend
npm run dev
```

The frontend starts on:

```text
http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in a browser to use the inventory dashboard.

## API Endpoints

The API is mounted at `/api/products`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products/health` | Check API availability |
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a product by ID |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

### Create a Product

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Keyboard",
    "description": "Bluetooth mechanical keyboard",
    "price": 49.99,
    "quantity": 25
  }'
```

### Retrieve Products

```bash
curl http://localhost:5000/api/products
```

### Retrieve a Single Product

```bash
curl http://localhost:5000/api/products/PRODUCT_ID
```

### Update a Product

```bash
curl -X PUT http://localhost:5000/api/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Keyboard",
    "description": "Updated product description",
    "price": 54.99,
    "quantity": 30
  }'
```

### Delete a Product

```bash
curl -X DELETE http://localhost:5000/api/products/PRODUCT_ID
```

## Product Validation

The backend validates the following fields:

- `name` is required
- `name` must contain at least one character
- `price` is required
- `price` cannot be negative
- `quantity` is required
- `quantity` cannot be negative
- `description` is optional
- `totalStockValue` is calculated automatically by the Mongoose model

## Health Checks

Backend health check:

```bash
curl http://localhost:5000/
```

Expected response:

```text
Entelix Inventory API is running...
```

Product API health check:

```bash
curl http://localhost:5000/api/products/health
```

Expected response:

```json
{
  "ok": true
}
```

## Available Scripts

### Backend

Run these commands from the repository root:

```bash
npm start
```

| Command | Description |
|---------|-------------|
| `npm start` | Start the Express backend |

### Frontend

Run these commands from the `entelix-frontend` directory:

```bash
npm run dev
npm run build
npm start
npm run lint
```

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production frontend server |
| `npm run lint` | Run ESLint |

## Production Build

Build the frontend:

```bash
cd entelix-frontend
npm run build
```

Start the production frontend:

```bash
npm start
```

Start the backend from the repository root:

```bash
npm start
```

For production deployment, configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_production_mongodb_connection_string
NEXT_PUBLIC_API_URL=https://your-api-domain.example.com
```

## Deployment

The frontend can be deployed to platforms that support Next.js, such as Vercel.

The backend can be deployed to Node.js hosting platforms such as:

- Render
- Railway
- Fly.io
- Heroku-compatible platforms
- A Node.js server or VPS

When deploying, make sure that:

1. MongoDB allows connections from the backend host.
2. `MONGO_URI` is configured securely.
3. `NEXT_PUBLIC_API_URL` points to the deployed backend.
4. CORS is configured appropriately for the frontend domain.
5. Environment variables are configured in the hosting platform.

## Security Notes

- Never commit database credentials to GitHub.
- Store environment variables in the deployment platform's secret manager.
- Use a restricted MongoDB database user in production.
- Limit MongoDB network access to trusted application hosts.
- Configure CORS to allow only the deployed frontend domain instead of all origins.
- Rotate database credentials if they have been exposed.

## Author

**Onunga Christopher**

## License

This project is licensed under the MIT License.

Copyright © 2026 Onunga Christopher.

See the [LICENSE](LICENSE) file for the complete license text.
