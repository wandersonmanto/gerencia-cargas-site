<!-- Tela de Login (Português) -->
<!DOCTYPE html>

<html class="light" lang="pt-BR"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Cadastro de Produtos | Nuvem Atélier</title>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Plus+Jakarta+Sans:wght@700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              colors: {
                "surface-container-lowest": "#ffffff",
                "secondary": "#555c85",
                "inverse-primary": "#b2c5ff",
                "outline-variant": "#c3c6d6",
                "on-tertiary-fixed": "#0e1d28",
                "primary-fixed": "#dae2ff",
                "on-secondary-fixed-variant": "#3d446b",
                "secondary-container": "#c9cffe",
                "secondary-fixed-dim": "#bdc4f2",
                "tertiary": "#34424f",
                "surface": "#f9f9f9",
                "on-error-container": "#93000a",
                "surface-variant": "#e2e2e2",
                "surface-container": "#eeeeee",
                "surface-container-highest": "#e2e2e2",
                "primary-container": "#0050c3",
                "on-error": "#ffffff",
                "secondary-fixed": "#dee0ff",
                "tertiary-fixed": "#d4e4f4",
                "on-primary-fixed": "#001847",
                "surface-bright": "#f9f9f9",
                "on-tertiary-fixed-variant": "#3a4855",
                "on-secondary": "#ffffff",
                "on-tertiary-container": "#c1d1e0",
                "on-primary": "#ffffff",
                "on-background": "#1a1c1c",
                "surface-tint": "#1457ca",
                "surface-dim": "#dadada",
                "on-surface-variant": "#434653",
                "error": "#ba1a1a",
                "inverse-surface": "#2f3131",
                "surface-container-high": "#e8e8e8",
                "on-primary-container": "#bdcdff",
                "on-secondary-container": "#505780",
                "inverse-on-surface": "#f1f1f1",
                "on-surface": "#1a1c1c",
                "error-container": "#ffdad6",
                "background": "#f9f9f9",
                "tertiary-container": "#4b5a67",
                "on-secondary-fixed": "#11183d",
                "primary-fixed-dim": "#b2c5ff",
                "on-primary-fixed-variant": "#0040a0",
                "tertiary-fixed-dim": "#b9c8d8",
                "surface-container-low": "#f3f3f3",
                "outline": "#737785",
                "on-tertiary": "#ffffff",
                "primary": "#003b93"
              },
              fontFamily: {
                "headline": ["Plus Jakarta Sans"],
                "body": ["Inter"],
                "label": ["Inter"]
              },
              borderRadius: {"DEFAULT": "0.25rem", "lg": "1rem", "xl": "1.25rem", "full": "9999px"},
            },
          },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3 { font-family: 'Plus Jakarta Sans', sans-serif; }
    </style>
</head>
<body class="bg-surface text-on-surface">
<!-- SideNavBar (Left) -->
<aside class="h-screen w-64 fixed left-0 top-0 bg-[#eeeeee] dark:bg-slate-900 flex flex-col py-6 px-4 z-50">
<div class="mb-10 px-4">
<h2 class="text-xl font-black text-[#1a1c1c] dark:text-white">Nuvem Atélier</h2>
<p class="text-xs text-[#1a1c1c]/50 font-medium tracking-wider">DIGITAL ATÉLIER</p>
</div>
<nav class="flex-1 space-y-2">
<a class="flex items-center gap-3 text-[#1a1c1c]/70 dark:text-slate-400 px-4 py-2 hover:bg-[#dae2ff]/20 transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span class="font-medium">Dashboard</span>
</a>
<!-- Active State: Produtos (based on task context) -->
<a class="flex items-center gap-3 text-[#0050C3] font-bold bg-[#dae2ff]/30 rounded-lg px-4 py-2 transition-transform duration-200 active:scale-95" href="#">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-medium">Produtos</span>
</a>
<a class="flex items-center gap-3 text-[#1a1c1c]/70 dark:text-slate-400 px-4 py-2 hover:bg-[#dae2ff]/20 transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="upload_file">upload_file</span>
<span class="font-medium">Importação</span>
</a>
<a class="flex items-center gap-3 text-[#1a1c1c]/70 dark:text-slate-400 px-4 py-2 hover:bg-[#dae2ff]/20 transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="sell">sell</span>
<span class="font-medium">Promoções</span>
</a>
<a class="flex items-center gap-3 text-[#1a1c1c]/70 dark:text-slate-400 px-4 py-2 hover:bg-[#dae2ff]/20 transition-colors duration-200" href="#">
<span class="material-symbols-outlined" data-icon="database">database</span>
<span class="font-medium">Processamento de Dados</span>
</a>
</nav>
<div class="mt-auto px-4 pt-6 flex items-center gap-3 border-t border-outline-variant/10">
<div class="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-bold overflow-hidden">
<img alt="Profile" class="w-full h-full object-cover" data-alt="Close-up professional headshot of a smiling creative director with a minimalist studio background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc1WHD5UmWgAwGrfA5PF0EADKnztlShxAI2BT95NswPhldT0CVV_z36Dn0qkrdXVAY-z8DtnvEIiGHGELiBbo2RWXb-cYST9p0GImZyO8P-sUOBzOJLVDaMwerJGgig6FRR1ExBiVxaBdfafBbQ8IwJ1WLXcya2IoKerxEbJRRo2f5atWP7Ef2nqzpbUFOnG-9t6_TrIHkMM_S1nvYskAID1vpq0RFv5gDyVgJMfQ8LcYtLHbD04TfW5ow1TP3Sir0kNsoHmNCKy4"/>
</div>
<div>
<p class="text-sm font-bold text-on-surface leading-tight">Nuvem Atélier</p>
<p class="text-[10px] text-on-surface-variant uppercase tracking-tighter">Digital Atélier</p>
</div>
</div>
</aside>
<!-- TopNavBar -->
<header class="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 bg-[#f9f9f9]/80 dark:bg-slate-950/80 backdrop-blur-xl flex justify-between items-center px-8 z-40">
<div class="flex items-center gap-4 flex-1">
<div class="relative w-full max-w-md">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline" data-icon="search">search</span>
<input class="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 font-body placeholder:text-outline/50" placeholder="Buscar SKU ou descrição..." type="text"/>
</div>
</div>
<div class="flex items-center gap-6">
<button class="text-on-surface hover:text-[#003b93] transition-colors relative">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
<span class="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
</button>
<button class="text-on-surface hover:text-[#003b93] transition-colors">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
</button>
</div>
</header>
<!-- Main Content Canvas -->
<main class="ml-64 pt-20 pb-12 px-10 min-h-screen">
<!-- Editorial Header -->
<div class="mb-10">
<nav class="flex gap-2 text-xs font-medium text-outline uppercase tracking-widest mb-2">
<span>Catálogo</span>
<span>/</span>
<span class="text-primary">Auditoria de Estoque</span>
</nav>
<h1 class="text-4xl font-extrabold text-on-surface tracking-tight">Cadastro de Produtos</h1>
<p class="text-on-surface-variant mt-2 max-w-2xl leading-relaxed">
                Conciliação automática entre estoque físico e catálogo digital. Identifique itens parados no depósito que ainda não foram publicados no seu e-commerce.
            </p>
</div>
<!-- Metric Bento Cards (Tonal Layering) -->
<div class="grid grid-cols-1 gap-6 mb-10 md:grid-cols-1 max-w-md">
<div class="bg-surface-container-lowest rounded-lg p-6 flex flex-col justify-between h-40 group hover:bg-primary-fixed/20 transition-all duration-300">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-primary text-3xl p-2 bg-primary-fixed rounded-xl" data-icon="inventory">inventory</span>
<span class="text-xs font-bold text-primary bg-primary-fixed px-2 py-1 rounded-full uppercase">Crítico</span>
</div>
<div>
<p class="text-sm font-medium text-on-surface-variant mb-1">Itens Não Cadastrados</p>
<h3 class="text-3xl font-black text-on-surface">142 <span class="text-sm font-normal text-on-surface-variant">unidades</span></h3>
</div>
</div>
</div>
<!-- Table Filters & Actions -->
<div class="bg-surface-container-low rounded-t-xl p-6 flex flex-wrap items-center justify-between gap-4">
<div class="flex items-center gap-3">
<span class="text-sm font-bold text-on-surface uppercase tracking-wider">Filtrar por:</span>
<button class="flex items-center gap-2 bg-surface-container-lowest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-variant transition-colors border border-outline-variant/20">
<span class="material-symbols-outlined text-sm" data-icon="sort">sort</span>
                    Maior Estoque
                </button>
<button class="flex items-center gap-2 bg-surface-container-lowest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-variant transition-colors border border-outline-variant/20">
<span class="material-symbols-outlined text-sm" data-icon="trending_up">trending_up</span>
                    Maior Custo
                </button>
</div>
<div class="flex items-center gap-3">
<button class="bg-primary text-on-primary px-6 py-2.5 rounded-full font-bold flex items-center gap-2 text-sm hover:brightness-110 transition-all shadow-lg shadow-primary/20">
<span class="material-symbols-outlined" data-icon="download">download</span>
                    Exportar Auditoria
                </button>
</div>
</div>
<!-- Audit Table (No Border Policy) -->
<div class="bg-surface-container-lowest rounded-b-xl overflow-hidden shadow-sm">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low/50 text-xs font-bold text-on-surface-variant uppercase tracking-widest">
<th class="px-8 py-5">SKU</th>
<th class="px-6 py-5">Descrição do Produto (Estoque)</th>
<th class="px-6 py-5 text-center">QUANTIDADE</th>
<th class="px-6 py-5">CUSTO UNITÁRIO</th>
<th class="px-6 py-5">VALOR TOTAL</th>
<th class="px-8 py-5 text-right">Ações</th>
</tr>
</thead>
<tbody class="divide-y-0">
<!-- Row 1 -->
<tr class="group hover:bg-primary-fixed/10 transition-colors">
<td class="px-8 py-5 font-mono text-sm text-primary font-bold">VA-SB-092</td>
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded bg-surface-container-low overflow-hidden flex-shrink-0">
<img alt="Blue Shirt" class="w-full h-full object-cover" data-alt="High-end studio shot of a premium navy blue silk shirt draped over an oak wooden furniture piece" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4_Bubeqi0ROTN6LoOlp2rIrDTCi2Ujw70HaA0ZiieXZbOXbgx1evp0GDgc2w0H0vOJ0kBvzAFf_fowIHMyrJ5MFFKlGH2Fi-WHgKa8bamvlGZ7x7vMpldvQdcgRO4euaWg6BqM3oUgWBSJr8xvrn4Qi7mba4IamxXPzunt3J7VDvFoikjOfGKu3osPRxcQ3ibWKZ8kXcTubDvh1NbnvNS266zyiGB8hqY71-uVkHmjDsjvkr2MEQI7Sn5MBHQQSN4tSvYZzhpKh8"/>
</div>
<span class="font-medium text-on-surface">Veste Atélier - Camisa Silk Blue Edição Limitada</span>
</div>
</td>
<td class="px-6 py-5 text-center">
<span class="px-3 py-1 bg-error-container text-on-error-container rounded-full text-xs font-bold">48 un.</span>
</td>
<td class="px-6 py-5 text-on-surface-variant font-medium">R$ 189,00</td>
<td class="px-6 py-5 font-bold text-on-surface">R$ 9.072,00</td>
<td class="px-8 py-5 text-right">
<button class="flex items-center gap-1 ml-auto bg-primary-container/10 text-primary-container hover:bg-primary-container hover:text-white px-4 py-2 rounded-full text-xs font-bold transition-all">
<span class="material-symbols-outlined text-sm" data-icon="add">add</span>
                                Cadastrar no Site
                            </button>
