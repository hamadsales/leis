#!/usr/bin/env python3
"""Extrai o texto em vigor das três normas (PDF da Alesp e do GECON/TJSP) para o lei.json de cada trilha.

Uso: python3 scripts/extrair-normas.py <lc1111.pdf> <res963.pdf> <res850.pdf>
Requer poppler (pdftotext). Ficam só os artigos: saem cabeçalhos, notas de alteração e redações antigas.
Os marcadores são padronizados (“Art. 1º”, “§ 1º”, “Parágrafo único.”, “I –”); o texto depois deles é o do PDF.
Os artigos das Disposições Transitórias da LC 1.111 são numerados a partir de 1001, porque repetem os números 1 a 3.
"""
import json, os, re, subprocess, sys
from collections import OrderedDict

def texto(pdf, modo="-layout"):
    return subprocess.run(["pdftotext", modo, pdf, "-"], check=True, capture_output=True, text=True).stdout.replace("\f", "\n").replace("°", "º")

ART = re.compile(r"^Art(?:igo|\.) ?(\d+)(?:-([A-Z]))?(?:º)?\.?(?: -)? +(.*)")
SUB = [(re.compile(r"^§ ?(\d+)º\.?(?: -)? +(.*)"), lambda m: (f"§ {m[1]}º ", m[2])),
       (re.compile(r"^Parágrafo único(?:\.| -) +(.*)"), lambda m: ("Parágrafo único. ", m[1])),
       (re.compile(r"^([IVX]+) ?- ?(.*)"), lambda m: (f"{m[1]} – ", m[2])),
       (re.compile(r"^([a-e]\)) (.*)"), lambda m: (f"{m[1]} ", m[2]))]
TITULO = re.compile(r"^(CAPÍTULO|SEÇÃO|Disposições Transitórias|D[AEO]S? [A-ZÀ-Ú]{3}|DISPOSIÇÕES|USO INADEQUADO)|^\s{24,}\S")
PAGINA = re.compile(r"Diretoria de Gestão do Conhecimento|GECON - Gestão|TJSP - Tribunal de Justiça do Estado|Relatório de Legislação")
NOTA = re.compile(r"\s*\((?:NR|(?:Redação dada|Acrescido) pela\s+Resolução nº\s+864/2022)\)")

def juntar(partes):
    s = ""
    for p in partes:
        p = p.strip()
        s = s + p if re.search(r"[A-Za-zà-ú]-$", s) and re.match(r"[a-zà-ú]", p) else f"{s} {p}"
    return re.sub(r"\s+", " ", NOTA.sub("", re.sub(r"\s+", " ", s))).strip()

def extrair(linhas, transitorias=False):
    artigos, atual, base, em_nota = OrderedDict(), None, 0, False
    for bruta in linhas:
        l = bruta.strip()
        if not l or PAGINA.search(l): continue
        if em_nota or re.match(r"^(- |\*)", l):  # nota de alteração, que pode ocupar mais de uma linha
            em_nota = not l.endswith(".") and not l.startswith("*"); continue
        if TITULO.match(bruta) and not ART.match(l):
            if "Transitórias" in l and transitorias: base = 1000
            atual = None; continue
        m = ART.match(l)
        if m:
            n = base + int(m[1]) + ((ord(m[2]) - 64) / 10 if m[2] else 0)
            rotulo = f"Art. {m[1]}-{m[2]}. " if m[2] else f"Art. {m[1]}º " if int(m[1]) < 10 else f"Art. {m[1]}. "
            d = artigos.setdefault(n, OrderedDict()); pai = ""; chave = "caput"
            atual = d[chave] = [rotulo, m[3]]; continue
        if not artigos or l.startswith(("REGISTRE-SE", "Registre-se", "Palácio dos Bandeirantes")):
            if artigos: break
            continue
        for re_, f in SUB:
            s = re_.match(l)
            if not s: continue
            rotulo, resto = f(s)
            # Inciso pertence ao parágrafo ou ao caput; alínea, ao inciso ou parágrafo anterior.
            if rotulo[0] in "§P": pai = rotulo; chave = rotulo
            elif rotulo[1] == ")": chave = f"{pai}|{inciso}|{rotulo}"
            else: inciso = rotulo; chave = f"{pai}|{rotulo}"
            atual = artigos[n][chave] = [rotulo, resto]  # a redação repetida mais adiante é a que vale
            break
        else:
            if atual is not None: atual.append(l)
    return artigos

CFG = [("lc1111", True, None, [*range(1, 38), 37.1, 37.2, *range(38, 52), 1001, 1002, 1003]),
       ("res963", False, None, list(range(1, 44))),
       ("res850", False, "Original", list(range(1, 41)))]
falhou = False
for pdf, (pasta, trans, fim, esperado) in zip(sys.argv[1:], CFG):
    linhas = texto(pdf).splitlines()
    if fim: linhas = linhas[:next(i for i, l in enumerate(linhas) if l.strip() == fim)]
    artigos = extrair(linhas, trans)
    if pasta == "lc1111": del artigos[37]["Parágrafo único. "]  # revogado pela LC nº 1.273/2015
    lei = [{"artigo": n, "dispositivos": [a[0] + juntar(a[1:]) for a in d.values()]} for n, d in artigos.items()]
    os.makedirs(f"src/data/{pasta}", exist_ok=True)
    json.dump(lei, open(f"src/data/{pasta}/lei.json", "w"), ensure_ascii=False, indent=1)
    # Conferência contra a extração em texto corrido, sem as linhas de cabeçalho de página.
    sem = lambda s: re.sub(r"[\s-]+", "", s)
    corrido = sem("\n".join(l for l in texto(pdf, "-raw").splitlines() if not re.search(PAGINA.pattern + r"|^TJSP$|Formato - PDF|Página: |\d\d/\d\d/\d{4} - \d\d:\d\d", l)))
    erros = [] if [a["artigo"] for a in lei] == esperado else [f"artigos {[a['artigo'] for a in lei]}"]
    for a in lei:
        for d in a["dispositivos"]:
            corpo = re.sub(r"^(Art\. \d+(º|-[A-Z]\.|\.)|§ \d+º|Parágrafo único\.|[IVX]+ –|[a-e]\)) ", "", d)
            if sem(corpo) not in corrido and not re.search(r"\(NR\)|864", d): erros.append(f"art. {a['artigo']}: {d[:70]}…{d[-40:]}")
    print(pasta, len(lei), "artigos,", sum(len(a["dispositivos"]) for a in lei), "dispositivos;", erros or "sem erros")
    falhou |= bool(erros)
sys.exit(falhou)
