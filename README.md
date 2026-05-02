# GitHub Profile Searcher 🔍

A simple and responsive web application that allows users to search for any GitHub profile and view key details instantly using the GitHub API.

---

## 🚀 Features

* 🔎 Search any GitHub username
* 👤 View profile picture, name, and bio
* 📊 See followers, following, and public repositories
* 🔗 Direct link to visit the GitHub profile
* ⚠️ Error handling for invalid usernames
* 📱 Responsive design for smaller screens

---

## 🛠️ Tech Stack

* **HTML5**
* **CSS3**
* **JavaScript (Vanilla JS)**
* **GitHub REST API**

---

## 📂 Project Structure

```id="d93k2l"
├── index.html      # Main structure
├── style.css       # Styling and responsiveness
├── index.js        # Logic and API handling
```

---

## ⚙️ How It Works

1. User enters a GitHub username in the input field
2. On form submission:

   * Prevents page reload
   * Sends a request to:

     ```
     https://api.github.com/users/{username}
     ```
3. If the user exists:

   * Displays profile data including:

     * Avatar
     * Name
     * Bio
     * Followers / Following
     * Public repositories
4. If the user does not exist:

   * Displays an error message: **"User not found..."**

---

## 🧪 How to Run

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/github-profile-searcher.git
   ```

2. Navigate to the project folder:

   ```bash
   cd github-profile-searcher
   ```

3. Open `index.html` in your browser

---

## ⚠️ Notes

* No authentication required (uses public GitHub API)
* GitHub API rate limits may apply if too many requests are made

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

**Vedansh Mehta**

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!
