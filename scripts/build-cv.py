#!/usr/bin/env python3
"""Build the English, German or Spanish public PDF CV from its Markdown source."""

from argparse import ArgumentParser
from html import escape
from pathlib import Path
import re

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    BaseDocTemplate, Frame, HRFlowable, Image, KeepTogether,
    PageTemplate, Paragraph, Spacer, Table, TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
CV_LAYOUT = {
    "en": {
        "source": "resume.md",
        "output": "Marco_Rohns_CV.pdf",
        "title": "Marco Rohns — CV",
        "subject": "AI implementation, enterprise customer success and technical delivery",
        "footer": "Marco Rohns · CV · page",
        "sections": ("Summary", "Experience", "Technical architecture & decisions",
                     "Skills", "Certifications & Education", "Languages"),
    },
    "es": {
        "source": "es/cv.md",
        "output": "es/Marco_Rohns_CV_ES.pdf",
        "title": "Marco Rohns | Currículum",
        "subject": "Implantación de IA, gestión de grandes cuentas y coordinación técnica",
        "footer": "Marco Rohns · CV · Página",
        "sections": ("Perfil profesional", "Experiencia profesional", "Arquitectura y decisiones técnicas",
                     "Competencias", "Formación y certificaciones", "Idiomas"),
    },
    "de": {
        "source": "de/lebenslauf.md",
        "output": "de/Marco_Rohns_Lebenslauf.pdf",
        "title": "Marco Rohns – Lebenslauf",
        "subject": "KI-Implementierung, Enterprise Customer Success und technische Umsetzung",
        "footer": "Marco Rohns · Lebenslauf · Seite",
        "sections": ("Profil", "Berufserfahrung", "Technische Architektur und Entscheidungen",
                     "Kenntnisse", "Weiterbildung und Zertifikate", "Sprachen"),
    },
}
INK = colors.HexColor("#051f20")
GREEN = colors.HexColor("#235347")
MUTED = colors.HexColor("#52675e")
RULE = colors.HexColor("#f39763")


def style(name, **options):
    base = dict(fontName="Helvetica", fontSize=8.9, leading=12.6,
                textColor=INK, alignment=TA_LEFT)
    base.update(options)
    return ParagraphStyle(name, **base)


NAME = style("name", fontName="Helvetica-Bold", fontSize=25, leading=28)
TITLE = style("title", fontSize=11.4, leading=15, textColor=GREEN)
META = style("meta", fontSize=8.4, leading=12, textColor=MUTED)
SECTION = style("section", fontName="Helvetica-Bold", fontSize=9,
                leading=12, textColor=GREEN)
ROLE = style("role", fontName="Helvetica-Bold", fontSize=9.6, leading=12.6)
DATE = style("date", fontSize=8.2, leading=11.3, textColor=MUTED)
DETAIL = style("detail", fontSize=8.2, leading=11.3, textColor=MUTED)
BODY = style("body", fontSize=8.9, leading=12.7)
BULLET = style("bullet", fontSize=8.8, leading=11.8, leftIndent=9,
               firstLineIndent=-9, spaceAfter=1.6)


def markup(text):
    text = escape(text)
    text = re.sub(r"\[([^\]]+)\]\((https://[^)]+)\)",
                  r'<a href="\2" color="#235347"><u>\1</u></a>', text)
    return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)


def section(label):
    return [
        Spacer(1, 8), Paragraph(label.upper(), SECTION), Spacer(1, 2),
        HRFlowable(width="100%", thickness=.7, color=RULE, spaceAfter=4),
    ]


def split_sections(lines):
    sections = {}
    current = None
    for line in lines:
        if line.startswith("## "):
            current = line[3:]
            sections[current] = []
        elif current is not None:
            sections[current].append(line)
    return sections


def build(language="en"):
    layout = CV_LAYOUT[language]
    summary, experience, *other_sections = layout["sections"]
    languages = other_sections[-1]
    output = ROOT / layout["output"]
    lines = (ROOT / layout["source"]).read_text(encoding="utf-8").splitlines()
    sections = split_sections(lines)
    doc = BaseDocTemplate(
        str(output), pagesize=A4, leftMargin=17 * mm, rightMargin=17 * mm,
        topMargin=12 * mm, bottomMargin=12 * mm,
        title=layout["title"], author="Marco Rohns",
        subject=layout["subject"],
        keywords="AI, RAG, customer success, enterprise adoption, Kotlin, Supabase",
    )
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height,
                  leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)

    def footer(canvas, current_doc):
        canvas.saveState()
        canvas.setFont("Helvetica", 7.4)
        canvas.setFillColor(MUTED)
        canvas.drawRightString(A4[0] - 17 * mm, 9 * mm,
                               f"{layout['footer']} {current_doc.page}")
        canvas.restoreState()

    doc.addPageTemplates(PageTemplate(id="main", frames=[frame], onPage=footer))
    intro = [line for line in lines[:lines.index(f"## {summary}")] if line.strip()]
    title = intro[1].strip("*")
    left = [Paragraph(escape(intro[0][2:]), NAME), Spacer(1, 2),
            Paragraph(escape(title), TITLE), Spacer(1, 5)]
    left.extend(Paragraph(markup(line), META) for line in intro[2:])
    photo = Image(str(ROOT / "photo.jpg"), width=25 * mm, height=25 * mm)
    header = Table([[left, photo]], colWidths=[doc.width - 28 * mm, 28 * mm])
    header.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("ALIGN", (1, 0), (1, 0), "RIGHT"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    story = [header]

    story += section(summary)
    story.append(Paragraph(markup(" ".join(x for x in sections[summary] if x.strip())), BODY))

    story += section(experience)
    jobs = []
    for line in sections[experience]:
        if line.startswith("### "):
            jobs.append({"role": line[4:], "date": "", "detail": "", "bullets": []})
        elif jobs and line.startswith("- "):
            jobs[-1]["bullets"].append(line[2:])
        elif jobs and line.strip() and not jobs[-1]["date"]:
            jobs[-1]["date"] = line
        elif jobs and line.strip():
            jobs[-1]["detail"] = line
    for job in jobs:
        block = [Paragraph(markup(job["role"]), ROLE),
                 Paragraph(escape(job["date"]), DATE)]
        if job["detail"]:
            block.append(Paragraph(escape(job["detail"]), DETAIL))
        block.append(Spacer(1, 2))
        block.extend(Paragraph("–&nbsp;&nbsp;" + markup(item), BULLET)
                     for item in job["bullets"])
        block.append(Spacer(1, 5))
        if len(job["bullets"]) <= 3:
            story.append(KeepTogether(block))
        else:
            first_bullet = 4 if job["detail"] else 3
            story.append(KeepTogether(block[:first_bullet + 1]))
            story.extend(block[first_bullet + 1:])

    for key in other_sections:
        items = [line[2:] if line.startswith("- ") else line
                 for line in sections[key] if line.strip()]
        paras = [Paragraph(("–&nbsp;&nbsp;" if key != languages else "") + markup(item),
                           BULLET if key != languages else BODY) for item in items]
        if paras:
            story.append(KeepTogether(section(key) + paras[:1]))
            story.extend(paras[1:])

    doc.build(story)
    print(f"wrote {output}")


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--lang", choices=CV_LAYOUT, default="en")
    build(parser.parse_args().lang)