</td>
</tr>
<!-- Row 2 (Tonal Shift) -->
<tr class="bg-surface-container-low group hover:bg-primary-fixed/10 transition-colors">
<td class="px-8 py-5 font-mono text-sm text-primary font-bold">LI-LG-044</td>
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded bg-surface-container-low overflow-hidden flex-shrink-0">
<img alt="Linen Pants" class="w-full h-full object-cover" data-alt="Soft-focus editorial photography of beige linen trousers folded neatly with a branch of dried eucalyptus beside them" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7toNeR4LkOcGnmRs4Bw27e_ynbDkuyT09uKGJTbtAxijX5FUl9h0Etve49zY4B3PlL4vLZT2ImlwgozuW480Wdha3NRVtexrjdPcI1VTVWFPWHmC_p_MD_YENfXFBm0P_cMyWMY1z0WrskLhOSYlCPP5vT5mwpy3dxCB9lxyyC-puC0LYQXvw5g60wT7-2XSetCXt3wTwvwS5JVNMFo32O4qFAmwEm6MA7tgcCb7sbFnFwlOq-wEtsagpxDjO9uqqYXuoxZIykvA"/>
</div>
<span class="font-medium text-on-surface">Linho Atélier - Calça Light Grey Casual</span>
</div>
</td>
<td class="px-6 py-5 text-center">
<span class="px-3 py-1 bg-outline-variant/30 text-on-surface-variant rounded-full text-xs font-bold">32 un.</span>
</td>
<td class="px-6 py-5 text-on-surface-variant font-medium">R$ 145,00</td>
<td class="px-6 py-5 font-bold text-on-surface">R$ 4.640,00</td>
<td class="px-8 py-5 text-right">
<button class="flex items-center gap-1 ml-auto bg-primary-container/10 text-primary-container hover:bg-primary-container hover:text-white px-4 py-2 rounded-full text-xs font-bold transition-all">
<span class="material-symbols-outlined text-sm" data-icon="add">add</span>
                                Cadastrar no Site
                            </button>
</td>
</tr>
<!-- Row 3 -->
<tr class="group hover:bg-primary-fixed/10 transition-colors">
<td class="px-8 py-5 font-mono text-sm text-primary font-bold">AC-GL-102</td>
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded bg-surface-container-low overflow-hidden flex-shrink-0">
<img alt="Leather Case" class="w-full h-full object-cover" data-alt="Close-up detail of handcrafted leather accessory with refined stitching on a textured dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5cHRDSnFFxsDkft4o_2k3Cjt2fuhD-aVuEO4Os394NBY7XDJj5end35_WGTJvaSnqKpZOdgNikcFV3x3v6UkSBSg126YorUfyJORGTVHGXvaXimaGXku3ixhgJOGgqEBjk7DTjHzJAjNZViulAowG6gaAUTYSQLhm2UvcvmewvV9s5AJ4c_kevzpjAi4fMrZkh8f8By_mCyvXjRyBS28d_pQCKFMp0JrFah9DaaZF5XAneLVJs1nk0fPXAttmReYxp89BnEHyGlM"/>
</div>
<span class="font-medium text-on-surface">Acessório - Case de Couro Minimalist Black</span>
</div>
</td>
<td class="px-6 py-5 text-center">
<span class="px-3 py-1 bg-outline-variant/30 text-on-surface-variant rounded-full text-xs font-bold">120 un.</span>
</td>
<td class="px-6 py-5 text-on-surface-variant font-medium">R$ 35,00</td>
<td class="px-6 py-5 font-bold text-on-surface">R$ 4.200,00</td>
<td class="px-8 py-5 text-right">
<button class="flex items-center gap-1 ml-auto bg-primary-container/10 text-primary-container hover:bg-primary-container hover:text-white px-4 py-2 rounded-full text-xs font-bold transition-all">
<span class="material-symbols-outlined text-sm" data-icon="add">add</span>
                                Cadastrar no Site
                            </button>
</td>
</tr>
<!-- Row 4 (Tonal Shift) -->
<tr class="bg-surface-container-low group hover:bg-primary-fixed/10 transition-colors">
<td class="px-8 py-5 font-mono text-sm text-primary font-bold">KA-OC-501</td>
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<div class="w-12 h-12 rounded bg-surface-container-low overflow-hidden flex-shrink-0">
<img alt="Oat Jacket" class="w-full h-full object-cover" data-alt="High-fashion product photo of a sustainable organic cotton jacket in oatmeal color against a soft beige backdrop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDC2jFeoa9762W8niULv5vShJTs-Ovg5wZBOqSwJ5JbhRl_2uSKjLpZUB1eaLVmvbRRJIKfll18Rw0XxNfMtlxDnHKwqe24YB1wg29PT9FQuTGbuk1vdWRWaZMDFAZLmhsVOfgK-Crd6AMBSLYIFuxDnx_NKwJSS6dWxv6Md-PdDKktFdkp4TZdrHb9PMo-5Ft-7gb87wMH4Kohbgk6iGj2WJMLFTHSa-ICCb6v05ZCl6h3RKcb8klo1hhZD85KfV0F6XwoSXHcy0"/>
</div>
<span class="font-medium text-on-surface">Kash Atélier - Jaqueta Organic Cotton</span>
</div>
</td>
<td class="px-6 py-5 text-center">
<span class="px-3 py-1 bg-error-container text-on-error-container rounded-full text-xs font-bold">12 un.</span>
</td>
<td class="px-6 py-5 text-on-surface-variant font-medium">R$ 420,00</td>
<td class="px-6 py-5 font-bold text-on-surface">R$ 5.040,00</td>
<td class="px-8 py-5 text-right">
<button class="flex items-center gap-1 ml-auto bg-primary-container/10 text-primary-container hover:bg-primary-container hover:text-white px-4 py-2 rounded-full text-xs font-bold transition-all">
<span class="material-symbols-outlined text-sm" data-icon="add">add</span>
                                Cadastrar no Site
                            </button>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Pagination / Status Footer -->
<div class="mt-6 flex items-center justify-between px-2">
<p class="text-xs font-medium text-on-surface-variant italic">
                Última sincronização com depósito central: hoje às 09:42
            </p>
<div class="flex items-center gap-2">
<button class="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed/30 transition-colors">
<span class="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
</button>
<div class="flex items-center gap-1">
<button class="w-8 h-8 rounded-full bg-primary text-on-primary text-xs font-bold">1</button>
<button class="w-8 h-8 rounded-full text-on-surface-variant text-xs font-bold hover:bg-surface-container-low transition-colors">2</button>
<button class="w-8 h-8 rounded-full text-on-surface-variant text-xs font-bold hover:bg-surface-container-low transition-colors">3</button>
</div>
<button class="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed/30 transition-colors">
<span class="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</div>
</main>
<!-- Contextual Floating Action Button -->
<button class="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-white rounded-full shadow-2xl flex items-center justify-center group hover:scale-110 transition-all z-50">
<span class="material-symbols-outlined text-3xl" data-icon="refresh">refresh</span>
</button>
</body></html>

<!-- Auditoria de Estoque (Anotações Aplicadas) -->
<!DOCTYPE html>

<html class="light" lang="pt-BR"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Importar Dados | Nuvem Atélier</title>
<!-- Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Plus+Jakarta+Sans:wght@700;800&amp;display=swap" rel="stylesheet"/>
<!-- Icons -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "tertiary-fixed-dim": "#b9c8d8",
              "on-primary-fixed-variant": "#0040a0",
              "error-container": "#ffdad6",
              "surface-container-lowest": "#ffffff",
              "surface-container-high": "#e8e8e8",
              "background": "#f9f9f9",
              "secondary-fixed-dim": "#bdc4f2",
              "outline": "#737785",
              "on-error-container": "#93000a",
              "inverse-primary": "#b2c5ff",
              "surface-container": "#eeeeee",
              "primary": "#003b93",
              "tertiary-fixed": "#d4e4f4",
              "surface-variant": "#e2e2e2",
              "on-surface": "#1a1c1c",
              "surface-container-highest": "#e2e2e2",
              "on-tertiary-container": "#c1d1e0",
              "on-primary-fixed": "#001847",
              "surface": "#f9f9f9",
              "secondary-fixed": "#dee0ff",
              "error": "#ba1a1a",
              "on-tertiary-fixed": "#0e1d28",
              "surface-tint": "#1457ca",
              "on-primary-container": "#bdcdff",
              "on-surface-variant": "#434653",
              "tertiary-container": "#4b5a67",
              "surface-container-low": "#f3f3f3",
              "surface-dim": "#dadada",
              "on-error": "#ffffff",
              "inverse-surface": "#2f3131",
              "on-tertiary": "#ffffff",
              "primary-fixed-dim": "#b2c5ff",
              "secondary": "#555c85",
              "outline-variant": "#c3c6d6",
              "primary-container": "#0050c3",
              "on-tertiary-fixed-variant": "#3a4855",
              "on-secondary-container": "#505780",
              "inverse-on-surface": "#f1f1f1",
              "secondary-container": "#c9cffe",
              "primary-fixed": "#dae2ff",
              "on-secondary-fixed": "#11183d",
              "on-primary": "#ffffff",
              "on-background": "#1a1c1c",
              "surface-bright": "#f9f9f9",
              "tertiary": "#34424f",
              "on-secondary-fixed-variant": "#3d446b",
              "on-secondary": "#ffffff"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Inter"]
            },
            borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      .glass-effect {
        backdrop-filter: blur(12px);
        background: rgba(255, 255, 255, 0.8);
      }
    </style>
