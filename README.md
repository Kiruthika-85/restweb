# Ex.07 Restaurant Website
## Date:11-12-2026

## AIM:
To develop a static Restaurant website to display the food items and services provided by them.

## DESIGN STEPS:

### Step 1:
Requirement collection.

### Step 2:
Creating the layout using HTML and CSS.

### Step 3:
Updating the sample content.

### Step 4:
Choose the appropriate style and color scheme.

### Step 5:
Validate the layout in various browsers.

### Step 6:
Validate the HTML code.

### Step 7:
Publish the website in the given URL.

## PROGRAM:
```
index.html


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hostel Bites | Home</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>

<header>
    <a href="index.html" class="logo">🍴 Hostel <span>Bites</span></a>
    <button class="menu-toggle" onclick="toggleMenu()">☰</button>

    <nav id="navbar">
        <a class="active" href="index.html">Home</a>
        <a href="menu.html">Our Menu</a>
        <a href="administration.html">Administration</a>
        <a href="contact.html">Contact</a>
    </nav>
</header>

<section class="home-hero">
    <div class="hero-content">
        <p class="tagline">WELCOME TO HOSTEL BITES</p>
        <h1>Good Food,<br><span>Good Mood!</span></h1>
        <p>
            Delicious food, unforgettable flavours and happy moments.
            Your favourite destination for vegetarian and non-vegetarian food.
        </p>
        <a href="menu.html" class="main-btn">Explore Our Menu →</a>
        <a href="contact.html" class="second-btn">Contact Us</a>
    </div>

    <div class="hero-image">
        <img src="images/hostel-bites-banner.png"
             alt="Hostel Bites Restaurant">
    </div>
</section>

<section class="welcome section">
    <p class="tagline">A LITTLE ABOUT US</p>
    <h2>Welcome to <span>Our Food World!</span></h2>
    <p>
        Hostel Bites is a friendly food destination created especially
        for hostel students and food lovers. We serve tasty vegetarian
        and non-vegetarian dishes with freshness, quality and love.
        Come with friends and enjoy every bite!
    </p>
</section>

<section class="special section">
    <p class="tagline">OUR SPECIALITIES</p>
    <h2>Today's <span>Special Dishes</span></h2>

    <div class="food-container">

        <div class="food-box">
            <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600" alt="Biryani">
            <h3>Chicken Biryani</h3>
            <p>Rich spices and delicious flavour.</p>
            <h4>₹150</h4>
        </div>

        <div class="food-box">
            <img src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600" alt="Paneer">
            <h3>Paneer Butter Masala</h3>
            <p>Creamy, tasty and full of flavour.</p>
            <h4>₹130</h4>
        </div>

        <div class="food-box">
            <img src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600" alt="Dosa">
            <h3>Masala Dosa</h3>
            <p>Crispy dosa with potato filling.</p>
            <h4>₹70</h4>
        </div>

    </div>

    <a href="menu.html" class="main-btn">View Full Menu →</a>
</section>

<section class="quote">
    <h2>Eat Well. Stay Happy.</h2>
    <p>Because every great day starts with great food!</p>
</section>

<footer>
    <h2>HOSTEL BITES</h2>
    <p>The Taste Hub | Veg & Non-Veg</p>
    <p>© 2026 Hostel Bites. All Rights Reserved.</p>
</footer>

<script src="script.js"></script>
</body>
</html>


menu.html


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hostel Bites | Menu</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>

<header>
    <a href="index.html" class="logo">🍴 Hostel <span>Bites</span></a>
    <button class="menu-toggle" onclick="toggleMenu()">☰</button>
    <nav id="navbar">
        <a href="index.html">Home</a>
        <a class="active" href="menu.html">Our Menu</a>
        <a href="administration.html">Administration</a>
        <a href="contact.html">Contact</a>
    </nav>
</header>

<section class="page-heading">
    <p class="tagline">TASTE THE HAPPINESS</p>
    <h1>Explore Our <span>Delicious Menu</span></h1>
    <p>Freshly prepared favourites for every food lover!</p>
</section>

<!-- VEG MENU -->
<section class="menu-section">
    <div class="menu-title">
        <div>
            <h2>🥗 Vegetarian <span>Specials</span></h2>
            <p>Fresh, colourful and delicious!</p>
        </div>
        <div>
            <button onclick="slideMenu('veg-menu',-1)">❮</button>
            <button onclick="slideMenu('veg-menu',1)">❯</button>
        </div>
    </div>

    <div class="menu-slider" id="veg-menu">

        <div class="dish-card">
            <img src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600" alt="Masala Dosa">
            <div class="dish-info">
                <span class="veg-label">VEG</span>
                <h3>Masala Dosa</h3>
                <p>Crispy dosa with potato masala.</p>
                <h4>₹70</h4>
            </div>
        </div>

        <div class="dish-card">
            <img src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600" alt="Paneer">
            <div class="dish-info">
                <span class="veg-label">VEG</span>
                <h3>Paneer Butter Masala</h3>
                <p>Paneer in creamy tomato gravy.</p>
                <h4>₹130</h4>
            </div>
        </div>

        <div class="dish-card">
            <img src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600" alt="Meals">
            <div class="dish-info">
                <span class="veg-label">VEG</span>
                <h3>South Indian Meals</h3>
                <p>Traditional delicious lunch.</p>
                <h4>₹100</h4>
            </div>
        </div>

       

        <div class="dish-card">
            <img src="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600" alt="Samosa">
            <div class="dish-info">
                <span class="veg-label">VEG</span>
                <h3>Punjabi Samosa</h3>
                <p>Golden crispy snack.</p>
                <h4>₹25</h4>
            </div>
        </div>

    </div>

    <button class="see-more" onclick="showMore('veg-more',this)">See More Veg Dishes +</button>

    <div id="veg-more" class="more-dishes" hidden>
        <div>Idli & Sambar <b>₹40</b></div>
        <div>Gobi 65 <b>₹90</b></div>
        <div>Veg Fried Rice <b>₹100</b></div>
        <div>Chilli Paneer <b>₹120</b></div>
    </div>
</section>

<!-- NON VEG MENU -->
<section class="menu-section">
    <div class="menu-title">
        <div>
            <h2>🍗 Non-Vegetarian <span>Specials</span></h2>
            <p>Hearty meals with unforgettable taste!</p>
        </div>
        <div>
            <button onclick="slideMenu('nonveg-menu',-1)">❮</button>
            <button onclick="slideMenu('nonveg-menu',1)">❯</button>
        </div>
    </div>

    <div class="menu-slider" id="nonveg-menu">

        <div class="dish-card">
            <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600" alt="Chicken Biryani">
            <div class="dish-info">
                <span class="nonveg-label">NON-VEG</span>
                <h3>Chicken Biryani</h3>
                <p>Classic aromatic chicken biryani.</p>
                <h4>₹150</h4>
            </div>
        </div>

        <div class="dish-card">
            <img src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600" alt="Chicken Curry">
            <div class="dish-info">
                <span class="nonveg-label">NON-VEG</span>
                <h3>Chicken Curry</h3>
                <p>Homestyle spicy chicken curry.</p>
                <h4>₹140</h4>
            </div>
        </div>

        <div class="dish-card">
            <img src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600" alt="Fish">
            <div class="dish-info">
                <span class="nonveg-label">NON-VEG</span>
                <h3>Fish Fry</h3>
                <p>Deliciously spiced fish fry.</p>
                <h4>₹160</h4>
            </div>
        </div>

        <div class="dish-card">
            <img src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600" alt="Chicken 65">
            <div class="dish-info">
                <span class="nonveg-label">NON-VEG</span>
                <h3>Chicken 65</h3>
                <p>Crunchy and spicy favourite.</p>
                <h4>₹120</h4>
            </div>
        </div>

        <div class="dish-card">
            <img src="https://images.unsplash.com/photo-1530469912745-a215c6b256ea?w=600" alt="Egg Fried Rice">
            <div class="dish-info">
                <span class="nonveg-label">NON-VEG</span>
                <h3>Egg Fried Rice</h3>
                <p>Wok-tossed rice with egg.</p>
                <h4>₹110</h4>
            </div>
        </div>

    </div>

    <button class="see-more" onclick="showMore('nonveg-more',this)">See More Non-Veg Dishes +</button>

    <div id="nonveg-more" class="more-dishes" hidden>
        <div>Egg Dosa <b>₹70</b></div>
        <div>Pepper Chicken <b>₹160</b></div>
        <div>Fish Curry <b>₹150</b></div>
        <div>Chicken Fried Rice <b>₹130</b></div>
    </div>
</section>

<footer>
    <h2>HOSTEL BITES</h2>
    <p>Good Food. Good Mood!</p>
    <p>© 2026 Hostel Bites. All Rights Reserved.</p>
</footer>

<script src="script.js"></script>
</body>
</html>



administration.html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hostel Bites | Administration</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>

<header>
    <a href="index.html" class="logo">🍴 Hostel <span>Bites</span></a>
    <button class="menu-toggle" onclick="toggleMenu()">☰</button>
    <nav id="navbar">
        <a href="index.html">Home</a>
        <a href="menu.html">Our Menu</a>
        <a class="active" href="administration.html">Administration</a>
        <a href="contact.html">Contact</a>
    </nav>
</header>

<section class="page-heading">
    <p class="tagline">THE PEOPLE BEHIND THE TASTE</p>
    <h1>Meet Our <span>Leadership Team</span></h1>
    <p>Passion, teamwork and commitment make Hostel Bites special.</p>
</section>

<section class="ceo-section">

    <div class="ceo-image">
        <img src="images/kiruthika.jpeg" alt="Kiruthika CEO">
        <div class="ceo-caption">FOUNDER & CEO</div>
    </div>

    <div class="ceo-details">
        <p class="tagline">OUR FOUNDER</p>
        <h2>Kiruthika <span>A.</span></h2>
        <h3>CHIEF EXECUTIVE OFFICER (CEO)</h3>

        <p>
            Leading Hostel Bites with creativity, passion and dedication.
            Our vision is to provide delicious, affordable and quality
            food for every customer.
        </p>

        <div class="ceo-quote">
            "Great food creates great memories!"
        </div>
    </div>

</section>

<section class="team-section">
    <p class="tagline">OUR MANAGEMENT</p>
    <h2>Meet Our <span>Team Members</span></h2>

    <div class="team-container">

        <div class="team-card">
            <div class="team-avatar">P</div>
            <h3>Pandian</h3>
            <h4>Chief Operating Officer</h4>
            <p>Responsible for daily operations and restaurant management.</p>
        </div>

        <div class="team-card">
            <div class="team-avatar">A</div>
            <h3>Anandan</h3>
            <h4>Managing Director</h4>
            <p>Responsible for business development and strategic planning.</p>
        </div>

        <div class="team-card">
            <div class="team-avatar">K</div>
            <h3>Kalpana</h3>
            <h4>Chief Financial Officer</h4>
            <p>Responsible for finance, accounts and budgeting.</p>
        </div>

    </div>
</section>

<footer>
    <h2>HOSTEL BITES</h2>
    <p>Our Team. Our Passion. Our Taste.</p>
    <p>© 2026 Hostel Bites. All Rights Reserved.</p>
</footer>

<script src="script.js"></script>
</body>
</html>



contact.html


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hostel Bites | Contact</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>

<header>
    <a href="index.html" class="logo">🍴 Hostel <span>Bites</span></a>
    <button class="menu-toggle" onclick="toggleMenu()">☰</button>
    <nav id="navbar">
        <a href="index.html">Home</a>
        <a href="menu.html">Our Menu</a>
        <a href="administration.html">Administration</a>
        <a class="active" href="contact.html">Contact</a>
    </nav>
</header>

<section class="page-heading">
    <p class="tagline">WE ARE HERE FOR YOU</p>
    <h1>Get In <span>Touch With Us</span></h1>
    <p>We would love to hear from you!</p>
</section>

<section class="contact-section">

    <div class="contact-info">
        <h2>Contact <span>Information</span></h2>

        <div class="contact-box">
            <h3>📍 Our Location</h3>
            <p>
                Hostel Bites Restaurant,<br>
                Main Road, Near College Campus,<br>
                Chennai, Tamil Nadu – 600 000.
            </p>
        </div>

        <div class="contact-box">
            <h3>📞 Phone Number</h3>
            <p>+91 98765 43210</p>
        </div>

        <div class="contact-box">
            <h3>✉ Email Address</h3>
            <p>hello@hostelbites.example</p>
        </div>

        <div class="contact-box">
            <h3>🕒 Opening Hours</h3>
            <p>Monday – Sunday</p>
            <p>7:00 AM – 10:00 PM</p>
        </div>
    </div>

    <div class="contact-form">
        <h2>Send Us a <span>Message</span></h2>

        <form id="contactForm">
            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" required>

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required>

            <label>Subject</label>
            <select required>
                <option value="">Select a subject</option>
                <option>General Enquiry</option>
                <option>Food Feedback</option>
                <option>Bulk Orders</option>
                <option>Other</option>
            </select>

            <label>Your Message</label>
            <textarea rows="5" placeholder="Write your message..." required></textarea>

            <button type="submit" class="main-btn">Send Message →</button>
        </form>

        <p id="formMessage"></p>
    </div>

</section>

<footer>
    <h2>HOSTEL BITES</h2>
    <p>We serve happiness on every plate!</p>
    <p>© 2026 Hostel Bites. All Rights Reserved.</p>
</footer>

<script src="script.js"></script>
</body>
</html>


style.css


/* HOSTEL BITES - MAIN WEBSITE DESIGN */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --orange: #d96d35;
    --dark: #25251f;
    --cream: #fff8ed;
    --green: #506b4d;
    --light: #f3e8d9;
}

body {
    font-family: 'Poppins', sans-serif;
    background: var(--cream);
    color: var(--dark);
}

/* NAVIGATION */

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 7%;
    background: white;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 3px 12px #00000012;
}

.logo {
    font-family: 'Playfair Display', serif;
    font-size: 25px;
    font-weight: 800;
    color: var(--dark);
    text-decoration: none;
}

.logo span {
    color: var(--orange);
}

nav {
    display: flex;
    align-items: center;
    gap: 28px;
}

nav a {
    text-decoration: none;
    color: #555;
    font-size: 13px;
    font-weight: 600;
    transition: 0.3s;
}

nav a:hover,
nav a.active {
    color: var(--orange);
}

.menu-toggle {
    display: none;
    border: none;
    background: none;
    font-size: 25px;
    cursor: pointer;
}

/* COMMON BUTTONS */

.main-btn {
    display: inline-block;
    background: var(--orange);
    color: white;
    padding: 13px 23px;
    border: none;
    border-radius: 5px;
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s;
}

.main-btn:hover {
    background: var(--green);
    transform: translateY(-3px);
}

.second-btn {
    display: inline-block;
    margin-left: 12px;
    padding: 12px 20px;
    color: var(--dark);
    border: 1px solid var(--orange);
    border-radius: 5px;
    text-decoration: none;
    font-size: 13px;
}

.second-btn:hover {
    background: var(--orange);
    color: white;
}

.tagline {
    color: var(--orange);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    margin-bottom: 15px;
}

/* HOME PAGE */

.home-hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 35px;
    padding: 65px 8%;
}

.hero-content h1 {
    font-family: 'Playfair Display', serif;
    font-size: 58px;
    line-height: 1.2;
    margin-bottom: 20px;
}

.hero-content h1 span,
section h2 span,
.page-heading h1 span {
    color: var(--orange);
}

.hero-content p {
    color: #777;
    font-size: 14px;
    line-height: 1.9;
    margin-bottom: 25px;
}

.hero-image img {
    width: 100%;
    height: 390px;
    object-fit: cover;
    border-radius: 12px;
    box-shadow: 15px 15px 0 var(--light);
}

.section {
    padding: 65px 8%;
    text-align: center;
}

.section h2,
.team-section h2 {
    font-family: 'Playfair Display', serif;
    font-size: 35px;
    margin-bottom: 20px;
}

.welcome {
    background: white;
}

.welcome > p:last-child {
    max-width: 800px;
    margin: auto;
    color: #777;
    font-size: 14px;
    line-height: 2;
}

.food-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    margin: 35px 0;
}

.food-box {
    background: white;
    border-radius: 10px;
    overflow: hidden;
    padding-bottom: 20px;
    box-shadow: 0 5px 20px #00000010;
    transition: 0.3s;
}

.food-box:hover {
    transform: translateY(-8px);
}

.food-box img {
    width: 100%;
    height: 210px;
    object-fit: cover;
}

.food-box h3 {
    font-family: 'Playfair Display', serif;
    margin: 15px 0 5px;
}

.food-box p {
    font-size: 12px;
    color: #777;
}

.food-box h4 {
    color: var(--orange);
    margin-top: 10px;
}

.quote {
    text-align: center;
    padding: 65px 15px;
    background: var(--green);
    color: white;
}

.quote h2 {
    font-family: 'Playfair Display', serif;
    font-size: 38px;
    margin-bottom: 10px;
}

/* FOOTER */

footer {
    text-align: center;
    padding: 35px 15px;
    background: var(--dark);
    color: white;
}

footer h2 {
    font-family: 'Playfair Display', serif;
    color: #f3a36e;
    margin-bottom: 10px;
}

footer p {
    font-size: 12px;
    color: #ddd;
    margin: 5px;
}

/* PAGE HEADING */

.page-heading {
    text-align: center;
    padding: 65px 15px;
    background: var(--light);
}

.page-heading h1 {
    font-family: 'Playfair Display', serif;
    font-size: 43px;
    margin-bottom: 10px;
}

.page-heading p:last-child {
    color: #777;
    font-size: 13px;
}

/* MENU PAGE */

.menu-section {
    padding: 55px 7%;
}

.menu-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.menu-title h2 {
    font-family: 'Playfair Display', serif;
    font-size: 30px;
}

.menu-title p {
    color: #777;
    font-size: 12px;
}

.menu-title button {
    width: 38px;
    height: 38px;
    border: none;
    border-radius: 50%;
    background: var(--orange);
    color: white;
    cursor: pointer;
    margin-left: 5px;
    font-size: 16px;
}

.menu-title button:hover {
    background: var(--green);
}

.menu-slider {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    scroll-behavior: smooth;
    padding: 10px 3px 20px;
    scrollbar-width: thin;
    scrollbar-color: var(--orange) transparent;
}

.dish-card {
    flex: 0 0 260px;
    background: white;
    border-radius: 9px;
    overflow: hidden;
    box-shadow: 0 5px 20px #00000010;
    transition: 0.3s;
}

.dish-card:hover {
    transform: translateY(-5px);
}

.dish-card img {
    width: 100%;
    height: 175px;
    object-fit: cover;
}

.dish-info {
    padding: 18px;
}

.veg-label,
.nonveg-label {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1px;
}

.veg-label {
    color: var(--green);
}

.nonveg-label {
    color: var(--orange);
}

.dish-info h3 {
    font-family: 'Playfair Display', serif;
    margin: 7px 0;
}

.dish-info p {
    font-size: 11px;
    color: #777;
}

.dish-info h4 {
    color: var(--orange);
    margin-top: 10px;
    font-size: 17px;
}

.see-more {
    display: block;
    margin: 15px auto;
    background: transparent;
    border: 1px solid var(--orange);
    color: var(--orange);
    padding: 11px 20px;
    border-radius: 5px;
    cursor: pointer;
    font-weight: 600;
}

.see-more:hover {
    background: var(--orange);
    color: white;
}

.more-dishes {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin: 20px 0;
}

.more-dishes div {
    padding: 15px;
    background: white;
    border-radius: 5px;
    font-size: 13px;
}

.more-dishes b {
    float: right;
    color: var(--orange);
}

/* ADMINISTRATION PAGE */

.ceo-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;
    align-items: center;
    padding: 65px 10%;
    background: white;
}

.ceo-image {
    display:flex;
    position: relative;
    border: 3px solid var(--orange);
    border-radius: 12px;
    overflow: hidden;
    height: 380px;
    background: var(--light);
}

.ceo-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.ceo-caption {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 14px;
    text-align: center;
    background: #25251fe8;
    color: white;
    font-weight: 700;
    letter-spacing: 2px;
}

.ceo-details h2 {
    font-family: 'Playfair Display', serif;
    font-size: 45px;
    margin: 10px 0;
}

.ceo-details h2 span {
    color: var(--orange);
}

.ceo-details h3 {
    color: var(--green);
    font-size: 13px;
    margin-bottom: 20px;
}

.ceo-details p {
    color: #777;
    font-size: 13px;
    line-height: 2;
}

.ceo-quote {
    margin-top: 20px;
    color: var(--orange);
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 20px;
}

.team-section {
    padding: 65px 8%;
    text-align: center;
}

.team-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
    margin-top: 35px;
}

.team-card {
    background: white;
    padding: 30px 20px;
    border-radius: 10px;
    box-shadow: 0 5px 20px #00000010;
    transition: 0.3s;
}

.team-card:hover {
    transform: translateY(-7px);
}

.team-avatar {
    width: 75px;
    height: 75px;
    display: grid;
    place-items: center;
    margin: auto;
    background: var(--green);
    color: white;
    border-radius: 50%;
    font-size: 30px;
    font-family: 'Playfair Display', serif;
}

.team-card h3 {
    font-family: 'Playfair Display', serif;
    margin: 15px 0 5px;
    font-size: 23px;
}

.team-card h4 {
    color: var(--orange);
    font-size: 11px;
}

.team-card p {
    font-size: 12px;
    color: #777;
    margin-top: 12px;
}

/* CONTACT PAGE */

.contact-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 45px;
    padding: 65px 8%;
}

.contact-info h2,
.contact-form h2 {
    font-family: 'Playfair Display', serif;
    font-size: 30px;
    margin-bottom: 25px;
}

.contact-box {
    background: white;
    padding: 18px;
    border-left: 4px solid var(--orange);
    margin-bottom: 15px;
    border-radius: 5px;
}

.contact-box h3 {
    font-size: 14px;
    margin-bottom: 7px;
}

.contact-box p {
    font-size: 12px;
    color: #777;
    line-height: 1.8;
}

.contact-form {
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 5px 20px #00000010;
}

.contact-form label {
    display: block;
    margin: 13px 0 6px;
    font-size: 12px;
    font-weight: 600;
}

.contact-form input,
.contact-form textarea,
.contact-form select {
    width: 100%;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-family: 'Poppins', sans-serif;
    font-size: 12px;
    outline: none;
}

.contact-form input:focus,
.contact-form textarea:focus,
.contact-form select:focus {
    border-color: var(--orange);
}

.contact-form textarea {
    resize: vertical;
}

.contact-form button {
    margin-top: 18px;
    width: 100%;
}

#formMessage {
    color: var(--green);
    font-size: 12px;
    margin-top: 12px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 768px) {

    .menu-toggle {
        display: block;
    }

    nav {
        display: none;
        position: absolute;
        top: 70px;
        left: 0;
        width: 100%;
        background: white;
        padding: 20px;
        flex-direction: column;
        gap: 20px;
    }

    nav.show {
        display: flex;
    }

    .home-hero,
    .ceo-section,
    .contact-section {
        grid-template-columns: 1fr;
    }

    .hero-content h1 {
        font-size: 43px;
    }

    .hero-image img {
        height: 280px;
    }

    .food-container,
    .team-container {
        grid-template-columns: 1fr;
    }

    .page-heading h1 {
        font-size: 32px;
    }

    .ceo-image {
        height: 320px;
    }

    .more-dishes {
        grid-template-columns: 1fr;
    }

    .section {
        padding: 45px 6%;
    }
}



scripts.js


/* HOSTEL BITES - JAVASCRIPT */

// Mobile navigation
function toggleMenu() {
    const navbar = document.getElementById("navbar");
    navbar.classList.toggle("show");
}

// Slide food menu
function slideMenu(menuId, direction) {

    const menu = document.getElementById(menuId);

    menu.scrollBy({
        left: direction * 300,
        behavior: "smooth"
    });

}

// See More and Show Less
function showMore(id, button) {

    const section = document.getElementById(id);

    if (section.hidden) {

        section.hidden = false;
        button.innerHTML = "Show Less −";

    } else {

        section.hidden = true;
        button.innerHTML = "See More +";

    }

}

// Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("formMessage").innerHTML =
            "Thank you! Your message has been received in this demo.";

        contactForm.reset();

    });

}
```

## OUTPUT:

![alt text](home.png)
![alt text](home-1.png)
![alt text](menu-1.png)
![alt text](menu-2.png)
![alt text](admin-1.png)
![alt text](admin-2.png)
![alt text](contact.png)


## RESULT:
The program for designing software company website using HTML and CSS is completed successfully.
