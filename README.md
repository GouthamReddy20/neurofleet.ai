# FleetWise AI - Intelligent Transit Management System

This is a Next.js application built with Firebase Studio, designed as an intelligent transit management system. It features separate dashboards for administrators and passengers, real-time data handling (mocked with `localStorage`), and AI-powered route optimization suggestions.

## Core Features

-   **Dual Dashboards**: Separate, feature-rich dashboards for Admins (managing routes, stops, buses, users) and Passengers (viewing routes, booking tickets).
-   **Dynamic Data Management**: All application data (users, routes, stops, buses, tickets) is managed via `localStorage`, with changes in one part of the app dynamically updating others in real-time.
-   **AI Route Optimization**: An admin-facing feature that uses a Genkit AI flow to suggest optimized bus routes based on simulated traffic and passenger demand data.
-   **Component-Based UI**: Built with Next.js App Router, React, TypeScript, and styled with Tailwind CSS and ShadCN UI components.

## Getting Started

Follow these instructions to set up and run the project on your local machine for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or newer recommended)
-   [npm](https://www.npmjs.com/) (comes with Node.js) or another package manager like [Yarn](https://yarnpkg.com/) or [pnpm](https://pnpm.io/).

### 1. Set Up Environment Variables

The application requires a secret key for the admin login. You can also add a Gemini API key to enable the AI features.

Create a new file named `.env.local` in the root of the project and add the following lines:

```bash
# A secret key for the admin user login. You can set this to any value.
NEXT_PUBLIC_ADMIN_SECRET_KEY=your-secret-key-here

# (Optional) Your Google AI Gemini API key for AI features.
# Get one from Google AI Studio: https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your-gemini-api-key-here
```

Replace `your-secret-key-here` with any password or secret string you like. This will be the "secret key" you use to log in as an admin.

### 2. Install Dependencies

Open your terminal, navigate to the project directory, and run the following command to install the necessary packages:

```bash
npm install
```

### 3. Run the Development Server

Once the dependencies are installed, you can start the Next.js development server:

```bash
npm run dev
```

The application should now be running at [http://localhost:3000](http://localhost:3000).

### Login Credentials

You can use the following default credentials to test the application:

-   **Admin**:
    -   Email: `admin@gmail.com`
    -   Secret Key: The value you set for `NEXT_PUBLIC_ADMIN_SECRET_KEY` in your `.env.local` file.
-   **Passenger**:
    -   Email: `passenger@fleetwise.ai`
    -   Password: `passengerpassword`

You can also sign up as a new passenger on the signup page.
