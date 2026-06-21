from fpdf import FPDF

def test():
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Helvetica", "B", 14)
    pdf.cell(0, 10, "Heading", ln=1)
    
    pdf.set_font("Helvetica", "", 11)
    
    pdf.set_x(pdf.l_margin)
    pdf.multi_cell(0, 6, "Q: What needs to be reviewed?".strip())
    pdf.set_x(pdf.l_margin)
    pdf.multi_cell(0, 6, "A: ".strip())
    
    pdf.output("test2.pdf")

if __name__ == "__main__":
    test()
