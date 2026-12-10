# GenZee Imported Products - website

A Flask website with a product catalog, search, category filter and an order list that sends the order to your WhatsApp. No payment gateway, database or paid service is needed.

## 1. Run it on your computer (VS Code)

```bash
cd genzee
python -m venv .venv
# Windows:        .venv\Scripts\activate
# Mac / Linux:    source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000 in your browser.

## 2. Make it yours (do this first)

| What | Where |
| --- | --- |
| WhatsApp number, email, Instagram, address, hours | `BUSINESS` block at the top of `app.py` |
| Your products, prices, countries | `products.json` |
| Product photos | Put image files in `static/img/` and write the file name in the product's `"image"` field, e.g. `"image": "serum.jpg"` |
| About page text | `templates/about.html` |
| Colours and fonts | top of `static/style.css` |

WhatsApp number format: country code plus number, digits only, no `+` or spaces. Example: `923001234567`.

To add a product, copy one block in `products.json`, give it a new unique `"slug"` (lowercase words joined by hyphens), and change the details. If you use a new category, add a colour for it in `CATEGORY_TINTS` in `app.py` (optional).

Every product in the file right now is a SAMPLE. Replace them before you publish.

## 3. Put it online for free

1. Create a free GitHub account and a new empty repository (for example `genzee`).
2. Upload this folder's files to it (GitHub Desktop, VS Code's Source Control tab, or drag and drop on the GitHub website).
3. Create a free account at https://render.com (sign in with GitHub, no card needed).
4. In Render: New > Web Service > pick your `genzee` repository.
   Render reads `render.yaml`, or enter these by hand:
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn app:app`
   - Instance type: Free
5. Click Deploy. You get an address like `https://genzee.onrender.com`.

Every time you push a change to GitHub, Render updates the site automatically.

Free plan note: Render puts free sites to sleep after 15 minutes without visitors, so the first visit after a quiet spell takes up to a minute to load. Free plans and limits change, so check https://render.com/pricing.

## 4. Later, if you want your own domain

A custom domain such as `genzee.pk` costs money every year. The site works fine on the free `onrender.com` address, and you can connect a domain later without changing any code.

## Files

```
app.py             pages and business details
products.json      your catalog
templates/         HTML pages
static/style.css   design
static/app.js      order list and WhatsApp message
render.yaml        free hosting setup for Render
requirements.txt   Python packages
```
