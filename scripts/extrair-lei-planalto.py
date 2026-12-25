#!/usr/bin/env python3
"""Gera o lei.json de um intervalo de artigos a partir da página compilada do Planalto,
e confere cada artigo com a norma atualizada da Câmara dos Deputados.

Uso: python3 scripts/extrair-lei-planalto.py <planalto.htm> <camara.htm> <primeiro> <último> <destino.json>
Redações revogadas vêm riscadas na página do Planalto e são descartadas.
Artigo com letra vira casa decimal: 90-A → 90.1.
"""
import html, json, re, sys

planalto, camara, primeiro, ultimo, destino = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]

def ler(caminho):
    b = open(caminho, "rb").read()
    try: t = b.decode("utf-8")
    except UnicodeDecodeError: t = b.decode("cp1252", errors="replace")
    t = re.sub(r"(?is)<(script|style)\b.*?</\1>", "", t)
    t = re.sub(r"(?is)<(strike|s|del)\b[^>]*>.*?</\1>", "", t)
    t = re.sub(r"(?is)</?(p|br|div|h\d|li|tr)\b[^>]*>", " ", t)
    t = html.unescape(re.sub(r"(?s)<[^>]+>", "", t)).replace("\xad", "")
    t = re.sub(r"\s+", " ", t)
    nota = r"(?:[“\"]?(?:Caput|Parágrafo|Artigo|Inciso)[^()]*|Redação|Incluíd|Vide|Vigência|Artigo incluído|Expressão)"
    t = re.sub(rf"\s*\({nota}[^()]*(?:\([^()]*\)[^()]*)*\)\)?", "", t)
    t = re.sub(r"(§ ?\d+)\s?(?:o|°|º)(?=[\s-])", r"\1º", t).replace("§1", "§ 1")
    t = re.sub(r"(Art\. ?\d+)(?=-?[A-Z]?\.)", r"\1", t)
    return re.sub(r"((?:^|[\s;:.]))([IVX]+) ?[-–] ?", r"\1\2 – ", t)

def artigos(t):
    achados = {}
    partes = re.split(r"(?=Art\. \d+(?:-[A-Z])?\. )", t)
    for p in partes:
        m = re.match(r"Art\. (\d+)(-[A-Z])?\. ", p)
        if not m or not primeiro <= int(m[1]) <= ultimo: continue
        n = int(m[1]) if not m[2] else int(m[1]) + (ord(m[2][1]) - 64) / 10
        p = re.split(r"\s(?=(?:Seção|Capítulo|CAPÍTULO|SEÇÃO) [IVX]+\b)", p)[0]
        achados.setdefault(n, p.strip())
    return achados

marca = r"(?<=[.:;)])\s(?=§ \d+º(?:-[A-Z]\.)?\s|Parágrafo único\. |[IVX]+ – )"
a, b = artigos(ler(planalto)), artigos(ler(camara))
norma = lambda s: re.sub(r"[^a-zà-ú0-9]", "", s.lower().replace("º", "o").replace("ü", "u"))
lei, diferencas = [], []
for n in sorted(a):
    lei.append({"artigo": n, "dispositivos": [d.strip() for d in re.split(marca, a[n])]})
    if norma(a[n]) != norma(b.get(n, "")): diferencas.append(n)
json.dump(lei, open(destino, "w"), ensure_ascii=False, indent=1)
print(len(lei), "artigos;", sum(len(x["dispositivos"]) for x in lei), "dispositivos; diferentes na Câmara:", diferencas or "nenhum")
for n in diferencas:
    x, y = a[n], b.get(n, "")
    i = next((i for i, (p, q) in enumerate(zip(x, y)) if p != q), 0)
    print(f"  {n}\n   P: …{x[max(0, i-40):i+160]}\n   C: …{y[max(0, i-40):i+160]}")
