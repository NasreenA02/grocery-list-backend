## Project Overview
- Listora is a full-stack web application that helps users manage their grocery lists, track spending, and maintain a pantry. The app allows users to:
- Register and log in securely
- Create, view, and delete grocery lists
- Add items to lists with prices
- Track purchased items and move them to a pantry
- Set budgets for each list and monitor spent vs remaining
- Manage pantry items with optional expiry dates
- Enjoy a responsive and visually appealing interface
- The app is built using React, Node.js, Express, and Supabase as the backend database.

## Tech Stack
Node.js + Express.js
JWT authentication for secure login
Supabase as the database (PostgreSQL hosted service)
REST API routes for lists, items, and pantry

Database: Supabase (PostgreSQL)
Tables:
users – id, name, email, password (hashed)
lists – id, title, total_estimated_cost, user_id
items – id, list_id, name, price, category, purchased
pantry – id, name, price, purchased_date, expiry_date

## API Documentation:
POST /register – Register user
POST /login – Login user
GET /lists – Fetch all user lists
POST /lists – Create a new list
GET /lists/:id – Fetch list details
POST /lists/:id/items – Add item to list
DELETE /items/:id – Delete item
GET /pantry – Fetch purchased items
POST /pantry – Add purchased item to pantry

## Setup Instructions
Backend Setup
- Clone the repository:
git clone <repo-url>
cd Grocery-list-backend

- Install dependencies:
npm install

- Create .env file with:
SUPABASE_URL=<your-supabase-url>
SUPABASE_SERVICE_ROLE_KEY=<your-supabase-service-role-key>
JWT_SECRET=<your-jwt-secret>

- Start the server locally:
node server.js

## Deployment Link
(https://grocery-list-backend-h6ww.onrender.com)

## Database Schema Explanation

- Users Table:
Column	 Type	    Notes
id	     UUID	    Primary Key
name	 VARCHAR	User full name
email	 VARCHAR	Unique
password VARCHAR	Hashed password

- Lists Table:
Column	                Type	Notes
id	                    INT	    Primary Key
title	                VARCHAR	List name
total_estimated_cost	FLOAT	Total budget
user_id              	UUID	Foreign key → users.id

- Items Table:
Column	 Type	  Notes
id	     INT	  Primary Key
list_id	 INT	  Foreign key → lists.id
name	 VARCHAR  Item name
price	 FLOAT	  Item price
category VARCHAR	Optional
purchased BOOLEAN	Default false

- Pantry Table:
Column	        Type	Notes
id          	INT	    Primary Key
name	        VARCHAR	Item name
price	        FLOAT	Item price
category	    VARCHAR	Optional
purchased_date	DATE	When moved to pantry
expiry_date 	DATE	Optional