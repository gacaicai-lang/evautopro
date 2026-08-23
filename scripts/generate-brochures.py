#!/usr/bin/env python3
"""Generate two-page A4 vehicle brochures with the bundled ReportLab runtime."""

import re
from io import BytesIO
from pathlib import Path

from PIL import Image
from reportlab.lib.colors import HexColor, white
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parent.parent
CARS_TS = (ROOT / "src/data/cars.ts").read_text(encoding="utf-8")
OUT = ROOT / "public/brochures"
OUT.mkdir(exist_ok=True)

BRAND_RED = HexColor("#E53E2F")
INK = HexColor("#18181B")
GREY = HexColor("#71717A")
LIGHT = HexColor("#F4F4F5")
PALE_RED = HexColor("#FEF2F0")
PAGE_W, PAGE_H = A4
MARGIN = 12 * mm


def field(block, name, pattern=r"'([^']*)'"):
    match = re.search(rf"{name}:\s*{pattern}", block)
    return match.group(1) if match else None


def num(block, name):
    match = re.search(rf"{name}:\s*([0-9.]+)", block)
    return float(match.group(1)) if match else None


def strlist(block, name):
    match = re.search(rf"{name}:\s*\[([^\]]*)\]", block)
    return re.findall(r"'([^']*)'", match.group(1)) if match else []


def ascii_text(value):
    value = (
        str(value or "")
        .replace("·", "-")
        .replace("–", "-")
        .replace("—", "-")
        .replace("‑", "-")
        .replace("×", " x ")
    )
    return value.encode("ascii", "ignore").decode("ascii").strip()


def vehicle_name(brand, model):
    """Avoid names such as 'Changan NEVO NEVO A07'."""
    brand = ascii_text(brand)
    model = ascii_text(model)
    brand_tail = brand.rsplit(" ", 1)[-1]
    repeated_prefix = f"{brand_tail} "
    if model.casefold().startswith(repeated_prefix.casefold()):
        model = model[len(repeated_prefix):]
    return f"{brand} {model}".strip()


def draw_paragraph(pdf, text, x, top_y, width, size=8.5, leading=11, color=INK, bold=False, max_height=70 * mm):
    style = ParagraphStyle(
        "brochure",
        fontName="Helvetica-Bold" if bold else "Helvetica",
        fontSize=size,
        leading=leading,
        textColor=color,
        alignment=TA_LEFT,
        spaceAfter=0,
    )
    paragraph = Paragraph(ascii_text(text).replace("&", "&amp;"), style)
    _, height = paragraph.wrap(width, max_height)
    paragraph.drawOn(pdf, x, top_y - height)
    return top_y - height


def header(pdf, page_number):
    pdf.setFillColor(INK)
    pdf.rect(0, PAGE_H - 26 * mm, PAGE_W, 26 * mm, fill=1, stroke=0)
    pdf.setFillColor(white)
    pdf.setFont("Helvetica-Bold", 16)
    pdf.drawString(MARGIN, PAGE_H - 13 * mm, "EV AUTO PRO")
    pdf.setFillColor(HexColor("#D4D4D8"))
    pdf.setFont("Helvetica", 9)
    pdf.drawString(MARGIN, PAGE_H - 19 * mm, "China Vehicle Export Specialist  -  evautopro.com")
    pdf.drawRightString(PAGE_W - MARGIN, PAGE_H - 19 * mm, f"{page_number} / 2")


def footer(pdf, slug):
    height = 38 * mm
    pdf.setFillColor(INK)
    pdf.rect(0, 0, PAGE_W, height, fill=1, stroke=0)
    pdf.setFillColor(white)
    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(MARGIN, 27 * mm, "Get your quote within 24 hours")
    pdf.setFillColor(HexColor("#D4D4D8"))
    pdf.setFont("Helvetica", 9)
    pdf.drawString(MARGIN, 20 * mm, "WhatsApp / Phone: +86 159 6446 7914    Email: cai@evautopro.com")
    pdf.drawString(MARGIN, 14 * mm, f"evautopro.com/cars/{slug}/")
    pdf.drawString(MARGIN, 8 * mm, "Shandong Wencai Import & Export Co., Ltd.")


car_blocks = re.split(r"\n  '([a-z0-9-]+)':\s*\{", CARS_TS)[1:]
cars = list(zip(car_blocks[0::2], car_blocks[1::2]))


