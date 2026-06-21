from fpdf import FPDF

def _safe_str(text: str) -> str:
    if not text:
        return ""
    return text.encode('latin-1', 'replace').decode('latin-1')

def test():
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Helvetica", "B", 14)
    pdf.cell(0, 10, "Heading", ln=1)
    x = pdf.get_x()
    y = pdf.get_y()
    pdf.set_draw_color(124, 92, 252)
    pdf.set_line_width(0.5)
    pdf.line(x, y-1, x+20, y-1)
    pdf.ln(2)
    
    pdf.set_font("Helvetica", "", 11)
    
    # test empty string
    pdf.multi_cell(0, 6, _safe_str(""))
    
    # test long string
    pdf.multi_cell(0, 6, _safe_str("A" * 500))
    
    pdf.output("test.pdf")

if __name__ == "__main__":
    test()
