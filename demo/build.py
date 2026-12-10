#!/usr/bin/env python3
"""Gera a versão de DEMONSTRAÇÃO do site, para mostrar ao cliente antes da venda.

Uso:  python3 demo/build.py [pasta-de-saída]     (padrão: dist-demo/)

O que muda em relação ao site oficial:
- faixa fixa "Demonstração" e marca-d'água diagonal;
- nenhum link abre o WhatsApp: o pedido mostra uma prévia da mensagem;
- título "Demonstração" e bloqueio de indexação em buscadores.
O site oficial (index.html na raiz) não é alterado.
"""
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / "dist-demo"


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    shutil.copytree(ROOT / "assets", OUT / "assets")
    (OUT / "demo").mkdir()
    for name in ("demo.css", "demo.js"):
        shutil.copy2(ROOT / "demo" / name, OUT / "demo" / name)

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    swaps = [
        ("<title>Via Filadélfia — Restaurante &amp; Pizzaria</title>",
         "<title>Via Filadélfia — Demonstração</title>\n  <meta name=\"robots\" content=\"noindex, nofollow\">"),
        ('<link rel="stylesheet" href="assets/css/style.css">',
         '<link rel="stylesheet" href="assets/css/style.css">\n  <link rel="stylesheet" href="demo/demo.css">'),
        ('<script src="assets/js/app.js" defer></script>',
         '<script src="assets/js/app.js" defer></script>\n  <script src="demo/demo.js" defer></script>'),
    ]
    for old, new in swaps:
        if html.count(old) != 1:
            sys.exit(f"Trecho não encontrado em index.html: {old}")
        html = html.replace(old, new)
    (OUT / "index.html").write_text(html, encoding="utf-8")
    print(f"Demonstração gerada em {OUT}")


if __name__ == "__main__":
    main()