def make_pdf(slug, block):
    brand = field(block, "brand")
    model = field(block, "model")
    year = int(num(block, "year") or 2026)
    subtitle = field(block, "subtitle") or ""
    body_type = field(block, "body_type") or "Vehicle"
    fuel = field(block, "fuel_type") or ""
    drive = field(block, "drive") or ""
    seats = int(num(block, "seats") or 5)
    hero = field(block, "hero_image") or ""
    fob_min = int(num(block, "fob_min") or 0)
    fob_max = int(num(block, "fob_max") or 0)
    cif_rows = re.findall(r"\{ country: '([^']*)', min: ([0-9]+), max: ([0-9]+) \}", block)
    specs = [
        ("Power", f"{int(num(block, 'motor_ps'))} PS" if num(block, "motor_ps") else None),
        ("Torque", f"{int(num(block, 'torque_nm'))} Nm" if num(block, "torque_nm") else None),
        ("0-100 km/h", f"{num(block, 'accel')} s" if num(block, "accel") else None),
        ("Top speed", f"{int(num(block, 'top_speed'))} km/h" if num(block, "top_speed") else None),
        ("Battery", f"{num(block, 'battery_kwh')} kWh" if num(block, "battery_kwh") else None),
        ("Range (CLTC)", f"{int(num(block, 'range_cltc'))} km" if num(block, "range_cltc") else None),
        ("Range (WLTP)", f"{int(num(block, 'range_wltp'))} km" if num(block, "range_wltp") else None),
        ("Transmission", field(block, "transmission")),
        ("Dimensions (mm)", field(block, "dimensions")),
        ("Wheelbase", f"{int(num(block, 'wheelbase'))} mm" if num(block, "wheelbase") else None),
        ("Curb weight", f"{int(num(block, 'weight'))} kg" if num(block, "weight") else None),
        ("Tires", field(block, "tires")),
        ("Drive / Seats", f"{drive} / {seats} seats"),
        ("Fuel type", "Gasoline (ICE)" if fuel == "ICE" else fuel),
    ]
    specs = [(key, ascii_text(value)) for key, value in specs if value]
    stock = int(num(block, "stock_units") or 0)
    lead = int(num(block, "lead_time_days") or 0)
    moq = int(num(block, "moq") or 1)
    certs = strlist(block, "certifications")
    shipping = strlist(block, "shipping_methods")
    payment = strlist(block, "payment_terms")
    markets = strlist(block, "supported_markets")
    features = {name: strlist(block, name) for name in ("exterior", "interior", "safety")}
    display_name = vehicle_name(brand, model)

    output = OUT / f"evautopro-{slug}.pdf"
    pdf = canvas.Canvas(str(output), pagesize=A4, pageCompression=1)
    pdf.setTitle(f"{year} {display_name} - EV Auto Pro")
    pdf.setAuthor("EV Auto Pro")

    header(pdf, 1)
    top = PAGE_H - 34 * mm
    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 21)
    pdf.drawString(MARGIN, top, f"{year} {display_name}")
    top -= 7 * mm
    safe_subtitle = re.sub(r"\s+-\s+", " - ", ascii_text(subtitle)).strip(" -")
    subtitle_line = safe_subtitle if body_type.lower() in safe_subtitle.lower() else f"{safe_subtitle} - {body_type}"
    pdf.setFillColor(GREY)
    pdf.setFont("Helvetica", 10)
    pdf.drawString(MARGIN, top, subtitle_line[:110])

    image_top = top - 5 * mm
    image_height = 86 * mm
    image_width = PAGE_W - 2 * MARGIN
    image_path = ROOT / "public" / hero.lstrip("/")
    pdf.setFillColor(LIGHT)
    pdf.rect(MARGIN, image_top - image_height, image_width, image_height, fill=1, stroke=0)
    if image_path.exists():
        with Image.open(image_path) as source_image:
            if source_image.mode in ("RGBA", "LA") or "transparency" in source_image.info:
                rgba = source_image.convert("RGBA")
                image = Image.new("RGB", rgba.size, "white")
                image.paste(rgba, mask=rgba.getchannel("A"))
            else:
                image = source_image.convert("RGB")
            image.thumbnail((1600, 1200), Image.Resampling.LANCZOS)
            width, height = image.size
            image_buffer = BytesIO()
            image.save(image_buffer, format="JPEG", quality=84, optimize=True)
            image_buffer.seek(0)
            scale = min(image_width / width, image_height / height)
            draw_width, draw_height = width * scale, height * scale
            pdf.drawImage(
                ImageReader(image_buffer),
                MARGIN + (image_width - draw_width) / 2,
                image_top - (image_height + draw_height) / 2,
                draw_width,
                draw_height,
                preserveAspectRatio=True,
            )
    else:
        pdf.setFillColor(GREY)
        pdf.setFont("Helvetica", 10)
        pdf.drawCentredString(PAGE_W / 2, image_top - image_height / 2, "Vehicle image available on request")

    price_y = image_top - image_height - 20 * mm
    pdf.setFillColor(PALE_RED)
    pdf.rect(MARGIN, price_y, image_width, 16 * mm, fill=1, stroke=0)
    pdf.setFillColor(BRAND_RED)
    pdf.setFont("Helvetica-Bold", 13)
    pdf.drawString(MARGIN + 4 * mm, price_y + 9.5 * mm, f"US${fob_min:,} - ${fob_max:,} FOB China")
    pdf.setFillColor(GREY)
    pdf.setFont("Helvetica", 8.5)
    pdf.drawRightString(PAGE_W - MARGIN - 4 * mm, price_y + 9.5 * mm, f"MOQ {moq}  -  {stock} in stock  -  {lead}-day lead time")

    spec_top = price_y - 8 * mm
    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(MARGIN, spec_top, "Technical Specifications")
    spec_top -= 6 * mm
    half = (len(specs) + 1) // 2
    col_width = image_width / 2
    row_height = 6.1 * mm
    for column, chunk in enumerate((specs[:half], specs[half:])):
        for row, (label, value) in enumerate(chunk):
            x = MARGIN + column * col_width
            y = spec_top - row * row_height
            if row % 2 == 0:
                pdf.setFillColor(HexColor("#FAFAFA"))
                pdf.rect(x, y - 4.4 * mm, col_width - 2 * mm, 5.6 * mm, fill=1, stroke=0)
            pdf.setFillColor(GREY)
            pdf.setFont("Helvetica", 7.8)
            pdf.drawString(x + 2 * mm, y - 2.5 * mm, label)
            pdf.setFillColor(INK)
            pdf.setFont("Helvetica-Bold", 7.8)
            pdf.drawRightString(x + col_width - 4 * mm, y - 2.5 * mm, value[:34])
    pdf.showPage()

    header(pdf, 2)
    top = PAGE_H - 34 * mm
    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 13)
    pdf.drawString(MARGIN, top, "Export Pricing by Destination (USD, reference)")
    top -= 7 * mm
    rows = [("FOB China (base)", f"${fob_min:,} - ${fob_max:,}")] + [(f"CIF {ascii_text(country)}", f"${int(low):,} - ${int(high):,}") for country, low, high in cif_rows]
    for index, (label, value) in enumerate(rows):
        pdf.setFillColor(LIGHT if index % 2 == 0 else white)
        pdf.rect(MARGIN, top - 5.8 * mm, PAGE_W - 2 * MARGIN, 6.2 * mm, fill=1, stroke=0)
        pdf.setFillColor(BRAND_RED if index == 0 else INK)
        pdf.setFont("Helvetica-Bold" if index == 0 else "Helvetica", 8.5)
        pdf.drawString(MARGIN + 3 * mm, top - 3.8 * mm, label)
        pdf.drawRightString(PAGE_W - MARGIN - 3 * mm, top - 3.8 * mm, value)
        top -= 6.2 * mm
    top -= 3 * mm
    top = draw_paragraph(pdf, "Final quote depends on configuration, quantity and current freight rates. Any port worldwide is available on request.", MARGIN, top, PAGE_W - 2 * MARGIN, size=7.5, leading=9, color=GREY)
    top -= 5 * mm

    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(MARGIN, top, "Standard & Available Equipment")
    top -= 7 * mm
    for title, items in (("Exterior", features["exterior"]), ("Interior & Comfort", features["interior"]), ("Safety & Assistance", features["safety"])):
        pdf.setFillColor(BRAND_RED)
        pdf.setFont("Helvetica-Bold", 8.5)
        pdf.drawString(MARGIN, top, title)
        top -= 4 * mm
        top = draw_paragraph(pdf, " - ".join(items), MARGIN, top, PAGE_W - 2 * MARGIN, size=7.5, leading=9)
        top -= 3 * mm

    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(MARGIN, top, "Export Facts")
    top -= 7 * mm
    facts = [
        ("Certification", " - ".join(certs)),
        ("Shipping", " / ".join(shipping) + " - from major China ports"),
        ("Payment terms", " - ".join(payment)),
        ("Active markets", ", ".join(markets)),
        ("Inspection", "Export PDI with photo and video report before loading"),
        ("Documents", "Commercial Invoice, Packing List, B/L, Certificate of Origin, Export License, CoC"),
    ]
    for label, value in facts:
        pdf.setFillColor(GREY)
        pdf.setFont("Helvetica-Bold", 7.8)
        pdf.drawString(MARGIN, top, label)
        top = draw_paragraph(pdf, value, MARGIN + 34 * mm, top + 1.3 * mm, PAGE_W - 2 * MARGIN - 34 * mm, size=7.5, leading=9)
        top -= 2.6 * mm

    footer(pdf, slug)
    pdf.save()
    return output


for car_slug, car_block in cars:
    path = make_pdf(car_slug, car_block)
    print(f"{path.relative_to(ROOT)}  {path.stat().st_size // 1024} KB")
print(f"Done. Generated {len(cars)} brochures.")
