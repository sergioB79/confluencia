#!/usr/bin/env python3
"""
Confluência Forex Site Builder
Generates static HTML article pages from markdown files.
"""

import os
import sys
import markdown
from datetime import datetime
from pathlib import Path

# ============================================================================
# CONFIG
# ============================================================================
BASE_URL = "https://confluencia.trading"
AUTHOR = "Sérgio L. Batalha"
ARTICLES_DIR = "../artigos_finais"
OUTPUT_DIR = "artigos"
TEMPLATE_FILE = "article-template.html"

# Month translation for Portuguese
MONTH_NAMES_PT = {
    1: "Janeiro", 2: "Fevereiro", 3: "Março", 4: "Abril",
    5: "Maio", 6: "Junho", 7: "Julho", 8: "Agosto",
    9: "Setembro", 10: "Outubro", 11: "Novembro", 12: "Dezembro"
}

# Article slug to markdown filename mapping
ARTICLE_MAP = {
    "motor-que-ninguem-ve": "motor_que_ninguem_ve.md",
    "nem-fogo-nem-gelo": "nem_fogo_nem_gelo.md",
    "declaracao-universal-trader": "declaracao_universal_trader.md",
    "mandamentos-forex": "mandamentos_forex.md",
    "guia-indicadores": "guia_indicadores.md",
    "medias-e-sources-indicadores": "medias_e_sources_indicadores.md",
    "velas-essenciais-12-padroes": "velas_essenciais_12_padroes.md",
    "padroes-multivela-essenciais": "padroes_multivela_essenciais.md",
    "mapa-do-grafico": "o_mapa_do_grafico_o_que_marcar_quando_e_porque.md",
    "design-thinking-analise-tecnica": "design_thinking_analise_tecnica.md",
    "fases-mercado": "fases_mercado_acumulacao_absorcao_impulso_distribuicao.md",
    "risk-on-off": "risk_on_off_playbook_glossario.md",
    "guia-timeframes-ativos": "guia_tf_por_ativos_multiTF.md",
    "eurusd-manual": "eurusd_manual.md",
    "ger40-manual": "ger40_manual.md",
    "asset-playbooks": "asset_playbooks_scalp_intraday_swing.md",
    "template-eurusd-4h1d": "template_01_EURUSD_4H1D.md",
    "template-eurusd-1h4h": "template_02_EURUSD_1H4H.md",
    "template-eurusd-5m15m": "template_03_EURUSD_5M15M.md",
    "template-ger40-1d4h": "GER40_T04_Template.md",
    "template-ger40-1h30m": "GER40_T05_Template.md",
    "template-ger40-15m5m": "GER40_T06_Template.md",
    "12-estrategias-forex": "12_estrategias_forex.md",
    "volume-catalyst": "volume_catalyst_playbook.md",
    "account-management": "account_management_physical_mental_playbook.md",
    "fatores-externos-performance": "fatores_externos_performance_trader.md",
    "5s-trading": "5s_trading.md",
    "broker-sync": "broker_sync_porque_onde_quando_importa.md",
    "manual-noticias-trading": "manual_noticias_trading.md",
    "leis-regras-trader-pt": "leis_regras_trader_PT.md",
    "normas-iso-trading": "normas_iso_trading.md",
    "trading-journal-sistema": "trading_journal_sistema.md",
    "arsenal-trader": "arsenal_do_trader_ferramentas_extensivas.md",
    "glossario-extensivo": "glossario_extensivo.md",
    "taxonomia-forex": "taxonomia_forex_capes.md",
    "bctf-curriculo": "bctf_curriculo_trading.md",
    "gftq-qualificacoes": "gftq_qualificacoes_trading.md",
    "tabela-periodica-forex": "forex_tabela_periodica.md",
}

# ============================================================================
# UTILITIES
# ============================================================================

def get_today_date_pt():
    """Return today's date in Portuguese format (e.g., 'Abril 2026')"""
    now = datetime.now()
    month = MONTH_NAMES_PT[now.month]
    year = now.year
    return f"{month} {year}"

def extract_title(markdown_content):
    """Extract title from markdown (first H1 heading)"""
    lines = markdown_content.split('\n')
    for line in lines:
        if line.startswith('# '):
            return line[2:].strip()
    return "Untitled"

def extract_excerpt(markdown_content, length=160):
    """Extract first paragraph as excerpt"""
    lines = markdown_content.split('\n')
    text = []
    for line in lines:
        if line.startswith('#'):
            continue
        if line.strip():
            text.append(line.strip())
        if len(' '.join(text)) >= length:
            break
    excerpt = ' '.join(text)[:length].rsplit(' ', 1)[0] + '...'
    return excerpt