</head>
<body class="bg-background font-body text-on-surface antialiased">
<!-- Top Navigation Bar -->
<header class="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#ffffff] dark:bg-slate-900 shadow-none">
<div class="flex items-center gap-8">
<span class="text-xl font-black text-[#1a1c1c] dark:text-slate-100 tracking-tighter font-headline">Nuvem Atélier</span>
<nav class="hidden md:flex items-center space-gap-6 gap-6">
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 font-label text-sm font-bold hover:bg-[#eeeeee] transition-colors px-3 py-2 rounded-lg" href="#">Dashboard</a>
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 font-label text-sm font-bold hover:bg-[#eeeeee] transition-colors px-3 py-2 rounded-lg" href="#">Produtos</a>
<a class="text-[#0050C3] dark:text-blue-400 font-bold border-b-2 border-[#0050C3] font-label text-sm px-3 py-2" href="#">Importação</a>
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 font-label text-sm font-bold hover:bg-[#eeeeee] transition-colors px-3 py-2 rounded-lg" href="#">Promoções</a>
</nav>
</div>
<div class="flex items-center gap-4">
<div class="flex items-center gap-2">
<button class="p-2 rounded-full hover:bg-[#eeeeee] transition-colors text-on-surface-variant">
<span class="material-symbols-outlined">notifications</span>
</button>
<button class="p-2 rounded-full hover:bg-[#eeeeee] transition-colors text-on-surface-variant">
<span class="material-symbols-outlined">help</span>
</button>
<button class="p-2 rounded-full hover:bg-[#eeeeee] transition-colors text-on-surface-variant">
<span class="material-symbols-outlined">settings</span>
</button>
</div>
<img alt="Perfil do Usuário" class="w-8 h-8 rounded-full border border-surface-container" data-alt="Foto de perfil profissional" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKRr27spvGfKlNIAS8FaqQgLVxrTFHm-Vcl_oVcN2SnopTXr1vt7jmT0gS5evbGWhOIDbnxZidJi-04triqB68pBJNLfjSWPUrntdFPOsNoJn3B0523A6JnJrxkQT0Z2HiwzqH5K1mAZgDwoifbIvXxrCdAStK6yaczfLUzblVD5ya39c6lgZUT3XpyGr4vdDkhYnv6ydhoPNElLsJ7jpJyooDixeb2N09opbt513X22n0vc4dwLrMUSuA9ngw996Z7QuPxLmJmHQ"/>
</div>
</header>
<!-- Sidebar Navigation -->
<aside class="fixed left-0 top-0 h-full flex flex-col p-4 space-y-2 bg-[#eeeeee] dark:bg-slate-950 w-64 z-40 pt-20 hidden md:flex">
<div class="mb-8 px-4">
<h2 class="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#1a1c1c] dark:text-white">Commerce Engine</h2>
<p class="text-xs text-on-surface-variant opacity-60">Suíte de Gerenciamento</p>
</div>
<nav class="flex-1 space-y-1">
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] transition-all rounded-lg font-['Inter'] text-sm font-medium" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span>Dashboard</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] transition-all rounded-lg font-['Inter'] text-sm font-medium" href="#">
<span class="material-symbols-outlined">shopping_bag</span>
<span>Produtos</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 bg-[#ffffff] dark:bg-slate-800 text-[#0050C3] dark:text-blue-300 rounded-lg shadow-sm font-semibold font-['Inter'] text-sm" href="#">
<span class="material-symbols-outlined">cloud_upload</span>
<span>Importação</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] transition-all rounded-lg font-['Inter'] text-sm font-medium" href="#">
<span class="material-symbols-outlined">sell</span>
<span>Promoções</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] transition-all rounded-lg font-['Inter'] text-sm font-medium" href="#">
<span class="material-symbols-outlined">analytics</span>
<span>Processamento de Dados</span>
</a>
</nav>
<div class="pt-4 border-t border-outline-variant/10 space-y-1">
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant font-medium text-sm" href="#">
<span class="material-symbols-outlined">contact_support</span>
<span>Suporte</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant font-medium text-sm" href="#">
<span class="material-symbols-outlined">logout</span>
<span>Sair</span>
</a>
</div>
</aside>
<!-- Main Content -->
<main class="md:ml-64 pt-24 px-6 pb-12">
<div class="max-w-6xl mx-auto">
<!-- Header Section -->
<div class="mb-10">
<h1 class="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-2">Importar Dados</h1>
<p class="text-on-surface-variant font-medium">Atualize seu catálogo de produtos e níveis de estoque em massa.</p>
</div>
<!-- Bento Grid Layout -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
<!-- Import Cards -->
<div class="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
<!-- Products Drop Zone -->
<div class="bg-surface-container-lowest p-8 rounded-xl shadow-none transition-all hover:shadow-lg group">
<div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-3xl">shopping_cart</span>
</div>
<h3 class="font-headline text-xl font-bold mb-2">Produtos</h3>
<p class="text-on-surface-variant text-sm mb-6">Importe novos produtos, variações e descrições técnicas em massa.</p>
<div class="border-2 border-dashed border-outline-variant/30 rounded-lg p-6 flex flex-col items-center justify-center text-center bg-surface transition-colors hover:bg-primary-fixed/20 cursor-pointer">
<span class="material-symbols-outlined text-outline-variant mb-2">upload_file</span>
<span class="text-xs font-bold text-primary">Arraste seu CSV/XLSX aqui</span>
<span class="text-[10px] text-on-surface-variant mt-1">Limite de 50MB</span>
</div>
</div>
<!-- Inventory Drop Zone -->
<div class="bg-surface-container-lowest p-8 rounded-xl shadow-none transition-all hover:shadow-lg group">
<div class="w-12 h-12 rounded-lg bg-secondary-container/30 flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-3xl">inventory_2</span>
</div>
<h3 class="font-headline text-xl font-bold mb-2">Estoque</h3>
<p class="text-on-surface-variant text-sm mb-6">Sincronize quantidades e SKUs com seu armazém físico.</p>
<div class="border-2 border-dashed border-outline-variant/30 rounded-lg p-6 flex flex-col items-center justify-center text-center bg-surface transition-colors hover:bg-primary-fixed/20 cursor-pointer">
<span class="material-symbols-outlined text-outline-variant mb-2">inventory</span>
<span class="text-xs font-bold text-primary">Carregar estoque</span>
<span class="text-[10px] text-on-surface-variant mt-1">Formato suportado: .xlsx</span>
</div>
</div>
<!-- Success Indicator (Active Logic) -->
<div class="md:col-span-2 bg-primary-fixed/30 p-6 rounded-xl flex items-center gap-6">
<div class="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined">check_circle</span>
</div>
<div class="flex-1">
<div class="flex justify-between items-center mb-1">
<span class="text-sm font-bold text-primary">Processando "produtos_verao_24.csv"</span>
<span class="text-xs font-bold text-primary">85%</span>
</div>
<div class="w-full bg-surface-container rounded-full h-2">
<div class="bg-primary h-2 rounded-full w-[85%] transition-all duration-1000"></div>
</div>
</div>
</div>
</div>
<!-- Config Panel -->
<div class="lg:col-span-4 flex flex-col gap-6">
<div class="bg-surface-container-lowest p-6 rounded-xl shadow-none">
<h4 class="font-headline text-lg font-bold mb-6">Configurações</h4>
<div class="space-y-6">
<label class="flex items-start gap-4 cursor-pointer group">
<div class="mt-1">
<input checked="" class="w-5 h-5 rounded text-primary border-outline-variant focus:ring-primary/20" type="checkbox"/>
</div>
<div>
<span class="text-sm font-bold text-on-surface block">Substituir dados existentes</span>
<span class="text-xs text-on-surface-variant leading-relaxed">Atualiza registros com o mesmo SKU (Lógica Supabase). Cuidado: esta ação é irreversível.</span>
</div>
</label>
</div>
<button class="w-full mt-8 bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 px-6 rounded-full font-bold shadow-lg hover:shadow-primary/20 transition-all flex items-center justify-center gap-2">
<span>Iniciar Processamento</span>
<span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
<!-- Help Card -->
<div class="bg-surface-container-low p-6 rounded-xl">
<span class="text-xs font-bold text-primary uppercase tracking-widest block mb-2">DICA PRO</span>
<p class="text-sm text-on-surface-variant leading-relaxed mb-4">Certifique-se de que a primeira linha do seu arquivo contém os cabeçalhos das colunas (ex: SKU, Nome, Preço).</p>
<a class="text-primary text-sm font-bold flex items-center gap-1 hover:underline" href="#">
                            Baixar template CSV
                            <span class="material-symbols-outlined text-sm">download</span>
</a>
</div>
</div>
<!-- Preview Table -->
<div class="lg:col-span-12">
<div class="bg-surface-container-lowest rounded-xl overflow-hidden shadow-none border border-outline-variant/10">
<div class="px-8 py-6 flex items-center justify-between bg-surface-container-lowest">
<h3 class="font-headline text-xl font-bold">Pré-visualização (124 itens)</h3>
<div class="flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-green-500"></span>
<span class="text-xs font-bold text-on-surface-variant">Pronto para importar</span>
</div>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead class="bg-surface-container text-on-surface-variant text-xs uppercase font-bold tracking-wider">
<tr>
<th class="px-8 py-4">SKU</th>
<th class="px-8 py-4">PRODUTO</th>
<th class="px-8 py-4">CATEGORIA</th>
<th class="px-8 py-4 text-right">PREÇO (R$)</th>
<th class="px-8 py-4 text-right">ESTOQUE</th>
<th class="px-8 py-4">STATUS</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container">
<tr class="hover:bg-primary-fixed/20 transition-colors">
<td class="px-8 py-5 font-mono text-xs font-medium">CAM-LTC-001</td>
<td class="px-8 py-5">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-outline text-xs">IMG</div>
<span class="font-bold text-sm">Camiseta Minimalista Off-White</span>
</div>
</td>
<td class="px-8 py-5 text-sm text-on-surface-variant">Moda Masculina</td>
<td class="px-8 py-5 text-right font-bold text-sm">R$ 89,90</td>
<td class="px-8 py-5 text-right text-sm">450</td>
<td class="px-8 py-5">
<span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold">VÁLIDO</span>
</td>
</tr>
<tr class="hover:bg-primary-fixed/20 transition-colors bg-surface-container-low">
<td class="px-8 py-5 font-mono text-xs font-medium">CAL-JNS-V02</td>
<td class="px-8 py-5">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-outline text-xs">IMG</div>
<span class="font-bold text-sm">Calça Jeans Slim Vintage</span>
</div>
</td>
<td class="px-8 py-5 text-sm text-on-surface-variant">Moda Masculina</td>
<td class="px-8 py-5 text-right font-bold text-sm">R$ 219,00</td>
<td class="px-8 py-5 text-right text-sm">120</td>
<td class="px-8 py-5">
<span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold">VÁLIDO</span>
</td>
</tr>
<tr class="hover:bg-primary-fixed/20 transition-colors">
<td class="px-8 py-5 font-mono text-xs font-medium">ACC-CHV-554</td>
<td class="px-8 py-5">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-outline text-xs">IMG</div>
<span class="font-bold text-sm">Chaveiro Atélier Couro</span>
</div>
</td>
<td class="px-8 py-5 text-sm text-on-surface-variant">Acessórios</td>
<td class="px-8 py-5 text-right font-bold text-sm">R$ 35,00</td>
<td class="px-8 py-5 text-right text-sm">34</td>
<td class="px-8 py-5">
<span class="px-3 py-1 bg-error-container text-on-error-container rounded-full text-[10px] font-bold">PENDENTE</span>
</td>
</tr>
</tbody>
</table>
</div>
<div class="px-8 py-6 bg-surface-container-low flex justify-end">
<button class="text-primary font-bold text-sm hover:underline">Ver todos os itens</button>
</div>
</div>
</div>
</div>
</div>
</main>
<!-- Mobile Navigation -->
<nav class="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest shadow-lg flex justify-around items-center py-3 z-50">
<button class="flex flex-col items-center text-on-surface-variant gap-1">
<span class="material-symbols-outlined">dashboard</span>
<span class="text-[10px] font-medium">Início</span>
</button>
<button class="flex flex-col items-center text-on-surface-variant gap-1">
<span class="material-symbols-outlined">shopping_bag</span>
<span class="text-[10px] font-medium">Produtos</span>
</button>
<button class="flex flex-col items-center text-primary gap-1">
<span class="material-symbols-outlined">cloud_upload</span>
<span class="text-[10px] font-bold">Importar</span>
</button>
<button class="flex flex-col items-center text-on-surface-variant gap-1">
<span class="material-symbols-outlined">analytics</span>
<span class="text-[10px] font-medium">Dados</span>
</button>
</nav>
</body></html>

<!-- Importação de Dados (Português) -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "tertiary-fixed-dim": "#b9c8d8",
              "on-primary-fixed-variant": "#0040a0",
              "error-container": "#ffdad6",
              "surface-container-lowest": "#ffffff",
              "surface-container-high": "#e8e8e8",
              "background": "#f9f9f9",
              "secondary-fixed-dim": "#bdc4f2",
              "outline": "#737785",
              "on-error-container": "#93000a",
              "inverse-primary": "#b2c5ff",
              "surface-container": "#eeeeee",
              "primary": "#003b93",
              "tertiary-fixed": "#d4e4f4",
              "surface-variant": "#e2e2e2",
              "on-surface": "#1a1c1c",
              "surface-container-highest": "#e2e2e2",
              "on-tertiary-container": "#c1d1e0",
              "on-primary-fixed": "#001847",
              "surface": "#f9f9f9",
              "secondary-fixed": "#dee0ff",
              "error": "#ba1a1a",
              "on-tertiary-fixed": "#0e1d28",
              "surface-tint": "#1457ca",
              "on-primary-container": "#bdcdff",
              "on-surface-variant": "#434653",
              "tertiary-container": "#4b5a67",
              "surface-container-low": "#f3f3f3",
              "surface-dim": "#dadada",
              "on-error": "#ffffff",
              "inverse-surface": "#2f3131",
              "on-tertiary": "#ffffff",
              "primary-fixed-dim": "#b2c5ff",
              "secondary": "#555c85",
              "outline-variant": "#c3c6d6",
              "primary-container": "#0050c3",
              "on-tertiary-fixed-variant": "#3a4855",
              "on-secondary-container": "#505780",
              "inverse-on-surface": "#f1f1f1",
              "secondary-container": "#c9cffe",
              "primary-fixed": "#dae2ff",
              "on-secondary-fixed": "#11183d",
              "on-primary": "#ffffff",
              "on-background": "#1a1c1c",
              "surface-bright": "#f9f9f9",
              "tertiary": "#34424f",
              "on-secondary-fixed-variant": "#3d446b",
              "on-secondary": "#ffffff"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Inter"]
            },
            borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      body {
        font-family: 'Inter', sans-serif;
        background-color: #f9f9f9;
      }
      h1, h2, h3, .brand-font {
        font-family: 'Plus Jakarta Sans', sans-serif;
      }
    </style>
