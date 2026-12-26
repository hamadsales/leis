#!/usr/bin/env python3
"""Extrai as questões e o gabarito de um caderno do NEAF Questões (PDF).

Uso: python3 scripts/extrair-questoes-neaf.py <caderno.pdf> <pasta de destino>
Requer poppler (pdftotext). O texto é mantido como no PDF, inclusive erros de digitação. Só saem
as quebras de linha da diagramação, o "?" solto depois da pontuação (caractere invisível que a
impressão trocou) e as linhas com a identificação da conta de quem imprimiu, que não podem ir para o app.
"""
import json, os, re, subprocess, sys

pdf, destino = sys.argv[1], sys.argv[2]
run = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True).stdout
CONTA = re.compile(r"Cópia de |uso pessoal|@|\baluno NEAF\b")
bruto = [l.rstrip() for l in run("pdftotext", "-layout", pdf, "-").replace("\f", "\n").splitlines() if not CONTA.search(l)]
corte = max(i for i, l in enumerate(bruto) if l.strip() == "Gabarito")
corpo = bruto[:corte]
gabarito = {int(n): l for n, l in re.findall(r"(\d+)\s?([A-E])\b", "\n".join(bruto[corte + 1:]))}

limpa = lambda s: re.sub(r"\s+", " ", re.sub(r"(?<=[.,;:])\?", "", re.sub(r"(?<=\w)-\n\s*(?=[a-zà-ú])", "-", s))).strip()
CAB = re.compile(r"^(\d+)\. (.+?) · (.+?) · (.+?) · (.+?) · (\d{4}) · (Q\d+)$")
ITEM = re.compile(r"^(?:[IVX]+ ?[-–.]|[•-] |\d\. ?[A-ZO]|Está\(ão\))")
inicios = [i for i, l in enumerate(corpo) if CAB.match(l)] + [len(corpo)]
questoes = []
for a, b in zip(inicios, inicios[1:]):
    n, assunto, banca, orgao, cargo, ano, codigo = CAB.match(corpo[a]).groups()
    linhas = corpo[a + 1:b]
    # As alternativas são a última sequência A, B, C, D, E; as continuações vêm recuadas.
    marcas, fim = [], len(linhas)
    for letra in "EDCBA":
        fim = max(i for i in range(fim) if re.match(rf"^\s{{0,2}}{letra} \S", linhas[i]))
        marcas.insert(0, fim)
    paragrafos, atual, antes = [], "", ""
    for l in linhas[:marcas[0]]:
        # Linha que termina bem antes da margem fecha o parágrafo.
        if not l.strip() or ITEM.match(l) or (antes and len(antes) + len(l.split()[0]) < 84 and antes[-1] in ".:;?"):
            if atual: paragrafos.append(limpa(atual))
            atual = ""
        atual += l + "\n"; antes = l
    if atual.strip(): paragrafos.append(limpa(atual))
    alternativas = [{"letra": letra, "texto": limpa("\n".join(linhas[i:j]).strip()[2:])} for letra, i, j in zip("ABCDE", marcas, marcas[1:] + [len(linhas)])]
    questoes.append({"numero": int(n), "tecId": codigo, "banca": banca, "prova": ("" if orgao == banca else f"{orgao} - ") + f"{cargo}/{ano}",
                     "ano": int(ano), "assunto": assunto, "enunciado": [p for p in paragrafos if p], "alternativas": alternativas, "destaques": []})

os.makedirs(destino, exist_ok=True)
json.dump(questoes, open(f"{destino}/questoes.json", "w"), ensure_ascii=False, indent=1)
json.dump({str(k): gabarito[k] for k in sorted(gabarito)}, open(f"{destino}/gabarito.json", "w"), indent=1)

# Conferência contra uma segunda extração, em modo de texto corrido.
sem = lambda s: re.sub(r"[\s?-]+", "", s)
corrido = sem("\n".join(l for l in run("pdftotext", "-raw", pdf, "-").replace("\f", "\n").splitlines() if not CONTA.search(l)))
total = int(re.search(r"(\d+) questões", "\n".join(bruto[:4])).group(1))
erros = []
if [q["numero"] for q in questoes] != list(range(1, total + 1)): erros.append("numeração incompleta")
if sorted(gabarito) != list(range(1, total + 1)): erros.append("gabarito incompleto")
for q in questoes:
    inteiro = q["tecId"] + "".join(q["enunciado"]) + "".join(a["letra"] + a["texto"] for a in q["alternativas"])
    if sem(inteiro) not in corrido: erros.append(f"questão {q['numero']} difere da segunda extração")
vistos = {}
for q in questoes:
    chave = json.dumps([q["enunciado"], q["alternativas"]])
    if chave in vistos: print(f"  questão {q['numero']} repete a {vistos[chave]}")
    vistos.setdefault(chave, q["numero"])
print(f"{len(questoes)} de {total} questões; {'sem erros' if not erros else erros}")
sys.exit(bool(erros))
