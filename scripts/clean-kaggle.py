"""
Cleans the Kaggle Shark Tank India dataset and produces:
  - data/sti_pitches.csv  (cleaned companies)
  - data/sharks.json      (sharks with per-company deal info)
"""

import csv
import json
import re
import os

INPUT = os.path.expanduser(
    "~/.cache/kagglehub/datasets/thirumani/shark-tank-india/versions/51/Shark Tank India.csv"
)
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data")

# --- Shark definitions ---
CORE_SHARKS = [
    {"key": "Namita", "name": "Namita Thapar", "bio": "Executive Director of Emcure Pharmaceuticals. Focuses on health, wellness, and women-led businesses."},
    {"key": "Vineeta", "name": "Vineeta Singh", "bio": "CEO of SUGAR Cosmetics. Passionate about beauty, fashion, and D2C brands."},
    {"key": "Anupam", "name": "Anupam Mittal", "bio": "Founder of Shaadi.com and People Group. Invests across tech, consumer, and marketplace startups."},
    {"key": "Aman", "name": "Aman Gupta", "bio": "Co-founder and CMO of boAt. Known for backing consumer electronics and lifestyle brands."},
    {"key": "Peyush", "name": "Peyush Bansal", "bio": "Founder and CEO of Lenskart. Focuses on tech-enabled consumer brands and D2C businesses."},
    {"key": "Ritesh", "name": "Ritesh Agarwal", "bio": "Founder and CEO of OYO Rooms. Invests in travel, hospitality, and tech."},
    {"key": "Amit", "name": "Amit Jain", "bio": "Co-founder and CEO of CarDekho. Invests in automotive, tech, and consumer businesses."},
]

GUEST_BIOS = {
    "Ashneer Grover": "Former co-founder of BharatPe. Known for bold opinions and backing high-growth startups.",
    "Deepinder Goyal": "Founder and CEO of Zomato. Invests in food-tech and consumer internet businesses.",
    "Ghazal Alagh": "Co-founder of Mamaearth. Focuses on D2C beauty, wellness, and parenting brands.",
    "Ronnie Screwvala": "Founder of upGrad and former media mogul. Invests in education and consumer brands.",
    "Kunal Bahl": "Co-founder of Snapdeal. Invests in e-commerce and tech startups.",
    "Radhika Gupta": "CEO of Edelweiss AMC. Invests in finance, fintech, and women-led businesses.",
    "Azhar Iqubal": "Co-founder of Inshorts. Invests in media, tech, and content businesses.",
    "Vikas D Nahar": "Founder of Happilo. Invests in food, health, and D2C brands.",
    "Varun Dua": "Founder of Acko Insurance. Invests in fintech and insurance-tech.",
    "Kanika Tekriwal": "Founder of JetSetGo. Invests in aviation, travel, and luxury brands.",
    "Chirag Nakrani": "Co-founder of PhonePe. Invests in fintech and tech startups.",
    "Varun Alagh": "Co-founder of Mamaearth. Invests in D2C and consumer brands.",
    "Viraj Bahl": "Founder of Veeba. Invests in food and FMCG brands.",
    "Mohit Yadav": "Entrepreneur and investor in consumer and tech businesses.",
}


def slugify(name):
    s = name.lower().strip()
    s = re.sub(r"[^a-z0-9\s-]", "", s)
    s = re.sub(r"[\s-]+", "-", s)
    return s.strip("-")


def safe_float(val):
    if not val or not val.strip():
        return ""
    try:
        return str(float(val.strip()))
    except ValueError:
        return ""


def normalize_sector(industry):
    industry = industry.strip()
    mapping = {
        "Food and Beverage": "Food",
        "Beauty/Fashion": "Fashion & Beauty",
        "Technology/Software": "Technology",
        "Medical/Health": "Health & Wellness",
        "Manufacturing": "Manufacturing",
        "Lifestyle/Home": "Lifestyle",
        "Business Services": "Business Services",
        "Children/Education": "Education",
        "Fitness/Sports/Outdoors": "Fitness & Sports",
        "Vehicles/Electrical Vehicles": "Automotive",
        "Green/CleanTech": "Clean Tech",
        "Animal/Pets": "Pets",
        "Agriculture": "Agriculture",
        "Entertainment": "Entertainment",
        "Liquor/Alcohol": "Food",
        "Electronics": "Electronics",
        "Hardware": "Electronics",
        "Others": "Others",
    }
    return mapping.get(industry, industry if industry else "Others")


def determine_status(row):
    if row["Accepted Offer"] == "1":
        return "deal"
    elif row["Received Offer"] == "1":
        return "counter"
    return "no_deal"


