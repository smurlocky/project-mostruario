"""Dados iniciais do mostruário do Ateliê Mariá.

Os preços são armazenados em centavos para evitar erros de ponto flutuante.
"""

PRODUCTS = [
    {
        "slug": "camiseta-essencial-pima",
        "name": "Camiseta Essencial Pima",
        "category": "Camisetas",
        "short_description": "Algodão pima macio, caimento reto e costura reforçada. A base que resolve qualquer look.",
        "description": (
            "Nossa camiseta mais vendida nasceu de um pedido simples: uma peça que aguente o dia inteiro "
            "e continue bonita depois de muitas lavagens. O algodão pima de fio longo deixa o toque mais "
            "macio, reduz o bolinamento e mantém a cor por mais tempo. O caimento é reto, com ombro no lugar "
            "e gola que não cede."
        ),
        "price_cents": 12900,
        "original_price_cents": 15900,
        "image": "/products/camiseta-essencial.svg",
        "image_alt": "Ilustração de uma camiseta areia de manga curta com gola redonda",
        "colors": [
            {"name": "Areia", "hex": "#D9C7AE"},
            {"name": "Preto", "hex": "#23201D"},
            {"name": "Off-white", "hex": "#F1ECE2"},
        ],
        "sizes": ["P", "M", "G", "GG"],
        "stock": 18,
        "rating": 4.8,
        "review_count": 126,
        "sales_week": 42,
        "badge": "Mais vendida",
        "featured": 1,
        "composition": "100% algodão pima",
        "care": "Lavar à mão ou máquina em ciclo delicado, água fria. Secar na sombra.",
        "fit": "Caimento reto. A modelo veste M e tem 1,70 m.",
    },
    {
        "slug": "camisa-linho-areia",
        "name": "Camisa de Linho Areia",
        "category": "Camisas",
        "short_description": "Linho lavado com botões de coco. Leve, respirável e feita para o calor da Paraíba.",
        "description": (
            "O linho é aquele tecido que melhora com o uso. Esta camisa foi lavada em pedra para chegar "
            "macia na primeira vez que você vestir. Tem modelagem levemente ampla, bolso frontal e botões "
            "de coco. Use aberta sobre a camiseta ou fechada com a calça wide leg."
        ),
        "price_cents": 21900,
        "original_price_cents": 25900,
        "image": "/products/camisa-linho.svg",
        "image_alt": "Ilustração de uma camisa de linho areia com botões e bolso frontal",
        "colors": [
            {"name": "Areia", "hex": "#D9C7AE"},
            {"name": "Branco", "hex": "#F4F1EA"},
            {"name": "Terracota", "hex": "#A95534"},
        ],
        "sizes": ["P", "M", "G", "GG"],
        "stock": 9,
        "rating": 4.7,
        "review_count": 84,
        "sales_week": 27,
        "badge": "Novo",
        "featured": 1,
        "composition": "100% linho",
        "care": "Lavar em água fria com sabão neutro. Não usar secadora. Passar úmida.",
        "fit": "Modelagem levemente ampla. A modelo veste P e tem 1,68 m.",
    },
    {
        "slug": "vestido-midi-terracota",
        "name": "Vestido Midi Terracota",
        "category": "Vestidos",
        "short_description": "Viscose fluida com amarração na cintura. Do almoço ao fim da noite, sem trocar de roupa.",
        "description": (
            "Um vestido midi que abraça sem apertar. A viscose de gramatura média cai bem e não marca. "
            "A amarração na cintura permite ajustar a silhueta e o decote em V é discreto o suficiente para "
            "o dia e elegante o bastante para a noite. Forro parcial na saia."
        ),
        "price_cents": 28900,
        "original_price_cents": 34900,
        "image": "/products/vestido-midi.svg",
        "image_alt": "Ilustração de um vestido midi terracota com decote em V e amarração na cintura",
        "colors": [
            {"name": "Terracota", "hex": "#A95534"},
            {"name": "Oliva", "hex": "#6E7450"},
            {"name": "Off-white", "hex": "#F1ECE2"},
        ],
        "sizes": ["P", "M", "G"],
        "stock": 4,
        "rating": 4.9,
        "review_count": 203,
        "sales_week": 61,
        "badge": "Últimas unidades",
        "featured": 1,
        "composition": "97% viscose, 3% elastano. Forro: 100% poliéster.",
        "care": "Lavar à mão em água fria. Secar na sombra. Passar em temperatura baixa.",
        "fit": "Ajustável na cintura. A modelo veste P e tem 1,72 m.",
    },
    {
        "slug": "calca-wide-leg-oliva",
        "name": "Calça Wide Leg Oliva",
        "category": "Calças",
        "short_description": "Cintura alta, pernas amplas e bolsos fundos. Conforto de moletom com cara de alfaiataria.",
        "description": (
            "A calça que a gente veste e não quer tirar. O tecido tem elastano na medida para acompanhar o "
            "movimento, e a cintura alta alonga a silhueta. Os bolsos laterais são fundos de verdade e o "
            "cósmico fecho de zíper fica escondido no cós."
        ),
        "price_cents": 24900,
        "original_price_cents": 29900,
        "image": "/products/calca-wide.svg",
        "image_alt": "Ilustração de uma calça wide leg oliva de cintura alta",
        "colors": [
            {"name": "Oliva", "hex": "#6E7450"},
            {"name": "Preto", "hex": "#23201D"},
        ],
        "sizes": ["36", "38", "40", "42", "44"],
        "stock": 12,
        "rating": 4.6,
        "review_count": 97,
        "sales_week": 33,
        "badge": None,
        "featured": 1,
        "composition": "68% viscose, 28% poliéster, 4% elastano",
        "care": "Lavar em máquina no ciclo delicado. Secar na sombra. Passar em temperatura média.",
        "fit": "Cintura alta e pernas amplas. A modelo veste 38 e tem 1,70 m.",
    },
    {
        "slug": "blazer-alfaiataria-grafite",
        "name": "Blazer Alfaiataria Grafite",
        "category": "Alfaiataria",
        "short_description": "Ombro estruturado e forro leve. A peça que transforma camiseta e jeans em produção.",
        "description": (
            "Alfaiataria de verdade, com ombreiras suaves, dois botões e bolsos com pesponto. O forro em "
            "viscose desliza sobre a pele e evita que a peça agarre. É o blazer para reunião, para jantar e "
            "para aquela quinta em que você quer parecer resolvida."
        ),
        "price_cents": 37900,
        "original_price_cents": 45900,
        "image": "/products/blazer-alfaiataria.svg",
        "image_alt": "Ilustração de um blazer de alfaiataria grafite com lapelas e dois botões",
        "colors": [
            {"name": "Grafite", "hex": "#4A4A4A"},
            {"name": "Areia", "hex": "#D9C7AE"},
        ],
        "sizes": ["36", "38", "40", "42", "44"],
        "stock": 6,
        "rating": 4.8,
        "review_count": 61,
        "sales_week": 18,
        "badge": "Curadoria",
        "featured": 1,
        "composition": "62% poliéster, 34% viscose, 4% elastano. Forro: 100% viscose.",
        "care": "Lavagem a seco. Não torcer. Passar com pano úmido.",
        "fit": "Modelagem reta. A modelo veste 38 e tem 1,74 m.",
    },
    {
        "slug": "saia-plissada-rose",
        "name": "Saia Plissada Rosé",
        "category": "Saias",
        "short_description": "Plissado permanente, cós elástico e movimento. Combina com camiseta e com camisa.",
        "description": (
            "O plissado é permanente, feito em tecido com memória para não perder o movimento depois da "
            "lavagem. O cós é elástico por dentro, então ela acomoda bem sem apertar. Comprimento midi que "
            "funciona com tênis, sandália e bota."
        ),
        "price_cents": 18900,
        "original_price_cents": 22900,
        "image": "/products/saia-plissada.svg",
        "image_alt": "Ilustração de uma saia midi plissada na cor rosé",
        "colors": [
            {"name": "Rosé", "hex": "#C99C93"},
            {"name": "Preto", "hex": "#23201D"},
        ],
        "sizes": ["P", "M", "G"],
        "stock": 15,
        "rating": 4.7,
        "review_count": 72,
        "sales_week": 24,
        "badge": None,
        "featured": 1,
        "composition": "100% poliéster com plissado permanente",
        "care": "Lavar à mão em água fria. Não torcer. Pendurar para secar.",
        "fit": "Cós elástico. Comprimento midi. A modelo veste P e tem 1,68 m.",
    },
    {
        "slug": "casaco-trico-creme",
        "name": "Casaco Tricô Creme",
        "category": "Casacos",
        "short_description": "Tricô de algodão com textura trançada. Aconchego para as noites de vento na orla.",
        "description": (
            "Tricô de algodão, não de lã: aquece sem coçar e funciona o ano inteiro em João Pessoa. A "
            "textura trançada dá o charme e o botão único fecha na medida. Tem bolsos embutidos e caimento "
            "levemente oversize."
        ),
        "price_cents": 26900,
        "original_price_cents": 32900,
        "image": "/products/casaco-trico.svg",
        "image_alt": "Ilustração de um casaco de tricô creme com textura trançada e bolsos",
        "colors": [
            {"name": "Creme", "hex": "#E9DDC8"},
            {"name": "Marrom", "hex": "#6B4A36"},
        ],
        "sizes": ["P", "M", "G"],
        "stock": 3,
        "rating": 4.9,
        "review_count": 44,
        "sales_week": 15,
        "badge": "Últimas unidades",
        "featured": 0,
        "composition": "60% algodão, 40% acrílico",
        "care": "Lavar à mão em água fria. Secar deitado na sombra. Não usar secadora.",
        "fit": "Levemente oversize. A modelo veste M e tem 1,70 m.",
    },
    {
        "slug": "short-alfaiataria-marinho",
        "name": "Short Alfaiataria Marinho",
        "category": "Shorts",
        "short_description": "Short de alfaiataria com pregas e cós alto. Formal o suficiente, fresco o bastante.",
        "description": (
            "Um short que não parece roupa de praia. As pregas frontais dão estrutura, o cós alto segura "
            "na cintura e o comprimento cobre o meio da coxa. Vai do escritório ao happy hour com uma troca "
            "de sapatilha por sandália."
        ),
        "price_cents": 15900,
        "original_price_cents": 18900,
        "image": "/products/short-alfaiataria.svg",
        "image_alt": "Ilustração de um short de alfaiataria marinho com pregas frontais",
        "colors": [
            {"name": "Marinho", "hex": "#2D3A4E"},
            {"name": "Off-white", "hex": "#F1ECE2"},
        ],
        "sizes": ["36", "38", "40", "42", "44"],
        "stock": 20,
        "rating": 4.5,
        "review_count": 58,
        "sales_week": 21,
        "badge": None,
        "featured": 0,
        "composition": "70% viscose, 27% poliéster, 3% elastano",
        "care": "Lavar em máquina no ciclo delicado. Passar em temperatura média.",
        "fit": "Cós alto e pernas retas. A modelo veste 38 e tem 1,70 m.",
    },
    {
        "slug": "vestido-slip-preta",
        "name": "Vestido Slip Preto",
        "category": "Vestidos",
        "short_description": "Alças finas ajustáveis e caimento enviesado. O clássico que nunca sai de moda.",
        "description": (
            "O vestido slip é aquele que parece simples e resolve tudo. Corte enviesado para cair bem no "
            "corpo, alças finas ajustáveis e comprimento midi. Use sozinho no calor ou com camiseta por "
            "baixo e blazer por cima no fim de semana."
        ),
        "price_cents": 23900,
        "original_price_cents": 27900,
        "image": "/products/vestido-slip.svg",
        "image_alt": "Ilustração de um vestido slip preto de alças finas e comprimento midi",
        "colors": [
            {"name": "Preto", "hex": "#23201D"},
            {"name": "Champanhe", "hex": "#D8C6A8"},
        ],
        "sizes": ["P", "M", "G"],
        "stock": 11,
        "rating": 4.6,
        "review_count": 38,
        "sales_week": 19,
        "badge": "Novo",
        "featured": 0,
        "composition": "100% viscose",
        "care": "Lavar à mão em água fria. Secar na sombra. Passar em temperatura baixa.",
        "fit": "Corte enviesado. A modelo veste P e tem 1,72 m.",
    },
    {
        "slug": "camisa-oversized-branca",
        "name": "Camisa Oversized Branca",
        "category": "Camisas",
        "short_description": "Popeline de algodão com caimento amplo. Perfeita aberta sobre o biquíni ou fechada no trabalho.",
        "description": (
            "A camisa branca de todo dia, com modelagem oversized e mangas longas com punho. O popeline "
            "de algodão é fresco e tem boa estrutura para não ficar transparente. Costura em tom sobre tom "
            "e um bolso discreto no peito."
        ),
        "price_cents": 19900,
        "original_price_cents": 23900,
        "image": "/products/camisa-oversized.svg",
        "image_alt": "Ilustração de uma camisa oversized branca de mangas longas",
        "colors": [
            {"name": "Branco", "hex": "#F4F1EA"},
            {"name": "Azul claro", "hex": "#B8C8D8"},
        ],
        "sizes": ["P", "M", "G", "GG"],
        "stock": 14,
        "rating": 4.7,
        "review_count": 66,
        "sales_week": 23,
        "badge": None,
        "featured": 0,
        "composition": "100% algodão",
        "care": "Lavar em máquina em água fria. Secar na sombra. Passar em temperatura média.",
        "fit": "Oversized. A modelo veste M e tem 1,68 m.",
    },
]