def extract_references(markdown_content):
    """Extract references section if it exists"""
    sections = markdown_content.split('\n## Referências\n')
    if len(sections) == 2:
        return sections[1].strip(), sections[0]
    sections = markdown_content.split('\n## References\n')
    if len(sections) == 2:
        return sections[1].strip(), sections[0]
    return None, markdown_content

def calculate_read_time(text):
    """Calculate reading time in minutes (assume 200 words/minute)"""
    words = len(text.split())
    minutes = max(1, round(words / 200))
    return minutes

def markdown_to_html(markdown_content):
    """Convert markdown to HTML using python-markdown"""
    return markdown.markdown(
        markdown_content,
        extensions=['tables', 'fenced_code', 'nl2br', 'attr_list']
    )

def replace_template_vars(template, variables):
    """Replace template variables with simple string replacement"""
    result = template
    for key, value in variables.items():
        result = result.replace("{{ " + key + " }}", str(value))
    return result

# ============================================================================
# MAIN BUILD LOGIC
# ============================================================================

def build_articles():
    """Build all article HTML pages"""

    # Check if template exists
    if not os.path.exists(TEMPLATE_FILE):
        print(f"✗ Template not found: {TEMPLATE_FILE}")
        return False

    # Read template
    with open(TEMPLATE_FILE, 'r', encoding='utf-8') as f:
        template = f.read()

    # Create output directory if it doesn't exist
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    build_data = []  # For articles-data.js
    success_count = 0
    error_count = 0
    pub_date = get_today_date_pt()

    print("\n" + "="*70)
    print("Confluência Forex Site Builder")
    print("="*70 + "\n")

    for slug, filename in ARTICLE_MAP.items():
        md_path = os.path.join(ARTICLES_DIR, filename)
        html_path = os.path.join(OUTPUT_DIR, f"{slug}.html")

        # Check if markdown file exists
        if not os.path.exists(md_path):
            print(f"✗ {slug} — file not found: {filename}")
            error_count += 1
            continue

        try:
            # Read markdown content
            with open(md_path, 'r', encoding='utf-8') as f:
                md_content = f.read()

            # Extract title, excerpt, and references
            title = extract_title(md_content)
            excerpt = extract_excerpt(md_content)
            references, content_without_refs = extract_references(md_content)

            # Calculate read time based on actual word count
            read_time = calculate_read_time(content_without_refs)

            # Convert markdown (without references) to HTML
            content_html = markdown_to_html(content_without_refs)

            # Convert references to HTML if they exist
            references_html = ""
            if references:
                references_html = markdown_to_html(references)

            # Prepare template variables
            variables = {
                'title': title,
                'slug': slug,
                'excerpt': excerpt,
                'content': content_html,
                'references': references_html,
                'author': AUTHOR,
                'pub_date': pub_date,
                'read_time': read_time,
                'url': f"{BASE_URL}/artigos/{slug}",
            }

            # Replace template variables
            html = replace_template_vars(template, variables)

            # Write HTML file
            with open(html_path, 'w', encoding='utf-8') as f:
                f.write(html)

            print(f"✓ {slug}.html")
            success_count += 1

            # Add to build data for articles-data.js
            build_data.append({
                'slug': slug,
                'title': title,
                'excerpt': excerpt,
                'author': AUTHOR,
                'pubDate': pub_date,
                'readTime': read_time,
                'url': f"/artigos/{slug}",
            })

        except Exception as e:
            print(f"✗ {slug} — error: {str(e)}")
            error_count += 1
            continue

    # Generate articles-data.js
    try:
        js_content = "const ARTICLES = [\n"
        for article in build_data:
            t = article['title'].replace('"', '\\"')
        ex = article['excerpt'].replace('"', '\\"')
        js_content += (
            '  {\n'
            f'    slug: "{article["slug"]}",\n'
            f'    title: "{t}",\n'
            f'    excerpt: "{ex}",\n'
            f'    author: "{article["author"]}",\n'
            f'    pubDate: "{article["pubDate"]}",\n'
            f'    readTime: {article["readTime"]},\n'
            f'    url: "{article["url"]}"\n'
            '  },\n'
        )
        js_content += "];\n"

        with open("articles-data.js", 'w', encoding='utf-8') as f:
            f.write(js_content)
        print(f"\n✓ articles-data.js regenerated ({success_count} articles)")
    except Exception as e:
        print(f"\n✗ Failed to generate articles-data.js: {str(e)}")

    # Summary
    print("\n" + "="*70)
    print(f"Build Complete: {success_count} ✓ | {error_count} ✗")
    print("="*70 + "\n")

    return error_count == 0

if __name__ == "__main__":
    success = build_articles()
    sys.exit(0 if success else 1)