</head>
<body class="bg-background text-on-surface">
<!-- TopNavBar from JSON -->
<header class="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#ffffff] dark:bg-slate-900 shadow-none">
<div class="flex items-center gap-8">
<span class="text-xl font-black text-[#1a1c1c] dark:text-slate-100 tracking-tighter brand-font">Nuvem Atélier</span>
<div class="hidden md:flex items-center space-x-6">
<nav class="flex items-center space-x-4 font-['Plus_Jakarta_Sans'] font-bold text-sm tracking-tight">
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 hover:bg-[#eeeeee] transition-colors px-3 py-2 rounded-lg" href="#">Início</a>
<a class="text-[#0050C3] dark:text-blue-400 font-bold border-b-2 border-[#0050C3] px-3 py-2" href="#">Inventário</a>
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 hover:bg-[#eeeeee] transition-colors px-3 py-2 rounded-lg" href="#">Pedidos</a>
</nav>
</div>
</div>
<div class="flex items-center space-x-4">
<div class="relative hidden sm:block">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant scale-90">search</span>
<input class="pl-10 pr-4 py-1.5 bg-surface-container-low border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Buscar produtos..." type="text"/>
</div>
<div class="flex items-center gap-2">
<button class="p-2 rounded-full hover:bg-[#eeeeee] transition-colors text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button class="p-2 rounded-full hover:bg-[#eeeeee] transition-colors text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="help">help</span>
</button>
<button class="p-2 rounded-full hover:bg-[#eeeeee] transition-colors text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
</button>
<div class="h-8 w-8 rounded-full bg-primary-fixed overflow-hidden ml-2 ring-2 ring-surface-container">
<img class="w-full h-full object-cover" data-alt="User Profile Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaV7ePQQAmw50nxz9l9XxUWYa39i6N1ZJ3zPGudooDnJBBNboSm6R2ijXdTgG6yoSA1fRjwa1KHcC7K0-veufG_iZHGz-a8fo21djJmIoiUtK8bt8Eo9KwGRByF9eB5DMxqI1u7eaYBWtylWILL5ydrj2lDoouvN35J_DF_4MgO3CprocsaCu3VpDGDJRDuv_B0QIIF8wXNzglrhGGVYYqyL54ggV74ZFmwTLM8VhSKmGLuckvTS4PHkGgvqv1BzfDumJVBqUXw-U"/>
</div>
</div>
</div>
</header>
<!-- SideNavBar from JSON -->
<aside class="fixed left-0 top-0 h-full flex flex-col p-4 space-y-2 bg-[#eeeeee] dark:bg-slate-950 w-64 pt-20 hidden md:flex">
<div class="px-4 py-6">
<h2 class="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#1a1c1c] dark:text-white">Commerce Engine</h2>
<p class="text-xs text-outline opacity-70 uppercase tracking-widest font-semibold">Management Suite</p>
</div>
<nav class="flex-1 space-y-1 font-['Inter'] text-sm font-medium">
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] hover:bg-[#f9f9f9]/50 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span>Painel</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 bg-[#ffffff] dark:bg-slate-800 text-[#0050C3] dark:text-blue-300 rounded-lg shadow-sm font-semibold translate-x-1 transition-transform" href="#">
<span class="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span>
<span>Produtos</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] hover:bg-[#f9f9f9]/50 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="cloud_upload">cloud_upload</span>
<span>Importação</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] hover:bg-[#f9f9f9]/50 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="sell">sell</span>
<span>Promoções</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] hover:bg-[#f9f9f9]/50 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="analytics">analytics</span>
<span>Processamento de Dados</span>
</a>
</nav>
<div class="pt-4 border-t border-outline-variant/10 space-y-1">
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] hover:bg-[#f9f9f9]/50 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="contact_support">contact_support</span>
<span>Suporte</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-error/80 hover:text-error hover:bg-error-container/20 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="logout">logout</span>
<span>Sair</span>
</a>
</div>
</aside>
<!-- Main Content Canvas -->
<main class="md:ml-64 pt-16 min-h-screen bg-surface transition-all duration-300">
<div class="max-w-7xl mx-auto p-8">
<!-- Page Header -->
<div class="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
<div>
<h1 class="text-3xl font-[99%] text-on-surface tracking-tight leading-none mb-2">Produtos e Inventário</h1>
<p class="text-on-surface-variant font-medium text-sm">Gerencie seu catálogo, níveis de estoque e preços em todos os canais.</p>
</div>
<div class="flex items-center gap-3">
<button class="px-6 py-2.5 bg-surface-container-lowest text-primary font-bold rounded-full shadow-sm hover:bg-surface-container-low transition-colors flex items-center gap-2"><span class="material-symbols-outlined text-lg">download</span> Exportar</button>
<button class="px-8 py-2.5 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-full shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"><span class="material-symbols-outlined text-lg">add</span> Adicionar Produto</button>
</div>
</div>
<!-- Dashboard Highlights (Bento Grid Style) -->
<div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
<div class="bg-surface-container-lowest p-5 rounded-xl flex flex-col justify-between h-32 border-none">
<span class="text-on-surface-variant text-xs font-bold uppercase tracking-wider">TOTAL DE PRODUTOS</span>
<div class="flex items-end justify-between">
<span class="text-3xl font-bold brand-font">1,284</span>
<span class="text-primary text-xs font-bold bg-primary-fixed px-2 py-1 rounded-full">+12%</span>
</div>
</div>
<div class="bg-surface-container-lowest p-5 rounded-xl flex flex-col justify-between h-32 border-none">
<span class="text-on-surface-variant text-xs font-bold uppercase tracking-wider">ALERTA DE ESTOQUE BAIXO</span>
<div class="flex items-end justify-between">
<span class="text-3xl font-bold brand-font text-error">18</span>
<span class="material-symbols-outlined text-error" data-weight="fill">warning</span>
</div>
</div>
<div class="bg-surface-container-lowest p-5 rounded-xl flex flex-col justify-between h-32 border-none">
<span class="text-on-surface-variant text-xs font-bold uppercase tracking-wider">SEM ESTOQUE</span>
<div class="flex items-end justify-between">
<span class="text-3xl font-bold brand-font">4</span>
<div class="h-2 w-16 bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-error w-1/4"></div>
</div>
</div>
</div>
<div class="bg-surface-container-lowest p-5 rounded-xl flex flex-col justify-between h-32 border-none">
<span class="text-on-surface-variant text-xs font-bold uppercase tracking-wider">ITENS EM PROMOÇÃO</span>
<div class="flex items-end justify-between">
<span class="text-3xl font-bold brand-font">92</span>
<span class="material-symbols-outlined text-primary-container" data-weight="fill">campaign</span>
</div>
</div>
</div>
<!-- Inventory Controls -->
<div class="bg-surface-container-low p-4 rounded-xl mb-4 flex flex-wrap items-center justify-between gap-4">
<div class="flex items-center gap-2 overflow-x-auto no-scrollbar">
<button class="bg-surface-container-lowest px-4 py-2 rounded-lg text-sm font-semibold text-primary shadow-sm whitespace-nowrap">Todos os Itens</button>
<button class="hover:bg-surface-container px-4 py-2 rounded-lg text-sm font-medium text-on-surface-variant transition-colors whitespace-nowrap">Ativos</button>
<button class="hover:bg-surface-container px-4 py-2 rounded-lg text-sm font-medium text-on-surface-variant transition-colors whitespace-nowrap">Inativos</button>
<button class="hover:bg-surface-container px-4 py-2 rounded-lg text-sm font-medium text-on-surface-variant transition-colors whitespace-nowrap flex items-center gap-1">Estoque Baixo <span class="bg-error text-white text-[10px] px-1.5 py-0.5 rounded-full">18</span></button>
</div>
<div class="flex items-center gap-3">
<button class="flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-primary px-3 py-2 transition-colors">Todos os Itens</button>
<button class="flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-primary px-3 py-2 transition-colors">Ativos</button>
</div>
</div>
<!-- Product Table -->
<div class="bg-surface-container-lowest rounded-xl shadow-none overflow-hidden">
<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low/50">
<th class="py-4 px-6 text-[11px] font-bold text-outline uppercase tracking-widest">
<input class="rounded border-outline-variant text-primary focus:ring-primary/20" type="checkbox"/>
</th>
<th class="py-4 px-6 text-[11px] font-bold text-outline uppercase tracking-widest">INFORMAÇÕES DO PRODUTO</th>
<th class="py-4 px-6 text-[11px] font-bold text-outline uppercase tracking-widest">CÓDIGO</th>
<th class="py-4 px-6 text-[11px] font-bold text-outline uppercase tracking-widest text-center">ESTOQUE</th>
<th class="py-4 px-6 text-[11px] font-bold text-outline uppercase tracking-widest">PREÇO BASE</th><th class="py-4 px-6 text-[11px] font-bold text-outline uppercase tracking-widest">PREÇO DE CUSTO</th><th class="py-4 px-6 text-[11px] font-bold text-outline uppercase tracking-widest">MARGEM</th>
<th class="py-4 px-6 text-[11px] font-bold text-outline uppercase tracking-widest">PROMOCIONAL</th>
<th class="py-4 px-6 text-[11px] font-bold text-outline uppercase tracking-widest text-right">Ações</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container">
<!-- Row 1 -->
<tr class="group hover:bg-primary-fixed/30 transition-colors">
<td class="py-4 px-6">
<input class="rounded border-outline-variant text-primary focus:ring-primary/20" type="checkbox"/>
</td>
<td class="py-4 px-6">
<div class="flex items-center gap-4">
<div class="h-12 w-12 rounded-lg bg-surface-container overflow-hidden flex-shrink-0">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Red sports running shoe" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7lsSRv04i-E_sAyKgYHlmwrBwoBrJVgZqQLqi5CLGEzMeWEQqRiC5a43BW_vsKiw8dAvNU0KFcPncWTN0d8kN5Xa-rowjcVeN-lESSfFq4p9qF1ERjj3YS2GJiOMZYf8coMqbkY-yBU5oh_Wdh1S3o5yqHVNsfoAu4mPCm195juh09Og944VRQC3LHfCJJTawcaSuEf49XG_j-VNhqf0C1GEvbbIaf63HZjgt1BUS8_5TUhQg7BtUKc6yzKRZKikjOCf4P58pZ2k"/>
</div>
<div>
<p class="font-bold text-on-surface leading-tight">Vortex Runner X1</p>
<p class="text-xs text-on-surface-variant">Footwear • Men's</p>
</div>
</div>
</td>
<td class="py-4 px-6">
<span class="font-mono text-xs text-outline bg-surface-container-low px-2 py-1 rounded">VRX-1092-RD</span>
</td>
<td class="py-4 px-6 text-center">
<div class="flex flex-col items-center">
<span class="font-bold text-on-surface">142</span>
<div class="w-12 h-1 bg-surface-container rounded-full mt-1 overflow-hidden">
<div class="bg-primary h-full w-[80%]"></div>
</div>
</div>
</td>
<td class="py-4 px-6 font-semibold text-on-surface">R$ 549,90</td><td class="py-4 px-6 font-medium text-on-surface-variant">R$ 384,93</td><td class="py-4 px-6 font-bold text-primary">30%</td>
<td class="py-4 px-6">
<span class="text-primary font-bold">R$ 489,00</span>
</td>
<td class="py-4 px-6 text-right">
<div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined text-lg">edit</span>
</button>
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined text-lg">more_vert</span>
</button>
</div>
</td>
</tr>
<!-- Row 2 -->
<tr class="group hover:bg-primary-fixed/30 transition-colors">
<td class="py-4 px-6">
<input class="rounded border-outline-variant text-primary focus:ring-primary/20" type="checkbox"/>
</td>
<td class="py-4 px-6">
<div class="flex items-center gap-4">
<div class="h-12 w-12 rounded-lg bg-surface-container overflow-hidden flex-shrink-0">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Modern minimalist white watch" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7TMy3Lo64onlOa5ASh2e3C-DfiQVg1g8xXlKUmj0q1NVgSJU9sFhLe1vG3r5DiDbmFn3JePaiAMr86cFch_lEVQcM0wtt0C9s1JigpEditY33_hFyXChg4lzZvl2Ms5erm_v2sg4TeWPRU8Lh4OQfq71yzT0O7XZthU0FUwUso3N9on7SiIQ1EmuXQ_GzcWKg270pOXdNwZlDoMa3Fj2ib-UT6vUePzIHkHYP7cH9glYtn2CGSxY0lcVqVeHDnqdfeGEQMsrAkas"/>
</div>
<div>
<p class="font-bold text-on-surface leading-tight">Aura Minimalist Watch</p>
<p class="text-xs text-on-surface-variant">Accessories • Unisex</p>
</div>
</div>
</td>
<td class="py-4 px-6">
<span class="font-mono text-xs text-outline bg-surface-container-low px-2 py-1 rounded">AUR-WAT-01W</span>
</td>
<td class="py-4 px-6 text-center">
<div class="flex flex-col items-center">
<span class="font-bold text-error">8</span>
<div class="w-12 h-1 bg-surface-container rounded-full mt-1 overflow-hidden">
<div class="bg-error h-full w-[15%]"></div>
</div>
<span class="text-[10px] text-error font-bold uppercase mt-1">Estoque Baixo</span>
</div>
</td>
<td class="py-4 px-6 font-semibold text-on-surface">R$ 890,00</td><td class="py-4 px-6 font-medium text-on-surface-variant">R$ 623,00</td><td class="py-4 px-6 font-bold text-primary">30%</td>
<td class="py-4 px-6">
<span class="text-outline-variant italic text-sm">Sem promoção</span>
</td>
<td class="py-4 px-6 text-right">
<div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined text-lg">edit</span>
</button>
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined text-lg">more_vert</span>
</button>
</div>
</td>
</tr>
<!-- Row 3 -->
<tr class="group hover:bg-primary-fixed/30 transition-colors">
<td class="py-4 px-6">
<input class="rounded border-outline-variant text-primary focus:ring-primary/20" type="checkbox"/>
</td>
<td class="py-4 px-6">
<div class="flex items-center gap-4">
<div class="h-12 w-12 rounded-lg bg-surface-container overflow-hidden flex-shrink-0">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Professional studio headphones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVQooUqJQkSkNPcNpy7jTUhkib-jGB4jCjkTdqBUYf5YVopDW7aDqIN_qHDWxSMo7JLkqjyKebiig4OteLYVI1Y9I5RK42Y6PN1YA9r40GSaYJYDDDS6LGYjheQ9AJW2PuFxI41Qxv95oj1g9fLA3opOpi5G3TWx6g14T5Q2KoH4OiCeK_Na3leMbZlset1nkfGx5ZJKFaKhfzIvMTdM5UUscRfJfJIlwpzLOw0k0FjIr_rHbdi_nlLvMw6dvEgOSnvCuefy__03o"/>
</div>
<div>
<p class="font-bold text-on-surface leading-tight">SonicPro Wireless</p>
<p class="text-xs text-on-surface-variant">Electronics • Audio</p>
</div>
</div>
</td>
<td class="py-4 px-6">
<span class="font-mono text-xs text-outline bg-surface-container-low px-2 py-1 rounded">SON-WL-X4</span>
</td>
<td class="py-4 px-6 text-center">
<div class="flex flex-col items-center">
<span class="font-bold text-on-surface">45</span>
<div class="w-12 h-1 bg-surface-container rounded-full mt-1 overflow-hidden">
<div class="bg-primary h-full w-[45%]"></div>
</div>
</div>
</td>
<td class="py-4 px-6 font-semibold text-on-surface">R$ 1.299,00</td><td class="py-4 px-6 font-medium text-on-surface-variant">R$ 909,30</td><td class="py-4 px-6 font-bold text-primary">30%</td>
<td class="py-4 px-6">
<span class="text-primary font-bold">R$ 999,00</span>
</td>
<td class="py-4 px-6 text-right">
<div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined text-lg">edit</span>
</button>
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined text-lg">more_vert</span>
</button>
</div>
</td>
</tr>
<!-- Row 4 -->
<tr class="group hover:bg-primary-fixed/30 transition-colors">
<td class="py-4 px-6">
<input class="rounded border-outline-variant text-primary focus:ring-primary/20" type="checkbox"/>
</td>
<td class="py-4 px-6">
<div class="flex items-center gap-4">
<div class="h-12 w-12 rounded-lg bg-surface-container overflow-hidden flex-shrink-0">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Classic canvas sneakers" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvT8ur1I3a54IsNvD0ZIah8GxXnUP2lPs3iWy2ePtSubUM6Ahyoj4rfJtzBibBIxW6o9CUZL29nh10WhO5Ejvn14o5aD9VkN8Nku8RPbzJQbdxSqo-7WeW_SLOJtkMp1izJOhT5z-NAiqiZj4FiUl5XeyA-OD32zDFmJh0J93ogKKWCILr6c3FPaa68OMpQx7ZA2-Ezy7lksybm22wdX6J7VkEo-lxivN30A1inBj4bdLlEtLeVPtTvpkd1xyvrDDsmefadVFXSX8"/>
</div>
<div>
<p class="font-bold text-on-surface leading-tight">Legacy Canvas Low</p>
<p class="text-xs text-on-surface-variant">Footwear • Unisex</p>
</div>
</div>
</td>
<td class="py-4 px-6">
<span class="font-mono text-xs text-outline bg-surface-container-low px-2 py-1 rounded">LEG-CAN-W1</span>
</td>
<td class="py-4 px-6 text-center">
<div class="flex flex-col items-center">
<span class="font-bold text-on-surface">0</span>
<div class="w-12 h-1 bg-surface-container rounded-full mt-1 overflow-hidden">
<div class="bg-outline-variant h-full w-[0%]"></div>
</div>
<span class="text-[10px] text-outline-variant font-bold uppercase mt-1">Sem estoque</span>
</div>
</td>
<td class="py-4 px-6 font-semibold text-on-surface">R$ 249,00</td><td class="py-4 px-6 font-medium text-on-surface-variant">R$ 174,30</td><td class="py-4 px-6 font-bold text-primary">30%</td>
<td class="py-4 px-6">
<span class="text-outline-variant italic text-sm">Sem promoção</span>
</td>
<td class="py-4 px-6 text-right">
<div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined text-lg">edit</span>
</button>
<button class="p-2 hover:bg-surface-container-highest rounded-full transition-colors text-on-surface-variant">
<span class="material-symbols-outlined text-lg">more_vert</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Table Footer/Pagination -->
<div class="px-6 py-4 flex items-center justify-between bg-surface-container-low/30">
<p class="text-sm text-on-surface-variant font-medium">Exibindo <span class="text-on-surface font-bold">1 - 10</span> de <span class="text-on-surface font-bold">1.284</span> produtos</p>
<div class="flex items-center gap-1">
<button class="p-2 hover:bg-surface-container rounded-lg text-outline-variant transition-colors">
<span class="material-symbols-outlined">chevron_left</span>
</button>
<button class="w-8 h-8 rounded-lg bg-primary text-white text-sm font-bold flex items-center justify-center">1</button>
<button class="w-8 h-8 rounded-lg hover:bg-surface-container text-on-surface text-sm font-medium flex items-center justify-center transition-colors">2</button>
<button class="w-8 h-8 rounded-lg hover:bg-surface-container text-on-surface text-sm font-medium flex items-center justify-center transition-colors">3</button>
<span class="px-1 text-outline-variant">...</span>
<button class="w-8 h-8 rounded-lg hover:bg-surface-container text-on-surface text-sm font-medium flex items-center justify-center transition-colors">129</button>
<button class="p-2 hover:bg-surface-container rounded-lg text-on-surface transition-colors">
<span class="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
</div>
<!-- Promotion Banner (Glassmorphism) -->
</div>
</main>
<!-- Contextual FAB (Bottom Mobile Navigation Shell replacement logic for desktop) -->
<div class="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest flex items-center justify-around h-16 border-t border-surface-container z-50">
<button class="flex flex-col items-center text-outline-variant">
<span class="material-symbols-outlined">home</span>
<span class="text-[10px] font-bold">Home</span>
</button>
<button class="flex flex-col items-center text-primary">
<span class="material-symbols-outlined" data-weight="fill">shopping_bag</span>
<span class="text-[10px] font-bold">Products</span>
</button>
<button class="h-12 w-12 -mt-10 bg-primary text-white rounded-full shadow-lg flex items-center justify-center">
<span class="material-symbols-outlined">add</span>
</button>
<button class="flex flex-col items-center text-outline-variant">
<span class="material-symbols-outlined">sell</span>
<span class="text-[10px] font-bold">Sales</span>
</button>
<button class="flex flex-col items-center text-outline-variant">
<span class="material-symbols-outlined">person</span>
<span class="text-[10px] font-bold">Account</span>
</button>
</div>
</body></html>

<!-- Lista de Produtos (Atualizada) -->
<!DOCTYPE html>

<html lang="pt-BR"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Registro de Promoções - Nuvem Atélier</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "tertiary-fixed-dim": "#b9c8d8",
              "on-primary-fixed-variant": "#0040a0",
              "error-container": "#ffdad6",
              "surface-container-lowest": "#ffffff",
              "surface-container-high": "#e8e8e8",
              "background": "#f9f9f9",
              "secondary-fixed-dim": "#bdc4f2",
              "outline": "#737785",
              "on-error-container": "#93000a",
              "inverse-primary": "#b2c5ff",
              "surface-container": "#eeeeee",
              "primary": "#003b93",
              "tertiary-fixed": "#d4e4f4",
              "surface-variant": "#e2e2e2",
              "on-surface": "#1a1c1c",
              "surface-container-highest": "#e2e2e2",
              "on-tertiary-container": "#c1d1e0",
              "on-primary-fixed": "#001847",
              "surface": "#f9f9f9",
              "secondary-fixed": "#dee0ff",
              "error": "#ba1a1a",
              "on-tertiary-fixed": "#0e1d28",
              "surface-tint": "#1457ca",
              "on-primary-container": "#bdcdff",
              "on-surface-variant": "#434653",
              "tertiary-container": "#4b5a67",
              "surface-container-low": "#f3f3f3",
              "surface-dim": "#dadada",
              "on-error": "#ffffff",
              "inverse-surface": "#2f3131",
              "on-tertiary": "#ffffff",
              "primary-fixed-dim": "#b2c5ff",
              "secondary": "#555c85",
              "outline-variant": "#c3c6d6",
              "primary-container": "#0050c3",
              "on-tertiary-fixed-variant": "#3a4855",
              "on-secondary-container": "#505780",
              "inverse-on-surface": "#f1f1f1",
              "secondary-container": "#c9cffe",
              "primary-fixed": "#dae2ff",
              "on-secondary-fixed": "#11183d",
              "on-primary": "#ffffff",
              "on-background": "#1a1c1c",
              "surface-bright": "#f9f9f9",
              "tertiary": "#34424f",
              "on-secondary-fixed-variant": "#3d446b",
              "on-secondary": "#ffffff"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Inter"]
            },
            borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.25rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      body {
        font-family: 'Inter', sans-serif;
        background-color: #f9f9f9;
      }
      details summary::-webkit-details-marker {
        display: none;
      }
    </style>
</head>
<body class="text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
<!-- TopNavBar -->
<header class="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#ffffff] dark:bg-slate-900 shadow-sm">
<div class="flex items-center gap-8">
<span class="text-xl font-black text-[#1a1c1c] dark:text-slate-100 tracking-tighter font-headline">Nuvem Atélier</span>
<nav class="hidden md:flex items-center space-x-6">
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 font-headline font-bold text-sm tracking-tight hover:bg-[#eeeeee] transition-colors px-3 py-2 rounded-lg" href="#">Painel</a>
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 font-headline font-bold text-sm tracking-tight hover:bg-[#eeeeee] transition-colors px-3 py-2 rounded-lg" href="#">Produtos</a>
<a class="text-[#0050C3] dark:text-blue-400 font-bold border-b-2 border-[#0050C3] font-headline text-sm tracking-tight px-3 py-2" href="#">Promoções</a>
</nav>
</div>
<div class="flex items-center gap-4">
<div class="flex items-center gap-2">
<button class="p-2 text-on-surface-variant hover:bg-surface-container transition-colors rounded-full">
<span class="material-symbols-outlined">notifications</span>
</button>
<button class="p-2 text-on-surface-variant hover:bg-surface-container transition-colors rounded-full">
<span class="material-symbols-outlined">help</span>
</button>
<button class="p-2 text-on-surface-variant hover:bg-surface-container transition-colors rounded-full">
<span class="material-symbols-outlined">settings</span>
</button>
</div>
<div class="w-8 h-8 rounded-full bg-surface-container overflow-hidden">
<img alt="User Profile Avatar" class="w-full h-full object-cover" data-alt="Professional user profile headshot portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTxRGH8uYomIYJbaEU5zj4ZCPRgtEQqa1nH9rZYGFvPoulvIR_eOLH8iaebq82lPYIZhY9r-RmWLEn6-qyOncvmxrTpO1Nu4d3VjxPed887glS8zqbl6N37l9D1iMqpVAPjun1m1fNxdO_CSMr5QWEO9BdEe9U67bdBo_ub0zxyt93oYA3leU0fUdrBCpdqr2A87bCh4lQ9shVZFFkyvCNOcj58A1GdE5eAIDv739qxZZwP_bAUJ2qA2lKnArU9LB97Cq02XMDR1g"/>
</div>
</div>
</header>
<!-- SideNavBar -->
<aside class="fixed left-0 top-0 h-full flex flex-col p-4 space-y-2 bg-[#eeeeee] dark:bg-slate-950 w-64 pt-20 hidden md:flex">
<div class="px-4 py-6">
<h2 class="font-headline font-bold text-lg text-[#1a1c1c] dark:text-white">Commerce Engine</h2>
<p class="text-xs text-on-surface-variant opacity-70">Management Suite</p>
</div>
<div class="space-y-1">
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] transition-all font-medium text-sm rounded-lg hover:bg-[#f9f9f9]/50" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span>Painel</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] transition-all font-medium text-sm rounded-lg hover:bg-[#f9f9f9]/50" href="#">
<span class="material-symbols-outlined">shopping_bag</span>
<span>Produtos</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] transition-all font-medium text-sm rounded-lg hover:bg-[#f9f9f9]/50" href="#">
<span class="material-symbols-outlined">cloud_upload</span>
<span>Importação</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 bg-[#ffffff] dark:bg-slate-800 text-[#0050C3] dark:text-blue-300 rounded-lg shadow-sm font-semibold text-sm" href="#">
<span class="material-symbols-outlined">sell</span>
<span>Promoções</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] transition-all font-medium text-sm rounded-lg hover:bg-[#f9f9f9]/50" href="#">
<span class="material-symbols-outlined">analytics</span>
<span>Processamento de Dados</span>
</a>
</div>
<div class="mt-auto border-t border-outline-variant/20 pt-4">
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-primary transition-all font-medium text-sm rounded-lg" href="#">
<span class="material-symbols-outlined">contact_support</span>
<span>Suporte</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-error transition-all font-medium text-sm rounded-lg" href="#">
<span class="material-symbols-outlined">logout</span>
<span>Sair</span>
</a>
</div>
</aside>
<!-- Main Content Area -->
<main class="md:pl-64 pt-16 min-h-screen">
<div class="p-8 max-w-7xl mx-auto">
<!-- Header Section -->
<header class="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
<div>
<h1 class="text-4xl font-black font-headline tracking-tight text-on-surface">Promoções</h1>
<p class="text-on-surface-variant mt-2 max-w-lg">Crie e gerencie suas campanhas sazonais e descontos de produtos no ateliê digital.</p>
</div>
<div class="flex gap-3">
<button class="px-6 py-3 rounded-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface font-semibold text-sm hover:bg-surface-container-low transition-all">Exportar Relatório</button>
<button class="px-6 py-3 rounded-full bg-[#0050C3] text-white font-bold text-sm shadow-lg shadow-primary/20 active:scale-95 transition-all">Nova Campanha</button>
</div>
</header>
<!-- Registration Grid -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
<!-- Left Column: Registration Form -->
<section class="lg:col-span-5 space-y-6">
<div class="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10">
<h2 class="text-xl font-bold font-headline mb-6">Criar Promoção</h2>
<form class="space-y-6">
<!-- Campaign Selection -->
<div class="space-y-2">
<label class="text-sm font-semibold text-on-surface-variant px-1">Nome da Campanha</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">campaign</span>
<input class="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-sm transition-all placeholder:text-outline" placeholder="Promoção de Verão 2024..." type="text"/>
</div>
</div>
<!-- Product Search -->
<div class="space-y-2">
<label class="text-sm font-semibold text-on-surface-variant px-1">Buscar Produto</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">search</span>
<input class="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-sm transition-all placeholder:text-outline" placeholder="Código ou descrição do produto..." type="text"/>
</div>
</div>
<div class="grid grid-cols-1 gap-6">
<div class="space-y-2">
<label class="text-sm font-semibold text-on-surface-variant px-1">Valor Promocional (R$)</label>
<input class="w-full px-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-sm" placeholder="Promoção de Verão 2024..." type="number"/>
</div>
<div class="grid grid-cols-2 gap-4">
<div class="space-y-2">
<label class="text-sm font-semibold text-on-surface-variant px-1">Data de Início</label>
<input class="w-full px-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-sm" placeholder="Promoção de Verão 2024..." type="date"/>
</div>
<div class="space-y-2">
<label class="text-sm font-semibold text-on-surface-variant px-1">Data de Término</label>
<input class="w-full px-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-sm" placeholder="Código ou descrição do produto..." type="date"/>
</div>
</div>
</div>
<div class="pt-4">
<button class="w-full py-4 bg-[#0050C3] text-white font-bold rounded-xl shadow-md hover:shadow-xl transition-all active:scale-[0.98]" type="submit">Cadastrar Promoção</button>
</div>
</form>
</div>
<!-- Selected Product Preview -->
<div class="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 border-dashed flex items-center justify-center min-h-[140px]">
<div class="text-center">
<span class="material-symbols-outlined text-4xl text-outline mb-2">inventory_2</span>
<p class="text-sm text-on-surface-variant">Selecione um produto para ver os detalhes aqui</p>
</div>
</div>
</section>
<!-- Right Column: Active Campaigns List -->
<section class="lg:col-span-7 space-y-6">
<div class="flex items-center justify-between mb-2">
<h2 class="text-xl font-bold font-headline">Campanhas Ativas</h2>
<span class="px-3 py-1 bg-primary-fixed text-on-primary-fixed text-xs font-bold rounded-full">4 Ativas</span>
</div>
<div class="space-y-4">
<!-- Campaign 1 -->
<details class="group bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 transition-all">
<summary class="flex items-center gap-4 p-5 cursor-pointer list-none list-inside">
<div class="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center flex-shrink-0">
<span class="material-symbols-outlined text-primary">campaign</span>
</div>
<div class="flex-grow">
<div class="flex items-center justify-between">
<h3 class="font-bold text-on-surface">Lançamento Temporada de Verão</h3>
<span class="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider rounded-full">EM CURSO</span>
</div>
<div class="flex items-center gap-4 text-xs text-on-surface-variant mt-1">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">calendar_today</span> 12 Oct - 30 Oct</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">inventory</span> 12 Produtos</span>
</div>
</div>
<span class="material-symbols-outlined text-outline group-open:rotate-180 transition-transform">expand_more</span>
</summary>
<div class="px-5 pb-5 pt-2 border-t border-outline-variant/5">
<div class="space-y-3">
<div class="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg">
<img alt="Nike Air Max" class="w-10 h-10 rounded object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMyn8acFV4MwNuAZ2Po3j8cEIGh-lJUdeqeikZaxdfgc0AOjHSEHtIBsmXsV7xRzDir2tjZOZlKEWeFwmzrOs6YelB7XvqKwNozpo-C6RWSs_cGqH4CHhYgk1avrpC1YgLIUfriLJ6Sncf8isicYHt3Zeo_rV-CNF3yfPZpNelWohta-wnwI09RmOvJzYOHzbzUElFUNXJSfcQAKQdYRXofSlhTUm0qsuSLew9bp9h7UN2TCiXRQWxRSywlVz_Bc1Qgql8Qf5nR8E"/>
<div class="flex-grow">
<p class="text-xs font-bold text-on-surface">Nike Air Max 270</p>
<p class="text-[10px] text-primary font-bold">R$ 499,90</p>
</div>
<div class="flex gap-1">
<button class="p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded"><span class="material-symbols-outlined text-sm">edit</span></button>
<button class="p-1.5 text-error hover:bg-error-container/20 rounded"><span class="material-symbols-outlined text-sm">delete</span></button>
</div>
</div>
<div class="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg">
<img alt="Beats Studio" class="w-10 h-10 rounded object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKkPfqjavkoIi1Dqh6K9Hn4PTjQvdGaT0lvZc0cC_0IDeJdGEAC-CSnx7Bk1l1UUh6rB_PpCM7-3QnFVYdDs3GppzqFjSI1-UcNR4m1A9hF3vKyE6SNlfFewunagbirxf3oocBOR3Pa175MDN4A9wSCj541B5w_GQtzRFkVcsdwgdJZZPncybejARFQLUX-MLufAfxLRF2EAeX5n3nDPK_ibED9nNUzdSIORNJ-FXyxq1qscBzH7igGgb98gkGVW1nSQD2jPXVZpg"/>
<div class="flex-grow">
<p class="text-xs font-bold text-on-surface">Beats Studio Pro</p>
<p class="text-[10px] text-primary font-bold">R$ 1.200,00</p>
</div>
<div class="flex gap-1">
<button class="p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded"><span class="material-symbols-outlined text-sm">edit</span></button>
<button class="p-1.5 text-error hover:bg-error-container/20 rounded"><span class="material-symbols-outlined text-sm">delete</span></button>
</div>
</div>
</div>
</div>
</details>
<!-- Campaign 2 -->
<details class="group bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 transition-all">
<summary class="flex items-center gap-4 p-5 cursor-pointer list-none list-inside">
<div class="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center flex-shrink-0">
<span class="material-symbols-outlined text-primary">schedule</span>
</div>
<div class="flex-grow">
<div class="flex items-center justify-between">
<h3 class="font-bold text-on-surface">Semana de Relógios de Luxo</h3>
<span class="px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-black uppercase tracking-wider rounded-full">EM BREVE</span>
</div>
<div class="flex items-center gap-4 text-xs text-on-surface-variant mt-1">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">calendar_today</span> 01 Nov - 15 Nov</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">inventory</span> 4 Produtos</span>
</div>
</div>
<span class="material-symbols-outlined text-outline group-open:rotate-180 transition-transform">expand_more</span>
</summary>
<div class="px-5 pb-5 pt-2 border-t border-outline-variant/5">
<div class="space-y-3">
<div class="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg">
<img alt="White Watch" class="w-10 h-10 rounded object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHx_FRA1h3U3oA9jTmrveU7p0u2kuhM8rJp7Uap5tb0HavptkXE6GU_fNoJgBp7O7a-Mz6lkW6Nm93Ab2CAFHnMAzo9GrZ4wwcU2mv5qmeE3oFqRdcBi4BorrY_ZCojq_hkZBLFc2ytA8VNJAQLyNTNVK8wEcTOXEDhP097k9V73SKUbOzx2J2xjKfW61-Vo_AAPsEDKFVydXikystZ1phjPqAoIJZbjjvWHHNaS5REUdt_f56QYxOmjgBer0Lk5PslQsTzsAjuU8"/>
<div class="flex-grow">
<p class="text-xs font-bold text-on-surface">Minimalist Watch Silver</p>
<p class="text-[10px] text-primary font-bold">R$ 285,00</p>
</div>
<div class="flex gap-1">
<button class="p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded"><span class="material-symbols-outlined text-sm">edit</span></button>
<button class="p-1.5 text-error hover:bg-error-container/20 rounded"><span class="material-symbols-outlined text-sm">delete</span></button>
</div>
</div>
</div>
</div>
</details>
</div>
<div class="flex justify-center pt-6">
<button class="flex items-center gap-2 px-8 py-3 text-sm font-bold text-primary hover:bg-primary-fixed/50 transition-colors rounded-full">Carregar mais campanhas <span class="material-symbols-outlined">keyboard_arrow_down</span></button>
</div>
</section>
</div>
<!-- Dashboard Analytics -->
<div class="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
<div class="bg-primary-container/10 p-6 rounded-xl space-y-2">
<p class="text-xs font-bold text-primary uppercase tracking-widest">IMPACTO NA RECEITA</p>
<p class="text-3xl font-black font-headline text-primary">+24.8%</p>
<p class="text-[10px] text-on-surface-variant">Comparado ao mês passado</p>
</div>
<div class="bg-surface-container-lowest p-6 rounded-xl space-y-2">
<p class="text-xs font-bold text-on-surface-variant uppercase tracking-widest">DESCONTOS ATIVOS</p>
<p class="text-3xl font-black font-headline text-on-surface">112</p>
<div class="flex -space-x-2">
<div class="w-6 h-6 rounded-full bg-blue-100 border-2 border-white shadow-sm"></div>
<div class="w-6 h-6 rounded-full bg-blue-200 border-2 border-white shadow-sm"></div>
<div class="w-6 h-6 rounded-full bg-blue-300 border-2 border-white shadow-sm"></div>
</div>
</div>
<div class="bg-surface-container-lowest p-6 rounded-xl space-y-2">
<p class="text-xs font-bold text-on-surface-variant uppercase tracking-widest">DESCONTO MÉDIO</p>
<p class="text-3xl font-black font-headline text-on-surface">15%</p>
<p class="text-[10px] text-on-surface-variant">Otimização sugerida</p>
</div>
<div class="bg-tertiary-container text-white p-6 rounded-xl space-y-2">
<p class="text-xs font-bold text-tertiary-fixed-dim uppercase tracking-widest">EXPIRANDO EM BREVE</p>
<p class="text-3xl font-black font-headline">03</p>
<p class="text-[10px] text-tertiary-fixed-dim">Próximas 48 horas</p>
</div>
</div>
</div>
</main>
<!-- BottomNavBar (Mobile Only) -->
<nav class="md:hidden fixed bottom-0 left-0 w-full bg-[#ffffff] h-16 flex justify-around items-center px-4 z-50 border-t border-outline-variant/10">
<button class="flex flex-col items-center gap-1 text-[#1a1c1c] opacity-70">
<span class="material-symbols-outlined">dashboard</span>
<span class="text-[10px] font-bold">Painel</span>
</button>
<button class="flex flex-col items-center gap-1 text-[#1a1c1c] opacity-70">
<span class="material-symbols-outlined">shopping_bag</span>
<span class="text-[10px] font-bold">Produtos</span>
</button>
<button class="flex flex-col items-center gap-1 text-[#0050C3]">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">sell</span>
<span class="text-[10px] font-bold">Promoções</span>
</button>
<button class="flex flex-col items-center gap-1 text-[#1a1c1c] opacity-70">
<span class="material-symbols-outlined">analytics</span>
<span class="text-[10px] font-bold">Dados</span>
</button>
</nav>
</body></html>

<!-- Cadastro de Promoções (Português) -->
<!DOCTYPE html>

<html lang="pt-BR"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              "tertiary-fixed-dim": "#b9c8d8",
              "on-primary-fixed-variant": "#0040a0",
              "error-container": "#ffdad6",
              "surface-container-lowest": "#ffffff",
              "surface-container-high": "#e8e8e8",
              "background": "#f9f9f9",
              "secondary-fixed-dim": "#bdc4f2",
              "outline": "#737785",
              "on-error-container": "#93000a",
              "inverse-primary": "#b2c5ff",
              "surface-container": "#eeeeee",
              "primary": "#003b93",
              "tertiary-fixed": "#d4e4f4",
              "surface-variant": "#e2e2e2",
              "on-surface": "#1a1c1c",
              "surface-container-highest": "#e2e2e2",
              "on-tertiary-container": "#c1d1e0",
              "on-primary-fixed": "#001847",
              "surface": "#f9f9f9",
              "secondary-fixed": "#dee0ff",
              "error": "#ba1a1a",
              "on-tertiary-fixed": "#0e1d28",
              "surface-tint": "#1457ca",
              "on-primary-container": "#bdcdff",
              "on-surface-variant": "#434653",
              "tertiary-container": "#4b5a67",
              "surface-container-low": "#f3f3f3",
              "surface-dim": "#dadada",
              "on-error": "#ffffff",
              "inverse-surface": "#2f3131",
              "on-tertiary": "#ffffff",
              "primary-fixed-dim": "#b2c5ff",
              "secondary": "#555c85",
              "outline-variant": "#c3c6d6",
              "primary-container": "#0050c3",
              "on-tertiary-fixed-variant": "#3a4855",
              "on-secondary-container": "#505780",
              "inverse-on-surface": "#f1f1f1",
              "secondary-container": "#c9cffe",
              "primary-fixed": "#dae2ff",
              "on-secondary-fixed": "#11183d",
              "on-primary": "#ffffff",
              "on-background": "#1a1c1c",
              "surface-bright": "#f9f9f9",
              "tertiary": "#34424f",
              "on-secondary-fixed-variant": "#3d446b",
              "on-secondary": "#ffffff"
            },
            fontFamily: {
              "headline": ["Plus Jakarta Sans"],
              "body": ["Inter"],
              "label": ["Inter"]
            },
            borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
          },
        },
      }
    </script>
<style>
      .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      }
      .glass-card {
        background: rgba(255, 255, 255, 0.7);
        backdrop-filter: blur(12px);
      }
    </style>
