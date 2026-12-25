#!/usr/bin/env python3
"""Extrai as 68 questões e o gabarito do caderno do TEC Concursos (PDF).

Uso: python3 scripts/extrair-questoes.py <caderno.pdf> src/data
Requer poppler (pdftotext e pdftohtml). O texto é mantido como está no PDF,
inclusive erros de digitação; só as quebras de linha da diagramação são desfeitas.
"""
import html, json, re, subprocess, sys

pdf, destino = sys.argv[1], sys.argv[2]
run = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True).stdout
layout = run("pdftotext", "-layout", pdf, "-").replace("\f", "\n")
corpo, gab = re.split(r"^\s*Gabarito\s*$", layout, maxsplit=1, flags=re.M)

gabarito = {int(n): l for n, l in re.findall(r"(\d+)\)\s*([A-E])", gab)}

blocos = re.split(r"^\s*www\.tecconcursos\.com\.br/questoes/(\d+)\s*$", corpo, flags=re.M)[1:]
# Hífen no fim da linha pertence à palavra ("salários-/mínimos"): junta sem espaço.
limpa = lambda s: re.sub(r"\s+", " ", re.sub(r"(?<=\w)-[ \t]*\n\s*(?=\w)", "-", s)).strip()
questoes = []
for tec_id, bloco in zip(blocos[::2], blocos[1::2]):
    m = re.search(r"^(\d+)\) ", bloco, flags=re.M)
    cab = [limpa(x) for x in bloco[: m.start()].splitlines() if x.strip()]
    resto = bloco[m.end():]
    partes = re.split(r"^\s+([a-e])\)\s", resto, flags=re.M)
    paragrafos = [limpa(p) for p in re.split(r"\n\s*\n", partes[0]) if p.strip()]
    banca, cargo = cab[0].split(" - ", 1)
    questoes.append({
        "numero": int(m.group(1)), "tecId": tec_id, "banca": banca, "prova": cargo,
        "ano": int(cargo.rsplit("/", 1)[1]), "assunto": cab[1], "enunciado": paragrafos,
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

json.dump(questoes, open(f"{destino}/questoes.json", "w"), ensure_ascii=False, indent=1)
json.dump({str(k): gabarito[k] for k in sorted(gabarito)}, open(f"{destino}/gabarito.json", "w"), indent=1)

# Conferência contra uma segunda extração, em modo de texto corrido.
erros = []
if [q["numero"] for q in questoes] != list(range(1, 69)): erros.append("numeração incompleta")
if sorted(gabarito) != list(range(1, 69)): erros.append("gabarito incompleto")
sem = lambda s: re.sub(r"[\s-]+", "", s)  # ignora hífens: o modo corrido desfaz a hifenização
bruto = sem(run("pdftotext", pdf, "-").replace("\f", ""))
for q in questoes:
    letras = "".join(a["letra"] for a in q["alternativas"])
    if letras not in ("ABCDE", "ABCD"): erros.append(f"Q{q['numero']}: alternativas {letras}")
    if gabarito[q["numero"]] not in letras: erros.append(f"Q{q['numero']}: gabarito fora das alternativas")
    inteiro = f"{q['numero']})" + "".join(q["enunciado"]) + "".join(f"{a['letra'].lower()}){a['texto']}" for a in q["alternativas"])
    if sem(inteiro) not in bruto: erros.append(f"Q{q['numero']}: texto difere da segunda extração")
    corpo_q = " ".join(q["enunciado"] + [a["texto"] for a in q["alternativas"]])
    for d in q["destaques"]:
        if d["texto"] not in corpo_q: erros.append(f"Q{q['numero']}: destaque ausente {d['texto']!r}")
print(len(questoes), "questões;", len(gabarito), "respostas;", "com 4 alternativas:", [q["numero"] for q in questoes if len(q["alternativas"]) == 4], "; bancas:", {q["banca"] for q in questoes})
print("ERROS:", erros or "nenhum"); sys.exit(bool(erros))
