#!/usr/bin/env python3
"""Extrai texto de um PDF para um arquivo UTF-8.

Uso:
    python extract_pdf.py <arquivo.pdf> [saida.txt]

Tenta, em ordem: PyMuPDF (fitz), pdfminer.six, pypdf.
Funciona em Python 3.6+; nao depende de caminhos do projeto.
"""

import io
import os
import sys


def _extract_with_pymupdf(path):
    import fitz  # PyMuPDF

    doc = fitz.open(path)
    parts = []
    for page in doc:
        parts.append(page.get_text())
    doc.close()
    return "\n".join(parts)


def _extract_with_pdfminer(path):
    from pdfminer.high_level import extract_text

    return extract_text(path)


def _extract_with_pypdf(path):
    from pypdf import PdfReader

    reader = PdfReader(path)
    parts = []
    for page in reader.pages:
        parts.append(page.extract_text() or "")
    return "\n".join(parts)


EXTRACTORS = (
    ("pymupdf", _extract_with_pymupdf),
    ("pdfminer.six", _extract_with_pdfminer),
    ("pypdf", _extract_with_pypdf),
)


def extract(path):
    errors = []
    for name, fn in EXTRACTORS:
        try:
            return fn(path), name
        except ImportError:
            continue
        except Exception as exc:  # extrator presente, mas falhou neste arquivo
            errors.append("%s: %s" % (name, exc))
    if errors:
        raise SystemExit("Nenhum extrator conseguiu ler o PDF:\n  " + "\n  ".join(errors))
    raise SystemExit(
        "Nenhum extrator de PDF disponivel. Instale um deles:\n"
        "  pip install pdfminer.six   (leve)\n"
        "  pip install pymupdf        (mais rapido)"
    )


def main(argv):
    if len(argv) < 2:
        raise SystemExit("Uso: python extract_pdf.py <arquivo.pdf> [saida.txt]")

    src = argv[1]
    if not os.path.isfile(src):
        raise SystemExit("Arquivo nao encontrado: %s" % src)

    if len(argv) >= 3:
        dst = argv[2]
    else:
        dst = os.path.splitext(src)[0] + ".txt"

    text, engine = extract(src)

    out_dir = os.path.dirname(os.path.abspath(dst))
    if out_dir and not os.path.isdir(out_dir):
        os.makedirs(out_dir)

    with io.open(dst, "w", encoding="utf-8") as fh:
        fh.write("===== FILE: %s =====\n" % src)
        fh.write(text)

    print("engine=%s chars=%d out=%s" % (engine, len(text), dst))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
