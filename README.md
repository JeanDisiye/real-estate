
# 🏠 Real Estate Web Application

A full-stack real estate platform built with **Next.js**, **TypeScript**, and **Prisma**. This application allows users to browse property listings, view detailed attributes, and submit inquiries directly to a structured database.

---

## 🚀 Features
- **Property Listings:** Browse a catalog of properties with detailed metadata.
- **Detailed Views:** View pricing, location, dimensions, and room counts.
- **Inquiry System:** Direct customer-to-property inquiry linking.
- **Relational Data:** Optimized schema for handling multiple images per property.
- **Modern UI:** Fully responsive design for mobile and desktop.
- **Type Safety:** End-to-end type safety using TypeScript and Prisma.

## 🛠 Tech Stack
- **Frontend:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Next.js Server Components & Route Handlers
- **Database:** SQLite (Development)
- **ORM:** Prisma

---

## ⚙️ Getting Started (Local Setup)

### 1. Clone the repository
```bash
git clone [https://github.com/JeanDisiye/real-estate.git](https://github.com/JeanDisiye/real-estate.git)
cd real-estate

```

### 2. Install dependencies

```bash
npm install

```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="file:./dev.db"

```

### 4. Initialize the database

```bash
npx prisma generate
npx prisma db push

```

### 5. Run the development server

```bash
npm run dev

```

Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) in your browser.

---

## 📌 Future Improvements

* [ ] **Admin Dashboard:** Interface for agents to add/edit listings.
* [ ] **Authentication:** Secure login using NextAuth.js or Clerk.
* [ ] **Advanced Search:** Filter by price range, rooms, and location.
* [ ] **Cloud Storage:** Integration with AWS S3 or Cloudinary for image uploads.
* [ ] **Production DB:** Migration to PostgreSQL for scalability.

---

## 👨‍💻 Author

**Jean Disiye**
*Electrical & Telecommunications Engineer | Full-Stack Developer*

* **GitHub:** [@JeanDisiye](https://www.google.com/search?q=https://github.com/JeanDisiye)
* **LinkedIn:** []

---

© 2025 Jean Disiye
<img width="909" height="412" alt="image" src="https://github.com/user-attachments/assets/ddbaa324-6847-440e-a0e8-1a4e36b512fb" />


<img width="1823" height="825" alt="image" src="https://github.com/user-attachments/assets/d844c1b7-8bf6-4234-87bb-865fccc286b0" />


<img width="1823" height="825" alt="image" src="https://github.com/user-attachments/assets/e69f2d58-dbaf-4a81-af97-12204bbe2860" />

