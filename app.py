"""GenZee Imported Products - Flask website.

Run locally:   python app.py   then open http://127.0.0.1:5000
Edit BUSINESS below (WhatsApp number, address, etc.) and products.json (your catalog).
"""
import json
import os
from urllib.parse import quote

from flask import Flask, abort, render_template, request

app = Flask(__name__, template_folder=".", static_folder=".", static_url_path="/static")

# ----------------------------------------------------------------------------
# 1. YOUR BUSINESS DETAILS  (replace the placeholders)
# ----------------------------------------------------------------------------
BUSINESS = {
    "name": "GenZee",
    "full_name": "GenZee Imported Products",
    "whatsapp": "923001234567",          # country code + number, digits only (92 = Pakistan)
    "whatsapp_display": "+92 300 1234567",
    "email": "hello@example.com",
    "instagram": "genzee.imports",       # username only, no @
    "city": "Karachi",
    "address": "Shop address goes here, Karachi",
    "hours": "Mon to Sat, 11 am to 8 pm",
}

# Colour of the placeholder tile shown when a product has no photo yet.
CATEGORY_TINTS = {
    "Beauty": "#FFD6E0",
    "Watches": "#D6E4FF",
    "Home": "#FFF0B8",
    "Gadgets": "#D3F5E4",
    "Fashion": "#E6DAFF",
}

PRODUCTS_FILE = os.path.join(os.path.dirname(__file__), "products.json")


# ----------------------------------------------------------------------------
# 2. HELPERS
# ----------------------------------------------------------------------------
def load_products():
    with open(PRODUCTS_FILE, encoding="utf-8") as f:
        items = json.load(f)
    for p in items:
        p["tint"] = CATEGORY_TINTS.get(p["category"], "#E8EAF6")
        p["image_url"] = f"/static/img/{p['image']}" if p.get("image") else None
    return items


def wa_link(text=""):
    return f"https://wa.me/{BUSINESS['whatsapp']}?text={quote(text)}"


@app.template_filter("pkr")
def pkr(value):
    return f"Rs {int(value):,}"


@app.context_processor
def inject_globals():
    return {"biz": BUSINESS, "wa_link": wa_link}


# ----------------------------------------------------------------------------
# 3. PAGES
# ----------------------------------------------------------------------------
@app.route("/")
def home():
    products = load_products()
    featured = [p for p in products if p.get("featured")][:8]
    categories = sorted({p["category"] for p in products})
    return render_template("index.html", featured=featured, categories=categories)


@app.route("/shop")
def shop():
    products = load_products()
    categories = sorted({p["category"] for p in products})
    category = request.args.get("category", "").strip()
    q = request.args.get("q", "").strip().lower()

    shown = products
    if category:
        shown = [p for p in shown if p["category"] == category]
    if q:
        shown = [
            p for p in shown
            if q in p["name"].lower() or q in p["origin"].lower() or q in p["description"].lower()
        ]
    return render_template(
        "shop.html", products=shown, categories=categories, category=category, q=q,
        total=len(products),
    )


@app.route("/product/<slug>")
def product(slug):
    products = load_products()
    item = next((p for p in products if p["slug"] == slug), None)
    if item is None:
        abort(404)
    related = [p for p in products if p["category"] == item["category"] and p["slug"] != slug][:4]
    return render_template("product.html", p=item, related=related)


@app.route("/about")
def about():
    return render_template("about.html")


@app.route("/contact")
def contact():
    return render_template("contact.html")


@app.route("/healthz")
def healthz():
    return "ok"


@app.errorhandler(404)
def not_found(_):
    return render_template("404.html"), 404


if __name__ == "__main__":
    app.run(debug=True)
