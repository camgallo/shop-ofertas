---
name: PDF Extractor
description: Use when a task needs text from a PDF file (specs, schemas, docs, reports). Extracts PDF text to UTF-8 with a portable Python script, handles encoding pitfalls on Windows, and falls back across extractors.
---

# PDF Extractor

Extrai o texto de um PDF para um arquivo UTF-8, para que o agente possa ler o
conteudo com a ferramenta de leitura normal.

## Quando usar

- O usuario pede para ler uma especificacao, schema ou documento que esta em PDF.
- A leitura direta do PDF falha (o modelo nao aceita PDF como entrada).
- E preciso buscar trechos especificos (queries SQL, tabelas, colunas) dentro de um PDF.

## Fluxo

1. Rode o script, gravando a saida em um arquivo UTF-8:

   ```sh
   python scripts/extract_pdf.py "caminho/arquivo.pdf" "C:/Temp/arquivo.txt"
   ```

   Sem o segundo argumento, o script grava ao lado do PDF com sufixo `.txt`.

2. Leia o arquivo gerado com a ferramenta de leitura de arquivos (nao leia o PDF direto).

3. Procure no texto extraido (busca por regex/termo) em vez de reler o arquivo inteiro
   quando o documento for grande.

4. Avisos no stderr como `Could not get FontBBox from font descriptor` sao ruido do
   pdfminer e podem ser ignorados se o arquivo de saida tiver conteudo.

## Regras

- Nunca escreva a saida direto no console: no Windows o console usa cp1252 e quebra com
  caracteres como `ﬁ`, `–`, acentos. Sempre grave em arquivo com `encoding="utf-8"`.
- Nao invente conteudo se a extracao vier vazia: PDFs com texto em imagem (scan) precisam
  de OCR e o script nao faz OCR. Avise o usuario.
- Nao instale dependencias sem necessidade: o script tenta os extratores ja disponiveis
  (PyMuPDF, pdfminer.six, pypdf) nessa ordem.
- Se nenhum extrator estiver instalado, rode `pip install pdfminer.six` (mais leve) ou
  `pip install pymupdf` (mais rapido).

## Arquivos de apoio

- `scripts/extract_pdf.py`: extrator portatil (Python 3), com fallback entre bibliotecas.
- `references/notes.md`: armadilhas de encoding e comportamento por extrator.

## Portabilidade

Esta skill e autocontida: copiar a pasta `pdf-extractor/` para
`.opencode/skills/` (projeto) ou `~/.config/opencode/skills/` (global) basta para
funcionar em outro ambiente. Nao depende de caminhos deste repositorio.
