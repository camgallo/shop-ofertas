# Notas de extracao de PDF

## Encoding no Windows

Escrever a saida no console quebra com `UnicodeEncodeError: 'charmap' codec can't
encode character '\ufb01'` porque o console usa cp1252. Por isso o script sempre
grava em arquivo com `encoding="utf-8"`.

## Comportamento por extrator

| Extrator | Vantagens | Limitacoes |
| --- | --- | --- |
| PyMuPDF (`fitz`) | Rapido, boa ordem de leitura | Precisa `pip install pymupdf` |
| pdfminer.six | Ja vem em muitos ambientes, so texto | Lento; emite avisos de fonte no stderr |
| pypdf | Leve, sem dependencias nativas | Pode perder layout em PDFs complexos |

## Avisos comuns

- `Could not get FontBBox from font descriptor because None cannot be parsed as 4
  floats`: aviso do pdfminer sobre fontes mal formadas. Nao impede a extracao.
- Texto vazio com PDF grande: provavel PDF escaneado (imagem). Exige OCR
  (`tesseract` + `pytesseract`), que esta fora do escopo desta skill.

## PDFs com texto em colunas

A extracao linear pode intercalar colunas e tabelas. Ao ler especificacoes com
tabelas de banco de dados, procure pelos nomes das colunas com busca por termo em
vez de confiar na leitura sequencial.