def get_deal_sharks_for_row(row):
    """Returns list of shark names who invested in this pitch."""
    investing_sharks = []

    for shark in CORE_SHARKS:
        key = shark["key"]
        amt = row.get(f"{key} Investment Amount", "").strip()
        if amt and float(amt) > 0:
            investing_sharks.append(shark["name"])

    # Guest investors
    guest_name = row.get("Invested Guest Name", "").strip()
    if guest_name:
        for name in guest_name.split(","):
            name = name.strip()
            if name:
                investing_sharks.append(name)

    return investing_sharks


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    with open(INPUT, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        rows = list(reader)

    print(f"Read {len(rows)} rows from Kaggle CSV")

    # --- Build sharks list ---
    all_shark_names = set()
    shark_deals = {}  # shark_name -> [company_name, ...]

    for row in rows:
        deal_sharks = get_deal_sharks_for_row(row)
        for name in deal_sharks:
            all_shark_names.add(name)
            if name not in shark_deals:
                shark_deals[name] = []
            shark_deals[name].append(row["Startup Name"].strip())

    sharks_json = []
    for shark in CORE_SHARKS:
        sharks_json.append({
            "name": shark["name"],
            "bio": shark["bio"],
            "deals": shark_deals.get(shark["name"], []),
        })

    # Add guest sharks who actually invested
    for guest_name in sorted(all_shark_names - {s["name"] for s in CORE_SHARKS}):
        sharks_json.append({
            "name": guest_name,
            "bio": GUEST_BIOS.get(guest_name, "Guest shark on Shark Tank India."),
            "deals": shark_deals.get(guest_name, []),
        })

    with open(os.path.join(OUTPUT_DIR, "sharks.json"), "w") as f:
        json.dump(sharks_json, f, indent=2)
    print(f"Wrote {len(sharks_json)} sharks to sharks.json")

    # --- Build cleaned CSV ---
    # Track slugs for uniqueness
    slug_counts = {}

    output_rows = []
    for row in rows:
        name = row["Startup Name"].strip()
        if not name:
            continue

        slug = slugify(name)
        if slug in slug_counts:
            slug_counts[slug] += 1
            slug = f"{slug}-{slug_counts[slug]}"
        else:
            slug_counts[slug] = 1

        status = determine_status(row)
        sector = normalize_sector(row["Industry"])

        # Founder info not in this dataset — use "Pitch #{pitch_number}" as placeholder
        founder = f"Pitch #{row['Pitch Number'].strip()}" if row.get("Pitch Number", "").strip() else ""

        output_rows.append({
            "slug": slug,
            "company_name": name,
            "founder": founder,
            "sector": sector,
            "season": row["Season Number"].strip(),
            "episode": row["Episode Number"].strip(),
            "description": row["Business Description"].strip(),
            "ask_amount_lakhs": safe_float(row["Original Ask Amount"]),
            "ask_equity_pct": safe_float(row["Original Offered Equity"]),
            "ask_valuation_cr": safe_float(row["Valuation Requested"]),
            "deal_amount_lakhs": safe_float(row["Total Deal Amount"]) if status == "deal" else "",
            "deal_equity_pct": safe_float(row["Total Deal Equity"]) if status == "deal" else "",
            "deal_valuation_cr": safe_float(row["Deal Valuation"]) if status == "deal" else "",
            "deal_debt_lakhs": safe_float(row["Total Deal Debt"]) if status == "deal" else "",
            "deal_status": status,
            "current_status": "operating",  # Default — would need manual enrichment
            "website": row["Company Website"].strip(),
        })

    fieldnames = [
        "slug", "company_name", "founder", "sector", "season", "episode", "description",
        "ask_amount_lakhs", "ask_equity_pct", "ask_valuation_cr",
        "deal_amount_lakhs", "deal_equity_pct", "deal_valuation_cr", "deal_debt_lakhs",
        "deal_status", "current_status", "website",
    ]

    with open(os.path.join(OUTPUT_DIR, "sti_pitches.csv"), "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(output_rows)

    deals = sum(1 for r in output_rows if r["deal_status"] == "deal")
    counters = sum(1 for r in output_rows if r["deal_status"] == "counter")
    no_deals = sum(1 for r in output_rows if r["deal_status"] == "no_deal")
    print(f"Wrote {len(output_rows)} companies to sti_pitches.csv")
    print(f"  Deals: {deals}, Counter (offer not accepted): {counters}, No deal: {no_deals}")
    print(f"  Seasons: {sorted(set(r['season'] for r in output_rows))}")
    print(f"  Sectors: {sorted(set(r['sector'] for r in output_rows))}")


if __name__ == "__main__":
    main()