</head>
<body class="bg-surface font-body text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
<!-- TopNavBar -->
<header class="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#ffffff] dark:bg-slate-900">
<div class="flex items-center gap-8">
<span class="text-xl font-black text-[#1a1c1c] dark:text-slate-100 tracking-tighter font-headline">Nuvem Atélier</span>
<div class="hidden md:flex items-center gap-6">
<nav class="flex gap-6 font-headline font-bold text-sm tracking-tight">
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 hover:bg-[#eeeeee] dark:hover:bg-slate-800 transition-colors px-2 py-1 rounded" href="#">Painel</a>
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 hover:bg-[#eeeeee] dark:hover:bg-slate-800 transition-colors px-2 py-1 rounded" href="#">Produtos</a>
<a class="text-[#1a1c1c] dark:text-slate-400 opacity-70 hover:bg-[#eeeeee] dark:hover:bg-slate-800 transition-colors px-2 py-1 rounded" href="#">Importação</a>
<a class="text-[#0050C3] dark:text-blue-400 font-bold border-b-2 border-[#0050C3] px-2 py-1" href="#">Processamento de Dados</a>
</nav>
</div>
</div>
<div class="flex items-center gap-4">
<div class="flex items-center gap-2">
<button class="p-2 rounded-full hover:bg-[#eeeeee] dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-[#1a1c1c] dark:text-slate-400">notifications</span>
</button>
<button class="p-2 rounded-full hover:bg-[#eeeeee] dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-[#1a1c1c] dark:text-slate-400">help</span>
</button>
<button class="p-2 rounded-full hover:bg-[#eeeeee] dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-[#1a1c1c] dark:text-slate-400">settings</span>
</button>
</div>
<img class="w-8 h-8 rounded-full border border-outline-variant" data-alt="User profile photo avatar circular" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWlQIHT_koZ9BAXbS_jOuNee8y9xPQ9OX2VNvd-JA77X70xxjRI-pBwj0cWzR0HurVdUTomSqrDCU8EJOdWBctPoee3SKsilHkW4RHtxP3Oyi3dMdVgSZUUnHe0BJxaDRDEaBl10KILzFxoqxNjWduqhVXM-W4-benpBSb3fZ9Kq2Gbw4EV9c034gIITTEGP53AIiSI0IIvOJ7AJBLr7OR4KueF8_LA4Z9bsb4-rzuSuFqoUHIqbu26BuLmufCg_UGGhLufM1G9TQ"/>
</div>
</header>
<!-- SideNavBar -->
<aside class="fixed left-0 top-0 h-full hidden md:flex flex-col p-4 space-y-2 bg-[#eeeeee] dark:bg-slate-950 w-64 pt-20">
<div class="mb-8 px-2">
<h2 class="font-headline font-bold text-lg text-[#1a1c1c] dark:text-white">Commerce Engine</h2>
<p class="text-xs text-outline font-medium">Management Suite</p>
</div>
<nav class="flex-1 space-y-1">
<a class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] hover:bg-[#f9f9f9]/50 dark:hover:bg-slate-900 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined text-lg">dashboard</span>
<span>Painel</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] hover:bg-[#f9f9f9]/50 dark:hover:bg-slate-900 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined text-lg">shopping_bag</span>
<span>Produtos</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] hover:bg-[#f9f9f9]/50 dark:hover:bg-slate-900 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined text-lg">cloud_upload</span>
<span>Importação</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] hover:bg-[#f9f9f9]/50 dark:hover:bg-slate-900 transition-all rounded-lg" href="#">
<span class="material-symbols-outlined text-lg">sell</span>
<span>Promoções</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-sm font-semibold bg-[#ffffff] dark:bg-slate-800 text-[#0050C3] dark:text-blue-300 rounded-lg shadow-sm" href="#">
<span class="material-symbols-outlined text-lg" style="font-variation-settings: 'FILL' 1;">analytics</span>
<span>Processamento de Dados</span>
</a>
</nav>
<div class="pt-4 mt-4 border-t border-outline-variant/20 space-y-1">
<a class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#1a1c1c] dark:text-slate-400 hover:text-[#0050C3] rounded-lg" href="#">
<span class="material-symbols-outlined text-lg">contact_support</span>
<span>Suporte</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#1a1c1c] dark:text-slate-400 hover:text-error rounded-lg" href="#">
<span class="material-symbols-outlined text-lg">logout</span>
<span>Sair</span>
</a>
</div>
</aside>
<!-- Main Content Canvas -->
<main class="md:ml-64 pt-24 pb-12 px-8 min-h-screen">
<div class="max-w-6xl mx-auto">
<!-- Header Section -->
<div class="mb-12">
<h1 class="font-headline font-extrabold text-4xl text-on-surface tracking-tight mb-2">Processamento de Dados e Exportação</h1>
<p class="text-on-surface-variant max-w-2xl leading-relaxed">Gerencie e execute fluxos de integração de dados entre canais de venda e ferramentas administrativas com precisão editorial.</p>
</div>
<!-- Bento Grid Main Actions -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
<!-- Action Card 1 -->
<div class="group relative overflow-hidden bg-surface-container-lowest rounded-xl p-8 transition-all hover:shadow-xl hover:shadow-primary/5">
<div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-12 -mt-12 group-hover:scale-110 transition-transform"></div>
<div class="relative z-10 h-full flex flex-col">
<div class="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-primary text-2xl">sync_alt</span>
</div>
<h3 class="font-headline font-bold text-xl mb-3 pr-4 leading-snug">Gerar Atualização de Estoque/Site</h3>
<p class="text-sm text-on-surface-variant mb-8 flex-1">Sincronize inventário em tempo real com sua plataforma de e-commerce.</p>
<button class="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-3 rounded-full font-bold flex items-center justify-center gap-2 active:scale-95 duration-150 ease-in-out"><span class="material-symbols-outlined text-lg">table_chart</span> Exportar XLSX</button>
</div>
</div>
<!-- Action Card 2 -->
<div class="group relative overflow-hidden bg-surface-container-lowest rounded-xl p-8 transition-all hover:shadow-xl hover:shadow-primary/5">
<div class="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full -mr-12 -mt-12 group-hover:scale-110 transition-transform"></div>
<div class="relative z-10 h-full flex flex-col">
<div class="w-12 h-12 rounded-lg bg-secondary-fixed flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-secondary text-2xl">point_of_sale</span>
</div>
<h3 class="font-headline font-bold text-xl mb-3 pr-4 leading-snug">Gerar Importação para PDV</h3>
<p class="text-sm text-on-surface-variant mb-8 flex-1">Prepare pacotes de dados formatados para sistemas de frente de caixa.</p>
<div class="flex flex-col gap-2">
<button class="w-full border-2 border-primary text-primary hover:bg-primary/5 py-2 rounded-full text-sm font-bold flex items-center justify-center gap-2 active:scale-95 duration-150 ease-in-out"><span class="material-symbols-outlined text-lg">table_chart</span> Exportar XLSX</button>
</div>
</div>
</div>
<!-- Action Card 3 -->
<div class="group relative overflow-hidden bg-surface-container-lowest rounded-xl p-8 transition-all hover:shadow-xl hover:shadow-primary/5">
<div class="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-bl-full -mr-12 -mt-12 group-hover:scale-110 transition-transform"></div>
<div class="relative z-10 h-full flex flex-col">
<div class="w-12 h-12 rounded-lg bg-tertiary-fixed flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-tertiary text-2xl">campaign</span>
</div>
<h3 class="font-headline font-bold text-xl mb-3 pr-4 leading-snug">Gerar Lista de Promoções Cadastradas</h3>
<p class="text-sm text-on-surface-variant mb-8 flex-1">Relatório completo de campanhas ativas e agendadas para auditoria.</p>
<button class="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-3 rounded-full font-bold flex items-center justify-center gap-2 active:scale-95 duration-150 ease-in-out"><span class="material-symbols-outlined text-lg">table_chart</span> Exportar XLSX</button>
</div>
</div>
<!-- Action Card 4 -->
<div class="group relative overflow-hidden bg-surface-container-lowest rounded-xl p-8 transition-all hover:shadow-xl hover:shadow-primary/5">
<div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-12 -mt-12 group-hover:scale-110 transition-transform"></div>
<div class="relative z-10 h-full flex flex-col">
<div class="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-primary text-2xl">local_shipping</span>
</div>
<h3 class="font-headline font-bold text-xl mb-3 pr-4 leading-snug">Gerar importação para PDV com frete</h3>
<p class="text-sm text-on-surface-variant mb-8 flex-1">Exportação completa incluindo tabelas de frete e regras de entrega.</p>
<button class="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-3 rounded-full font-bold flex items-center justify-center gap-2 active:scale-95 duration-150 ease-in-out"><span class="material-symbols-outlined text-lg">table_chart</span> Exportar XLSX</button>
</div>
</div>
<!-- Action Card 5 - New Promotion Import -->
<div class="group relative overflow-hidden bg-surface-container-lowest rounded-xl p-8 transition-all hover:shadow-xl hover:shadow-primary/5">
<div class="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full -mr-12 -mt-12 group-hover:scale-110 transition-transform"></div>
<div class="relative z-10 h-full flex flex-col">
<div class="w-12 h-12 rounded-lg bg-secondary-fixed flex items-center justify-center mb-6">
<span class="material-symbols-outlined text-secondary text-2xl">local_offer</span>
</div>
<h3 class="font-headline font-bold text-xl mb-3 pr-4 leading-snug">Gerar Importação de promoção para o PDV</h3>
<p class="text-sm text-on-surface-variant mb-8 flex-1">Sincronize campanhas promocionais e descontos diretamente com os terminais de venda.</p>
<button class="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-3 rounded-full font-bold flex items-center justify-center gap-2 active:scale-95 duration-150 ease-in-out">
<span class="material-symbols-outlined text-lg">table_chart</span> Exportar XLSX
    </button>
</div>
</div></div>
<!-- Activity Log Section -->
<div class="bg-surface-container-lowest rounded-xl p-8">
<div class="flex items-center justify-between mb-8">
<div>
<h2 class="font-headline font-bold text-2xl text-on-surface">Histórico Recente</h2>
<p class="text-sm text-on-surface-variant">Log de atividades e exportações processadas</p>
</div>
<button class="text-primary font-bold text-sm flex items-center gap-1 hover:underline"><span class="material-symbols-outlined text-lg">table_chart</span> Ver histórico completo</button>
</div>
<div class="space-y-4">
<!-- Log Item 1 -->
<div class="flex items-center gap-6 p-4 bg-surface hover:bg-primary-fixed/30 transition-colors rounded-lg group">
<div class="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-green-600">check_circle</span>
</div>
<div class="flex-1">
<p class="font-semibold text-on-surface">Atualização de Estoque Site - <span class="text-on-surface-variant font-normal">v24.01.12</span></p>
<p class="text-xs text-outline uppercase tracking-wider font-bold">Hoje às 14:35 • 1.240 itens processados</p>
</div>
<div class="flex items-center gap-3">
<span class="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full text-xs font-bold uppercase">COMPLETO</span>
<button class="p-2 text-on-surface-variant hover:text-primary transition-colors"><span class="material-symbols-outlined text-lg">table_chart</span> Exportar XLSX</button>
</div>
</div>
<!-- Log Item 2 -->
<div class="flex items-center gap-6 p-4 bg-surface hover:bg-primary-fixed/30 transition-colors rounded-lg">
<div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-primary">history</span>
</div>
<div class="flex-1">
<p class="font-semibold text-on-surface">Lista de Promoções Cadastradas - <span class="text-on-surface-variant font-normal">Jan_Campaigns</span></p>
<p class="text-xs text-outline uppercase tracking-wider font-bold">Ontem às 09:12 • 42 campanhas</p>
</div>
<div class="flex items-center gap-3">
<span class="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full text-xs font-bold uppercase">COMPLETO</span>
<button class="p-2 text-on-surface-variant hover:text-primary transition-colors"><span class="material-symbols-outlined text-lg">table_chart</span> Exportar XLSX</button>
</div>
</div>
<!-- Log Item 3 -->
<div class="flex items-center gap-6 p-4 bg-surface hover:bg-primary-fixed/30 transition-colors rounded-lg opacity-80">
<div class="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-error">error</span>
</div>
<div class="flex-1">
<p class="font-semibold text-on-surface">Importação para PDV - <span class="text-on-surface-variant font-normal">Store_A_Sync</span></p>
<p class="text-xs text-outline uppercase tracking-wider font-bold">12 Jan às 18:20 • Erro de conexão com servidor</p>
</div>
<div class="flex items-center gap-3">
<span class="px-3 py-1 bg-error-container text-on-error-container rounded-full text-xs font-bold uppercase">FALHOU</span>
<button class="p-2 text-primary hover:text-primary-container transition-colors"><span class="material-symbols-outlined text-lg">table_chart</span> Exportar XLSX</button>
</div>
</div>
<!-- Log Item 4 -->
<div class="flex items-center gap-6 p-4 bg-surface hover:bg-primary-fixed/30 transition-colors rounded-lg">
<div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
<span class="material-symbols-outlined text-primary">history</span>
</div>
<div class="flex-1">
<p class="font-semibold text-on-surface">Atualização de Estoque Site - <span class="text-on-surface-variant font-normal">v24.01.10</span></p>
<p class="text-xs text-outline uppercase tracking-wider font-bold">11 Jan às 10:45 • 1.198 itens processados</p>
</div>
<div class="flex items-center gap-3">
<span class="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full text-xs font-bold uppercase">COMPLETO</span>
<button class="p-2 text-on-surface-variant hover:text-primary transition-colors"><span class="material-symbols-outlined text-lg">table_chart</span> Exportar XLSX</button>
</div>
</div>
</div>
</div>
</div>
</main>
<!-- BottomNavBar for Mobile -->
<nav class="md:hidden fixed bottom-0 w-full bg-surface-container-lowest h-16 flex items-center justify-around z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
<a class="flex flex-col items-center gap-1 text-on-surface-variant opacity-70" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span class="text-[10px] font-bold uppercase tracking-tighter">Painel</span>
</a>
<a class="flex flex-col items-center gap-1 text-on-surface-variant opacity-70" href="#">
<span class="material-symbols-outlined">shopping_bag</span>
<span class="text-[10px] font-bold uppercase tracking-tighter">Prod</span>
</a>
<a class="flex flex-col items-center gap-1 text-primary" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">analytics</span>
<span class="text-[10px] font-bold uppercase tracking-tighter">Dados</span>
</a>
<a class="flex flex-col items-center gap-1 text-on-surface-variant opacity-70" href="#">
<span class="material-symbols-outlined">sell</span>
<span class="text-[10px] font-bold uppercase tracking-tighter">Promo</span>
</a>
<a class="flex flex-col items-center gap-1 text-on-surface-variant opacity-70" href="#">
<span class="material-symbols-outlined">settings</span>
<span class="text-[10px] font-bold uppercase tracking-tighter">Config</span>
</a>
</nav>
</body></html>