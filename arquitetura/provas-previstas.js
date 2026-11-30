/* provas-previstas.js — Arquitetura de Computadores · Provas finais previstas (08 ou 09/12/2026)
 * 3 provas (A, B, C), 10 questões discursivas cada, 1,0 ponto por questão (total 10).
 * ~7 questões de ponteiros / segmentos / alocação / strings + ~3 de outros temas.
 * Plataforma: Linux x86-64 (LP64: char com sinal, int 4, long e ponteiro 8), GCC 12.2 (Debian bookworm),
 * valgrind 3.19 e riscv64-linux-gnu-gcc 12.2 (-march=rv32i -mabi=ilp32).
 * Toda saída citada foi obtida compilando e executando o programa (-O0, salvo indicação).
 * UB = comportamento indefinido: o resultado mostrado é o observado no teste, não uma garantia.
 */
(function () {
  'use strict';
  var R = String.raw;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function trim(s) { return String(s).replace(/^\s*\n/, '').replace(/\s+$/, ''); }
  /* bloco de código (escapa < e &) */
  function C(s) { return '<pre><code>' + esc(trim(s)) + '</code></pre>'; }
  /* código inline (escapa < e &) */
  function K(s) { return '<code>' + esc(s) + '</code>'; }

  /* =====================================================================
   * PROVA A
   * ===================================================================== */
  var A = [];

  A.push({ n: 1, pts: 1, t: 'Segmentos',
    q: R`<p>Considere o programa abaixo (x86-64, <code>gcc -O0</code>).</p>${C(R`
#include <stdio.h>
#include <stdlib.h>
typedef struct { const char *rotulo; int peso; } Item;
Item padrao = {"vazio", 0};
Item *cache;
const double JUROS = 0.02;
int (*filtro)(int);
static int pares(int x) { return x % 2 == 0; }
int main(void) {
    static Item historico[50];
    const int MAX = 3;
    Item atual = {"caixa", 7};
    char codigo[] = "X9";
    cache = malloc(MAX * sizeof(Item));
    filtro = pares;
    cache[0] = atual;
    printf("%s %d %d\n", cache[0].rotulo, filtro(atual.peso), (int)sizeof(Item));
    free(cache);
    return 0;
}`)}<p>(a) Indique a região (TEXT, RODATA, DATA, BSS, HEAP ou STACK) de: <code>padrao</code>, <code>"vazio"</code>, <code>cache</code> e o bloco para onde ele aponta, <code>JUROS</code>, <code>filtro</code> e a função para onde ele aponta, <code>historico</code>, <code>MAX</code>, <code>atual</code>, <code>"caixa"</code> e <code>codigo</code>. Justifique cada uma.<br>
(b) O que o programa imprime?<br>
(c) O comando <code>size</code> no objeto mostrou <code>bss = 832</code>. De onde vem esse número e por que o arquivo executável <b>não</b> cresce 832 bytes?</p>`,
    r: R`<p><b>(a)</b> A região é decidida pela <b>duração</b> (estática, automática ou alocada) e, nas estáticas, por <code>const</code> e pelo valor inicial.</p>
<table><tr><th>Objeto</th><th>Região</th><th>Justificativa</th></tr>
<tr><td><code>padrao</code></td><td>DATA</td><td>global com inicializador ≠ 0 (o campo <code>rotulo</code> guarda um endereço). <code>nm</code>: <code>D padrao</code></td></tr>
<tr><td><code>"vazio"</code>, <code>"caixa"</code></td><td>RODATA</td><td>literais de string: duração estática, só leitura</td></tr>
<tr><td><code>cache</code> (o ponteiro)</td><td>BSS</td><td>global sem inicializador (vale NULL até o malloc). <code>nm</code>: <code>B cache</code></td></tr>
<tr><td>bloco de <code>cache</code></td><td>HEAP</td><td>criado por malloc: 3 × 16 = 48 bytes, vive até o <code>free</code></td></tr>
<tr><td><code>JUROS</code></td><td>RODATA</td><td>global <code>const</code>. <code>nm</code>: <code>R JUROS</code></td></tr>
<tr><td><code>filtro</code></td><td>BSS</td><td>ponteiro para função global sem inicializador; recebe <code>pares</code> em tempo de execução</td></tr>
<tr><td><code>pares</code> (para onde filtro aponta)</td><td>TEXT</td><td>código da função; <code>nm</code> mostra <code>t</code> minúsculo porque é <code>static</code> (visível só no arquivo)</td></tr>
<tr><td><code>historico</code></td><td>BSS</td><td><code>static</code> local sem inicializador: duração estática, 50 × 16 = 800 bytes zerados. <code>nm</code>: <code>b historico.0</code></td></tr>
<tr><td><code>MAX</code></td><td>STACK</td><td><code>const</code> local continua sendo automática: fica no frame de main</td></tr>
<tr><td><code>atual</code></td><td>STACK</td><td>struct local (16 bytes); o campo <code>rotulo</code> aponta para RODATA</td></tr>
<tr><td><code>codigo</code></td><td>STACK</td><td>vetor local de 3 bytes, <b>cópia gravável</b> de "X9"</td></tr></table>
<p><code>cache[0] = atual</code> copia os 16 bytes da pilha para o heap; o ponteiro copiado continua apontando para o mesmo literal em RODATA.</p>
<p><b>(b)</b> Saída real: <code>caixa 0 16</code>. <code>pares(7)</code> = 0 (7 é ímpar); <code>sizeof(Item)</code> = 8 (ponteiro) + 4 (int) + 4 de preenchimento para alinhar a 8 = 16.</p>
<p><b>(c)</b> BSS = <code>cache</code> (8) + <code>filtro</code> (8) + <code>historico</code> (800) = 816, mais preenchimento de alinhamento: o <code>nm</code> mostra <code>historico.0</code> no deslocamento 0x20 (32), e 32 + 800 = 832. O executável guarda apenas o <b>tamanho</b> da BSS; o carregador mapeia páginas zeradas na hora de executar. Por isso a BSS não ocupa espaço no arquivo (só DATA, com seus valores iniciais, ocupa; aqui data = 16, o <code>padrao</code>).</p>`,
    k: ['(a) 0,6: 0,05 por item com justificativa (pontua só região + motivo; sem motivo vale metade)',
        '(a) distinguir ponteiro × dado apontado em cache/filtro (exigido para nota cheia)',
        '(b) 0,15: saída exata com sizeof = 16 explicado (preenchimento)',
        '(c) 0,25: soma 8 + 8 + 800 + alinhamento e "BSS guarda só o tamanho, o carregador zera"'] });

  A.push({ n: 2, pts: 1, t: 'Ponteiros',
    q: R`<p>Faça o teste de mesa (após cada linha marcada: valores de <code>x</code>, <code>y</code>, para quem apontam <code>p</code> e <code>q</code>) e escreva a saída.</p>${C(R`
int x = 5, y = 8;
int *p = &x, *q = &y;
int **pp = &p;
**pp = *q + 1;      /* L1 */
*pp = q;            /* L2 */
*p += 2;            /* L3 */
q = &x;             /* L4 */
**pp = *q * 2;      /* L5 */
printf("%d %d %d %d\n", x, y, *p, *q);
printf("%d %d\n", p == &y, *pp == q);`)}<p>Depois, desenhe a memória (caixas com endereços fictícios) no final e explique a diferença entre <code>*pp = q</code> e <code>**pp = *q</code>.</p>`,
    r: R`<table><tr><th>Linha</th><th>x</th><th>y</th><th>p →</th><th>q →</th><th>Explicação</th></tr>
<tr><td>início</td><td>5</td><td>8</td><td>x</td><td>y</td><td>pp → p</td></tr>
<tr><td>L1</td><td><b>9</b></td><td>8</td><td>x</td><td>y</td><td><code>**pp</code> = <code>*p</code> = x; recebe 8 + 1</td></tr>
<tr><td>L2</td><td>9</td><td>8</td><td><b>y</b></td><td>y</td><td><code>*pp</code> é o próprio <code>p</code>: p passa a apontar para y</td></tr>
<tr><td>L3</td><td>9</td><td><b>10</b></td><td>y</td><td>y</td><td>*p é y</td></tr>
<tr><td>L4</td><td>9</td><td>10</td><td>y</td><td><b>x</b></td><td>muda só q</td></tr>
<tr><td>L5</td><td>9</td><td><b>18</b></td><td>y</td><td>x</td><td><code>**pp</code> = y; recebe <code>*q * 2</code> = 9 × 2</td></tr></table>
<p>Saída (execução real):</p>${C(R`
9 18 18 9
1 0`)}
<p><code>p == &amp;y</code> → 1; <code>*pp == q</code> compara p (=&amp;y) com q (=&amp;x) → 0.</p>
${C(R`
 0x100: x = 9      0x104: y = 18
 0x108: p = 0x104 ──► y
 0x110: q = 0x100 ──► x
 0x118: pp = 0x108 ──► p ──► y        (todos na STACK de main)`)}
<p><code>*pp = q</code> altera o <b>ponteiro</b> p (um nível de indireção: copia um endereço). <code>**pp = *q</code> altera o <b>inteiro</b> final (dois níveis: segue pp até p, segue p até o int) e copia um valor.</p>`,
    k: ['0,4: tabela correta linha a linha (−0,1 por linha errada)', '0,3: saída exata nas duas linhas',
        '0,15: desenho com pp → p → variável', '0,15: diferença entre um e dois níveis de indireção'] });

  A.push({ n: 3, pts: 1, t: 'Ponteiros',
    q: R`${C(R`
typedef struct { char nome[8]; int qtd; double preco; } Produto;
int main(void) {
    Produto estoque[3] = { {"lapis", 10, 1.5}, {"caneta", 4, 2.0}, {"giz", 7, 0.5} };
    Produto *p = estoque;
    printf("%d\n", p->qtd);          /* E1 */
    printf("%d\n", ++p->qtd);        /* E2 */
    printf("%d\n", (++p)->qtd);      /* E3 */
    printf("%.1f\n", p++->preco);    /* E4 */
    printf("%c\n", *p->nome);        /* E5 */
    printf("%td\n", p - estoque);    /* E6 */
    printf("%d %d %d\n", estoque[0].qtd, estoque[1].qtd, estoque[2].qtd);
    printf("%zu\n", sizeof(Produto));
}`)}<p>(a) Escreva a saída, justificando cada linha pela <b>precedência</b> dos operadores. (b) Após E4, quantos bytes <code>p</code> andou desde o início? (c) Explique o valor de <code>sizeof(Produto)</code>.</p>`,
    r: R`<p><b>(a)</b> Regra: <code>-&gt;</code>, <code>[]</code> e o <code>++</code> <b>pós-fixo</b> ligam antes do <code>++</code> prefixo e do <code>*</code> unário. Saída real:</p>${C(R`
10
11
4
2.0
g
2
11 4 7
24`)}
<ul><li>E1: <code>p-&gt;qtd</code> = estoque[0].qtd = 10.</li>
<li>E2: <code>++p-&gt;qtd</code> = <code>++(p-&gt;qtd)</code>: incrementa o <b>campo</b> (10 → 11); p não muda.</li>
<li>E3: <code>(++p)-&gt;qtd</code>: os parênteses avançam <b>o ponteiro</b> para estoque[1]; imprime 4.</li>
<li>E4: <code>p++-&gt;preco</code> = <code>(p++)-&gt;preco</code>: usa o valor antigo de p (estoque[1], preço 2.0) e depois avança para estoque[2].</li>
<li>E5: <code>*p-&gt;nome</code> = <code>*(p-&gt;nome)</code> = primeiro caractere de "giz" = <code>g</code>.</li>
<li>E6: diferença de ponteiros em <b>elementos</b>: 2.</li>
<li>Só E2 alterou dados: 11 4 7.</li></ul>
<p><b>(b)</b> 2 elementos × 24 bytes = <b>48 bytes</b> (aritmética de ponteiros anda em múltiplos de <code>sizeof(*p)</code>).</p>
<p><b>(c)</b> nome (8, deslocamento 0) + qtd (4, deslocamento 8) + 4 bytes de preenchimento + preco (8, deslocamento 16, alinhado a 8) = <b>24</b>.</p>`,
    k: ['0,6: saída correta (0,075 por linha E1–E6 e as duas finais)', '0,2: justificativa de precedência em E2, E3 e E4 (campo × ponteiro)',
        '0,1: 48 bytes', '0,1: 24 com o preenchimento explicado'] });

  A.push({ n: 4, pts: 1, t: 'Strings',
    q: R`${C(R`
char s[] = "ab\0cd";
char *v = "ab\0cd";
char u[10] = "ab";
printf("%zu %zu\n", sizeof s, strlen(s));
printf("%zu %zu\n", sizeof v, strlen(v));
printf("%zu %zu\n", sizeof u, strlen(u));
printf("[%s] [%s]\n", s, s + 3);
s[2] = '-';
printf("[%s] %zu\n", s, strlen(s));`)}<p>(a) Qual a saída (as variáveis são locais do <code>main</code>)? Justifique a diferença entre <code>sizeof</code> e <code>strlen</code>. (b) Desenhe os bytes de <code>s</code> antes e depois de <code>s[2] = '-'</code> e diga onde ficam <code>s</code>, <code>v</code> e o literal apontado por <code>v</code>. (c) A declaração <code>char t[5] = "abcde";</code> compila em C? O que acontece em <code>printf("%s", t)</code>?</p>`,
    r: R`<p><b>(a)</b> Saída real:</p>${C(R`
6 2
8 2
10 2
[ab] [cd]
[ab-cd] 5`)}
<ul><li><code>sizeof</code> é calculado na <b>compilação</b> e mede o objeto: s tem 6 bytes (a, b, \0, c, d e o \0 final que o literal sempre traz); v é um <b>ponteiro</b> (8 bytes); u foi declarado com 10.</li>
<li><code>strlen</code> é executado em tempo de execução e conta caracteres até o <b>primeiro</b> <code>'\0'</code>: 2 nos três casos.</li>
<li><code>s + 3</code> aponta para o 'c': imprime "cd".</li>
<li>Trocando o \0 do meio por '-', a string passa a terminar só no último byte: "ab-cd", 5.</li></ul>
<p><b>(b)</b></p>${C(R`
antes : 'a' 'b' '\0' 'c' 'd' '\0'
depois: 'a' 'b' '-'  'c' 'd' '\0'`)}
<p><code>s</code> e <code>u</code>: vetores locais na <b>STACK</b> (cópias graváveis). <code>v</code>: ponteiro na <b>STACK</b>; o literal "ab\0cd" está em <b>RODATA</b> (não pode ser alterado por v).</p>
<p><b>(c)</b> <b>Compila</b> (em C; em C++ seria erro): quando o vetor tem exatamente o número de caracteres, o <code>'\0'</code> é descartado. O GCC 12 não avisou nem com <code>-Wall -Wextra</code>. <code>t</code> <b>não é uma string</b>: <code>printf("%s", t)</code> lê além dos 5 bytes procurando um \0 → <b>comportamento indefinido</b> (lixo impresso ou falha). Correção: <code>char t[6] = "abcde";</code> ou <code>char t[] = "abcde";</code>.</p>`,
    k: ['0,4: saída correta (0,08 por linha)', '0,2: sizeof = tamanho do objeto/compilação × strlen = até o primeiro \\0',
        '0,2: desenho dos bytes + regiões (s STACK, v STACK, literal RODATA)', '0,2: t compila sem \\0 e printf é UB'] });

  A.push({ n: 5, pts: 1, t: 'Alocação dinâmica',
    q: R`${C(R`
typedef struct { char *nome; int idade; } Pessoa;
int main(void) {
    Pessoa a;
    a.nome = malloc(16);
    strcpy(a.nome, "Ana");
    a.idade = 20;
    Pessoa b = a;
    b.idade = 30;
    strcpy(b.nome, "Bia");
    printf("%s %d | %s %d\n", a.nome, a.idade, b.nome, b.idade);
    printf("%d\n", a.nome == b.nome);
    printf("%zu\n", sizeof(Pessoa));
    free(a.nome);
    free(b.nome);
    return 0;
}`)}<p>(a) O que é impresso e como o programa termina? (b) Desenhe a memória (pilha e heap) depois de <code>Pessoa b = a;</code>. (c) Escreva <code>Pessoa copia_pessoa(const Pessoa *o)</code> que faça uma cópia <b>independente</b> e mostre como liberar tudo corretamente.</p>`,
    r: R`<p><b>(a)</b> Execução real:</p>${C(R`
Bia 20 | Bia 30
1
16
free(): double free detected in tcache 2      (abortado, SIGABRT, código 134)`)}
<p>A atribuição de structs copia <b>campo a campo</b> (cópia rasa): <code>b.nome</code> recebe o <b>mesmo endereço</b> de <code>a.nome</code>. Por isso alterar o texto por b altera "o nome de a" (as idades são independentes: 20 e 30). Os dois <code>free</code> liberam o <b>mesmo bloco</b> → <b>double free</b> (UB); a glibc detecta e aborta. O valgrind aponta "Invalid free()… 0 bytes inside a block of size 16 free'd". Observação do teste: com a saída redirecionada para arquivo/pipe as três linhas se perderam, porque <code>abort()</code> não esvazia o buffer do stdout; no terminal elas aparecem.</p>
<p><b>(b)</b></p>${C(R`
STACK (main)                          HEAP
a: nome = 0x5a0 ─────┐
   idade = 20        ├──────►  0x5a0: "Bia\0" ... (16 bytes)
b: nome = 0x5a0 ─────┘
   idade = 30
sizeof(Pessoa) = 8 (ponteiro) + 4 + 4 de preenchimento = 16`)}
<p><b>(c)</b> Cópia profunda (o texto é duplicado no heap):</p>${C(R`
Pessoa copia_pessoa(const Pessoa *o) {
    Pessoa n = *o;                               /* copia idade */
    n.nome = malloc(strlen(o->nome) + 1);        /* +1 para o '\0' */
    if (n.nome != NULL)
        strcpy(n.nome, o->nome);
    return n;
}
/* uso */
Pessoa b = copia_pessoa(&a);
strcpy(b.nome, "Bia");      /* a continua "Ana" */
free(a.nome);               /* cada bloco liberado uma vez */
free(b.nome);`)}`,
    k: ['0,3: saída + identificação do double free (aborto)', '0,2: explicar cópia rasa (mesmo endereço; idades independentes)',
        '0,2: desenho pilha × heap com dois ponteiros para um bloco', '0,3: copia_pessoa com strlen + 1, teste de NULL e frees corretos'] });

  A.push({ n: 6, pts: 1, t: 'Alocação dinâmica',
    q: R`${C(R`
typedef struct { int *dados; int n, cap; } Vetor;
int reallocs = 0;
int push(Vetor *v, int x) {
    if (v->n == v->cap) {
        int nova = v->cap ? 2 * v->cap : 2;
        int *tmp = realloc(v->dados, nova * sizeof *tmp);
        if (tmp == NULL) return -1;
        v->dados = tmp; v->cap = nova; reallocs++;
        printf("cap -> %d\n", nova);
    }
    v->dados[v->n++] = x;
    return 0;
}
int main(void) {
    Vetor v = {NULL, 0, 0};
    for (int i = 1; i <= 10; i++) push(&v, i * i);
    printf("n=%d cap=%d reallocs=%d ultimo=%d\n", v.n, v.cap, reallocs, v.dados[v.n - 1]);
    printf("%zu\n", sizeof v);
    free(v.dados);
}`)}<p>(a) Qual a saída? (b) Em que região estão <code>v</code>, o bloco de dados, <code>reallocs</code> e <code>push</code>? Quantos bytes ocupa o bloco no final? (c) Por que usar <code>tmp</code> em vez de <code>v-&gt;dados = realloc(...)</code>? (d) O que aconteceria se a assinatura fosse <code>int push(Vetor v, int x)</code> (por valor, chamada <code>push(v, i*i)</code>)?</p>`,
    r: R`<p><b>(a)</b> Saída real:</p>${C(R`
cap -> 2
cap -> 4
cap -> 8
cap -> 16
n=10 cap=16 reallocs=4 ultimo=100
16`)}
<p>A capacidade dobra quando enche: inserções 1, 3, 5 e 9 provocam realloc (2 → 4 → 8 → 16). <code>realloc(NULL, t)</code> funciona como malloc. Último = 10² = 100. <code>sizeof v</code> = 8 (ponteiro) + 4 + 4 = 16.</p>
<p><b>(b)</b> <code>v</code> (a struct de 16 bytes, incluindo o <b>ponteiro</b> dados): STACK de main. Bloco de dados: HEAP, 16 × 4 = <b>64 bytes</b> no final. <code>reallocs</code>: BSS (global = 0). <code>push</code>: TEXT. Os formatos do printf: RODATA.</p>
<p><b>(c)</b> Se realloc falhar ele devolve NULL mas <b>não libera</b> o bloco antigo; atribuindo direto, o único ponteiro para ele seria perdido (vazamento) e o vetor ficaria inacessível. Lembrar também que realloc pode <b>mover</b> o bloco: qualquer ponteiro antigo para <code>v-&gt;dados[i]</code> fica pendente.</p>
<p><b>(d)</b> push receberia uma <b>cópia</b> da struct (no frame de push). Cada chamada alocaria um bloco novo e guardaria o endereço só na cópia: 10 vazamentos de 8 bytes. O <code>v</code> do main continuaria <code>{NULL, 0, 0}</code>, e <code>v.dados[v.n - 1]</code> desreferencia NULL − 4 → no teste, <b>Segmentation fault</b> (código 139). É preciso passar o endereço (<code>Vetor *</code>) para a função alterar o objeto do chamador.</p>`,
    k: ['0,3: saída correta, com a sequência 2-4-8-16', '0,25: regiões + 64 bytes no final',
        '0,2: tmp evita perder o bloco se realloc falhar (e realloc pode mover)', '0,25: por valor altera a cópia: vazamento + NULL → segfault'] });

  A.push({ n: 7, pts: 1, t: 'Segmentos',
    q: R`${C(R`
int profundidade(int n) {
    static int chamadas = 0;
    int local = n * 10;
    chamadas++;
    if (n == 0) return chamadas;
    int r = profundidade(n - 1);
    printf("n=%d local=%d chamadas=%d\n", n, local, chamadas);
    return r;
}
int main(void) {
    printf("-> %d\n", profundidade(3));
    printf("-> %d\n", profundidade(1));
}`)}<p>(a) Qual a saída? (b) No instante em que <code>profundidade(0)</code> executa (primeira chamada do main), quantas cópias de <code>n</code>, <code>local</code> e <code>chamadas</code> existem, em que região e com quais valores? Quantas cópias do <b>código</b> da função existem? (c) Qual seria a saída se <code>chamadas</code> não fosse <code>static</code>?</p>`,
    r: R`<p><b>(a)</b> Saída real:</p>${C(R`
n=1 local=10 chamadas=4
n=2 local=20 chamadas=4
n=3 local=30 chamadas=4
-> 4
n=1 local=10 chamadas=6
-> 6`)}
<p>Os printf só executam na <b>volta</b> da recursão (depois da chamada recursiva), por isso saem de n=1 para n=3; nesse momento as 4 chamadas já incrementaram o mesmo contador. Como <code>chamadas</code> é estático, <b>não é reinicializado</b> na segunda chamada do main: 4 + 2 = 6.</p>
<p><b>(b)</b></p><table><tr><th>Identificador</th><th>Cópias</th><th>Região</th><th>Valores</th></tr>
<tr><td><code>n</code> e <code>local</code></td><td>4 de cada (um frame por chamada ativa)</td><td>STACK</td><td>n = 3, 2, 1, 0; local = 30, 20, 10, 0</td></tr>
<tr><td><code>r</code></td><td>3 ainda sem valor (n = 3, 2, 1); a chamada n=0 retorna antes da declaração</td><td>STACK</td><td>indeterminado</td></tr>
<tr><td><code>chamadas</code></td><td><b>1</b></td><td><b>BSS</b> (static iniciado com 0)</td><td>4</td></tr></table>
<p>O código existe uma única vez, em <b>TEXT</b>; cada chamada só empilha um novo frame (com endereço de retorno) e o PC volta ao início da mesma função.</p>
<p><b>(c)</b> Cada chamada criaria seu próprio <code>chamadas = 0</code> na pilha e o incrementaria para 1 (execução real da variante):</p>${C(R`
n=1 local=10 chamadas=1
n=2 local=20 chamadas=1
n=3 local=30 chamadas=1
-> 1
n=1 local=10 chamadas=1
-> 1`)}`,
    k: ['0,35: saída correta (ordem da volta da recursão e 6 na segunda chamada)', '0,35: 4 frames com n/local na STACK × 1 chamadas em BSS',
        '0,1: código uma vez em TEXT', '0,2: variante sem static'] });

  A.push({ n: 8, pts: 1, t: 'Complemento de 2',
    q: R`<p>Em x86-64 com GCC (<code>char</code> tem sinal), o que imprime? Explique cada valor em binário/complemento de 2.</p>${C(R`
char c = 200;
unsigned char uc = 200;
short s = -2;
unsigned short us = s;
int i = c;
unsigned int u = -1;
int x = -20;
printf("%d %d %d %u\n", c, uc, i, us);
printf("%u %d\n", u, (int)u);
printf("%d %d %u\n", x >> 2, x / 8, (unsigned)x >> 28);
printf("%d\n", c == uc);
printf("%d\n", -1 < 0u);`)}<p>Por fim: quais instruções RV32I carregariam <code>c</code> e <code>uc</code> da memória, e qual faria <code>x &gt;&gt; 2</code>?</p>`,
    r: R`<p>Saída real:</p>${C(R`
-56 200 -56 65534
4294967295 -1
-5 -2 15
0
0`)}
<ul><li><code>c = 200</code>: 200 = 1100 1000 (0xC8). Num char com sinal o bit 7 vale −128: −128 + 72 = <b>−56</b> (a conversão de um valor fora da faixa é definida pela implementação; o GCC mantém os bits). <code>uc</code> lê os mesmos bits sem sinal: 200.</li>
<li><code>i = c</code>: <b>extensão de sinal</b> para 32 bits (0xFFFFFFC8) → −56.</li>
<li><code>us = s</code>: −2 = 0xFFFE; lido sem sinal = 65534.</li>
<li><code>u = -1</code> → 0xFFFFFFFF = 4 294 967 295; <code>(int)u</code> volta a −1.</li>
<li><code>x &gt;&gt; 2</code>: o GCC faz deslocamento <b>aritmético</b> (replica o bit de sinal): 0xFFFFFFEC → 0xFFFFFFFB = −5 (para negativos o padrão C deixa isso para a implementação). <code>x / 8</code> trunca em direção a zero: −2,5 → <b>−2</b>, por isso deslocar não equivale a dividir para negativos. <code>(unsigned)x &gt;&gt; 28</code> é <b>lógico</b>: 0xFFFFFFEC &gt;&gt; 28 = 0xF = 15.</li>
<li><code>c == uc</code>: ambos promovidos a int: −56 ≠ 200 → 0.</li>
<li><code>-1 &lt; 0u</code>: na comparação misturada o −1 é convertido para unsigned (4 294 967 295), que não é menor que 0 → 0.</li></ul>
<p>RV32I: <code>lb</code> carrega c com extensão de sinal; <code>lbu</code> carrega uc preenchendo com zeros; <code>srai</code> faz o deslocamento aritmético de x (<code>srli</code> seria o lógico).</p>`,
    k: ['0,5: saída correta (0,1 por linha)', '0,3: justificativas em binário (C2, extensão de sinal, conversão para unsigned)',
        '0,1: shift aritmético × divisão truncada', '0,1: lb/lbu e srai'] });

  A.push({ n: 9, pts: 1, t: 'IEEE-754',
    q: R`<p>(a) Represente <b>13,25</b> em IEEE-754 precisão simples: sinal, expoente armazenado, fração e hexadecimal. (b) Sem refazer a conta, dê o hexadecimal de −13,25 e de 26,5, justificando. (c) Qual valor representa <code>0x3E200000</code>? (d) Por que <code>float a = 16777216.0f, b = 16777217.0f;</code> resulta em <code>a == b</code> verdadeiro?</p>`,
    r: R`<p><b>(a)</b> 13 = 1101; 0,25 = 0,01 → 1101,01₂ = <b>1,10101 × 2³</b>.</p>
<ul><li>sinal 0; expoente armazenado 3 + 127 = 130 = <b>1000 0010</b>; fração (23 bits) = <b>10101</b>000…0.</li>
<li>0 10000010 10101000000000000000000 = 0100 0001 0101 0100 0000 … = <b>0x41540000</b> (conferido em C).</li></ul>
<p><b>(b)</b> −13,25 só troca o bit de sinal: <b>0xC1540000</b>. 26,5 = 13,25 × 2: mesma fração, expoente 131 = 1000 0011 → 0 10000011 1010100… = <b>0x41D40000</b>. (Ambos conferidos.)</p>
<p><b>(c)</b> 0x3E200000 = 0 01111100 0100000…: expoente 124 − 127 = −3; significando 1,01₂ = 1,25 → 1,25 × 2⁻³ = <b>0,15625</b>.</p>
<p><b>(d)</b> O float tem <b>24 bits de significando</b> (23 armazenados + 1 implícito). 2²⁴ + 1 = 16 777 217 precisaria de 25 bits; o valor é arredondado (para o par mais próximo) a 16 777 216. As duas variáveis guardam o mesmo padrão; o teste imprimiu <code>16777216.0 16777216.0 1</code>.</p>`,
    k: ['0,4: 13,25 com normalização, expoente 130, fração e hexa', '0,2: −13,25 (bit de sinal) e 26,5 (expoente +1)',
        '0,2: 0x3E200000 = 0,15625', '0,2: 24 bits de precisão → arredondamento'] });

  A.push({ n: 10, pts: 1, t: 'GCC e assembly',
    q: R`<p>Compilado com <code>riscv64-linux-gnu-gcc -march=rv32i -mabi=ilp32 -O1 -S</code> (saída real, diretivas removidas):</p>${C(R`
typedef struct { char nome[12]; int saldo; int ops; } Conta;
void credita(Conta *c, int v) {
    c->saldo += v;
    c->ops++;
}
void credita_terceira(Conta *v) {
    credita(&v[2], 50);
}`)}${C(R`
credita:
        lw      a5,12(a0)
        add     a5,a5,a1
        sw      a5,12(a0)
        lw      a5,16(a0)
        addi    a5,a5,1
        sw      a5,16(a0)
        ret
credita_terceira:
        addi    sp,sp,-16
        sw      ra,12(sp)
        li      a1,50
        addi    a0,a0,40
        call    credita
        lw      ra,12(sp)
        addi    sp,sp,16
        jr      ra`)}<p>(a) Em que registradores chegam <code>c</code> e <code>v</code>? De onde saem os deslocamentos 12 e 16? Qual o <code>sizeof(Conta)</code>? (b) Por que <code>c-&gt;saldo += v</code> precisa de três instruções? (c) Explique <code>addi a0,a0,40</code>. (d) Por que <code>credita_terceira</code> mexe na pilha e <code>credita</code> não?</p>`,
    r: R`<p><b>(a)</b> Pela convenção de chamada, o 1º argumento vai em <b>a0</b> (o ponteiro c, um endereço) e o 2º em <b>a1</b> (v). <code>nome</code> ocupa os bytes 0–11; <code>saldo</code> começa no deslocamento <b>12</b> e <code>ops</code> no <b>16</b>; <code>sizeof(Conta)</code> = <b>20</b> (12 é múltiplo de 4, sem preenchimento; conferido com <code>offsetof</code>). <code>c-&gt;campo</code> vira "endereço base em registrador + deslocamento constante".</p>
<p><b>(b)</b> RISC-V é <b>load/store</b>: a ULA só opera sobre registradores. É preciso carregar (<code>lw</code> de 12(a0)), somar (<code>add</code>) e gravar de volta (<code>sw</code>). O mesmo vale para <code>ops++</code> (<code>lw</code>, <code>addi 1</code>, <code>sw</code>).</p>
<p><b>(c)</b> <code>&amp;v[2]</code> = v + 2 × sizeof(Conta) = v + <b>40</b> bytes: a aritmética de ponteiros em C vira soma em bytes no assembly. <code>li a1,50</code> prepara o 2º argumento.</p>
<p><b>(d)</b> <code>call</code> grava o endereço de retorno em <b>ra</b>, destruindo o ra de quem chamou credita_terceira. Por isso ela cria um frame (sp −16, múltiplo de 16 pela ABI), salva ra na <b>pilha</b> e o restaura antes de <code>jr ra</code>. <code>credita</code> é <b>folha</b> (não chama ninguém) e usa só registradores temporários, então não precisa de frame.</p>`,
    k: ['0,3: a0/a1, offsets 12/16, sizeof 20', '0,2: load/store (lw-add-sw)',
        '0,2: 40 = 2 × 20 (aritmética de ponteiros em bytes)', '0,3: ra salvo na pilha por causa do call; função folha'] });

  /* =====================================================================
   * PROVA B
   * ===================================================================== */
  var B = [];

  B.push({ n: 1, pts: 1, t: 'Segmentos',
    q: R`<p>O programa é executado como <code>./b1 N</code> com N de 1 a 5 (uma execução para cada caso, <code>gcc -O0</code>).</p>${C(R`
const int LIMITE = 5;
int contador = 5;
int main(int argc, char **argv) {
    const int lim = 5;
    char *msg = "teste";
    char buf[] = "teste";
    int caso = argc > 1 ? argv[1][0] - '0' : 0;
    if (caso == 1) { *(int *)&lim = 6;     printf("lim=%d\n", lim); }
    if (caso == 2) { contador = 6;         printf("contador=%d\n", contador); }
    if (caso == 3) { buf[0] = 'T';         printf("buf=%s\n", buf); }
    if (caso == 4) { *(int *)&LIMITE = 6;  printf("LIMITE=%d\n", LIMITE); }
    if (caso == 5) { msg[0] = 'T';         printf("msg=%s\n", msg); }
    puts("fim");
    return 0;
}`)}<p>(a) Para cada caso diga o que acontece (saída / Segmentation fault) e explique pela <b>região e permissão</b> da página. (b) Quais casos são comportamento indefinido mesmo quando "funcionam"? (c) Por que <code>LIMITE = 6;</code> (sem cast) não chega a executar?</p>`,
    r: R`<p><b>(a)</b> Execuções reais:</p>
<table><tr><th>Caso</th><th>Resultado</th><th>Explicação</th></tr>
<tr><td>1</td><td><code>lim=6</code>, <code>fim</code></td><td><code>lim</code> é const <b>local</b> → STACK, página gravável; o cast tira o const e a escrita acontece. Com <code>-O2</code> o mesmo programa imprimiu <code>lim=5</code> (o compilador substituiu lim pela constante).</td></tr>
<tr><td>2</td><td><code>contador=6</code>, <code>fim</code></td><td>global inicializada → DATA (leitura e escrita). Correto.</td></tr>
<tr><td>3</td><td><code>buf=Teste</code>, <code>fim</code></td><td>buf é um vetor local (cópia do literal) na STACK. Correto.</td></tr>
<tr><td>4</td><td><b>Segmentation fault</b> (código 139), não imprime nada</td><td>const <b>global</b> → RODATA, página só leitura. A MMU gera falha de proteção e o kernel envia SIGSEGV.</td></tr>
<tr><td>5</td><td><b>Segmentation fault</b> (139)</td><td>msg aponta para o literal "teste" em RODATA.</td></tr></table>
<p><b>(b)</b> Casos <b>1, 4 e 5</b>: modificar um objeto definido como <code>const</code> (1 e 4) ou um literal de string (5) é <b>UB</b>. O caso 1 "funciona" só porque a pilha é gravável, e o resultado muda com a otimização (6 em -O0, 5 em -O2). Os casos 2 e 3 são válidos.</p>
<p><b>(c)</b> É <b>erro de compilação</b>: <code>error: assignment of read-only variable 'LIMITE'</code>. O compilador verifica o const nos acessos diretos; o cast <code>(int *)</code> desliga essa verificação, e aí só a proteção da página (no caso global) impede a escrita.</p>`,
    k: ['0,5: os 5 casos com resultado e região/permissão (0,1 cada)', '0,1: diferença -O0 × -O2 no caso 1 (ou explicação de que o resultado não é garantido)',
        '0,2: 1, 4 e 5 são UB', '0,2: erro de compilação sem cast × falha em execução com cast'] });

  B.push({ n: 2, pts: 1, t: 'Ponteiros',
    q: R`${C(R`
void inverte(int *ini, int *fim) {
    while (ini < fim) {
        int t = *ini;
        *ini++ = *fim;
        *fim-- = t;
    }
}
int *busca(int *v, int n, int x) {
    for (int *p = v; p < v + n; p++)
        if (*p == x) return p;
    return NULL;
}
int main(void) {
    int v[6] = {4, 8, 15, 16, 23, 42};
    inverte(v + 1, v + 4);
    for (int i = 0; i < 6; i++) printf("%d ", v[i]);
    printf("\n");
    int *p = busca(v, 6, 15);
    printf("%td %d\n", p - v, *(p + 1));
    *busca(v, 6, 42) = 0;
    p[-1] += 100;
    for (int i = 0; i < 6; i++) printf("%d ", v[i]);
    printf("\n%d\n", busca(v, 6, 99) == NULL);
}`)}<p>(a) Qual a saída? Faça o teste de mesa de <code>inverte</code>. (b) Explique <code>*ini++ = *fim</code> e por que <code>ini &lt; fim</code> é uma comparação válida. (c) Por que <code>*busca(v, 6, 42) = 0</code> compila e funciona? O que aconteceria com <code>*busca(v, 6, 99) = 0</code>?</p>`,
    r: R`<p><b>(a)</b> Saída real:</p>${C(R`
4 23 16 15 8 42
3 8
4 23 116 15 8 0
1`)}
<p>inverte(v+1, v+4) troca o trecho v[1..4]: 1ª volta ini=v+1, fim=v+4 → troca 8 ↔ 23; 2ª volta ini=v+2, fim=v+3 → troca 15 ↔ 16; 3ª: ini=v+3 &gt; fim=v+2, para. busca(15) devolve &amp;v[3]: <code>p - v</code> = 3 (em elementos), <code>*(p+1)</code> = v[4] = 8. Depois v[5] = 0 e <code>p[-1]</code> = v[2] = 16 + 100 = 116.</p>
<p><b>(b)</b> <code>*ini++ = *fim</code> ≡ <code>*(ini++) = *fim</code>: grava em *ini e <b>depois</b> avança o ponteiro (o ++ pós-fixo age sobre ini, não sobre o valor). Comparar ponteiros com <code>&lt;</code> é definido quando os dois apontam para o <b>mesmo vetor</b> (ou um após o fim), que é o caso.</p>
<p><b>(c)</b> busca devolve um <code>int *</code> que aponta para dentro do vetor do main (STACK do main, que continua viva): desreferenciar o retorno dá um lvalue, então pode receber atribuição. Com 99 a função devolve <b>NULL</b>; <code>*NULL = 0</code> é UB e no Linux termina com <b>Segmentation fault</b> (a página 0 nunca é mapeada). É preciso testar o retorno antes de usar.</p>`,
    k: ['0,4: saída exata (0,1 por linha)', '0,2: teste de mesa de inverte (duas trocas)',
        '0,2: *ini++ e comparação no mesmo vetor', '0,2: retorno aponta para v do main; NULL → segfault'] });

  B.push({ n: 3, pts: 1, t: 'Strings',
    q: R`${C(R`
char a[4];
strncpy(a, "abcdef", sizeof a);
printf("%d %d %d %d\n", a[0], a[1], a[2], a[3]);
char b[4];
snprintf(b, sizeof b, "%s", "abcdef");
printf("[%s] %zu\n", b, strlen(b));
char c[8] = "ab";
strncat(c, "cdefghij", sizeof c - strlen(c) - 1);
printf("[%s] %zu\n", c, strlen(c));
char d[8];
int n = snprintf(d, sizeof d, "%d-%d", 1234, 5678);
printf("[%s] %d\n", d, n);`)}<p>(a) Qual a saída? (b) Por que seria errado fazer <code>printf("%s", a)</code>? (c) Explique o terceiro argumento do <code>strncat</code>. (d) Como o valor de <code>n</code> permite detectar truncamento? (e) Em que região estão <code>a</code>, <code>b</code>, <code>c</code>, <code>d</code> e os literais?</p>`,
    r: R`<p><b>(a)</b> Saída real (o GCC também avisou <code>-Wstringop-truncation</code> e <code>-Wformat-truncation</code>):</p>${C(R`
97 98 99 100
[abc] 3
[abcdefg] 7
[1234-56] 9`)}
<p><b>(b)</b> <code>strncpy</code> copia no máximo 4 bytes e <b>não coloca '\0'</b> quando a origem é maior: a recebe 'a','b','c','d' (97…100) e não é uma string. <code>printf("%s", a)</code> leria além do vetor → <b>UB</b>. Correção: <code>strncpy(a, s, sizeof a - 1); a[sizeof a - 1] = '\0';</code> ou usar snprintf.</p>
<p><b>(c)</b> O n do strncat é o máximo de caracteres a <b>acrescentar</b> (ele sempre põe o '\0' depois). Espaço livre = 8 − 2 (já usados) − 1 (para o '\0') = 5 → "ab" + "cdefg".</p>
<p><b>(d)</b> snprintf sempre termina a string e devolve quantos caracteres <b>teria</b> escrito sem limite ("1234-5678" = 9). Se <code>n &gt;= sizeof d</code>, houve truncamento (só "1234-56" + '\0' coube).</p>
<p><b>(e)</b> a, b, c, d: vetores locais na <b>STACK</b>. "abcdef", "cdefghij", "%d-%d" e os formatos: <b>RODATA</b>.</p>`,
    k: ['0,4: saída correta (0,1 por linha)', '0,2: strncpy sem \\0 → printf é UB',
        '0,15: cálculo 8 − 2 − 1', '0,15: retorno do snprintf e teste n >= tamanho', '0,1: regiões'] });

  B.push({ n: 4, pts: 1, t: 'Alocação dinâmica',
    q: R`${C(R`
typedef struct No { int valor; struct No *prox; } No;
No *empilha(No *l, int v) { No *n = malloc(sizeof *n); n->valor = v; n->prox = l; return n; }
void libera(No *l) {
    for (No *p = l; p != NULL; p = p->prox)
        free(p);
}
int main(void) {
    No *l = NULL;
    for (int i = 1; i <= 4; i++) l = empilha(l, i * 10);
    libera(l);
}`)}<p>O valgrind acusou: <code>Invalid read of size 8 … at libera (linha do for)</code>.</p>
<p>(a) Qual é o erro de <code>libera</code> e por que o tamanho da leitura inválida é 8? (b) Quanto vale <code>sizeof(No)</code> e quantos bytes de heap a lista ocupa? Desenhe a lista (em que ordem ficam os valores?). (c) Reescreva <code>libera</code> corretamente. (d) Escreva <code>int remove_primeiro(No **l)</code>, que remove o 1º nó e devolve seu valor, e explique por que o parâmetro é <code>No **</code>.</p>`,
    r: R`<p><b>(a)</b> <b>Uso após liberação</b>: depois de <code>free(p)</code>, o incremento do for lê <code>p-&gt;prox</code> de um bloco que já foi devolvido ao alocador (UB; pode até funcionar por acaso, ou ler lixo se o alocador reaproveitou o bloco). A leitura tem 8 bytes porque <code>prox</code> é um <b>ponteiro</b> (8 bytes em x86-64).</p>
<p><b>(b)</b> <code>sizeof(No)</code> = 4 (valor) + 4 (preenchimento) + 8 (prox) = <b>16</b> (testado). 4 nós = 64 bytes pedidos ao heap. Inserção no início inverte a ordem:</p>${C(R`
STACK: l ──► [40|•]──► [30|•]──► [20|•]──► [10|NULL]      (nós no HEAP)`)}
<p><b>(c)</b></p>${C(R`
void libera(No *l) {
    while (l != NULL) {
        No *prox = l->prox;   /* guarda ANTES do free */
        free(l);
        l = prox;
    }
}`)}
<p><b>(d)</b></p>${C(R`
int remove_primeiro(No **l) {
    No *velho = *l;
    if (velho == NULL) return -1;   /* lista vazia */
    int v = velho->valor;
    *l = velho->prox;               /* altera o ponteiro do chamador */
    free(velho);
    return v;
}
/* uso: remove_primeiro(&l); */`)}
<p>A função precisa alterar a variável <code>l</code> do main (a cabeça). Com <code>No *</code> ela receberia só uma cópia do endereço. Teste real: remove 40 e a lista fica <code>30 20 10</code>; com o libera corrigido o valgrind informou "0 bytes in use at exit" e 0 erros.</p>`,
    k: ['0,25: uso após free; 8 = tamanho do ponteiro prox', '0,2: sizeof 16 com preenchimento, 64 bytes, ordem 40→10',
        '0,25: libera correto (salva prox antes)', '0,3: remove_primeiro com No **, teste de vazio e free'] });

  B.push({ n: 5, pts: 1, t: 'Ponteiros',
    q: R`${C(R`
void troca(void *a, void *b, size_t tam) {
    unsigned char tmp[64];
    memcpy(tmp, a, tam);
    memcpy(a, b, tam);
    memcpy(b, tmp, tam);
}
int main(void) {
    double x = 1.5, y = -2.25;
    troca(&x, &y, sizeof x);
    printf("%.2f %.2f\n", x, y);
    char *s = "sol", *t = "lua";
    troca(&s, &t, sizeof s);
    printf("%s %s\n", s, t);
    int v[4] = {1, 2, 3, 4};
    troca(v, v + 2, 2 * sizeof v[0]);
    printf("%d %d %d %d\n", v[0], v[1], v[2], v[3]);
}`)}<p>(a) Qual a saída? (b) Por que <code>troca</code> não pode fazer <code>*a = *b</code> e precisa de <code>tam</code>? (c) Na segunda chamada, o que exatamente é trocado: os caracteres ou os ponteiros? Por que trocar os caracteres daria erro? (d) Aponte uma limitação/risco desta implementação.</p>`,
    r: R`<p><b>(a)</b> Saída real:</p>${C(R`
-2.25 1.50
lua sol
3 4 1 2`)}
<p><b>(b)</b> <code>void *</code> é um endereço <b>sem tipo</b>: o compilador não sabe quantos bytes ler nem como interpretá-los, então não se pode desreferenciá-lo (nem fazer aritmética com ele em C padrão). A função trata os objetos como sequências de bytes e copia <code>tam</code> bytes com <code>memcpy</code>.</p>
<p><b>(c)</b> São trocados os <b>ponteiros</b> s e t (8 bytes cada, na STACK do main): s passa a apontar para "lua". Os literais continuam intactos em <b>RODATA</b>. Trocar os caracteres (ex.: <code>troca(s, t, 4)</code>) seria escrever em RODATA → UB, Segmentation fault no Linux.</p>
<p><b>(d)</b> Riscos: <code>tam &gt; 64</code> estoura o vetor <code>tmp</code> na pilha (estouro de buffer); regiões <b>sobrepostas</b> (ex.: <code>troca(v, v + 1, 8)</code>) tornam o memcpy UB (usar memmove); não há verificação de tipo: um tam errado copia bytes a mais ou a menos. Uma versão melhor faz <code>malloc(tam)</code> ou troca byte a byte.</p>`,
    k: ['0,3: saída correta', '0,25: void* não tem tamanho; memcpy de tam bytes',
        '0,25: troca de ponteiros; literais em RODATA', '0,2: limitação (tam > 64, sobreposição)'] });

  B.push({ n: 6, pts: 1, t: 'Segmentos',
    q: R`${C(R`
const char *f1(void) { return "ok"; }
char *f2(void) { static char b[8]; strcpy(b, "ok"); return b; }
char *f3(void) { char b[8]; strcpy(b, "ok"); return b; }
char *f4(void) { char *b = malloc(8); strcpy(b, "ok"); return b; }
int  *f5(int x) { x++; return &x; }`)}<p>(a) Para cada função, diga se o ponteiro devolvido é <b>válido</b> após o retorno, indicando a região do objeto apontado e quanto tempo ele vive. (b) Qual o inconveniente de f2 em <code>printf("%s %s", f2(), f2())</code> se cada chamada escrevesse um texto diferente? (c) Para as funções válidas, quem é responsável por liberar a memória? (d) O que o GCC fez com f3 e f5?</p>`,
    r: R`<p><b>(a)</b></p><table><tr><th>Função</th><th>Válido?</th><th>Região / tempo de vida</th></tr>
<tr><td>f1</td><td>sim</td><td>literal em <b>RODATA</b>, duração estática (programa inteiro); só leitura, por isso o retorno é <code>const char *</code></td></tr>
<tr><td>f2</td><td>sim</td><td>vetor <code>static</code> sem inicializador → <b>BSS</b>, duração estática</td></tr>
<tr><td>f3</td><td><b>não</b></td><td>vetor local na <b>STACK</b> do frame de f3, que deixa de existir no return → ponteiro pendente</td></tr>
<tr><td>f4</td><td>sim</td><td>bloco no <b>HEAP</b>, vive até alguém chamar free</td></tr>
<tr><td>f5</td><td><b>não</b></td><td>parâmetro é variável local (STACK de f5); o x++ altera a cópia, e o endereço some no retorno</td></tr></table>
<p><b>(b)</b> Existe <b>um único</b> buffer: a segunda chamada sobrescreve o texto da primeira, e os dois argumentos apontam para o mesmo lugar (ambos mostrariam o último texto). Também não é reentrante/seguro com threads.</p>
<p><b>(c)</b> f1 e f2: ninguém (memória estática; <b>não</b> se pode dar free). f4: o <b>chamador</b> deve chamar <code>free</code> (no teste: <code>char *p = f4(); … free(p);</code>, impresso "ok").</p>
<p><b>(d)</b> Avisou <code>function returns address of local variable [-Wreturn-local-addr]</code> nas duas e, no teste, usar o retorno de f3 deu <b>Segmentation fault</b>: o GCC 12 substitui esse endereço por NULL. É UB em qualquer caso: outro compilador poderia devolver o endereço real e imprimir lixo "por acaso" correto.</p>`,
    k: ['0,5: tabela (0,1 por função, com região e tempo de vida)', '0,2: buffer static compartilhado',
        '0,15: free só em f4, pelo chamador', '0,15: aviso do compilador e UB'] });

  B.push({ n: 7, pts: 1, t: 'Alocação dinâmica',
    q: R`${C(R`
int *cria_mat(int lin, int col) {
    int *m = malloc((size_t)lin * col * sizeof *m);
    if (!m) return NULL;
    for (int i = 0; i < lin; i++)
        for (int j = 0; j < col; j++)
            m[i * col + j] = 10 * i + j;
    return m;
}
int main(void) {
    int *m = cria_mat(3, 4);
    printf("%d %d %d\n", m[1 * 4 + 2], *(m + 11), m[5]);
    int (*mm)[4] = (int (*)[4])m;
    printf("%d %td\n", mm[2][1], (char *)&mm[2][1] - (char *)m);
    free(m);
}`)}<p>(a) Qual a saída? (b) Desenhe o bloco no heap e dê a fórmula do endereço do elemento (i, j). (c) Compare com a versão <code>int **</code> (um vetor de ponteiros para linhas, cada linha com malloc própria): número de mallocs/frees e bytes para 3 × 4, contiguidade e desempenho de cache. (d) O que significa <code>int (*mm)[4]</code>?</p>`,
    r: R`<p><b>(a)</b> Saída real:</p>${C(R`
12 23 11
21 36`)}
<p>m[1·4+2] = m[6] = 10·1 + 2 = 12; m+11 é (2,3) = 23; m[5] é (1,1) = 11; mm[2][1] = 21, no deslocamento (2·4 + 1) × 4 = 36 bytes.</p>
<p><b>(b)</b> Um único bloco de 48 bytes, linha após linha (row-major):</p>${C(R`
HEAP: | 0  1  2  3 | 10 11 12 13 | 20 21 22 23 |
        linha 0      linha 1       linha 2
end(i, j) = m + (i * col + j) * sizeof(int)`)}
<p><b>(c)</b></p><table><tr><th></th><th>Bloco único (int *)</th><th>int ** (linhas separadas)</th></tr>
<tr><td>mallocs / frees</td><td>1 / 1</td><td>1 + 3 = 4 / 4 (linhas antes do vetor de ponteiros)</td></tr>
<tr><td>bytes pedidos</td><td>48</td><td>24 (3 ponteiros) + 48 = 72, mais o cabeçalho de cada bloco</td></tr>
<tr><td>contiguidade</td><td>garantida → boa localidade de cache</td><td>linhas espalhadas no heap; cada acesso m[i][j] lê primeiro o ponteiro da linha</td></tr>
<tr><td>sintaxe</td><td>m[i*col + j] (ou cast para ponteiro de linha)</td><td>m[i][j]; linhas podem ter tamanhos diferentes</td></tr></table>
<p><b>(d)</b> mm é <b>um ponteiro para vetor de 4 int</b> (uma linha inteira): <code>mm + 1</code> anda 16 bytes, e <code>mm[i][j]</code> calcula o mesmo endereço da fórmula. Sem os parênteses, <code>int *mm[4]</code> seria um vetor de 4 ponteiros.</p>`,
    k: ['0,3: saída correta', '0,2: desenho row-major e fórmula',
        '0,35: comparação (mallocs, bytes, contiguidade/cache, ordem de free)', '0,15: ponteiro para linha de 4 int'] });

  B.push({ n: 8, pts: 1, t: 'Complemento de 2',
    q: R`<p>(a) Represente <b>−300</b> em complemento de 2 com 16 bits (binário e hexa). (b) Em 16 bits, faça 30000 + 10000 em binário, diga se houve <b>overflow com sinal</b> e/ou <b>sem sinal</b> e como o hardware detecta cada um. (c) Explique a saída deste trecho (x86-64, GCC):</p>${C(R`
short a = 30000, b = 10000;
short s = a + b;
int t = a + b;
unsigned char u = 250; u += 10;
unsigned short m = -300;
printf("%d %d %u %u %04X\n", s, t, u, m, (unsigned short)-300);`)}<p>(d) Por que <code>int x = INT_MAX; x + 1</code> é tratado de forma diferente de <code>unsigned</code> pela linguagem C?</p>`,
    r: R`<p><b>(a)</b> 300 = 0000 0001 0010 1100. Inverte: 1111 1110 1101 0011; soma 1: <b>1111 1110 1101 0100 = 0xFED4</b>.</p>
<p><b>(b)</b></p>${C(R`
  0111 0101 0011 0000   (30000 = 0x7530)
+ 0010 0111 0001 0000   (10000 = 0x2710)
= 1001 1100 0100 0000   (0x9C40)`)}
<p>Com sinal: dois positivos produziram um resultado com bit de sinal 1 (= −25 536) → <b>overflow com sinal</b>. Regra: operandos de mesmo sinal e resultado de sinal diferente (equivalente: vai-um para o bit 15 ≠ vai-um para fora). Sem sinal: 40 000 &lt; 65 536 e não há vai-um para fora do bit 15 → <b>sem overflow</b> sem sinal. (No RISC-V não há flags: o software testa com <code>slt</code>/<code>sltu</code> e desvios.)</p>
<p><b>(c)</b> Saída real: <code>-25536 40000 4 65236 FED4</code>.</p>
<ul><li><code>a + b</code>: os shorts são <b>promovidos a int</b> antes da soma → 40000 sem overflow; t = 40000.</li>
<li><code>s = a + b</code>: 40000 não cabe em short; a conversão é definida pela implementação e o GCC mantém os 16 bits baixos: 40000 − 65536 = −25536.</li>
<li><code>u</code>: aritmética sem sinal é módulo 2⁸: 260 − 256 = 4.</li>
<li><code>m = -300</code>: módulo 2¹⁶: 65536 − 300 = 65236 = 0xFED4 (o mesmo padrão do item a).</li></ul>
<p><b>(d)</b> Para tipos <b>sem sinal</b> o padrão define o resultado como módulo 2ⁿ (dá a volta). Para <b>int</b>, overflow é <b>comportamento indefinido</b>: o compilador pode assumir que não acontece (ex.: otimizar <code>x + 1 &gt; x</code> para sempre verdadeiro), embora o hardware em C2 simplesmente produza INT_MIN.</p>`,
    k: ['0,2: −300 = 0xFED4 com o passo a passo', '0,3: soma binária, overflow com sinal sim / sem sinal não, regras de detecção',
        '0,3: saída explicada (promoção a int, conversão, módulo)', '0,2: UB no signed × módulo no unsigned'] });

  B.push({ n: 9, pts: 1, t: 'IEEE-754',
    q: R`<p>(a) Represente <b>−0,375</b> em IEEE-754 simples (campos e hexadecimal). (b) Decodifique <code>0x41A40000</code>. (c) Identifique os valores dos padrões <code>0x7F800000</code>, <code>0xFF800000</code>, <code>0x7FC00000</code> e <code>0x80000000</code>, explicando a regra dos campos. (d) Se <code>z</code> tem o padrão <code>0x80000000</code> e <code>n</code> o padrão <code>0x7FC00000</code>, quanto valem <code>z == 0.0f</code> e <code>n == n</code>? (e) Qual o menor float positivo e por que ele não é normalizado?</p>`,
    r: R`<p><b>(a)</b> 0,375 = 0,011₂ = 1,1 × 2⁻². Sinal 1; expoente −2 + 127 = 125 = 0111 1101; fração 1000…0 → 1 01111101 10000000000000000000000 = <b>0xBEC00000</b> (conferido).</p>
<p><b>(b)</b> 0x41A40000 = 0 10000011 01001000…: expoente 131 − 127 = 4; significando 1,01001₂ = 1,28125 → 1,28125 × 16 = <b>20,5</b>.</p>
<p><b>(c)</b> Expoente armazenado 255 (tudo 1) é reservado: fração 0 → infinito, fração ≠ 0 → NaN. Expoente 0 com fração 0 → zero (com sinal).</p>
<table><tr><th>Padrão</th><th>Campos</th><th>Valor (impresso no teste)</th></tr>
<tr><td>0x7F800000</td><td>s=0, exp=255, frac=0</td><td>+∞ (<code>inf</code>)</td></tr>
<tr><td>0xFF800000</td><td>s=1, exp=255, frac=0</td><td>−∞ (<code>-inf</code>)</td></tr>
<tr><td>0x7FC00000</td><td>s=0, exp=255, frac≠0</td><td>NaN (<code>nan</code>)</td></tr>
<tr><td>0x80000000</td><td>s=1, exp=0, frac=0</td><td>−0 (<code>-0</code>)</td></tr></table>
<p><b>(d)</b> <code>z == 0.0f</code> → <b>1</b> (−0 e +0 são iguais na comparação, apesar de terem bits diferentes). <code>n == n</code> → <b>0</b>: NaN é diferente de tudo, inclusive de si mesmo (é assim que <code>isnan</code> pode ser implementado). Ambos conferidos.</p>
<p><b>(e)</b> 0x00000001 = 2⁻¹⁴⁹ ≈ <b>1,4013 × 10⁻⁴⁵</b> (impresso <code>1.4013e-45</code>). Com expoente armazenado 0 o número é <b>subnormal</b>: não há o 1 implícito e o expoente vale −126, então o valor é 0,000…01₂ × 2⁻¹²⁶ = 2⁻²³ × 2⁻¹²⁶. Isso permite um underflow gradual.</p>`,
    k: ['0,25: −0,375 = 0xBEC00000', '0,2: 20,5', '0,25: tabela de especiais com a regra do expoente 255/0',
        '0,15: −0 == 0 e NaN != NaN', '0,15: subnormal 2^-149'] });

  B.push({ n: 10, pts: 1, t: 'GCC e assembly',
    q: R`<p>Compilado com <code>riscv64-linux-gnu-gcc -march=rv32i -mabi=ilp32 -O1 -S</code> (saída real, diretivas removidas):</p>${C(R`
void copia_str(char *d, const char *s) {
    while ((*d++ = *s++) != '\0')
        ;
}
void copia_int(int *d, const int *s, int n) {
    for (int i = 0; i < n; i++)
        d[i] = s[i];
}`)}${C(R`
copia_str:
.L2:
        addi    a1,a1,1
        addi    a0,a0,1
        lbu     a5,-1(a1)
        sb      a5,-1(a0)
        bne     a5,zero,.L2
        ret
copia_int:
        ble     a2,zero,.L4
        mv      a5,a1
        slli    a2,a2,2
        add     a1,a1,a2
.L6:
        lw      a4,0(a5)
        sw      a4,0(a0)
        addi    a5,a5,4
        addi    a0,a0,4
        bne     a5,a1,.L6
.L4:
        ret`)}<p>(a) Por que <code>copia_str</code> avança os ponteiros de 1 e <code>copia_int</code> de 4? Relacione com a aritmética de ponteiros em C. (b) Por que os acessos em copia_str usam deslocamento −1? O '\0' é copiado? (c) Explique <code>slli a2,a2,2</code> + <code>add a1,a1,a2</code>: o que o compilador fez com a variável <code>i</code>? (d) Por que aparece <code>lbu</code> (e não <code>lb</code>)?</p>`,
    r: R`<p><b>(a)</b> <code>p++</code> em C soma <code>sizeof(*p)</code> bytes: 1 para char, 4 para int. No assembly os endereços são sempre em <b>bytes</b>, então o compilador gera <code>addi …,1</code> e <code>addi …,4</code>. Pelo mesmo motivo usa <code>lbu/sb</code> (1 byte) e <code>lw/sw</code> (4 bytes).</p>
<p><b>(b)</b> O compilador incrementa os dois ponteiros <b>antes</b> de acessar; o valor antigo é então endereço − 1, daí <code>-1(a1)</code> e <code>-1(a0)</code>, equivalente ao pós-incremento de <code>*d++ = *s++</code>. O teste <code>bne a5,zero</code> vem <b>depois</b> do <code>sb</code>: o '\0' é gravado e só então o laço para. Sim, o terminador é copiado.</p>
<p><b>(c)</b> a2 = n × 4 (deslocar 2 bits à esquerda = multiplicar por 4) e a1 = s + 4n = endereço <b>logo após o fim</b> de s. O índice <code>i</code> desapareceu: o laço percorre com ponteiros (a5 em s, a0 em d) até a5 chegar ao fim (<code>bne a5,a1</code>). É a otimização de trocar índice por ponteiro (<i>strength reduction</i>), sem multiplicação a cada volta. <code>ble a2,zero,.L4</code> trata n ≤ 0.</p>
<p><b>(d)</b> <code>lbu</code> estende com zeros e <code>lb</code> com o sinal. Na ABI Linux do RISC-V o <code>char</code> simples é <b>sem sinal</b> (ao contrário do x86-64); além disso só importa comparar com zero e o <code>sb</code> grava apenas os 8 bits baixos, então qualquer uma funcionaria.</p>`,
    k: ['0,3: 1 × 4 bytes = sizeof; lbu/sb × lw/sw', '0,25: incremento antes + offset −1; \\0 copiado antes do teste',
        '0,25: n×4, ponteiro de fim, i substituído por ponteiro', '0,2: lbu × lb, char sem sinal no RISC-V'] });

  /* =====================================================================
   * PROVA C
   * ===================================================================== */
  var Cq = [];

  Cq.push({ n: 1, pts: 1, t: 'Segmentos',
    q: R`${C(R`
int total;
const char *ultimo = "nenhum";
char *registra(const char *nome) {
    static int seq = 100;
    int tam = strlen(nome) + 1;
    char *copia = malloc(tam);
    strcpy(copia, nome);
    seq++;
    total++;
    ultimo = copia;
    /* PONTO X */
    return copia;
}
int main(void) {
    char *a = registra("Ana");
    char *b = registra("Rui");
    printf("%s %s %d %s\n", a, b, total, ultimo);
    free(a);
    free(b);
}`)}<p>(a) Desenhe o <b>mapa de memória</b> no PONTO X <b>durante a segunda chamada</b>: para cada região (TEXT, RODATA, DATA, BSS, HEAP, STACK), liste o que existe nela e o valor/para onde aponta. (b) O que o programa imprime? (c) Depois de <code>free(b)</code>, o que acontece com <code>ultimo</code>? (d) O <code>nm</code> mostrou <code>B total</code>, <code>D ultimo</code> e <code>d seq.0</code>. Justifique as três letras.</p>`,
    r: R`<p><b>(a)</b> PONTO X da 2ª chamada:</p>
<table><tr><th>Região</th><th>Conteúdo</th></tr>
<tr><td>TEXT</td><td>código de <code>main</code> e <code>registra</code> (e chamadas para strlen, malloc, strcpy, printf, free)</td></tr>
<tr><td>RODATA</td><td>"nenhum", "Ana", "Rui", "%s %s %d %s\n": nenhum ponteiro aponta mais para "nenhum", mas ele continua existindo</td></tr>
<tr><td>DATA</td><td><code>seq</code> = <b>102</b> (static local ≠ 0; 100 → 101 na 1ª chamada → 102); <code>ultimo</code> = endereço do bloco "Rui" no heap</td></tr>
<tr><td>BSS</td><td><code>total</code> = <b>2</b></td></tr>
<tr><td>HEAP</td><td>bloco 1: "Ana\0" (4 bytes); bloco 2: "Rui\0" (4 bytes)</td></tr>
<tr><td>STACK</td><td>frame de main: <code>a</code> → bloco 1, <code>b</code> = ainda indeterminado (só recebe o valor quando registra retornar). Frame de registra: <code>nome</code> → "Rui" (RODATA), <code>tam</code> = 4, <code>copia</code> → bloco 2, endereço de retorno para main</td></tr></table>
<p><b>(b)</b> Saída real: <code>Ana Rui 2 Rui</code>. O valgrind não encontrou erros nem vazamentos (todos os blocos liberados).</p>
<p><b>(c)</b> <code>ultimo</code> continua guardando o endereço do bloco liberado: vira um <b>ponteiro pendente</b>. Não é erro enquanto ninguém o usar; ler <code>*ultimo</code> depois do free seria UB. Boa prática: <code>ultimo = NULL</code> (ou apontar de volta para um literal).</p>
<p><b>(d)</b> <code>B total</code>: global sem inicializador → BSS, maiúscula = visível fora do arquivo. <code>D ultimo</code>: o <b>ponteiro</b> foi inicializado com um endereço (≠ 0) → DATA (o fato de apontar para const char não torna o ponteiro const). <code>d seq.0</code>: static local com valor 100 → DATA; minúscula porque não tem ligação externa; o ".0" é o nome único que o compilador dá ao static local.</p>`,
    k: ['0,5: mapa completo (0,08 por região; STACK exige os dois frames e b indeterminado)', '0,15: saída',
        '0,15: ultimo pendente após free', '0,2: letras do nm (ponteiro inicializado ≠ const)'] });

  Cq.push({ n: 2, pts: 1, t: 'Ponteiros',
    q: R`${C(R`
const char *dias[] = {"dom", "seg", "ter", "qua"};
const char **pd = dias;
printf("%c\n", *pd[1]);            /* E1 */
printf("%c\n", *(*(pd + 2) + 1));  /* E2 */
printf("%c\n", **pd + 1);          /* E3 */
printf("%c\n", (*pd)[2]);          /* E4 */
printf("%s\n", *++pd);             /* E5 */
printf("%s\n", pd[2]);             /* E6 */
printf("%s\n", *pd + 1);           /* E7 */
printf("%zu %zu\n", sizeof dias, sizeof pd);`)}<p>(dias e pd são locais do main.) (a) Escreva a saída, justificando cada expressão. (b) Desenhe a memória indicando a região de <code>dias</code>, <code>pd</code> e das strings. (c) <code>dias[0][0] = 'D';</code> compila? E <code>dias[0] = "DOM";</code>? Justifique.</p>`,
    r: R`<p><b>(a)</b> Saída real:</p>${C(R`
s
e
e
m
seg
qua
eg
32 8`)}
<ul><li>E1: <code>*pd[1]</code> = <code>*(pd[1])</code> ([] liga antes de *): 1º caractere de "seg".</li>
<li>E2: <code>*(pd+2)</code> = "ter"; +1 → 'e'.</li>
<li>E3: <code>**pd</code> = 'd'; +1 soma ao <b>caractere</b>: 'd' + 1 = 'e' (não é aritmética de ponteiro).</li>
<li>E4: <code>(*pd)[2]</code> = "dom"[2] = 'm'.</li>
<li>E5: <code>*++pd</code>: pd <b>passa a apontar</b> para dias[1] → "seg". A partir daqui pd está deslocado.</li>
<li>E6: <code>pd[2]</code> = dias[3] = "qua".</li>
<li>E7: <code>*pd + 1</code>: endereço do 2º caractere de "seg" → imprime "eg".</li>
<li><code>sizeof dias</code> = 4 ponteiros × 8 = 32; <code>sizeof pd</code> = 8.</li></ul>
<p><b>(b)</b></p>${C(R`
STACK (main)                                RODATA
dias[0] ───────────────────────────────►  "dom\0"
dias[1] ───────────────────────────────►  "seg\0"
dias[2] ───────────────────────────────►  "ter\0"
dias[3] ───────────────────────────────►  "qua\0"
pd ──► dias[1]   (depois do E5)`)}
<p><b>(c)</b> <code>dias[0][0] = 'D'</code>: <b>erro de compilação</b>: o tipo é <code>const char</code> (atribuição a local só leitura). Sem o const compilaria e seria UB/segfault, pois o literal está em RODATA. <code>dias[0] = "DOM"</code>: <b>compila e é válido</b>: o que é const são os caracteres, não os ponteiros do vetor (que estão na pilha e podem apontar para outro literal).</p>`,
    k: ['0,5: saída (0,06 por linha) com justificativas de E3 e E5', '0,25: desenho vetor de ponteiros (STACK) → literais (RODATA)',
        '0,25: const nos caracteres × ponteiro mutável'] });

  Cq.push({ n: 3, pts: 1, t: 'Strings',
    q: R`<p>(a) Escreva <code>char *junta(const char *a, const char *sep, const char *b)</code>, que devolve no <b>heap</b> uma nova string a + sep + b. Mostre a chamada <code>junta("arq", " &amp; ", "comp")</code>, o resultado e quem libera a memória. (b) Um colega escreveu a versão abaixo. Ela imprimiu <code>arquitetura e computador</code> (sem o "es" final) e o valgrind acusou <code>Invalid write of size 1 … 0 bytes after a block of size 24</code>. Explique tudo.</p>${C(R`
char *junta(const char *a, const char *sep, const char *b) {
    char *r = malloc(sizeof(a) + sizeof(sep) + sizeof(b));
    strcpy(r, a);
    strcat(r, sep);
    strcat(r, b);
    return r;
}
/* main: char *s = junta("arquitetura", " e ", "computadores"); printf("%s\n", s); free(s); */`)}`,
    r: R`<p><b>(a)</b></p>${C(R`
char *junta(const char *a, const char *sep, const char *b) {
    size_t ta = strlen(a), ts = strlen(sep), tb = strlen(b);
    char *r = malloc(ta + ts + tb + 1);          /* +1 para o '\0' */
    if (r == NULL) return NULL;
    memcpy(r, a, ta);
    memcpy(r + ta, sep, ts);
    memcpy(r + ta + ts, b, tb + 1);              /* copia o '\0' de b */
    return r;
}
char *s = junta("arq", " & ", "comp");   /* "arq & comp", strlen 10 */
printf("[%s] %zu\n", s, strlen(s));      /* saída real: [arq & comp] 10 */
free(s);                                  /* o chamador libera */`)}
<p>Os literais ficam em RODATA, os parâmetros e <code>s</code> na STACK e o resultado no HEAP (11 bytes). Como a memória foi criada dentro de junta e devolvida, a responsabilidade do <code>free</code> passa ao <b>chamador</b>.</p>
<p><b>(b)</b> Dentro da função, <code>a</code>, <code>sep</code> e <code>b</code> são <b>ponteiros</b>: <code>sizeof</code> de cada um é 8 (o tamanho do ponteiro, não do texto). O malloc pede 24 bytes, mas o resultado precisa de 11 + 3 + 12 + 1 = <b>27</b>. strcpy/strcat escrevem 3 bytes além do bloco → <b>estouro de heap</b> (UB). O valgrind mostra as escritas inválidas logo após o bloco de 24 bytes. A saída corrompida (faltando "es") é um sintoma possível: os bytes extras invadem os metadados do alocador ou outro bloco, e o resultado pode mudar de execução para execução ou abortar. Correção: usar <code>strlen</code> + 1, como em (a), e testar o retorno do malloc.</p>`,
    k: ['0,4: junta correto (strlen, +1, NULL, cópia)', '0,15: chamada, resultado e free pelo chamador',
        '0,3: sizeof de ponteiro = 8 → 24 < 27', '0,15: estouro de heap = UB, saída corrompida é sintoma'] });

  Cq.push({ n: 4, pts: 1, t: 'Alocação dinâmica',
    q: R`${C(R`
int *gera(int n) {
    int *v = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) v[i] = i * i;
    return v;
}
int main(void) {
    int *a = gera(10);
    int *b = gera(5);
    printf("%d\n", a[9] + b[5]);      /* linha 11 */
    b = a;
    free(b);
    return 0;
}`)}<p>Saída do <code>valgrind --leak-check=full</code> (trecho real):</p>${C(R`
Invalid read of size 4
   at main (c4.c:11)
 Address 0x4a3c0c4 is 0 bytes after a block of size 20 alloc'd
   by gera (c4.c:4)
81
HEAP SUMMARY:
    in use at exit: 20 bytes in 1 blocks
  total heap usage: 3 allocs, 2 frees, 4,156 bytes allocated
20 bytes in 1 blocks are definitely lost
LEAK SUMMARY:
   definitely lost: 20 bytes in 1 blocks
ERROR SUMMARY: 2 errors from 2 contexts`)}<p>(a) Explique o "Invalid read of size 4": qual acesso, por que 4 bytes e por que "0 bytes after a block of size 20". (b) O programa imprimiu 81. Isso prova que está correto? (c) Qual bloco vazou e por quê? Qual bloco o <code>free(b)</code> liberou? (d) Explique "3 allocs, 4 156 bytes". (e) Corrija o programa.</p>`,
    r: R`<p><b>(a)</b> <code>b</code> tem 5 ints (índices 0–4, 20 bytes); <code>b[5]</code> lê o int (4 bytes) <b>logo após</b> o fim do bloco: acesso fora dos limites (UB). O endereço ...0c4 é exatamente "0 bytes depois" dos 20 bytes alocados na linha 4 de gera.</p>
<p><b>(b)</b> Não. 81 = a[9] (= 81) + 0: o byte lido fora do bloco por acaso valia 0 (preenchimento do alocador). Com UB, "deu certo" não significa correto; em outra execução, outro alocador ou outro tamanho, sai lixo ou falha.</p>
<p><b>(c)</b> <code>b = a</code> sobrescreve o <b>único ponteiro</b> para o bloco de 20 bytes (o de gera(5)): ele fica inacessível e nunca é liberado ("definitely lost: 20 bytes"). <code>free(b)</code> libera o bloco de 40 bytes do <b>a</b> (agora a e b apontam para ele); a fica pendente.</p>
<p><b>(d)</b> 40 (gera(10)) + 20 (gera(5)) + 4096 (o buffer interno que o printf/stdout aloca) = 4156 bytes em 3 allocs. Frees: o bloco de 40 e o buffer do stdout → 2.</p>
<p><b>(e)</b></p>${C(R`
int *a = gera(10);
int *b = gera(5);
if (a == NULL || b == NULL) { free(a); free(b); return 1; }
printf("%d\n", a[9] + b[4]);   /* último índice válido de b é 4 */
free(a);
free(b);                        /* cada bloco liberado uma vez; não sobrescrever b */
a = b = NULL;`)}
<p>(Em gera também conviria testar o retorno do malloc antes do laço.)</p>`,
    k: ['0,25: leitura fora do limite, 4 = sizeof(int), 20 = 5 × 4', '0,15: 81 é coincidência (UB)',
        '0,25: vazamento do bloco de 20 por b = a; free libera o de a', '0,15: 40 + 20 + 4096', '0,2: correção'] });

  Cq.push({ n: 5, pts: 1, t: 'Ponteiros',
    q: R`${C(R`
void pula1(const char *s)  { while (*s == ' ') s++; }
void pula2(const char **s) { while (**s == ' ') (*s)++; }
const char *pula3(const char *s) { while (*s == ' ') s++; return s; }
int main(void) {
    const char *t = "   prova";
    pula1(t);   printf("[%s]\n", t);
    const char *u = pula3(t);
    printf("[%s] [%s] %td\n", t, u, u - t);
    pula2(&t);  printf("[%s]\n", t);
}`)}<p>(a) Qual a saída? (b) Desenhe os frames de <code>main</code> e <code>pula2</code> durante a execução de pula2, mostrando para onde aponta cada ponteiro. (c) <code>t</code> é <code>const char *</code>; por que <code>s++</code> e <code>(*s)++</code> são permitidos? O que <b>não</b> é permitido? (d) Por que <code>(*s)++</code> precisa dos parênteses?</p>`,
    r: R`<p><b>(a)</b> Saída real:</p>${C(R`
[   prova]
[   prova] [prova] 3
[prova]`)}
<p>pula1 avança a <b>cópia</b> local s: o t do main não muda. pula3 devolve o ponteiro avançado (u = t + 3), t continua igual. pula2 recebe o <b>endereço de t</b> e altera o próprio t.</p>
<p><b>(b)</b></p>${C(R`
RODATA: 0x400: ' ' ' ' ' ' 'p' 'r' 'o' 'v' 'a' '\0'
STACK:
  main : t = 0x400 → 0x403 (alterado por pula2)    u = 0x403
  pula2: s = &t  ───► t  ───► RODATA`)}
<p><b>(c)</b> <code>const char *</code> significa "ponteiro para char constante": os <b>caracteres</b> não podem ser alterados (<code>*s = 'x'</code> → erro de compilação, e de todo modo estão em RODATA), mas o <b>ponteiro</b> em si é uma variável comum e pode andar. Para travar o ponteiro seria <code>const char *const</code>.</p>
<p><b>(d)</b> O <code>++</code> pós-fixo liga antes do <code>*</code>: <code>*s++</code> avançaria o parâmetro <code>s</code> (o <code>const char **</code>) para depois de t, não o t. Com os parênteses, incrementa-se o objeto apontado, ou seja, o ponteiro t do main.</p>`,
    k: ['0,3: saída correta', '0,3: desenho com s → t → RODATA', '0,2: const nos dados × ponteiro', '0,2: precedência de *s++ × (*s)++'] });

  Cq.push({ n: 6, pts: 1, t: 'Segmentos',
    q: R`${C(R`
int *guarda;
void marca(void) { int x = 7; guarda = &x; }
void outra(void) { int y = 99; (void)y; }
int main(void) {
    int *p;
    {
        int x = 7;
        p = &x;
    }
    {
        int y = 99;
        (void)y;
    }
    printf("%d\n", *p);
    marca();
    outra();
    printf("%d\n", *guarda);
}`)}<p>Compilado com <code>gcc -O0</code> imprimiu <code>7</code> e <code>99</code>; com <code>gcc -O2</code> imprimiu <code>0</code> e <code>31791</code>.</p>
<p>(a) Diferencie <b>escopo</b> e <b>tempo de vida</b> e diga por que os dois printf são comportamento indefinido. (b) Explique, pela pilha, por que <code>*guarda</code> deu 99 com -O0. (c) Em que regiões ficam <code>guarda</code>, <code>p</code> e os <code>x</code>/<code>y</code>? (d) Dê duas formas de corrigir <code>marca</code> para que <code>*guarda</code> seja 7 de forma garantida.</p>`,
    r: R`<p><b>(a)</b> <b>Escopo</b> é a região do código onde o <b>nome</b> é visível (aqui, o bloco <code>{ }</code> ou a função). <b>Tempo de vida</b> é o período em que o <b>objeto</b> existe na memória. Para variáveis automáticas os dois terminam no fim do bloco/função: depois disso o ponteiro guarda um endereço de um objeto morto (<b>ponteiro pendente</b>). Ler por ele é UB, por isso os resultados mudam com a otimização. O GCC até avisou: <code>-Wdangling-pointer</code> nas duas situações.</p>
<p><b>(b)</b> Com -O0, <code>marca</code> e <code>outra</code> são chamadas pelo mesmo ponto do main e têm frames <b>de mesmo tamanho no mesmo endereço</b> da pilha. O slot onde ficava o <code>x</code> de marca foi reaproveitado para o <code>y</code> de outra, que gravou 99. <code>guarda</code> continua apontando para esse endereço. (No main com -O0, x e y dos blocos ganharam posições diferentes, por isso o primeiro "7" sobreviveu por acaso.) Com -O2 os valores nem chegam a ser gravados na pilha e sai lixo.</p>
<p><b>(c)</b> <code>guarda</code>: global sem inicializador → <b>BSS</b>. <code>p</code>, x e y: automáticas → <b>STACK</b> (frames de main, marca e outra).</p>
<p><b>(d)</b> (1) <code>static int x = 7;</code> em marca: duração estática (DATA), o endereço vale para sempre. (2) <code>int *x = malloc(sizeof *x); *x = 7; guarda = x;</code>: HEAP, válido até um <code>free(guarda)</code>. (3) Alternativa: fazer o chamador fornecer o objeto (<code>void marca(int *destino)</code>).</p>`,
    k: ['0,3: escopo × tempo de vida, ponteiro pendente, UB', '0,3: reaproveitamento do mesmo slot da pilha',
        '0,15: regiões', '0,25: duas correções válidas'] });

  Cq.push({ n: 7, pts: 1, t: 'Alocação dinâmica',
    q: R`${C(R`
typedef struct { char nome[20]; int idade; double nota; } Aluno;
int main(void) {
    int n = 3;
    Aluno **v = malloc(n * sizeof *v);
    for (int i = 0; i < n; i++) {
        v[i] = malloc(sizeof **v);
        v[i]->idade = 18 + i;
    }
    Aluno *w = malloc(n * sizeof *w);
    printf("%zu %zu %zu %zu\n", sizeof *v, sizeof **v, sizeof v, sizeof *w);
    printf("%d %d\n", v[2]->idade, (*v[1]).idade);
    for (int i = 0; i < n; i++) free(v[i]);
    free(v);
    free(w);
}`)}<p>(a) Qual a saída? (b) Desenhe a memória de <code>v</code> e <code>w</code> (pilha e heap) e diga quantos mallocs e bytes cada um usa. (c) Um aluno escreveu <code>Aluno *w = malloc(n * sizeof(Aluno *));</code>. O que acontece? E <code>Aluno **v = malloc(n * sizeof(Aluno));</code>? (d) Por que a ordem dos <code>free</code> de v importa?</p>`,
    r: R`<p><b>(a)</b> Saída real:</p>${C(R`
8 32 8 32
20 19`)}
<p><code>*v</code> é <code>Aluno *</code> (8); <code>**v</code> é <code>Aluno</code>: 20 + 4 = 24, arredondado para múltiplo de 8 por causa do double = <b>32</b>; <code>v</code> é ponteiro (8); <code>*w</code> é Aluno (32). <code>v[2]-&gt;idade</code> = 20 e <code>(*v[1]).idade</code> = 19 (<code>-&gt;</code> ≡ <code>(*p).</code>).</p>
<p><b>(b)</b></p>${C(R`
STACK            HEAP
v ──────────►  [ptr0|ptr1|ptr2]   (24 bytes)
                  │     │    └──► Aluno (32)
                  │     └───────► Aluno (32)
                  └─────────────► Aluno (32)
w ──────────►  [Aluno|Aluno|Aluno] (96 bytes contíguos)`)}
<p>v: 1 + 3 = <b>4 mallocs</b>, 24 + 96 = 120 bytes. w: <b>1 malloc</b>, 96 bytes. Os ponteiros v e w estão na STACK; n também.</p>
<p><b>(c)</b> <code>malloc(n * sizeof(Aluno *))</code> pede 24 bytes, mas w usa 3 × 32 = 96 → acessar <code>w[1]</code> ou <code>w[2]</code> é <b>estouro de heap</b> (UB). O inverso, <code>malloc(n * sizeof(Aluno))</code> para v, pede 96 bytes onde bastam 24: funciona, mas desperdiça e mostra confusão de tipos. Usar <code>sizeof *ptr</code> evita os dois erros (o tamanho acompanha o tipo do ponteiro).</p>
<p><b>(d)</b> Os endereços das structs estão <b>dentro</b> do bloco de v. Se <code>free(v)</code> viesse primeiro, ler <code>v[i]</code> depois seria uso após liberação (UB); e sem os <code>free(v[i])</code> as 3 structs vazariam. Ordem: de dentro para fora.</p>`,
    k: ['0,25: saída com sizeof 32 explicado', '0,3: desenho e contagem (4 mallocs/120 bytes × 1/96)',
        '0,25: sizeof(Aluno*) → estouro; o inverso desperdiça; sizeof *ptr', '0,2: ordem dos free'] });

  Cq.push({ n: 8, pts: 1, t: 'Representação',
    q: R`<p>Numa máquina <b>little-endian</b>, a memória a partir do endereço 0x2000 contém os bytes:</p>${C(R`
0x2000: 9C FF FF FF 00 00 48 41`)}<p>Interprete, mostrando o raciocínio: (a) os 4 bytes em 0x2000 como <code>int32_t</code> e como <code>uint32_t</code>; (b) os 2 bytes em 0x2000 como <code>int16_t</code> e <code>uint16_t</code>; (c) o byte em 0x2000 como <code>int8_t</code>; (d) os 4 bytes em 0x2004 como <code>float</code>. (e) No código de teste a leitura foi feita com <code>memcpy(&amp;f, mem + 4, 4)</code>. Por que não simplesmente <code>*(float *)(mem + 4)</code>?</p>`,
    r: R`<p>Little-endian: o byte do <b>menor endereço é o menos significativo</b>; o valor se lê de trás para frente.</p>
<p><b>(a)</b> Palavra = 0xFFFFFF9C. Sem sinal: <b>4 294 967 196</b>. Com sinal (MSB = 1): 4 294 967 196 − 2³² = <b>−100</b> (conferência: 100 = 0x64; inverte → 0x9B; +1 → 0x9C).</p>
<p><b>(b)</b> 0xFF9C: sem sinal <b>65 436</b>; com sinal 65 436 − 65 536 = <b>−100</b>.</p>
<p><b>(c)</b> 0x9C = 1001 1100 → 156 − 256 = <b>−100</b>. (Extensão de sinal: o mesmo −100 em 8, 16 e 32 bits é 9C, FF9C, FFFFFF9C.)</p>
<p><b>(d)</b> Bytes 00 00 48 41 → palavra 0x41480000 = 0 10000010 1001000…: expoente 130 − 127 = 3; significando 1,1001₂ = 1,5625 → 1,5625 × 8 = <b>12,5</b>.</p>
<p>Execução real: <code>-100 4294967196 -100 65436 -100 12.5</code> e palavra <code>41480000</code>.</p>
<p><b>(e)</b> Ler um vetor de <code>unsigned char</code> por meio de um <code>float *</code> viola a regra de <b>aliasing estrito</b> e pode ter endereço <b>desalinhado</b>: é UB em C (o compilador otimizando pode gerar código errado; em arquiteturas que exigem alinhamento, falha). <code>memcpy</code> copia os bytes para um objeto float de verdade e é sempre definido; o compilador o reduz a uma única instrução de carga.</p>`,
    k: ['0,25: int32/uint32 com inversão dos bytes', '0,2: int16/uint16', '0,1: int8 e extensão de sinal',
        '0,25: float 12,5 com campos', '0,2: aliasing/alinhamento × memcpy'] });

  Cq.push({ n: 9, pts: 1, t: 'RISC-V',
    q: R`<p>Formatos RV32I (do bit 31 ao 0):</p>${C(R`
R: funct7(7) | rs2(5) | rs1(5) | funct3(3) | rd(5)       | opcode(7)
I: imm[11:0](12)      | rs1(5) | funct3(3) | rd(5)       | opcode(7)
S: imm[11:5](7) | rs2(5) | rs1(5) | funct3(3) | imm[4:0](5) | opcode(7)
add: R, opcode 0110011, f3 000, f7 0000000     addi: I, opcode 0010011, f3 000
lw : I, opcode 0000011, f3 010                 sw  : S, opcode 0100011, f3 010`)}<p>(a) Codifique em hexadecimal <code>sw x5, 12(x10)</code> e <code>addi x6, x6, -1</code>. (b) Decodifique <code>0x00A30333</code> e <code>0xFFC12403</code> (use nomes xN e diga o que cada uma faz). (c) Por que o imediato do formato S é "partido" em dois campos?</p>`,
    r: R`<p><b>(a)</b> <code>sw x5, 12(x10)</code>: imm = 12 = 0000000 01100 → imm[11:5] = 0000000, imm[4:0] = 01100; rs2 = x5 = 00101; rs1 = x10 = 01010.</p>${C(R`
0000000 00101 01010 010 01100 0100011
= 0000 0000 0101 0101 0010 0110 0010 0011 = 0x00552623`)}
<p><code>addi x6, x6, -1</code>: imm = −1 em 12 bits C2 = 1111 1111 1111; rs1 = rd = 00110.</p>${C(R`
111111111111 00110 000 00110 0010011
= 1111 1111 1111 0011 0000 0011 0001 0011 = 0xFFF30313`)}
<p><b>(b)</b> 0x00A30333 = 0000000 01010 00110 000 00110 0110011: opcode R, f3 000, f7 0 → <b>add x6, x6, x10</b> (x6 ← x6 + x10).</p>
<p>0xFFC12403 = 111111111100 00010 010 01000 0000011: opcode de load, f3 010 → lw; imm = 1111 1111 1100 = −4; rs1 = x2 (sp); rd = x8 → <b>lw x8, -4(x2)</b>: carrega a palavra no endereço sp − 4 (típico de ler uma variável local da pilha).</p>
<p>As quatro codificações foram conferidas montando com <code>riscv64-linux-gnu-as -march=rv32i</code> e desmontando com objdump.</p>
<p><b>(c)</b> Para manter <b>rs1, rs2, funct3 e opcode nas mesmas posições</b> em todos os formatos (e rd/imm[4:0] nos bits 11–7). Assim o hardware lê os registradores antes de saber o tipo da instrução, simplificando a decodificação. Como sw não tem rd, os bits 11–7 são usados para a parte baixa do imediato.</p>`,
    k: ['0,25: sw = 0x00552623', '0,2: addi = 0xFFF30313 (−1 em C2)', '0,15: add x6,x6,x10',
        '0,2: lw x8,-4(x2) com imediato negativo', '0,2: imediato partido mantém campos fixos'] });

  Cq.push({ n: 10, pts: 1, t: 'GCC e assembly',
    q: R`<p>A mesma função, compilada com <code>riscv64-linux-gnu-gcc -march=rv32i -mabi=ilp32 -S</code> em <code>-O0</code> e em <code>-O1</code> (saídas reais, diretivas removidas):</p>${C(R`
int soma_dobro(int a, int b) {
    int s = a + b;
    return s + s;
}`)}${C(R`
# -O0                              # -O1
soma_dobro:                        soma_dobro:
    addi  sp,sp,-48                    add   a0,a0,a1
    sw    s0,44(sp)                    slli  a0,a0,1
    addi  s0,sp,48                     ret
    sw    a0,-36(s0)
    sw    a1,-40(s0)
    lw    a4,-36(s0)
    lw    a5,-40(s0)
    add   a5,a4,a5
    sw    a5,-20(s0)
    lw    a5,-20(s0)
    slli  a5,a5,1
    mv    a0,a5
    lw    s0,44(sp)
    addi  sp,sp,48
    jr    ra`)}<p>(a) Explique, linha a linha, o prólogo e o epílogo da versão -O0. Por que sp é <b>decrementado</b>? (b) Onde ficam <code>a</code>, <code>b</code> e <code>s</code> em cada versão? Isso contradiz a regra "variável local fica na STACK"? (c) Por que <code>s + s</code> virou <code>slli …,1</code>? (d) Por que se compila com -O0 para depurar?</p>`,
    r: R`<p><b>(a)</b> Prólogo: <code>addi sp,sp,-48</code> reserva 48 bytes de frame (a pilha <b>cresce para endereços menores</b>; 48 mantém o alinhamento de 16 exigido pela ABI). <code>sw s0,44(sp)</code> salva o frame pointer de quem chamou (s0 é registrador salvo pelo chamado). <code>addi s0,sp,48</code> faz s0 apontar para o topo do frame, e as variáveis passam a ser acessadas com deslocamentos negativos de s0. Epílogo: <code>lw s0,44(sp)</code> restaura s0, <code>addi sp,sp,48</code> desfaz o frame e <code>jr ra</code> (= <code>ret</code>) volta ao chamador. O resultado vai em <b>a0</b>.</p>
<p><b>(b)</b> -O0: a e b chegam em a0/a1 e são <b>copiados para a pilha</b> (−36(s0), −40(s0)); s fica em −20(s0); cada uso relê da memória (<code>sw</code>/<code>lw</code>). -O1: tudo fica em <b>registradores</b>, sem frame. Não contradiz: as regiões descrevem a <b>duração</b> (automática = vive enquanto a função executa) e a STACK é onde essas variáveis ficam quando precisam de memória. O compilador pode mantê-las só em registradores se o programa não perceber diferença (por exemplo, quando ninguém toma o endereço <code>&amp;s</code>).</p>
<p><b>(c)</b> s + s = 2s = s &lt;&lt; 1: deslocar 1 bit à esquerda multiplica por 2 e custa uma instrução simples (RV32I nem tem multiplicação; seria a extensão M). O GCC fez isso até em -O0.</p>
<p><b>(d)</b> Em -O0 cada linha de C corresponde a instruções separadas e cada variável tem um endereço fixo na pilha: o depurador consegue mostrar e alterar seus valores e parar em qualquer linha. Em -O1/-O2 variáveis somem em registradores, código é reordenado ou eliminado.</p>`,
    k: ['0,35: prólogo/epílogo (reserva, s0 salvo, retorno em a0, pilha cresce para baixo, alinhamento)',
        '0,3: a, b, s na pilha em -O0 × registradores em -O1; duração automática', '0,15: slli = ×2', '0,2: -O0 para depuração'] });

  window.ARQ_PROVAS_PREVISTAS = [
    { id: 'A', titulo: 'Prova final prevista A', questoes: A },
    { id: 'B', titulo: 'Prova final prevista B', questoes: B },
    { id: 'C', titulo: 'Prova final prevista C', questoes: Cq }
  ];
})();
