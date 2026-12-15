from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).parent
source = (ROOT / "MEMORIA_PROYECTO.md").read_text(encoding="utf-8")
doc = Document()
section = doc.sections[0]
section.page_width = Inches(8.5)
section.page_height = Inches(11)
section.top_margin = section.bottom_margin = Inches(1)
section.left_margin = section.right_margin = Inches(1)

styles = doc.styles
styles["Normal"].font.name = "Times New Roman"
styles["Normal"]._element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman")
styles["Normal"].font.size = Pt(12)
styles["Normal"].paragraph_format.line_spacing = 1.15
styles["Normal"].paragraph_format.space_after = Pt(6)
for name, size in (("Title", 19), ("Heading 1", 15), ("Heading 2", 13)):
    style = styles[name]
    style.font.name = "Times New Roman"
    style._element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman")
    style.font.size = Pt(size)
    style.font.color.rgb = RGBColor(0, 0, 0)
    style.font.bold = True
    style.paragraph_format.keep_with_next = True
for border in styles["Title"].element.xpath("./w:pPr/w:pBdr/w:bottom"):
    border.set(qn("w:val"), "nil")

# Carátula independiente.
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(80)
r = p.add_run("PROYECTO DE DISEÑO INTERACTIVO")
r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(16)
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(45)
r = p.add_run("DISEÑO Y DESARROLLO DE UNA PÁGINA WEB\nPARA LA VENTA DE CELULARES")
r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(20)
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(20)
r = p.add_run("NEXO")
r.bold = True; r.font.name = "Times New Roman"; r.font.size = Pt(28); r.font.color.rgb = RGBColor(0,47,167)
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.LEFT
p.paragraph_format.left_indent = Inches(1.35)
p.paragraph_format.space_before = Pt(90)
p.add_run("Estudiante: ____________________________________\n").bold = True
p.add_run("Docente: ______________________________________\n").bold = True
p.add_run("Curso / paralelo: _______________________________\n").bold = True
p.add_run("Institución: ____________________________________\n").bold = True
p.add_run("Lugar y fecha: Bolivia, 2026").bold = True
doc.add_page_break()

body = source.split("## 1. Introducción", 1)[1]
body = "## 1. Introducción" + body
lines = body.splitlines()
paragraph_buffer = []

def flush():
    if paragraph_buffer:
        text = " ".join(x.strip() for x in paragraph_buffer).strip()
        if text:
            doc.add_paragraph(text)
        paragraph_buffer.clear()

for line in lines:
    stripped = line.strip()
    if not stripped:
        flush(); continue
    if stripped.startswith("## Anexo:"):
        flush(); doc.add_page_break(); doc.add_heading(stripped[3:], level=1)
    elif stripped.startswith("### "):
        flush(); doc.add_heading(stripped[4:], level=2)
    elif stripped.startswith("## "):
        flush(); doc.add_heading(stripped[3:], level=1)
    elif stripped.startswith("- "):
        flush(); doc.add_paragraph(stripped[2:], style="List Bullet")
    else:
        paragraph_buffer.append(stripped.replace("**", "").replace("*", ""))
flush()

# Pie con nombre y numeración de página.
for sec in doc.sections:
    p = sec.footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p.add_run("NEXO, Diseño Interactivo")
    tab = OxmlElement("w:ptab")
    for attr, value in (("alignment", "right"), ("relativeTo", "margin"), ("leader", "none")):
        tab.set(qn("w:" + attr), value)
    p.add_run()._r.append(tab)
    field = OxmlElement("w:fldSimple")
    field.set(qn("w:instr"), "PAGE")
    p._p.append(field)

doc.core_properties.title = "NEXO: diseño web para la venta de celulares"
doc.core_properties.subject = "Examen de Diseño Interactivo"
doc.save(ROOT / "NEXO_Examen_Diseno_Interactivo.docx")
