# GitHub Repository Setup Instructions

**IMPORTANT:** You must run these commands from the project directory: `immanuel-portfolio`.

## 1. Navigate to the Project Directory
The error you saw (`fatal: not a git repository`) happened because you were in the parent folder. Run this command first:

```bash
cd immanuel-portfolio
```

## 2. Create the Repository on GitHub
1.  Go to [github.com/new](https://github.com/new).
2.  Set the **Repository name** to `Immanuel-portfolio` (Case sensitive!).
    *   *Note: I have updated the project configuration to match this name.*
3.  Make sure it is **Public**.
4.  Do **not** initialize with README, .gitignore, or license.
5.  Click **Create repository**.

## 3. Push Your Code
Run the following commands in your terminal (make sure you are in the `immanuel-portfolio` folder):

```bash
# Add the remote repository
git remote add origin https://github.com/DuanerTheFoufou/Immanuel-portfolio.git

# Rename the branch to main
git branch -M main

# Add all files
git add .

# Commit the changes
git commit -m "Initial commit"

# Push to GitHub
git push -u origin main
```

## 4. Deploy to GitHub Pages
Once the code is pushed, run this command to deploy:

```bash
npm run deploy
```

## 5. Verify Deployment
1.  Go to your repository on GitHub.
2.  Click **Settings** > **Pages**.
3.  You should see your site URL: `https://DuanerTheFoufou.github.io/Immanuel-portfolio/`
4.  It may take a few minutes to update.
