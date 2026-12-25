#!/usr/bin/env python3
"""Extrai as questões e o gabarito de um caderno do TEC Concursos (PDF).

Uso: python3 scripts/extrair-questoes.py <caderno.pdf> <pasta de destino>
Requer poppler (pdftotext e pdftohtml). O texto é mantido como está no PDF,
inclusive erros de digitação; só as quebras de linha da diagramação são desfeitas.
"""
import html, json, re, subprocess, sys, unicodedata

pdf, destino = sys.argv[1], sys.argv[2]
run = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True).stdout
layout = run("pdftotext", "-layout", pdf, "-").replace("\f", "\n")
corpo, gab = re.split(r"^\s*Gabarito\s*$", layout, maxsplit=1, flags=re.M)

gabarito = {int(n): l for n, l in re.findall(r"(\d+)\)\s*([A-E])\b", gab)}
anuladas = [int(n) for n in re.findall(r"(\d+)\)\s*Anulada", gab)]  # ficam no banco, sem resposta

blocos = re.split(r"^\s*www\.tecconcursos\.com\.br/questoes/(\d+)\s*$", corpo, flags=re.M)[1:]
# Hífen no fim da linha pertence à palavra ("salários-/mínimos"): junta sem espaço.
limpa = lambda s: re.sub(r"\s+", " ", re.sub(r"(?<=\w)-[ \t]*\n\s*(?=\w)", "-", s)).strip()
# Vão largo no meio da linha do enunciado é lacuna sublinhada no original.
lacunas = lambda s: re.sub(r"(?<=\S) {6,}(?=\S)", lambda m: " ______ ", s)
arruma = lambda s: re.sub(r"“ ______", "“______", re.sub(r"______ (?=[,.])", "______", s))
questoes = []
for tec_id, bloco in zip(blocos[::2], blocos[1::2]):
    m = re.search(r"^(\d+)\) ", bloco, flags=re.M)
    cab = [limpa(x) for x in bloco[: m.start()].splitlines() if x.strip()]
    resto = bloco[m.end():]
    partes = re.split(r"^\s+([a-e])\)\s", resto, flags=re.M)
    paragrafos = [arruma(limpa(lacunas(p))) for p in re.split(r"\n\s*\n", partes[0]) if p.strip()]
    banca, cargo = cab[0].split(" - ", 1)
    questoes.append({
        "numero": int(m.group(1)), "tecId": tec_id, "banca": banca, "prova": cargo,
        "ano": int(cargo.rsplit("/", 1)[1]), "assunto": " ".join(cab[1:]), "enunciado": paragrafos,
        "alternativas": [{"letra": l.upper(), "texto": limpa(t)} for l, t in zip(partes[1::2], partes[2::2])],
        "destaques": [],
    })

# Negritos e itálicos do original, associados à questão corrente em ordem de leitura.
por_num, atual = {q["numero"]: q for q in questoes}, None
xml = run("pdftohtml", "-xml", "-i", "-stdout", pdf)
for pagina in xml.split("<page ")[1:]:
    itens = re.findall(r'<text top="(\d+)" left="(\d+)"[^>]*>(.*?)</text>', pagina)
    for top, left, txt in sorted(itens, key=lambda t: (round(int(t[0]) / 1), int(t[1]))):
        estilo = re.fullmatch(r"<([bi])>(.*)</\1>", txt)
        if not estilo:
            continue
        s = limpa(html.unescape(estilo.group(2)))
        if re.fullmatch(r"\d+\)", s):
            atual = por_num[int(s[:-1])]
        elif s and atual:
            atual["destaques"].append({"texto": s, "estilo": estilo.group(1)})

# Alguns PDFs quebram o itálico em pedaços a cada letra acentuada: remonta o trecho contínuo.
for q in questoes:
    pedacos = {d["texto"] for d in q["destaques"] if d["estilo"] == "i"}
    if not any(len(p) <= 2 and not p.isascii() for p in pedacos): continue
    pedacos = sorted({unicodedata.normalize("NFKC", p) for p in pedacos}, key=len, reverse=True)
    trechos = []
    for p in q["enunciado"]:
        i = 0
        while i < len(p):
            f = i
            while True:
                j = f + (p[f:f + 1] == " ")
                c = next((x for x in pedacos if p.startswith(x, f) or (len(x) > 1 and p.startswith(x, j))), None)
                if not c: break
                f = (f if p.startswith(c, f) else j) + len(c)
            if f - i > 20: trechos.append(p[i:f].strip())
            i = max(f, i + 1)
    q["destaques"] = [d for d in q["destaques"] if d["estilo"] != "i"] + [{"texto": t, "estilo": "i"} for t in trechos]

json.dump(questoes, open(f"{destino}/questoes.json", "w"), ensure_ascii=False, indent=1)
json.dump({str(k): gabarito[k] for k in sorted(gabarito)}, open(f"{destino}/gabarito.json", "w"), indent=1)

# Conferência contra uma segunda extração, em modo de texto corrido.
erros = []
total = len(re.findall(r"tecconcursos\.com\.br/questoes/", corpo))
if [q["numero"] for q in questoes] != list(range(1, total + 1)): erros.append("numeração incompleta")
if sorted([*gabarito, *anuladas]) != list(range(1, total + 1)): erros.append("gabarito incompleto")
sem = lambda s: re.sub(r"[\s_-]+", "", s)  # ignora hífens (o modo corrido desfaz a hifenização) e lacunas
corrido = run("pdftotext", pdf, "-").replace("\f", "")
bruto = sem(corrido)
for q in questoes:
    letras = "".join(a["letra"] for a in q["alternativas"])
    if letras not in ("ABCDE", "ABCD"): erros.append(f"Q{q['numero']}: alternativas {letras}")
    if q["numero"] not in anuladas and gabarito[q["numero"]] not in letras: erros.append(f"Q{q['numero']}: gabarito fora das alternativas")
    inteiro = f"{q['numero']})" + "".join(q["enunciado"]) + "".join(f"{a['letra'].lower()}){a['texto']}" for a in q["alternativas"])
    if "______" in inteiro:
        # O modo corrido embaralha a ordem das linhas com lacuna: confere as palavras do enunciado e, em ordem, as alternativas.
        trecho = re.search(rf"^{q['numero']}\)(.*?)^a\)", corrido, flags=re.M | re.S).group(1)
        palavras = lambda t: sorted(re.findall(r"\w+", t.replace("_", " ")))
        alternativas = sem(inteiro[len(f"{q['numero']})" + "".join(q["enunciado"])):])
        igual = palavras(trecho) == palavras(" ".join(q["enunciado"])) and alternativas in bruto
    else:
        igual = sem(inteiro) in bruto
    if not igual: erros.append(f"Q{q['numero']}: texto difere da segunda extração")
    corpo_q = " ".join(q["enunciado"] + [a["texto"] for a in q["alternativas"]])
    for d in q["destaques"]:
        if d["texto"] not in corpo_q: erros.append(f"Q{q['numero']}: destaque ausente {d['texto']!r}")
print(len(questoes), "questões;", len(gabarito), "respostas; anuladas:", anuladas, ";", "com 4 alternativas:", [q["numero"] for q in questoes if len(q["alternativas"]) == 4], "; bancas:", {q["banca"] for q in questoes})
print("ERROS:", erros or "nenhum"); sys.exit(bool(erros))
