#!/usr/bin/env python3
"""Gera src/data/lei.json a partir da publicação oficial (texto da Câmara dos Deputados).

Uso: python3 scripts/extrair-lei.py <publicacao-original.txt> src/data/lei.json
Imprime um hash por artigo, usado para comparar com a página do Planalto.
"""
import hashlib, json, re, sys
t = open(sys.argv[1], encoding="utf-8").read()
t = t[re.search(r"Art\. 1º", t).start():]
t = t[: re.search(r"publicação oficial\.", t).end()]
t = re.sub(r"\s+", " ", t).replace(" - ", " – ").replace("( VETADO)", "(VETADO)").replace("apresentando- a", "apresentando-a")
arts = re.split(r"(?:(?<=\s)|^)(?=Art\. \d+(?:º|\.)\s)", t)
lei = []
norm = lambda s: re.sub(r"[^a-zà-ú0-9]", "", s.lower().replace("º", "o"))
for a in filter(str.strip, arts):
    n = int(re.match(r"Art\. (\d+)", a).group(1))
    disp = [d.strip() for d in re.split(r"(?:(?<=[.:;)])|(?<=; ou))\s(?=§ \d+º\s|Parágrafo único\.|[IVX]+ – )", a.strip())]
    lei.append({"artigo": n, "dispositivos": disp})
    print(n, len(disp), hashlib.sha256(norm(a).encode()).hexdigest()[:12])
json.dump(lei, open(sys.argv[2], "w"), ensure_ascii=False, indent=1)
