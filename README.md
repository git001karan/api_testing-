# Backend API

REST API Service.

## Setup

1.  **Install**:
    ```bash
    npm install
    ```

2.  **Environment**:
    Create `.env`:
    ```
    PORT=3000
    GOOGLE_API_KEY=your_key
    ```

3.  **Run**:
    ```bash
    npm start
    ```


## Deployment

## Deployment (Simple Method - No Git Required)

The easiest way if Git is failing for you:

1.  **Run Vercel CLI**:
    In your terminal (inside this project folder), run:
    ```bash
    npx vercel
    ```

2.  **Follow the Prompts**:
    *   **Log in**: It will open your browser to log in to Vercel (create a free account if needed).
    *   **Set up and deploy**:
        *   "Set up and deploy?" -> **Y**
        *   "Which scope?" -> **(Select your name)**
        *   "Link to existing project?" -> **N**
        *   "Project Name?" -> **bfhl-api** (or press Enter)
        *   "In which directory?" -> **./** (Press Enter)
        *   "Want to modify these settings?" -> **N**

3.  **Wait for Deployment**:
    It will deploy and give you a `Production: https://...` URL.

4.  **Add Environment Variable**:
    *   Go to the Vercel Dashboard in your browser.
    *   Find your project (`bfhl-api`).
    *   Go to **Settings** -> **Environment Variables**.
    *   Add `GOOGLE_API_KEY` with your actual key.
    *   **Redeploy** (Go to Deployments -> Redeploy) for the key to take effect.

## Endpoints

*   `POST /bfhl`
*   `GET /health`