REVIEWS = {
    "camiseta-essencial-pima": [
        ("Marina L.", 5, "Virei fã", "Comprei uma e voltei para comprar mais duas. O tecido é muito macio e não deformou depois de lavar."),
        ("Diego R.", 4, "Boa surpresa", "Esperava uma camiseta comum, mas o caimento é ótimo. Só achei que o tamanho G veste um pouco justo."),
        ("Clara M.", 5, "Uso toda semana", "A cor areia combina com tudo. Chegou rápido aqui em João Pessoa."),
    ],
    "camisa-linho-areia": [
        ("Ana Beatriz", 5, "Perfeita para o calor", "O linho é fresquinho e não amassa tanto quanto eu temia. A terracota é ainda mais bonita ao vivo."),
        ("Rafael S.", 4, "Bom caimento", "Comprei a areia e gostei muito. Só precisa passar, mas isso é do linho mesmo."),
    ],
    "vestido-midi-terracota": [
        ("Júlia P.", 5, "Recebi elogios o dia todo", "Usei num casamento e me senti linda. A amarração ajuda muito a ajustar no corpo."),
        ("Larissa F.", 5, "Cai muito bem", "O tecido tem um caimento lindo e não marca. Comprei o oliva também."),
        ("Bia C.", 4, "Muito bom", "Só achei que o comprimento é um pouco longo para mim, que tenho 1,60 m. Mas mandei ajustar e ficou perfeito."),
    ],
    "calca-wide-leg-oliva": [
        ("Camila T.", 5, "Confortável de verdade", "Parece alfaiataria mas é confortável como moletom. Uso para trabalhar todos os dias."),
        ("Sofia A.", 4, "Boa compra", "A cor oliva é linda. Tive que trocar o tamanho, mas a troca foi super rápida."),
    ],
    "blazer-alfaiataria-grafite": [
        ("Helena R.", 5, "Investimento certeiro", "Estrutura impecável. Eleva qualquer look básico."),
        ("Tati M.", 4, "Muito bonito", "O forro é leve e não esquenta. Só achei a manga um pouquinho longa."),
    ],
    "saia-plissada-rose": [
        ("Nina G.", 5, "Movimento lindo", "O plissado não perdeu nada depois da lavagem. Recebi vários elogios."),
        ("Paula R.", 4, "Gostei", "O cós é confortável. A cor rosé é mais suave pessoalmente."),
    ],
    "casaco-trico-creme": [
        ("Renata B.", 5, "Aconchegante", "Uso nas noites de vento e é perfeito. Não coça nadinha."),
        ("Vic S.", 5, "Textura linda", "Parece feito à mão. Vale cada centavo."),
    ],
    "short-alfaiataria-marinho": [
        ("Léo P.", 4, "Bem estruturado", "Não parece short de praia, como eu queria. Só queria que tivesse forro."),
        ("Cacá M.", 5, "Uso no trabalho", "Combina com camisa e com camiseta. Muito versátil."),
    ],
    "vestido-slip-preta": [
        ("Bruna L.", 4, "Clássico", "O corte enviesado cai muito bem. As alças são ajustáveis e ajudam."),
        ("Isa F.", 5, "Essencial", "Já usei de três jeitos diferentes. Vale muito."),
    ],
    "camisa-oversized-branca": [
        ("Duda N.", 5, "Do mar ao escritório", "Uso aberta na praia e fechada no trabalho. O tecido não é transparente."),
        ("Rô C.", 4, "Boa", "A modelagem oversized é ótima. Só é um pouco comprida nos braços."),
    ],
}
