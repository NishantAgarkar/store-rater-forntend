# StoreRater Platform

FullStack Intern Coding Challenge — Store Rating Web Application

## Tech Stack
- **Frontend**: ReactJS
- **Backend**: ExpressJS / Loopback / NestJS (connect your own)
- **Database**: PostgreSQL / MySQL (connect your own)

## Getting Started

```bash
npm install
npm start
```

App runs at http://localhost:3000

## Demo Logins

| Role               | Email                  | Password      |
|--------------------|------------------------|---------------|
| System Admin       | admin@platform.com     | Admin@123     |
| Normal User        | alice@example.com      | Alice@123     |
| Store Owner (Bob)  | bob@freshmart.com      | Bob@Store1    |
| Store Owner (Carol)| carol@techzone.com     | Carol@Tech1   |

## Features

### System Administrator
- Dashboard: total users, stores, ratings
- Add new users (any role) and stores
- Filter & sort users/stores by Name, Email, Address, Role
- View user detail modal (shows store rating for Store Owners)

### Normal User
- Register & login
- Browse and search stores by Name / Address
- Submit ratings (1-5 stars) for stores
- Modify previously submitted ratings
- Change password

### Store Owner
- View their store's average rating
- See list of users who rated their store
- Change password

## Form Validations
- **Name**: 20-60 characters
- **Address**: Max 400 characters
- **Password**: 8-16 characters, min 1 uppercase + 1 special character
- **Email**: Standard email format

## Backend Integration
Replace the `initialDB` mock in `src/App.jsx` with real API calls to your backend.
