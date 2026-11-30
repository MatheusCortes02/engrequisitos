/* foco.js — Arquitetura de Computadores · Foco da prova final
 * Lições: ponteiros em C e segmentos de memória de um processo.
 * Questões discursivas extras (ARQ_DISC_EXTRA).
 * Plataforma assumida: Linux x86-64 (LP64: int 4, long 8, ponteiro 8), GCC 12.
 * Todas as saídas mostradas foram obtidas compilando e executando os programas
 * (Debian bookworm, gcc 12.2, binutils, valgrind 3.19, riscv64-linux-gnu-gcc 12.2).
 */
(function () {
  'use strict';
  var R = String.raw;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function trimBlock(s) {
    return String(s).replace(/^\s*\n/, '').replace(/\s+$/, '');
  }
  /* bloco de código (escapa < e & automaticamente) */
  function C(s) { return '<pre><code>' + esc(trimBlock(s)) + '</code></pre>'; }
  /* código inline */
  function K(s) { return '<code>' + esc(s) + '</code>'; }

  /* Diagrama de memória em SVG: caixas (nome, endereço, valor) e setas de ponteiro.
   * cells: [nome, endereco, valor, cor]   cor: lime | amber | cyan | pink | muted
   * arrows: [[origem, destino], ...]  (índices das caixas)
   * gaps: índices ANTES dos quais desenhar um separador "..." (regiões diferentes) */
  var _id = 0;
  /* cores por papel: as classes fx-c-* são pintadas pela página com variáveis de tema
   * (claro/escuro). cyan = variável comum, lime = ponteiro, amber/pink = destaque, muted = neutro */
  var COR = { lime: 1, amber: 1, cyan: 1, pink: 1, muted: 1 };
  function diag(cells, arrows, legenda, gaps) {
    arrows = arrows || []; gaps = gaps || [];
    var W = 128, H = 56, G = 30, TOP = 30, n = cells.length;
    var xs = [], x = 10;
    for (var i = 0; i < n; i++) {
      if (gaps.indexOf(i) >= 0) x += 34;
      xs.push(x); x += W + G;
    }
    var width = x - G + 10;
    var height = TOP + H + (arrows.length ? 26 + 22 * Math.min(arrows.length, 3) : 14);
    var id = 'fxarr' + (++_id);
    var s = '<figure class="fx-fig"><svg class="fx-svg" viewBox="0 0 ' + width + ' ' + height +
      '" style="max-width:' + width + 'px;min-width:' + Math.round(width * 0.62) + 'px" role="img" aria-label="' + esc(legenda ? legenda.replace(/<[^>]+>/g, '') : 'diagrama de memória') + '">';
    s += '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fx-head" d="M0,0 L10,5 L0,10 z"/></marker></defs>';
    gaps.forEach(function (g) {
      if (g > 0 && g < n) {
        var gx = xs[g] - 32;
        s += '<text class="fx-dots" x="' + (gx + 16) + '" y="' + (TOP + H / 2 + 5) + '" text-anchor="middle">…</text>';
      }
    });
    cells.forEach(function (c, i) {
      var cx = xs[i], col = 'fx-c-' + (COR[c[3]] ? c[3] : 'cyan');
      s += '<g class="' + col + '">';
      s += '<text class="fx-name" x="' + (cx + W / 2) + '" y="' + (TOP - 9) + '" text-anchor="middle">' + esc(c[0]) + '</text>';
      s += '<rect class="fx-box" x="' + cx + '" y="' + TOP + '" width="' + W + '" height="' + H + '" rx="9"/>';
      s += '<text class="fx-addr" x="' + (cx + W / 2) + '" y="' + (TOP + 16) + '" text-anchor="middle">' + esc(c[1]) + '</text>';
      s += '<text class="fx-val" x="' + (cx + W / 2) + '" y="' + (TOP + 41) + '" text-anchor="middle">' + esc(c[2]) + '</text>';
      s += '</g>';
    });
    arrows.forEach(function (a, k) {
      var x1 = xs[a[0]] + W / 2 + (a[0] < a[1] ? 14 : -14), x2 = xs[a[1]] + W / 2 + (a[0] < a[1] ? -14 : 14);
      var yb = TOP + H, dy = 26 + 22 * (k % 3);
      s += '<path class="fx-arrow" d="M' + x1 + ',' + yb + ' C' + x1 + ',' + (yb + dy) + ' ' + x2 + ',' + (yb + dy) + ' ' + x2 + ',' + (yb + 3) +
        '" marker-end="url(#' + id + ')"/>';
    });
    s += '</svg>';
    if (legenda) s += '<figcaption>' + legenda + '</figcaption>';
    return s + '</figure>';
  }

  /* estilos dos blocos fx-* ficam em index.html (tokens de tema claro/escuro) */
  var CSS = '';

  /* =====================================================================
   *  LIÇÃO 1 — PONTEIROS EM C
   * ===================================================================== */
  var ponteiros = CSS + R`
<p class="muted">Plataforma de referência: <b>Linux x86-64, GCC, modelo LP64</b> (int = 4 bytes, long e ponteiros = 8 bytes). Todas as saídas mostradas abaixo foram obtidas compilando e executando os programas. Endereços nos diagramas são <b>ilustrativos e encurtados</b> — na máquina real eles mudam a cada execução (ASLR).</p>

<nav class="fx-toc">
<a href="#p-end">1. Endereço</a><a href="#p-ops">2. &amp; e *</a><a href="#p-decl">3. Declarar e iniciar</a><a href="#p-diag">4. Diagramas</a><a href="#p-arit">5. Aritmética</a><a href="#p-vet">6. Vetores × ponteiros</a><a href="#p-dif">7. Diferença e comparação</a><a href="#p-prec">8. *p++ × (*p)++</a><a href="#p-fun">9. Funções</a><a href="#p-str">10. Strings</a><a href="#p-const">11. const</a><a href="#p-struct">12. struct e -&gt;</a><a href="#p-arr">13. Vetor de ponteiros / argv</a><a href="#p-mat">14. Matrizes</a><a href="#p-din">15. Matriz dinâmica</a><a href="#p-fp">16. Ponteiro p/ função</a><a href="#p-void">17. void*</a><a href="#p-bugs">18. Bugs clássicos</a><a href="#p-endian">19. Endianness</a><a href="#p-check">20. Checklist</a>
</nav>

<h3 id="p-end" class="fx-h">1. O que é um endereço</h3>
<p>Para o processador, a memória é um <b>vetor gigante de bytes</b>. Cada byte tem um número de posição: o <b>endereço</b>. Uma variável ocupa <code>sizeof(tipo)</code> bytes consecutivos, e o <b>endereço da variável é o endereço do seu primeiro byte</b> (o de menor número).</p>
<p>Um <b>ponteiro</b> é simplesmente uma variável cujo <b>valor é um endereço</b>. Em x86-64 todo ponteiro ocupa 8 bytes, não importa para que tipo ele aponte — o tipo do ponteiro só diz <b>como interpretar</b> os bytes lá apontados e <b>quanto andar</b> na aritmética.</p>
<table>
<tr><th>Tipo</th><th>sizeof (x86-64 Linux)</th><th>Observação</th></tr>
<tr><td><code>char</code></td><td>1</td><td>sempre 1 por definição</td></tr>
<tr><td><code>short</code></td><td>2</td><td></td></tr>
<tr><td><code>int</code> / <code>float</code></td><td>4</td><td></td></tr>
<tr><td><code>long</code> / <code>long long</code> / <code>double</code></td><td>8</td><td>no Windows 64 (LLP64) <code>long</code> é 4!</td></tr>
<tr><td>qualquer ponteiro (<code>char*</code>, <code>int*</code>, <code>int**</code>, <code>void*</code>, ponteiro p/ função)</td><td>8</td><td>em sistema de 32 bits (ex.: RV32I) seriam 4</td></tr>
<tr><td><code>size_t</code> (tipo de <code>sizeof</code>) / <code>ptrdiff_t</code></td><td>8</td><td>imprimir com <code>%zu</code> / <code>%td</code></td></tr>
</table>
<div class="callout exam"><b>Frase de prova:</b> "Um ponteiro é uma variável que armazena o endereço de outra posição de memória; ele próprio também tem endereço e ocupa 8 bytes em uma arquitetura de 64 bits."</div>

<h3 id="p-ops" class="fx-h">2. Os operadores &amp; e *</h3>
<table>
<tr><th>Operador</th><th>Nome</th><th>Lê-se</th><th>Resultado</th></tr>
<tr><td>${K('&x')}</td><td>endereço-de</td><td>"o endereço de x"</td><td>um valor do tipo <code>T*</code> se x é <code>T</code></td></tr>
<tr><td><code>*p</code></td><td>desreferência / indireção</td><td>"o conteúdo apontado por p"</td><td>o objeto do tipo <code>T</code> que está no endereço guardado em p (pode ser lido <b>e escrito</b>)</td></tr>
</table>
<p>${K('&')} e <code>*</code> são inversos: ${K('*&x')} é o próprio <code>x</code>, e ${K('&*p')} é o próprio <code>p</code> (se p é válido).</p>
<p><b>Cuidado com o duplo papel do asterisco:</b></p>
<table>
<tr><th>Onde aparece</th><th>Significado</th><th>Exemplo</th></tr>
<tr><td>Na <b>declaração</b></td><td>"esta variável é um ponteiro"</td><td><code>int *p;</code></td></tr>
<tr><td>Numa <b>expressão</b></td><td>desreferência</td><td><code>*p = 7;</code></td></tr>
<tr><td>Entre dois operandos</td><td>multiplicação</td><td><code>a * b</code></td></tr>
</table>

<h3 id="p-decl" class="fx-h">3. Declarando e inicializando</h3>
${C(R`
int x = 10;
int *p = &x;      /* p recebe o endereço de x            */
int *q;           /* q NÃO inicializado (local): lixo!    */
int *r = NULL;    /* r explicitamente "não aponta"        */
int *a, b;        /* ARMADILHA: a é int*, b é int comum   */
int *c, *d;       /* agora os dois são ponteiros          */
`)}
<ul>
<li>Ponteiro local não inicializado contém <b>lixo</b> (o que havia na pilha): é um <b>wild pointer</b>. Usá-lo é comportamento indefinido.</li>
<li>Ponteiro global/static não inicializado vale <code>NULL</code> (fica na BSS, zerado).</li>
<li><code>NULL</code> é uma <b>constante de ponteiro nulo</b> (no Linux sua representação é o endereço 0). Desreferenciá-lo é comportamento indefinido; no Linux, na prática, dá <b>Segmentation fault</b> (a página 0 nunca é mapeada).</li>
<li>O tipo precisa bater: ${K('int *p = &x;')} com <code>x</code> do tipo <code>double</code> gera aviso no gcc 12 (<b>erro</b> a partir do gcc 14) — os bytes seriam interpretados errado.</li>
</ul>

<h3 id="p-diag" class="fx-h">4. Diagramas de memória (o que a prova pede para desenhar)</h3>
<p>Regra do desenho: cada variável é uma <b>caixa</b> com <b>nome</b>, <b>endereço</b> e <b>valor</b>. Quando o valor é um endereço, desenhe uma <b>seta</b> até a caixa apontada. Nunca desenhe seta "para a variável" sem que o valor da caixa seja o endereço dela.</p>

<h4>4.1 Ponteiro simples</h4>
${C(R`
int x = 10;
int *p = &x;
*p = 20;          /* escreve em x através de p */
printf("%d %d\n", x, *p);   /* 20 20 */
`)}
${diag([['x (int)', '0x7ffc1c', '10 → 20', 'cyan'], ['p (int*)', '0x7ffc10', '0x7ffc1c', 'lime']], [[1, 0]],
  'p guarda o endereço de x. <code>*p = 20</code> segue a seta e escreve 20 dentro de x. O endereço de p (0x7ffc10) é outro: p também é uma variável na pilha.')}

<h4>4.2 Ponteiro para ponteiro</h4>
${C(R`
int x = 5;
int *p = &x;
int **pp = &p;
**pp = 8;          /* pp -> p -> x : x vira 8              */
*pp = NULL;        /* muda p (não x!): p deixa de apontar  */
`)}
${diag([['x', '0x7ffc2c', '5 → 8', 'cyan'], ['p', '0x7ffc20', '0x7ffc2c', 'lime'], ['pp', '0x7ffc18', '0x7ffc20', 'amber']], [[2, 1], [1, 0]],
  'Cada <code>*</code> segue uma seta. <code>*pp</code> é a caixa p; <code>**pp</code> é a caixa x. Tipos: pp é <code>int**</code>, *pp é <code>int*</code>, **pp é <code>int</code>.')}
<table>
<tr><th>Expressão</th><th>Tipo</th><th>Valor (antes de <code>*pp = NULL</code>)</th></tr>
<tr><td><code>pp</code></td><td><code>int **</code></td><td>0x7ffc20 (endereço de p)</td></tr>
<tr><td><code>*pp</code></td><td><code>int *</code></td><td>0x7ffc2c (valor de p = endereço de x)</td></tr>
<tr><td><code>**pp</code></td><td><code>int</code></td><td>8</td></tr>
<tr><td>${K('&pp')}</td><td><code>int ***</code></td><td>0x7ffc18</td></tr>
</table>

<h4>4.3 Dois ponteiros, um alvo — e reatribuição</h4>
${C(R`
int a = 1, b = 2;
int *p = &a, *q = &a;   /* p e q apontam para a        */
*q = 9;                 /* a = 9 (p "vê" a mudança)    */
q = &b;                 /* muda a SETA de q, não mexe em a */
*q = *p + 1;            /* b = 10                      */
`)}
${diag([['a', '0x7ffc0c', '9', 'cyan'], ['b', '0x7ffc08', '10', 'cyan'], ['p', '0x7ffc00', '0x7ffc0c', 'lime'], ['q', '0x7ffbf8', '0x7ffc08', 'lime']], [[2, 0], [3, 1]],
  'Estado final. Diferencie sempre <b>mudar o ponteiro</b> (<code>q = &amp;b</code>, troca a seta) de <b>mudar o apontado</b> (<code>*q = …</code>, escreve no destino).')}

<h3 id="p-arit" class="fx-h">5. Aritmética de ponteiros (escalada pelo sizeof)</h3>
<p><code>p + i</code> <b>não</b> soma i bytes: soma <code>i * sizeof(*p)</code> bytes. Assim <code>p+1</code> sempre aponta para o <b>próximo elemento</b> do tipo apontado.</p>
<div class="callout exam"><b>Fórmula:</b> endereço(<code>p + i</code>) = endereço(<code>p</code>) + i × sizeof(T), onde p é <code>T*</code>.</div>
<table>
<tr><th>Ponteiro</th><th>sizeof(*p)</th><th>p = 0x1000 → p+1</th><th>p+3</th></tr>
<tr><td><code>char *p</code></td><td>1</td><td>0x1001</td><td>0x1003</td></tr>
<tr><td><code>short *p</code></td><td>2</td><td>0x1002</td><td>0x1006</td></tr>
<tr><td><code>int *p</code></td><td>4</td><td>0x1004</td><td>0x100C</td></tr>
<tr><td><code>double *p</code></td><td>8</td><td>0x1008</td><td>0x1018</td></tr>
<tr><td><code>int **p</code> / <code>char **p</code></td><td>8 (um ponteiro)</td><td>0x1008</td><td>0x1018</td></tr>
<tr><td><code>int (*p)[4]</code> (ponteiro p/ vetor de 4 int)</td><td>16</td><td>0x1010</td><td>0x1030</td></tr>
<tr><td><code>struct Aluno *p</code> (sizeof = 32)</td><td>32</td><td>0x1020</td><td>0x1060</td></tr>
</table>
<p>Saída real medindo <code>(char*)(p+1) - (char*)p</code>: <code>char+1 1 short+1 2 int+1 4 double+1 8 int*+1 8</code>.</p>
<p>Operações permitidas: ponteiro ± inteiro, ponteiro − ponteiro (mesmo vetor), comparação (<code>==</code>, <code>!=</code>, ${K('<')}, …), <code>p++</code>/<code>p--</code>. <b>Proibidas:</b> ponteiro + ponteiro, ponteiro × número, aritmética em <code>void*</code> (é extensão do GCC, não é C padrão).</p>

<h3 id="p-vet" class="fx-h">6. Vetores × ponteiros</h3>
<p>Em quase toda expressão, o nome de um vetor <b>decai</b> (é convertido) para um ponteiro para o seu primeiro elemento: <code>v</code> vira ${K('&v[0]')}. Por isso:</p>
<div class="callout exam"><code>v[i]</code> ≡ <code>*(v + i)</code> ≡ <code>*(i + v)</code> ≡ <code>i[v]</code> (sim, <code>2[v]</code> compila e vale 30 no exemplo abaixo).</div>
${C(R`
int v[5] = {10, 20, 30, 40, 50};
int *p = v;                         /* p = &v[0] */
/* 20 8 */
printf("%zu %zu\n", sizeof(v),
       sizeof(p));
/* 5 */
printf("%zu\n",
       sizeof(v) / sizeof(v[0]));
printf("%d %d\n", *(v + 2), 2[v]);            /* 30 30 */
`)}
${diag([['v[0]', '0x…b70', '10', 'cyan'], ['v[1]', '0x…b74', '20', 'cyan'], ['v[2]', '0x…b78', '30', 'cyan'], ['v[3]', '0x…b7c', '40', 'cyan'], ['v[4]', '0x…b80', '50', 'cyan'], ['p', '0x…b68', '0x…b70', 'lime']], [[5, 0]],
  'Os elementos são contíguos, de 4 em 4 bytes. <code>p+2</code> = 0x…b78 = <code>&amp;v[2]</code>. O vetor v NÃO tem uma caixa de ponteiro própria: "v" é o nome do bloco inteiro.', [5])}
<h4>Diferenças que caem na prova</h4>
<table>
<tr><th></th><th><code>int v[5]</code></th><th><code>int *p = v</code></th></tr>
<tr><td><code>sizeof</code></td><td>20 (o vetor todo)</td><td>8 (só o ponteiro)</td></tr>
<tr><td>Atribuir</td><td><code>v = outro;</code> → <b>erro</b> (nome de vetor não é atribuível)</td><td><code>p = outro;</code> OK</td></tr>
<tr><td><code>v++</code> / <code>p++</code></td><td>erro</td><td>OK (anda 4 bytes)</td></tr>
<tr><td>${K('&v')} / ${K('&p')}</td><td>mesmo endereço que v, mas tipo <code>int (*)[5]</code>: ${K('&v + 1')} pula <b>20</b> bytes</td><td>endereço da variável p (outro lugar), tipo <code>int **</code></td></tr>
<tr><td>Em parâmetro de função</td><td colspan="2"><code>void f(int v[])</code> é exatamente <code>void f(int *v)</code>: dentro de f, <code>sizeof(v)</code> = 8 (o GCC até avisa: <i>'sizeof' on array function parameter will return size of 'int *'</i>). Por isso sempre se passa o tamanho junto.</td></tr>
</table>
<p>Saída real: <code>v=0x7ffd25a53b70 &amp;v=0x7ffd25a53b70 v+1=0x7ffd25a53b74 &amp;v+1=0x7ffd25a53b84</code> (diferença de 20 bytes).</p>
<p><b>Exceções ao decaimento</b> (o vetor continua sendo vetor): operando de <code>sizeof</code>, operando de ${K('&')}, e literal string usado para inicializar um <code>char[]</code>.</p>

<h3 id="p-dif" class="fx-h">7. Diferença e comparação de ponteiros</h3>
${C(R`
int w[6];
int *p = &w[1], *q = &w[4];
q - p                    /* 3   (elementos, tipo ptrdiff_t, %td) */
(char*)q - (char*)p      /* 12  (bytes)                          */
p < q                    /* 1   (verdadeiro)                     */
double dd[4];  (dd + 3) - dd    /* 3 elementos = 24 bytes        */
`)}
<ul>
<li><code>q - p</code> = (endereço q − endereço p) / sizeof(T). O resultado é em <b>elementos</b>.</li>
<li>Só é definido para ponteiros <b>do mesmo tipo</b> e <b>dentro do mesmo vetor</b> (ou uma posição depois do fim). <code>int*</code> − <code>double*</code> nem compila.</li>
<li>Comparação relacional (${K('<')}, ${K('>')}) entre ponteiros de objetos diferentes é indefinida; <code>==</code> e <code>!=</code> sempre podem.</li>
<li>Uso clássico: <code>meu_strlen</code> com <code>return p - s;</code> (ver <a href="#p-str">Strings: char s[] × char *s</a>).</li>
</ul>

<h3 id="p-prec" class="fx-h">8. Precedência: *p++, (*p)++, *++p, ++*p</h3>
<p>Operadores pós-fixos (<code>++</code>, <code>[]</code>, <code>-&gt;</code>, <code>()</code>) ligam <b>mais forte</b> que os prefixos (<code>*</code>, ${K('&')}, <code>++</code> prefixo). Logo <code>*p++</code> = <code>*(p++)</code>: lê o valor atual e depois avança o <b>ponteiro</b>.</p>
${C(R`
int w[3] = {5, 8, 13};
int *q = w;
a = *q++;     /* a = 5,  q passa a apontar w[1]           */
b = (*q)++;   /* b = 8,  w[1] vira 9  (q não anda)         */
c = *++q;     /* q anda para w[2] e depois lê: c = 13      */
c = ++*q;     /* incrementa w[2] e lê: c = 14, w[2] = 14   */
`)}
<table>
<tr><th>Expressão</th><th>Equivale a</th><th>Quem muda</th><th>Valor da expressão</th></tr>
<tr><td><code>*p++</code></td><td><code>*(p++)</code></td><td>o ponteiro (depois)</td><td>valor antigo apontado</td></tr>
<tr><td><code>(*p)++</code></td><td>—</td><td>o apontado (depois)</td><td>valor antigo apontado</td></tr>
<tr><td><code>*++p</code></td><td><code>*(++p)</code></td><td>o ponteiro (antes)</td><td>próximo elemento</td></tr>
<tr><td><code>++*p</code></td><td><code>++(*p)</code></td><td>o apontado (antes)</td><td>valor novo</td></tr>
</table>
<p>Saída real do trecho: <code>a=5 *q=8 | b=8 w[1]=9 | c=13 | c=14 w[2]=14</code>.</p>

<h3 id="p-fun" class="fx-h">9. Ponteiros e funções</h3>
<h4>9.1 C só tem passagem por valor</h4>
<p>O parâmetro é uma <b>cópia</b> do argumento, numa caixa nova no frame da função chamada. Para a função alterar uma variável do chamador, o chamador passa o <b>endereço</b> (o ponteiro é copiado, mas a cópia aponta para o mesmo lugar).</p>
${C(R`
void troca(int *pa, int *pb) {
    int tmp = *pa;
    *pa = *pb;
    *pb = tmp;
}
int main(void) {
    int a = 3, b = 7;
    troca(&a, &b);          /* a = 7, b = 3 */
}
`)}
${diag([['a (main)', '0x7ffc4c', '3 → 7', 'cyan'], ['b (main)', '0x7ffc48', '7 → 3', 'cyan'], ['pa (troca)', '0x7ffc28', '0x7ffc4c', 'lime'], ['pb (troca)', '0x7ffc20', '0x7ffc48', 'lime'], ['tmp (troca)', '0x7ffc34', '3', 'amber']], [[2, 0], [3, 1]],
  'Durante troca(): o frame de troca fica abaixo (endereços menores) do frame de main. pa e pb são cópias dos endereços; ao escrever <code>*pa</code> a função mexe na caixa de main.', [2])}

<h4>9.2 "Retornando" vários valores</h4>
${C(R`
void divide(int a, int b,
            int *quoc, int *resto) {
    *quoc = a / b;
    *resto = a % b;
}
int q, r;
divide(17, 5, &q, &r);     /* q = 3, r = 2 */
`)}
<p>É exatamente o que <code>scanf("%d", &amp;n)</code> faz: recebe o endereço para poder escrever em <code>n</code>.</p>

<h4>9.3 Alterar o ponteiro do chamador: <code>T **</code></h4>
${C(R`
/* muda só a cópia + vazamento */
void aloca_errado(int *p, int n) {
    p = malloc(n * sizeof *p);
}
void aloca_certo(int **pp, int n) {
    *pp = malloc(n * sizeof **pp);
}

int *v = NULL;
aloca_errado(v, 10);   /* v continua NULL                         */
aloca_certo(&v, 10);   /* v agora aponta para um bloco no HEAP    */
`)}
<p>Regra: para a função modificar uma variável do tipo <code>X</code> do chamador, ela recebe <code>X*</code>. Se a variável já é <code>int*</code>, a função recebe <code>int**</code>. Mesma ideia em lista encadeada: <code>void insere(No **lista, int v)</code>.</p>
<h4>9.4 O que pode ser retornado</h4>
<table>
<tr><th>Retorno</th><th>Válido depois do return?</th><th>Por quê</th></tr>
<tr><td>endereço de variável local (automática)</td><td class="fx-bad">NÃO (dangling)</td><td>o objeto deixa de existir no return e o valor do ponteiro fica indeterminado (UB ao usar). O GCC avisa <i>function returns address of local variable</i> e, na prática (gcc ≥ 10, testado no 12), <b>devolve NULL</b> no lugar do endereço (<code>movl $0, %eax</code>): o uso dá segfault. Outros compiladores devolvem o endereço do frame antigo, que "parece funcionar" até a próxima chamada sobrescrevê-lo.</td></tr>
<tr><td>endereço de variável <code>static</code> local ou global</td><td>Sim</td><td>duração estática (DATA/BSS), mas é compartilhada entre chamadas</td></tr>
<tr><td>bloco de <code>malloc</code></td><td>Sim</td><td>HEAP vive até <code>free</code>; o chamador fica responsável por liberar</td></tr>
<tr><td>literal string (<code>return "erro";</code>)</td><td>Sim (só leitura)</td><td>literal fica em RODATA a vida toda; tipo de retorno deveria ser <code>const char *</code></td></tr>
<tr><td>o próprio ponteiro recebido</td><td>Sim, se o objeto do chamador ainda existe</td><td>ex.: <code>strcpy</code> retorna o destino</td></tr>
</table>

<h3 id="p-str" class="fx-h">10. Strings: char s[] × char *s</h3>
<p>String em C = vetor de <code>char</code> terminado pelo byte nulo <code>'\0'</code> (valor 0). Funções como <code>strlen</code>, <code>printf("%s")</code> e <code>strcpy</code> andam byte a byte até achar o <code>'\0'</code>.</p>
${C(R`
char s[] = "abc";      /* VETOR de 4 bytes: 'a' 'b' 'c' '\0' (cópia própria, gravável) */
char *t = "abc";       /* PONTEIRO (8 bytes) para o literal "abc", que fica em RODATA    */
char u[10] = "abc";    /* vetor de 10: "abc" + 7 bytes zero                             */

sizeof(s)  = 4    strlen(s) = 3
sizeof(t)  = 8    strlen(t) = 3
sizeof(u)  = 10   strlen(u) = 3
sizeof("abc") = 4
s[0] = 'X';   /* OK                                                */
t[0] = 'X';   /* comportamento indefinido: no Linux, Segmentation fault (RODATA é só leitura) */
t = "outra";  /* OK: muda a seta                                   */
s = "outra";  /* ERRO de compilação: vetor não é atribuível        */
`)}
${diag([["s[0]", '0x7ffc00', "'a'", 'cyan'], ["s[1]", '0x7ffc01', "'b'", 'cyan'], ["s[2]", '0x7ffc02', "'c'", 'cyan'], ["s[3]", '0x7ffc03', "'\\0'", 'cyan'], ['t (pilha)', '0x7ffbf8', '0x55…047', 'lime'], ['"abc" (RODATA)', '0x55…047', "a b c \\0", 'pink']], [[4, 5]],
  'Dentro de uma função: <code>s</code> é um vetor na pilha (cópia dos bytes); <code>t</code> é um ponteiro na pilha que aponta para o literal em RODATA (área só-leitura, perto do código).', [4])}
<h4>Percorrendo com ponteiros</h4>
${C(R`
size_t meu_strlen(const char *s) {
    const char *p = s;
    while (*p)            /* para no '\0' */
        p++;
    return p - s;         /* diferença de ponteiros = nº de caracteres */
}
void meu_strcpy(char *d, const char *s) {
    while ((*d++ = *s++))   /* copia inclusive o '\0'; o valor da atribuição é o char copiado */
        ;
}
`)}
<p>Teste real: <code>meu_strcpy(buf, "prova")</code> e <code>meu_strlen(buf)</code> → <code>prova 5</code>.</p>
<div class="callout exam"><b>Esquecer o '\0'</b> é o erro nº 1: <code>char s[3] = "abc";</code> compila em C (sem terminador!) e <code>malloc(strlen(s))</code> aloca 1 byte a menos — o correto é <code>malloc(strlen(s) + 1)</code>.</div>

<h3 id="p-const" class="fx-h">11. const e ponteiros</h3>
<p>Leia a declaração <b>da direita para a esquerda</b>: o <code>const</code> protege o que está imediatamente à sua esquerda (ou à direita, se estiver no começo).</p>
<table>
<tr><th>Declaração</th><th>Lê-se</th><th><code>p = &amp;y</code></th><th><code>*p = 5</code></th></tr>
<tr><td><code>const int *p</code> ≡ <code>int const *p</code></td><td>ponteiro para int constante</td><td>OK</td><td>ERRO</td></tr>
<tr><td><code>int *const p = &amp;x</code></td><td>ponteiro constante para int</td><td>ERRO</td><td>OK</td></tr>
<tr><td><code>const int *const p = &amp;x</code></td><td>ponteiro constante para int constante</td><td>ERRO</td><td>ERRO</td></tr>
</table>
<ul>
<li>${K('const int *p')} é o tipo dos parâmetros "só leio": <code>size_t strlen(const char *s)</code>.</li>
<li>${K('int *p = &c;')} com <code>const int c</code> compila só com <b>aviso</b> (<i>discards 'const' qualifier</i>); escrever em <code>*p</code> depois é comportamento indefinido.</li>
<li>Mensagens reais do GCC: <i>assignment of read-only location '*p1'</i> (mexeu no apontado) e <i>assignment of read-only variable 'p3'</i> (mexeu no ponteiro).</li>
</ul>

<h3 id="p-struct" class="fx-h">12. Ponteiros para struct e o operador -&gt;</h3>
${C(R`
typedef struct {
    char   nome[20];   /* offset 0  */
    int    idade;      /* offset 20 */
    double nota;       /* offset 24 */
} Aluno;               /* sizeof = 32 */

Aluno a = {"Bia", 20, 7.5};
Aluno *p = &a;
p->idade = 21;        /* ≡ (*p).idade = 21 */
*p.idade = 21;        /* ERRO: . liga mais forte que *, vira *(p.idade) */
Aluno *h = malloc(sizeof *h);   /* struct no HEAP */
strcpy(h->nome, "Caio");
free(h);
`)}
<ul>
<li><code>p-&gt;campo</code> é açúcar sintático para <code>(*p).campo</code>.</li>
<li><b>Padding (alinhamento):</b> cada campo fica em endereço múltiplo do seu <b>alinhamento</b> (para tipos simples, igual ao tamanho; um <code>char nome[20]</code> tem alinhamento 1, não 20). <code>struct {char c; int i; char d;}</code> ocupa <b>12</b>; reordenando para <code>{char c; char d; int i;}</code> ocupa <b>8</b>; <code>struct {char c; double x;}</code> ocupa <b>16</b>. O sizeof da struct também é arredondado para o maior alinhamento (para vetores de structs ficarem alinhados).</li>
<li>Passar struct por valor copia todos os bytes (32 aqui) e a função altera só a cópia; por ponteiro copia 8 bytes e altera o original. Use <code>const Aluno *</code> para "só leitura". Detalhe de ABI (x86-64 System V): struct &gt; 16 bytes é da classe MEMORY — quem monta a cópia é o <b>chamador</b>, no topo do próprio frame (área de argumentos, logo acima do endereço de retorno), e a função a lê em <code>16(%rbp)</code>; structs ≤ 16 bytes vão em registradores.</li>
<li><code>p + 1</code> com <code>Aluno *p</code> anda 32 bytes (o próximo aluno do vetor).</li>
</ul>

<h3 id="p-arr" class="fx-h">13. Vetor de ponteiros × ponteiro para vetor; char **argv</h3>
<table>
<tr><th>Declaração</th><th>O que é</th><th>sizeof</th><th><code>x + 1</code> anda</th></tr>
<tr><td><code>int *a[4]</code></td><td>vetor de 4 ponteiros para int (<code>[]</code> liga antes de <code>*</code>)</td><td>32</td><td>8 bytes (decai para <code>int**</code>)</td></tr>
<tr><td><code>int (*p)[4]</code></td><td>UM ponteiro para um vetor de 4 int</td><td>8</td><td>16 bytes (uma linha inteira)</td></tr>
<tr><td><code>char *nomes[] = {"Ana","Bruno","Caio"}</code></td><td>vetor de 3 ponteiros para literais</td><td>24</td><td>—</td></tr>
<tr><td><code>char nomes2[][6] = {"Ana","Bruno","Caio"}</code></td><td>matriz 3×6 de char (cópias)</td><td>18</td><td>—</td></tr>
</table>
<p><b><code>int main(int argc, char **argv)</code></b>: <code>argv</code> aponta para um vetor de ponteiros para as strings da linha de comando, montado pelo kernel/loader no <b>topo da pilha</b> antes de <code>main</code>. Vale sempre <code>argv[argc] == NULL</code>.</p>
${C(R`
/* $ ./prog abc de   */
for (char **p = argv; *p != NULL; p++)
    printf("[%s] ", *p);          /* [./prog] [abc] [de] */
argv[1][1]          /* 'b'  */
*(*(argv + 2) + 0)  /* 'd'  */
**argv              /* '.'  (primeiro char de "./prog") */
`)}
${diag([['argv', '(pilha)', '→ vetor', 'amber'], ['argv[0]', '', '→ "./prog"', 'lime'], ['argv[1]', '', '→ "abc"', 'lime'], ['argv[2]', '', '→ "de"', 'lime'], ['argv[3]', '', 'NULL', 'muted']], [[0, 1]],
  '<code>argv</code> (tipo <code>char**</code>) aponta para o 1º elemento do vetor de ponteiros; cada <code>argv[i]</code> (tipo <code>char*</code>) aponta para uma string terminada em <code>\\0</code>. Tudo isso fica no topo da pilha do processo.')}

<h3 id="p-mat" class="fx-h">14. Matrizes estáticas e ordem por linhas (row-major)</h3>
<p>C guarda <code>T m[L][C]</code> como L×C elementos contíguos, <b>linha após linha</b>:</p>
<div class="callout exam">endereço(<code>m[i][j]</code>) = endereço(<code>m</code>) + (i × C + j) × sizeof(T)</div>
${C(R`
int m[3][4];          /* 48 bytes; m[0] é um int[4] de 16 bytes */
&m[2][1] - &m[0][0]   /* 2*4 + 1 = 9 elementos = 36 bytes       */
m[i][j] ≡ *(*(m + i) + j)
        ≡ *(&m[0][0] + i*4 + j)
`)}
<ul>
<li><code>m</code> decai para <code>int (*)[4]</code>: <code>m + 1</code> anda 16 bytes (uma linha).</li>
<li><code>m[i]</code> é um <code>int[4]</code> que decai para <code>int*</code>.</li>
<li>Para passar a função, o número de <b>colunas</b> é obrigatório: <code>void f(int m[][4], int lin)</code> ≡ <code>void f(int (*m)[4], int lin)</code> — dentro dela <code>sizeof(m)</code> = 8 e <code>sizeof(*m)</code> = 16.</li>
<li>Percorrer na ordem <code>for i { for j }</code> acessa memória sequencial (melhor uso de cache) do que <code>for j { for i }</code>.</li>
</ul>

<h3 id="p-din" class="fx-h">15. Matrizes dinâmicas</h3>
<h4>Versão "vetor de linhas" (int **)</h4>
${C(R`
int **cria(int lin, int col) {
    int **m =
        malloc(lin * sizeof(int *));       /* vetor de ponteiros (HEAP) */
    for (int i = 0; i < lin; i++)
        m[i] = malloc(col * sizeof(int));        /* cada linha (HEAP)          */
    return m;
}
void libera(int **m, int lin) {
    for (int i = 0; i < lin; i++)
        free(m[i]);       /* 1º as linhas ...                                   */
    free(m);              /* ... depois o vetor de ponteiros (senão perde m[i]) */
}
`)}
<p>São <code>lin + 1</code> chamadas a malloc; as linhas não são necessariamente contíguas; <code>m[i][j]</code> faz <b>dois</b> acessos à memória (busca <code>m[i]</code>, depois o elemento). Testado com valgrind: 0 vazamentos.</p>
<h4>Versão contígua (uma alocação)</h4>
${C(R`
int (*c)[4] = malloc(3 * sizeof *c);   /* 3 linhas de int[4] = 48 bytes, um bloco só */
c[2][3] = 99;
free(c);                               /* um free só */
`)}

<h3 id="p-fp" class="fx-h">16. Ponteiros para função</h3>
<p>O nome de uma função decai para o endereço do seu código (no segmento TEXT).</p>
${C(R`
int soma(int a, int b) { return a + b; }
int sub (int a, int b) { return a - b; }
int mul (int a, int b) { return a * b; }

int (*op)(int, int) = soma;     /* parênteses obrigatórios!            */
op(7, 3);   (*op)(7, 3);        /* as duas formas chamam soma: 10       */

/* tabela: 3 × 8 = 24 bytes */
int (*ops[3])(int, int) =
    {soma, sub, mul};
typedef int (*BinOp)(int, int);               /* deixa a sintaxe legível  */
`)}
<p>Sem parênteses, <code>int *op(int,int)</code> declara uma <b>função</b> que retorna <code>int*</code>. Usos: callbacks (<code>qsort</code>), tabelas de despacho (menu, interpretador), "polimorfismo" em C.</p>

<h3 id="p-void" class="fx-h">17. void * e casts</h3>
<ul>
<li><code>void *</code> é um "endereço genérico": aceita qualquer ponteiro de objeto sem cast e é o tipo de retorno de <code>malloc</code>, <code>calloc</code>, <code>realloc</code> e dos parâmetros de <code>memcpy</code>/<code>memset</code>/<code>qsort</code>.</li>
<li><b>Não</b> pode ser desreferenciado nem usado em aritmética (padrão C) — é preciso converter para um tipo concreto primeiro.</li>
<li>Em C não é necessário fazer cast no retorno de <code>malloc</code> (em C++ é).</li>
</ul>
${C(R`
int cmp_int(const void *a,
            const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);          /* evita overflow de "return x - y" */
}
int v[] = {42, -7, 15, 0, 8};
qsort(v, 5, sizeof v[0], cmp_int);     /* -7 0 8 15 42 */
`)}
<p>Cast entre tipos de ponteiro muda <b>a interpretação</b> dos bytes, não os bytes: <code>(unsigned char *)&amp;x</code> deixa você ler x byte a byte (ver <a href="#p-endian">little-endian</a>).</p>

<h3 id="p-bugs" class="fx-h">18. Bugs clássicos de ponteiro</h3>
<table>
<tr><th>Bug</th><th>Exemplo</th><th>O que acontece</th><th>Como evitar</th></tr>
<tr><td><b>NULL</b></td><td><code>int *p = NULL; *p = 1;</code></td><td>UB; no Linux, SIGSEGV (página 0 não mapeada): processo morto pelo sinal, shell mostra 139</td><td>testar <code>if (p != NULL)</code>, inclusive o retorno de malloc</td></tr>
<tr><td><b>Wild</b> (não inicializado)</td><td><code>int *p; *p = 1;</code></td><td>escreve num endereço-lixo: crash ou corrupção silenciosa</td><td>sempre inicializar (com endereço válido ou NULL)</td></tr>
<tr><td><b>Dangling</b></td><td>retornar ${K('&local')}</td><td>o objeto morreu: valor indeterminado (UB). O gcc 12 troca o retorno por NULL (segfault no uso); outros compiladores deixam o endereço do frame antigo, que será reutilizado</td><td>retornar valor, malloc, ou receber buffer do chamador</td></tr>
<tr><td><b>Use-after-free</b></td><td><code>free(p); *p = 3;</code></td><td>o bloco pode já ser de outro dono; corrompe o heap</td><td><code>free(p); p = NULL;</code></td></tr>
<tr><td><b>Double free</b></td><td><code>q = p; free(p); free(q);</code></td><td>glibc aborta: <i>free(): double free detected in tcache 2</i> (SIGABRT; shell mostra 134)</td><td>um único "dono" por bloco; zerar após free</td></tr>
<tr><td><b>Vazamento (leak)</b></td><td><code>p = malloc(40); p = malloc(80);</code></td><td>o 1º bloco fica inalcançável até o fim do processo</td><td>todo malloc tem um free; valgrind <code>--leak-check=full</code></td></tr>
<tr><td><b>Buffer overflow</b></td><td><code>char n[8]; strcpy(n, entrada);</code></td><td>sobrescreve vizinhos na pilha (até o endereço de retorno)</td><td><code>snprintf</code>, <code>strncpy</code> + <code>'\0'</code>, <code>fgets</code>, checar tamanho</td></tr>
<tr><td><b>Off-by-one</b></td><td><code>for (i = 0; i &lt;= n; i++) v[i] = 0;</code></td><td>escreve um elemento além do fim</td><td>usar <code>i &lt; n</code></td></tr>
</table>
<div class="callout exam">Todos esses são <b>comportamento indefinido (UB)</b>: o padrão não garante nada — pode "funcionar", dar segfault ou corromper outro dado. Em prova, escreva "comportamento indefinido; na prática no Linux costuma …" — <b>nunca</b> afirme uma saída garantida.</div>

<h3 id="p-endian" class="fx-h">19. Vendo os bytes: little-endian</h3>
${C(R`
unsigned int x = 0x11223344;
unsigned char *b = (unsigned char *)&x;
/* 44 33 22 11 */
printf("%02x %02x %02x %02x\n",
       b[0], b[1], b[2], b[3]);
`)}
<table>
<tr><th>Endereço</th><th>b+0</th><th>b+1</th><th>b+2</th><th>b+3</th></tr>
<tr><td>little-endian (x86, RISC-V, ARM usual)</td><td>44</td><td>33</td><td>22</td><td>11</td></tr>
<tr><td>big-endian (rede, alguns PowerPC/SPARC)</td><td>11</td><td>22</td><td>33</td><td>44</td></tr>
</table>
<p>Little-endian = byte <b>menos</b> significativo no <b>menor</b> endereço. Outros testes reais: <code>int -1</code> → <code>ff ff ff ff</code>; <code>short 0x0102</code> → primeiro byte <code>02</code>. Teste de endianness em uma linha: <code>unsigned int um = 1; int little = *(unsigned char *)&amp;um == 1;</code>.</p>

<h3 id="p-check" class="fx-h">20. Checklist para a prova</h3>
<div class="callout tip"><p class="callout-title">Antes de responder qualquer questão de ponteiro</p>
<ol>
<li>Escreva o <b>tipo</b> de cada expressão (<code>p</code>, <code>*p</code>, ${K('&p')}, <code>p+1</code>) — metade dos erros some.</li>
<li>Desenhe caixas (nome / endereço / valor) e setas; marque em qual <b>segmento</b> cada caixa mora.</li>
<li>Aritmética: multiplique por <code>sizeof</code> do tipo <b>apontado</b>.</li>
<li><code>sizeof</code> de vetor = vetor inteiro; de ponteiro (ou parâmetro "vetor") = 8.</li>
<li>Strings: conte o <code>'\0'</code>; literal é RODATA e não se escreve nele.</li>
<li>Para uma função alterar X do chamador, ela recebe ${K('&X')} (se X é <code>int*</code>, recebe <code>int**</code>).</li>
<li>Todo <code>malloc</code> testado contra NULL e pareado com um <code>free</code>; matriz dinâmica: libera linhas antes do vetor.</li>
<li>Diga explicitamente quando algo é <b>comportamento indefinido</b>.</li>
</ol></div>
<div class="callout danger"><p class="callout-title">Erros que derrubam nota</p>
<ul>
<li>Dizer que <code>p + 1</code> soma 1 byte num <code>int*</code>.</li>
<li>Dizer que <code>sizeof(v)</code> dentro da função dá o tamanho do vetor.</li>
<li>Confundir <code>char s[] = "x"</code> (cópia na pilha, gravável) com <code>char *s = "x"</code> (ponteiro para RODATA).</li>
<li>Colocar o <b>ponteiro</b> no heap: em <code>int *v = malloc(…)</code>, <b>v</b> está na pilha (se local) e só o <b>bloco</b> está no heap.</li>
<li>Retornar endereço de variável local e dizer que "funciona porque imprimiu certo" (é UB; com o gcc 12 o ponteiro devolvido é até NULL e o programa cai).</li>
<li>Esquecer que <code>*p++</code> avança o ponteiro, não o valor.</li>
<li>Liberar <code>m</code> antes de <code>m[i]</code> numa matriz dinâmica.</li>
<li>Afirmar valores exatos de endereço — eles mudam a cada execução (ASLR); só a <b>relação</b> entre eles é previsível.</li>
</ul></div>
`;

  /* =====================================================================
   *  LIÇÃO 2 — SEGMENTOS DE MEMÓRIA DE UM PROCESSO
   * ===================================================================== */
  var segmentos = CSS + R`
<p class="muted">Referência: Linux x86-64, GCC 12 (padrão Debian: executável PIE, <code>-fno-common</code>, sem stack protector). Saídas de <code>size</code>, <code>nm</code>, <code>objdump</code>, <code>valgrind</code> e dos programas foram obtidas de execuções reais.</p>

<nav class="fx-toc">
<a href="#s-mapa">1. Mapa do processo</a><a href="#s-cada">2. Cada segmento</a><a href="#s-fluxo">3. Fluxograma</a><a href="#s-dur">4. Duração × escopo × ligação</a><a href="#s-bss">5. Por que a BSS não ocupa arquivo</a><a href="#s-tools">6. size / nm / objdump</a><a href="#s-gcc">7. Do .c ao processo</a><a href="#s-virt">8. Memória virtual</a><a href="#s-pilha">9. Pilha e frames</a><a href="#s-heap">10. Heap</a><a href="#s-segv">11. Segfault</a><a href="#s-ex">12. Exemplo resolvido</a><a href="#s-tab">13. Onde cada coisa mora</a>
</nav>

<h3 id="s-mapa" class="fx-h">1. O mapa de memória de um processo</h3>
<p>Quando um programa executa, o sistema operacional cria um <b>processo</b> com seu próprio <b>espaço de endereçamento virtual</b>. Esse espaço é dividido em regiões (segmentos) com finalidades e permissões diferentes. Dos endereços <b>baixos</b> para os <b>altos</b>:</p>
<div class="fx-lay">
  <div class="fx-stack"><div class="fx-cap">▲ endereços ALTOS (0x7fff…)</div>
    <div class="fx-seg fx-k"><b>KERNEL</b><span>metade superior; inacessível ao programa (acesso → falha)</span></div>
    <div class="fx-seg fx-st"><b>STACK ↓ (pilha)</b><span>argv/envp no topo, frames das funções, variáveis locais; cresce para endereços MENORES · rw-</span></div>
    <div class="fx-seg fx-free"><b>espaço livre + mmap</b><span>bibliotecas compartilhadas (libc), malloc grandes (≥ 128 KiB na glibc)</span></div>
    <div class="fx-seg fx-hp"><b>HEAP ↑</b><span>malloc/calloc/realloc; cresce para endereços MAIORES (brk) · rw-</span></div>
    <div class="fx-seg fx-bss"><b>BSS</b><span>globais/static zeradas ou sem inicializador · rw- · não ocupa espaço no arquivo</span></div>
    <div class="fx-seg fx-dat"><b>DATA</b><span>globais/static com valor inicial ≠ 0 · rw-</span></div>
    <div class="fx-seg fx-ro"><b>RODATA</b><span>literais string, const globais, static const · r--</span></div>
    <div class="fx-seg fx-tx"><b>TEXT</b><span>código de máquina das funções · r-x</span></div>
    <div class="fx-seg fx-nul"><b>não mapeado</b><span>endereços 0 … 64 KiB (vm.mmap_min_addr = 65536): NULL cai aqui</span></div>
  <div class="fx-cap">▼ endereços BAIXOS (0x0…)</div></div>
</div>
<p>Pilha e heap crescem um em direção ao outro, com o espaço livre entre eles. TEXT, RODATA, DATA e BSS têm <b>tamanho fixo</b>, decidido na compilação/ligação; heap e pilha <b>variam</b> durante a execução.</p>
<p>Execução real (ASLR ligado, por isso os números mudam a cada execução — a <b>ordem</b> não):</p>
${C(R`
main    (TEXT)   0x5975fb1d81c4
func    (TEXT)   0x5975fb1d8149
g_const (RODATA) 0x5975fb1d9008
"texto" (RODATA) 0x5975fb1d9047
g_init  (DATA)   0x5975fb1db020
s_local (DATA)   0x5975fb1db024     <- static local com valor 2: mora junto das globais
g_zero  (BSS)    0x5975fb1db02c
h1      (HEAP)   0x597631df52a0
h2      (HEAP)   0x597631df52c0     h2-h1 = 32 bytes (malloc(16) + cabeçalho/alinhamento)
grande  (mmap)   0x7e6428700010     <- malloc(1 MiB): vai para a região de mmap
&local  (STACK)  0x7ffe0dd2ca94
&h1     (STACK)  0x7ffe0dd2ca88
  prof 0: &local=0x7ffe0dd2ca6c
  prof 1: &local=0x7ffe0dd2ca3c (abaixo do anterior)   <- cada chamada empilha mais embaixo
  prof 2: &local=0x7ffe0dd2ca0c (abaixo do anterior)
`)}

<h3 id="s-cada" class="fx-h">2. O que vai em cada segmento</h3>
<div class="fx-grid2">
<div class="fx-card"><h4>TEXT (.text) — r-x</h4>
<p>Instruções de máquina de <b>todas as funções</b> (main, funções do usuário, funções <code>static</code>, código de inicialização). Só leitura e execução: escrever nele dá segfault.</p>
<p>${K('int dobra(int x) { … }')} → o <b>código</b> de dobra.</p></div>
<div class="fx-card"><h4>RODATA (.rodata) — r--</h4>
<p>Dados <b>somente leitura</b> com duração estática: literais string (<code>"ola"</code>, inclusive os de <code>printf</code>), globais <code>const</code>, <code>static const</code> locais, tabelas constantes do compilador.</p>
<p><code>const int MAX = 100;</code> · <code>static const int TAB[3] = {1,2,3};</code> · <code>"literal"</code></p></div>
<div class="fx-card"><h4>DATA (.data) — rw-</h4>
<p>Variáveis de duração estática (globais e <code>static</code>) <b>com valor inicial diferente de zero</b>. Os valores iniciais ficam gravados no arquivo executável.</p>
<p><code>int total = 10;</code> · <code>static double fator = 1.5;</code> · <code>char saudacao[] = "bom dia";</code> (global) · <code>const char *msg = "ola";</code> (o ponteiro!) · <code>static int limite = 5;</code> (dentro de função)</p></div>
<div class="fx-card"><h4>BSS (.bss) — rw-</h4>
<p>Duração estática <b>sem inicializador ou inicializadas com zero</b>. O loader zera essa área na carga; no arquivo só consta o <b>tamanho</b>.</p>
<p><code>int contagem;</code> · <code>static int zerada = 0;</code> · <code>char *buffer;</code> · <code>int *p = NULL;</code> · <code>static int chamadas = 0;</code> (local) · <code>int tabela[2000];</code></p></div>
<div class="fx-card"><h4>HEAP — rw-</h4>
<p>Memória obtida <b>em tempo de execução</b> com <code>malloc</code>/<code>calloc</code>/<code>realloc</code>, que vive até <code>free</code> (ou o fim do processo). Gerenciada pela biblioteca (glibc) sobre <code>brk</code>/<code>mmap</code>.</p>
<p>${K('int *v = malloc(n * sizeof *v);')} → o <b>bloco</b> apontado por v (v em si é local!).</p></div>
<div class="fx-card"><h4>STACK (pilha) — rw-</h4>
<p>Um <b>frame</b> por chamada de função ativa: variáveis locais automáticas (inclusive <code>const</code> locais e vetores locais), parâmetros salvos, endereço de retorno, registradores salvos. Desalocada automaticamente no <code>return</code>.</p>
<p><code>int n = 3;</code> · <code>const int k = 7;</code> · <code>char local[] = "abc";</code> · <code>char *p = "x";</code> (o ponteiro p)</p></div>
</div>
<div class="callout danger"><b>O detalhe que mais derruba:</b> separar o <b>ponteiro</b> do <b>apontado</b>. Em <code>char *p = "literal";</code> dentro de uma função há DUAS coisas: <code>p</code> (8 bytes, pilha) e <code>"literal"</code> (8 bytes, RODATA). Em <code>int *v = malloc(12);</code>: <code>v</code> na pilha, o bloco de 12 bytes no heap. Em <code>char *buffer;</code> global: <code>buffer</code> na BSS, e o bloco que receber depois do malloc no heap.</div>

<h3 id="s-fluxo" class="fx-h">3. Fluxograma: em que segmento está?</h3>
<div class="fx-flow">
<div class="fx-q"><b>0.</b> É <b>código</b> (corpo de função)? <span class="fx-yes">Sim →</span> <span class="fx-res">TEXT</span></div>
<div class="fx-q"><b>1.</b> É um <b>literal string</b> (<code>"…"</code> que não inicializa um <code>char[]</code>)? <span class="fx-yes">Sim →</span> <span class="fx-res">RODATA</span> <small>(se inicializa <code>char s[] = "…"</code>, os bytes são copiados para onde s mora)</small></div>
<div class="fx-q"><b>2.</b> É um bloco obtido por <b>malloc/calloc/realloc</b>? <span class="fx-yes">Sim →</span> <span class="fx-res">HEAP</span> <small>(a variável ponteiro que guarda o endereço segue as regras abaixo)</small></div>
<div class="fx-q"><b>3.</b> Tem <b>duração estática</b>? (declarada fora de qualquer função, OU com <code>static</code> dentro de uma função) <span class="fx-no">Não →</span> é local automática ou parâmetro → <span class="fx-res">STACK</span> <small>(mesmo se for <code>const</code>; em código otimizado pode ficar só em registrador)</small></div>
<div class="fx-q"><b>4.</b> Duração estática e o próprio objeto é <b>const</b>? <span class="fx-yes">Sim →</span> <span class="fx-res">RODATA</span> <small>(<code>const int MAX = 100;</code>, <code>static const int T[3]</code>; até <code>const int Z = 0;</code> vai para RODATA. Atenção: <code>const char *msg</code> NÃO é const — o const é do char apontado. <b>Exceção (PIE, padrão no Debian/Ubuntu):</b> objeto const que guarda um <b>endereço</b> (<code>const char *const p = "x";</code>, <code>int *const q = &amp;g;</code>, tabela de ponteiros const) precisa de relocação na carga; o GCC o põe em <code>.data.rel.ro</code> (nm mostra D/d), que vira só-leitura depois da relocação (RELRO). Testado: <code>cmsg</code> e <code>cptr</code> em <code>.data.rel.ro.local</code>; com <code>-fno-pie</code> vão para <code>.rodata</code>. Em prova: "região só de leitura (RODATA; em PIE, .data.rel.ro)")</small></div>
<div class="fx-q"><b>5.</b> Duração estática, gravável, com valor inicial <b>≠ 0</b>? <span class="fx-yes">Sim →</span> <span class="fx-res">DATA</span> <span class="fx-no">Não (sem inicializador, = 0, = NULL, = {0}) →</span> <span class="fx-res">BSS</span></div>
</div>

<h3 id="s-dur" class="fx-h">4. Duração de armazenamento × escopo × ligação</h3>
<p>Três propriedades independentes que a prova adora misturar:</p>
<ul>
<li><b>Duração</b> (quanto tempo a variável existe): <b>automática</b> (do início ao fim do bloco/chamada — pilha), <b>estática</b> (o programa inteiro — DATA/BSS/RODATA), <b>alocada</b> (de malloc a free — heap).</li>
<li><b>Escopo</b> (onde o nome é visível no código): de bloco (dentro de <code>{ }</code>) ou de arquivo.</li>
<li><b>Ligação/linkage</b> (se outros arquivos .c enxergam o nome): <b>externa</b> (visível ao linker para outros .o), <b>interna</b> (só neste .c), <b>nenhuma</b> (locais).</li>
</ul>
<table>
<tr><th>Declaração</th><th>Duração</th><th>Escopo</th><th>Ligação</th><th>Segmento</th><th>nm</th></tr>
<tr><td><code>int g = 5;</code> (fora de função)</td><td>estática</td><td>arquivo</td><td>externa</td><td>DATA</td><td>D</td></tr>
<tr><td><code>int g;</code> (fora)</td><td>estática</td><td>arquivo</td><td>externa</td><td>BSS</td><td>B</td></tr>
<tr><td><code>static int g = 5;</code> (fora)</td><td>estática</td><td>arquivo</td><td><b>interna</b></td><td>DATA</td><td>d</td></tr>
<tr><td><code>static int g;</code> (fora)</td><td>estática</td><td>arquivo</td><td>interna</td><td>BSS</td><td>b</td></tr>
<tr><td><code>extern int g;</code></td><td colspan="5">só <b>declara</b> (não reserva memória); a definição está em outro .c. No .o aparece como <b>U</b> (undefined) até o linker resolver.</td></tr>
<tr><td><code>int x;</code> (dentro de função)</td><td>automática</td><td>bloco</td><td>nenhuma</td><td>STACK</td><td>— (não é símbolo)</td></tr>
<tr><td><code>static int c = 0;</code> (dentro)</td><td><b>estática</b></td><td>bloco</td><td>nenhuma</td><td>BSS</td><td>b <code>c.0</code></td></tr>
<tr><td><code>static int lim = 5;</code> (dentro)</td><td>estática</td><td>bloco</td><td>nenhuma</td><td>DATA</td><td>d <code>lim.1</code></td></tr>
<tr><td><code>const int MAX = 100;</code> (fora)</td><td>estática</td><td>arquivo</td><td>externa</td><td>RODATA</td><td>R</td></tr>
<tr><td><code>static int f(void)</code></td><td colspan="3">função com ligação interna</td><td>TEXT</td><td>t</td></tr>
</table>
<div class="callout exam"><b>static tem dois significados:</b> dentro de função muda a <b>duração</b> (a variável sobrevive entre chamadas, inicializada uma única vez, antes de main); fora de função muda a <b>ligação</b> (esconde o nome dos outros arquivos). Nos dois casos o objeto fica em DATA/BSS.</div>
${C(R`
int proximo_id(void) {
    static int id = 0;    /* BSS; inicializado UMA vez, não a cada chamada */
    return ++id;          /* 1, 2, 3, ... */
}
`)}

<h3 id="s-bss" class="fx-h">5. Por que a BSS não ocupa espaço no arquivo</h3>
<p>Uma variável zerada não precisa ter seus bytes gravados no executável: basta registrar "reserve N bytes zerados". O loader mapeia páginas zeradas na carga. Experimento real:</p>
${C(R`
/* bss1.c */
int grande[1000000];
int main(void){ return grande[0]; }

/* bss2.c */
int grande[1000000] = {1};
int main(void){ return grande[0]; }

$ size bss1 bss2
   text    data     bss     dec    hex filename
   1217     528 4000032 4001777 3d0ff1 bss1
   1217 4000544       8 4001769 3d0fe9 bss2
$ ls -l
  15864 bss1         <- 15 KB
4015880 bss2         <- 4 MB: os 4 000 000 bytes estão DENTRO do arquivo
`)}
<p>No ELF, a seção <code>.bss</code> tem o flag <code>ALLOC</code> mas <b>não</b> <code>CONTENTS</code> (<code>objdump -h</code>), e no segmento carregável RW o tamanho em memória (MemSiz) é maior que o tamanho em arquivo (FileSiz) exatamente pelo tamanho da BSS. "BSS" vem de <i>Block Started by Symbol</i>.</p>

<h3 id="s-tools" class="fx-h">6. Interpretando size, nm e objdump -h</h3>
<h4>size (formato Berkeley, o padrão)</h4>
${C(R`
$ size seg
   text    data     bss     dec     hex filename
   2014     656      40    2710     a96 seg
`)}
<ul>
<li><b>text</b> = .text <b>+ .rodata</b> + outras seções só-leitura (.init, .eh_frame, …). Por isso o "text" do <code>size</code> é maior que só o código (aqui .text = 568, .rodata = 60). <b>Uma const global ou um literal aumenta a coluna text</b>, não data!</li>
<li><b>data</b> = .data + outras seções graváveis com conteúdo (.got, .dynamic, .init_array…) — por isso nunca é zero mesmo sem globais.</li>
<li><b>bss</b> = .bss. <b>dec/hex</b> = soma das três.</li>
<li><code>size -A</code> mostra seção por seção: <code>.text 568 · .rodata 60 · .data 64 · .bss 40</code>.</li>
<li><code>size</code> <b>não</b> mostra heap nem pilha: eles não existem no arquivo, só em execução.</li>
</ul>
<h4>nm (tabela de símbolos)</h4>
<table>
<tr><th>Letra</th><th>Seção</th><th>Exemplos</th></tr>
<tr><td>T / t</td><td>.text (código)</td><td><code>main</code>, <code>dobra</code> (T) · <code>static int auxiliar()</code> (t)</td></tr>
<tr><td>R / r</td><td>.rodata</td><td><code>const int MAX</code> (R) · <code>static const TAB</code> local → <code>TAB.0</code> (r)</td></tr>
<tr><td>D / d</td><td>.data</td><td><code>int total = 10</code> (D) · <code>static double fator = 1.5</code> (d) · <code>limite.1</code> (d)</td></tr>
<tr><td>B / b</td><td>.bss</td><td><code>int contagem</code> (B) · <code>static int zerada = 0</code> (b) · <code>chamadas.2</code> (b)</td></tr>
<tr><td>U</td><td>indefinido</td><td>usado aqui, definido em outro .o ou biblioteca: <code>printf</code>, <code>malloc</code>, <code>extern int total</code></td></tr>
<tr><td>C</td><td>"common"</td><td>só com <code>-fcommon</code> (GCC &lt; 10): <code>int x;</code> global sem inicializador</td></tr>
</table>
<ul>
<li><b>Maiúscula = global</b> (ligação externa, o linker exporta); <b>minúscula = local</b> ao arquivo (<code>static</code> ou static local).</li>
<li>Variáveis <code>static</code> <b>locais</b> ganham um sufixo numérico gerado pelo compilador para não colidir: <code>chamadas.2</code>, <code>limite.1</code>, <code>TAB.0</code> (o número é interno, não tem significado para a prova).</li>
<li>Variáveis <b>locais automáticas</b> (pilha) e blocos do heap <b>nunca</b> aparecem no nm.</li>
<li>Literais string não têm nome no nm; estão dentro de .rodata (<code>objdump -s -j .rodata seg</code> mostra <code>ola.literal.%d %s…</code>).</li>
</ul>
<h4>objdump -h (cabeçalhos de seção)</h4>
${C(R`
Idx Name     Size      VMA               ...  File off  Algn
 14 .text    00000238  0000000000001080       00001080  2**4   CONTENTS, ALLOC, LOAD, READONLY, CODE
 16 .rodata  0000003c  0000000000002000       00002000  2**3   CONTENTS, ALLOC, LOAD, READONLY, DATA
 24 .data    00000040  0000000000004020       00003020  2**3   CONTENTS, ALLOC, LOAD, DATA
 25 .bss     00000028  0000000000004060       00003060  2**3   ALLOC
`)}
<p>Leia os flags: READONLY+CODE = TEXT; READONLY+DATA = RODATA; sem READONLY = gravável; .bss só ALLOC (sem CONTENTS → não ocupa arquivo). VMA são endereços relativos (executável PIE): o loader soma uma base aleatória.</p>

<h3 id="s-gcc" class="fx-h">7. Do arquivo .c ao processo rodando</h3>
<table>
<tr><th>Etapa</th><th>Comando</th><th>Entrada → saída</th><th>O que faz</th></tr>
<tr><td>Pré-processamento</td><td><code>gcc -E prog.c -o prog.i</code></td><td>.c → .i</td><td>expande <code>#include</code>, <code>#define</code>, remove comentários</td></tr>
<tr><td>Compilação</td><td><code>gcc -S prog.c</code></td><td>.i → .s</td><td>gera assembly; decide seções (.text, .data, .bss, .rodata)</td></tr>
<tr><td>Montagem</td><td><code>gcc -c prog.c</code></td><td>.s → .o</td><td>código de máquina + tabela de símbolos; endereços ainda relocáveis; externos como U</td></tr>
<tr><td>Ligação</td><td><code>gcc a.o b.o -o prog</code></td><td>.o + libs → executável ELF</td><td>junta seções iguais, resolve símbolos U (erro <i>undefined reference</i> se faltar), define endereços</td></tr>
<tr><td>Carga/execução</td><td><code>./prog</code></td><td>ELF → processo</td><td>loader do SO monta a memória (abaixo)</td></tr>
</table>
<p><b>O que acontece em <code>./prog</code>:</b> o shell faz <code>fork()</code> e o filho chama <code>execve("./prog", argv, envp)</code>. O kernel lê os cabeçalhos ELF, descarta a imagem antiga, cria o novo espaço virtual e <b>mapeia</b>: os segmentos de código/RODATA (só leitura) e de DATA direto do arquivo; a BSS como páginas zeradas; carrega o ligador dinâmico (<code>ld-linux</code>) que mapeia a libc; cria a pilha e copia para o topo <code>argv</code>, <code>envp</code> e o vetor auxiliar; ajusta o ponto inicial do heap (brk). A execução começa em <code>_start</code>, que chama <code>__libc_start_main</code>, que chama <code>main(argc, argv, envp)</code>; o valor de retorno de main vai para <code>exit()</code>. As páginas são carregadas <b>sob demanda</b> (paginação): só quando acessadas.</p>

<h3 id="s-virt" class="fx-h">8. Memória virtual: mesmo endereço, processos diferentes</h3>
<p>Todo endereço que o programa vê (e que <code>printf("%p")</code> imprime) é <b>virtual</b>. A MMU traduz, via tabela de páginas <b>do processo</b>, para um endereço físico. Cada processo tem sua tabela, então o mesmo endereço virtual em dois processos leva a quadros físicos diferentes. Experimento real com <code>fork()</code>:</p>
${C(R`
int g = 10;
int main(void) {
    if (fork() == 0) {
        g = 99;
        printf("filho: &g=%p g=%d\n",
               (void*)&g, g);
        return 0;
    }
    wait(NULL);
    printf("pai:   &g=%p g=%d\n",
           (void*)&g, g);
}
/* saída:
filho: &g=0x5917433a7028 g=99
pai:   &g=0x5917433a7028 g=10
<- MESMO endereço, valores diferentes */
`)}
<ul>
<li>Isso dá <b>isolamento</b> (um processo não lê/escreve a memória do outro) e permite que cada programa seja ligado como se tivesse a memória toda.</li>
<li><b>ASLR</b> (randomização do layout): a cada execução o kernel sorteia a base do executável PIE, do heap, das bibliotecas e da pilha — por isso os endereços impressos mudam de uma execução para outra, mas a <b>ordem relativa</b> dos segmentos se mantém.</li>
<li>Permissões por página (r/w/x) vêm da tabela de páginas: escrever em página só-leitura gera falha de página → o kernel envia <b>SIGSEGV</b>.</li>
</ul>

<h3 id="s-pilha" class="fx-h">9. Pilha e frames de ativação</h3>
<p>Cada chamada cria um <b>frame</b> (registro de ativação) no topo da pilha; o retorno o remove. A pilha cresce para <b>endereços menores</b>. Conteúdo típico de um frame:</p>
<ul>
<li><b>Endereço de retorno</b>: onde continuar no chamador. No x86-64 a instrução <code>call</code> o empilha e <code>ret</code> o desempilha; no RISC-V <code>jal ra, f</code> o guarda no registrador <code>ra</code>, e a função que chama outras precisa salvá-lo na pilha (<code>sw ra, …(sp)</code>).</li>
<li><b>Frame pointer salvo</b> (rbp no x86-64, s0/fp no RISC-V) e registradores callee-saved que a função usa.</li>
<li><b>Variáveis locais</b> (inclusive vetores locais e <code>const</code> locais).</li>
<li><b>Parâmetros</b>: os primeiros vêm em registradores (x86-64: rdi, rsi, rdx, rcx, r8, r9; RISC-V: a0–a7); sem otimização o compilador os copia para o frame. <code>&amp;x</code> de um parâmetro funciona em <b>qualquer</b> nível de otimização: se o endereço é tomado, o compilador é obrigado a guardar o parâmetro na memória. Excedentes vão pela pilha.</li>
</ul>
${C(R`
int soma(int x, int y) {
    int r = x + y; return r;
}
int media(int a, int b) {
    int s = soma(a, b); return s / 2;
}
int main(void) {
    int n1 = 8, n2 = 4;
    int m = media(n1, n2);   /* m = 6 */
}

/* endereços reais (gcc -O0):
soma:  &x=0x…3bc  &r=0x…3cc
media: &a=0x…3ec  &s=0x…3fc
main:  &n1=0x…418 &m=0x…414
(todos 0x7ffc24aaa…) */
`)}
${C(R`
endereços altos
 +-------------------------------+
 | frame de main                 |
 |  n1=8  n2=4  m=?              |
 |  (ret. p/ __libc_start_main)  |
 +-------------------------------+
 | frame de media                |
 |  ret. → main | rbp salvo      |
 |  a=8  b=4  s=?                |
 +-------------------------------+
 | frame de soma   <- topo       |
 |  ret. → media | rbp salvo     |
 |  x=8  y=4  r=12               |
 +-------------------------------+
   <- rsp / sp
 |   (livre)                     |
endereços baixos
`)}
<p><b>Recursão:</b> cada chamada recursiva tem seu próprio frame, com cópias próprias das locais. Profundidade × tamanho do frame precisa caber no limite da pilha (<code>ulimit -s</code> = 8192 KiB por padrão no Linux). Teste real: uma função recursiva sem caso base com <code>char buf[1024]</code> local chegou a ~8000 níveis e terminou com <b>Segmentation fault</b> (8 MiB / ~1 KiB por frame ≈ 8000). Isso é o <b>stack overflow</b>: o próximo frame cai na página de guarda abaixo da pilha.</p>

<h3 id="s-heap" class="fx-h">10. Heap: alocação dinâmica</h3>
<table>
<tr><th>Função</th><th>O que faz</th><th>Conteúdo inicial</th></tr>
<tr><td><code>malloc(n)</code></td><td>reserva n bytes; retorna <code>void*</code> ou NULL</td><td>indeterminado (lixo)</td></tr>
<tr><td><code>calloc(qtd, tam)</code></td><td>reserva qtd×tam bytes (checa overflow da multiplicação)</td><td>zerado</td></tr>
<tr><td><code>realloc(p, n)</code></td><td>redimensiona; pode <b>mover</b> o bloco (copia o conteúdo e libera o antigo); NULL se falhar (o bloco antigo continua válido!)</td><td>a parte nova é indeterminada</td></tr>
<tr><td><code>free(p)</code></td><td>devolve o bloco; <code>free(NULL)</code> não faz nada</td><td>—</td></tr>
</table>
<ul>
<li>O alocador guarda <b>metadados</b> (tamanho do bloco) logo antes do endereço retornado e arredonda para alinhamento de 16: dois <code>malloc(16)</code> seguidos saíram a 32 bytes de distância no teste.</li>
<li>Pedidos grandes (glibc: ≥ 128 KiB) usam <code>mmap</code> e vão para outra região (o <code>malloc(1 MiB)</code> do teste caiu em 0x7e64…, perto das bibliotecas).</li>
<li><b>Fragmentação</b>: após muitas alocações e liberações de tamanhos variados, sobra memória livre em pedaços pequenos e não contíguos — pode haver bytes livres suficientes no total mas nenhum bloco contíguo do tamanho pedido (fragmentação externa); o arredondamento/cabeçalho é desperdício interno.</li>
<li>Heap é mais lento que pilha (chamada à biblioteca, busca de bloco livre) e exige <code>free</code> manual; pilha é automática mas pequena e com tamanho que precisa ser conhecido no frame.</li>
<li>Vazamento: valgrind no teste com 3 blocos esquecidos → <i>definitely lost: 60 bytes in 3 blocks</i>.</li>
</ul>

<h3 id="s-segv" class="fx-h">11. Causas de Segmentation fault (todas testadas: processo terminado por SIGSEGV, o shell mostra $? = 139)</h3>
<table>
<tr><th>Código</th><th>Por que falha</th></tr>
<tr><td><code>char *s = "ola"; s[0] = 'O';</code></td><td>literal em RODATA, página sem permissão de escrita</td></tr>
<tr><td><code>unsigned char *f = (unsigned char*)main; f[0] = 0x90;</code></td><td>TEXT é r-x (não gravável)</td></tr>
<tr><td><code>int *p = NULL; *p = 1;</code></td><td>endereço 0 não mapeado (atenção: uma leitura cujo valor não é usado, como <code>*p;</code> sozinho, é descartada pelo compilador e <b>não</b> falha — testado: termina com 0)</td></tr>
<tr><td><code>int *p = (int*)0x1000; *p = 1;</code></td><td>abaixo de vm.mmap_min_addr (65536): nunca mapeado</td></tr>
<tr><td>recursão infinita / vetor local enorme</td><td>stack overflow: passa da página de guarda</td></tr>
<tr><td>overflow que sobrescreve o endereço de retorno</td><td>o <code>ret</code> salta para endereço inválido (com <code>-fstack-protector</code> o programa aborta antes: <i>*** stack smashing detected ***</i>, SIGABRT, shell mostra 134)</td></tr>
</table>
<p>Mecanismo: o acesso gera uma <b>falha de página</b> na MMU; o kernel verifica que o endereço não pertence a nenhuma região válida (ou viola a permissão) e envia o sinal <b>SIGSEGV</b> ao processo, cuja ação padrão é terminá-lo (o processo não "sai com código": é morto pelo sinal 11, e o shell mostra <code>$?</code> = 128 + 11 = 139). Lembre: são <b>comportamento indefinido</b> em C — o segfault é o que o Linux faz na prática, não uma garantia da linguagem (um acesso fora do vetor que caia em página válida pode simplesmente corromper dados).</p>

<h3 id="s-ex" class="fx-h">12. Exemplo resolvido completo</h3>
${C(R`
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int total = 10;
int contagem;
static int zerada = 0;
static double fator = 1.5;
const int MAX = 100;
const int ZERO_C = 0;
const char *msg = "ola";
char saudacao[] = "bom dia";
char *buffer;
int *ptr_nulo = NULL;
int *ptr_total = &total;

static int auxiliar(int y) {
    return y + 1;
}

int dobra(int x) {
    static int chamadas = 0;
    static int limite = 5;
    int r = 2 * x;
    chamadas++;
    if (chamadas > limite) r = 0;
    return auxiliar(r);
}

int main(void) {
    int n = 3;
    const int k = 7;
    static const int TAB[3] = {1, 2, 3};
    char *p = "literal";
    char local[] = "abc";
    int *v = malloc(n * sizeof *v);
    buffer = malloc(64);
    v[0] = dobra(k) + TAB[1] + MAX
         + (int)fator + zerada
         + contagem;
    strcpy(buffer, msg);
    /* 118 literal abc bom dia ola */
    printf("%d %s %s %s %s\n", v[0], p,
           local, saudacao, buffer);
    free(v);
    free(buffer);
    return 0;
}
`)}
<table>
<tr><th>Identificador</th><th>Segmento</th><th>nm</th><th>Justificativa</th></tr>
<tr><td><code>total</code></td><td>DATA</td><td>D</td><td>global, valor inicial 10 ≠ 0</td></tr>
<tr><td><code>contagem</code></td><td>BSS</td><td>B</td><td>global sem inicializador (zerada pelo loader)</td></tr>
<tr><td><code>zerada</code></td><td>BSS</td><td>b</td><td>inicializada com 0; static → minúscula (ligação interna)</td></tr>
<tr><td><code>fator</code></td><td>DATA</td><td>d</td><td>1.5 ≠ 0; static global</td></tr>
<tr><td><code>MAX</code></td><td>RODATA</td><td>R</td><td>const global</td></tr>
<tr><td><code>ZERO_C</code></td><td>RODATA</td><td>R</td><td>const vence o "zero": continua só-leitura</td></tr>
<tr><td><code>msg</code></td><td>DATA</td><td>D</td><td>o <b>ponteiro</b> não é const e começa com um endereço ≠ 0 (no .o fica na subseção <code>.data.rel.local</code>, porque o endereço é relocado na carga; o ligador a junta em .data)</td></tr>
<tr><td><code>"ola"</code></td><td>RODATA</td><td>—</td><td>literal string</td></tr>
<tr><td><code>saudacao</code></td><td>DATA</td><td>D</td><td>vetor global de 8 bytes com cópia de "bom dia" (gravável)</td></tr>
<tr><td><code>buffer</code></td><td>BSS</td><td>B</td><td>ponteiro global sem inicializador (= NULL)</td></tr>
<tr><td><code>ptr_nulo</code></td><td>BSS</td><td>B</td><td>= NULL é "zero": BSS</td></tr>
<tr><td><code>ptr_total</code></td><td>DATA</td><td>D</td><td>inicializado com ${K('&total')} ≠ 0</td></tr>
<tr><td><code>auxiliar</code></td><td>TEXT</td><td>t</td><td>função static (ligação interna)</td></tr>
<tr><td><code>dobra</code>, <code>main</code></td><td>TEXT</td><td>T</td><td>funções globais</td></tr>
<tr><td><code>x</code>, <code>r</code> (em dobra), <code>y</code></td><td>STACK</td><td>—</td><td>parâmetros e locais automáticos</td></tr>
<tr><td><code>chamadas</code></td><td>BSS</td><td>b (<code>chamadas.2</code>)</td><td>static local inicializada com 0</td></tr>
<tr><td><code>limite</code></td><td>DATA</td><td>d (<code>limite.1</code>)</td><td>static local com 5</td></tr>
<tr><td><code>n</code>, <code>k</code></td><td>STACK</td><td>—</td><td>locais de main (<code>const</code> local continua na pilha)</td></tr>
<tr><td><code>TAB</code></td><td>RODATA</td><td>r (<code>TAB.0</code>)</td><td>static const local</td></tr>
<tr><td><code>p</code></td><td>STACK</td><td>—</td><td>ponteiro local</td></tr>
<tr><td><code>"literal"</code>, <code>"%d %s %s %s %s\n"</code></td><td>RODATA</td><td>—</td><td>literais</td></tr>
<tr><td><code>local</code></td><td>STACK</td><td>—</td><td>vetor local de 4 bytes com cópia de "abc"</td></tr>
<tr><td><code>v</code></td><td>STACK</td><td>—</td><td>ponteiro local</td></tr>
<tr><td><code>*v</code> (12 bytes) e <code>*buffer</code> (64 bytes)</td><td>HEAP</td><td>—</td><td>blocos de malloc</td></tr>
</table>
<p>Saída real de <code>nm -n seg</code> (trecho, símbolos do usuário): <code>t auxiliar · T dobra · T main · R MAX · R ZERO_C · r TAB.0 · D total · d fator · D saudacao · d limite.1 · D msg · D ptr_total · B contagem · B buffer · B ptr_nulo · b zerada · b chamadas.2</code>. Conferido também em <code>objdump -s -j .rodata</code>: <code>ola.literal.%d %s %s %s %s.</code> e os bytes de TAB <code>01000000 02000000 03000000</code>.</p>

<h3 id="s-tab" class="fx-h">13. Tabela-resumo: onde cada coisa mora</h3>
<table>
<tr><th>Declaração (exemplo)</th><th>Onde</th><th>Vida útil</th><th>nm</th></tr>
<tr><td>corpo de qualquer função</td><td><b>TEXT</b></td><td>programa todo</td><td>T / t (static)</td></tr>
<tr><td><code>"texto"</code> literal (em qualquer lugar, exceto inicializando <code>char[]</code>)</td><td><b>RODATA</b></td><td>programa todo</td><td>—</td></tr>
<tr><td><code>const int A = 1;</code> global · <code>const int Z = 0;</code> global</td><td><b>RODATA</b></td><td>programa todo</td><td>R</td></tr>
<tr><td><code>static const int T[] = {…};</code> (dentro ou fora)</td><td><b>RODATA</b></td><td>programa todo</td><td>r</td></tr>
<tr><td><code>int g = 5;</code> · <code>static int s = 5;</code> · <code>char m[] = "oi";</code> (global)</td><td><b>DATA</b></td><td>programa todo</td><td>D / d</td></tr>
<tr><td><code>int *p = &amp;g;</code> · <code>char *s = "oi";</code> (globais: o ponteiro)</td><td><b>DATA</b> (no .o: subseção <code>.data.rel.local</code>)</td><td>programa todo</td><td>D</td></tr>
<tr><td><code>const char *const s = "oi";</code> · <code>int *const p = &amp;g;</code> (ponteiro const global)</td><td><b>só leitura</b>: RODATA; em PIE <code>.data.rel.ro</code> (relocado na carga, depois protegido)</td><td>programa todo</td><td>D (PIE) / R (-fno-pie)</td></tr>
<tr><td><code>static int c = 3;</code> dentro de função</td><td><b>DATA</b></td><td>programa todo</td><td>d (<code>c.N</code>)</td></tr>
<tr><td><code>int g;</code> · <code>int g = 0;</code> · <code>int *p = NULL;</code> · <code>int v[1000];</code> (globais)</td><td><b>BSS</b></td><td>programa todo</td><td>B</td></tr>
<tr><td><code>static int c;</code> / <code>static int c = 0;</code> (dentro ou fora) · <code>static char buf[100];</code></td><td><b>BSS</b></td><td>programa todo</td><td>b</td></tr>
<tr><td>bloco de <code>malloc</code> / <code>calloc</code> / <code>realloc</code></td><td><b>HEAP</b> (grandes: mmap)</td><td>até <code>free</code></td><td>—</td></tr>
<tr><td>locais (<code>int x;</code>, <code>const int k = 7;</code>, <code>char s[] = "oi";</code>, <code>int *p;</code>), parâmetros, endereço de retorno</td><td><b>STACK</b></td><td>até a função retornar</td><td>—</td></tr>
<tr><td><code>argv</code>, strings de argv, variáveis de ambiente</td><td><b>topo da STACK</b></td><td>programa todo</td><td>—</td></tr>
<tr><td><code>extern int g;</code></td><td>só declaração (a definição decide)</td><td>—</td><td>U no .o</td></tr>
<tr><td><code>printf</code>, <code>malloc</code> (libc)</td><td>TEXT da biblioteca compartilhada (região mmap)</td><td>—</td><td>U no executável</td></tr>
</table>
<div class="callout exam"><b>Receita de resposta para "classifique cada identificador":</b> uma tabela com <i>identificador | segmento | justificativa</i>; separe ponteiro e apontado; cite a regra (duração estática? const? valor inicial zero?); diga que locais/heap não aparecem no <code>nm</code>; lembre que <code>size</code> soma .rodata em "text".</div>
`;

  /* =====================================================================
   *  QUESTÕES DISCURSIVAS EXTRAS (estilo prova final)
   * ===================================================================== */
  var Q = [];

  /* 1 ─ struct + malloc + -> */
  Q.push({ f: true, t: 'Alocação dinâmica',
    q: R`<p>Considere (x86-64 Linux):</p>${C(R`
typedef struct {
    char nome[20];
    int idade;
    double nota;
} Aluno;
Aluno turma[30];

Aluno *novo_aluno(const char *nome,
                  int idade) {
    Aluno *a = malloc(sizeof(Aluno));
    if (a == NULL) return NULL;
    strcpy(a->nome, nome);
    a->idade = idade;
    a->nota  = 0.0;
    return a;
}
int main(void) {
    Aluno *p = novo_aluno("Bia", 20);
    Aluno *q = &turma[2];
    q->idade = p->idade + 1;
    free(p);
    return 0;
}`)}<p>(a) Qual o <code>sizeof(Aluno)</code> e o deslocamento (offset) de cada campo? (b) Em que segmento estão <code>turma</code>, <code>a</code>, o bloco apontado por <code>a</code>, <code>p</code>, <code>q</code> e <code>"Bia"</code>? (c) Quanto vale <code>(char*)(q + 1) - (char*)q</code> e <code>q - turma</code>? (d) Por que <code>*p.idade</code> está errado e <code>p-&gt;idade</code> está certo?</p>`,
    r: R`<p><b>(a)</b> <code>nome</code> ocupa os bytes 0–19; <code>idade</code> (int, alinhamento 4) começa no offset 20 e vai até 23; <code>nota</code> (double, alinhamento 8) começa no 24 (já é múltiplo de 8, então <b>não há padding</b>) e vai até 31. <b>sizeof(Aluno) = 32</b> (conferido com <code>offsetof</code>: 0, 20, 24).</p>
<p><b>(b)</b></p>
<table><tr><th>Item</th><th>Segmento</th><th>Justificativa</th></tr>
<tr><td><code>turma</code> (30 × 32 = 960 bytes)</td><td>BSS</td><td>global sem inicializador → zerada pelo loader</td></tr>
<tr><td><code>a</code></td><td>STACK (frame de novo_aluno)</td><td>variável local; some no return (mas o <b>valor</b> dela é devolvido)</td></tr>
<tr><td>bloco <code>*a</code> (32 bytes)</td><td>HEAP</td><td>criado por malloc, vive até <code>free(p)</code></td></tr>
<tr><td><code>p</code>, <code>q</code></td><td>STACK (frame de main)</td><td>ponteiros locais</td></tr>
<tr><td><code>"Bia"</code></td><td>RODATA</td><td>literal; seus bytes são <b>copiados</b> por strcpy para dentro do bloco do heap</td></tr>
<tr><td><code>nome</code> (parâmetro)</td><td>STACK/registrador</td><td>cópia do endereço do literal</td></tr></table>
<p><b>(c)</b> <code>q + 1</code> anda um Aluno inteiro: <b>32 bytes</b>. <code>q - turma</code> = <b>2</b> (diferença em elementos: q = ${K('&turma[2]')}).</p>
<p><b>(d)</b> O operador <code>.</code> tem precedência maior que <code>*</code>, então <code>*p.idade</code> = <code>*(p.idade)</code>, e <code>p</code> não é struct (é ponteiro) → erro de compilação. O correto é <code>(*p).idade</code>, que é exatamente o que <code>p-&gt;idade</code> abrevia: segue o ponteiro e acessa o campo no offset 20.</p>
${C(R`
STACK (main)   HEAP (32 bytes)
p ───────────► { "Bia\0…", 20, 0.0 }

               BSS (960 bytes)
q ───────────► turma[2]  (idade = 21)
  turma[0] | turma[1] | turma[2] | …
(q = turma + 2 = base + 64 bytes)
`)}`,
    k: ['sizeof 32 com offsets 0/20/24 (sem padding neste caso)', 'turma na BSS, bloco no HEAP, p/q/a na pilha, literal na RODATA', 'aritmética de struct* anda 32 bytes; q - turma = 2', 'explica precedência de . sobre * e equivalência p->campo ≡ (*p).campo'] });

  /* 2 ─ lista encadeada */
  Q.push({ f: true, t: 'Alocação dinâmica',
    q: R`${C(R`
typedef struct No {
    int valor;
    struct No *prox;
} No;

No *insere_inicio(No *lista, int v) {
    No *novo = malloc(sizeof(No));
    novo->valor = v;
    novo->prox  = lista;
    return novo;
}
void insere_inicio2(No **plista, int v) {
    No *novo = malloc(sizeof *novo);
    novo->valor = v;
    novo->prox = *plista;
    *plista = novo;
}
int main(void) {
    No *lista = NULL;
    lista = insere_inicio(lista, 3);
    lista = insere_inicio(lista, 7);
    insere_inicio2(&lista, 1);
    for (No *p = lista; p != NULL;
         p = p->prox)
        printf("%d -> ", p->valor);
    printf("NULL\n");
}`)}<p>(a) Qual a saída? (b) Desenhe a memória ao final de main (antes do laço), indicando o segmento de cada caixa. (c) Qual o <code>sizeof(No)</code>? (d) Por que <code>insere_inicio2</code> recebe <code>No **</code>? (e) O que daria errado se <code>insere_inicio</code> usasse <code>No novo;</code> (variável local) e retornasse ${K('&novo')}?</p>`,
    r: R`<p><b>(a)</b> Inserção no início inverte a ordem: <code>1 -&gt; 7 -&gt; 3 -&gt; NULL</code>.</p>
<p><b>(b)</b></p>
${C(R`
 STACK (main)                     HEAP
 +-------+   +-----------+------+
 | lista |-->| valor = 1 | prox | (3ª)
 +-------+   +-----------+--|---+
                            v
             +-----------+------+
             | valor = 7 | prox | (2ª)
             +-----------+--|---+
                            v
             +-----------+------+
             | valor = 3 | NULL | (1ª)
             +-----------+------+
`)}
<p>Só a variável <code>lista</code> está na pilha (local de main). Os três nós estão no <b>HEAP</b> (malloc); as variáveis <code>novo</code> e <code>v</code> de cada chamada estavam na pilha e já sumiram, mas os nós continuam existindo. Os nós <b>não</b> precisam ser contíguos.</p>
<p><b>(c)</b> int (4) + <b>4 de padding</b> (para o ponteiro ficar alinhado em 8) + ponteiro (8) = <b>16 bytes</b>.</p>
<p><b>(d)</b> C passa argumentos por valor. Para alterar a variável <code>lista</code> de main (um <code>No*</code>), a função precisa do <b>endereço</b> dela, ou seja, um <code>No**</code>; <code>*plista = novo</code> escreve na caixa <code>lista</code> de main. A versão 1 contorna isso devolvendo o novo início pelo return.</p>
<p><b>(e)</b> O nó ficaria no frame de <code>insere_inicio</code>; após o return esse frame é desempilhado e reutilizado pela próxima chamada → <b>ponteiro pendente (dangling)</b>, comportamento indefinido (num compilador que devolva o endereço, todos os "nós" ocupariam o mesmo lugar da pilha e seriam sobrescritos; o gcc 12 avisa <i>-Wreturn-local-addr</i> e devolve NULL, então o laço de impressão cairia com segfault). Por isso nós de lista vêm do heap. Para liberar: percorrer guardando <code>prox</code> antes de cada <code>free</code> (testado com valgrind: sem vazamentos).</p>`,
    k: ['saída 1 -> 7 -> 3 -> NULL', 'diagrama: lista na pilha, nós no heap encadeados até NULL', 'sizeof(No) = 16 com padding', 'justifica No** (passagem por valor) e explica dangling do nó local'] });

  /* 3 ─ vetor de ponteiros x matriz de char */
  Q.push({ f: true, t: 'Strings',
    q: R`${C(R`
char *nomes[] =
    {"Ana", "Bruno", "Caio"};
char nomes2[][6] =
    {"Ana", "Bruno", "Caio"};
`)}<p>As duas declarações são <b>globais</b>. (a) Quanto vale <code>sizeof(nomes)</code>, <code>sizeof(nomes2)</code> e <code>sizeof(nomes2[0])</code>? (b) Em que segmento(s) ficam os bytes de cada uma? (c) Diga se cada linha abaixo compila e o que acontece ao executar:</p>${C(R`
L1: nomes[0]  = "Zeca";
L2: nomes2[0] = "Zeca";
L3: nomes[1][0]  = 'b';
L4: nomes2[1][0] = 'b';
L5: strcpy(nomes2[0], "Beatriz");
`)}`,
    r: R`<p><b>(a)</b> <code>nomes</code> é um vetor de 3 <b>ponteiros</b>: 3 × 8 = <b>24</b>. <code>nomes2</code> é uma matriz 3 × 6 de char: <b>18</b>; cada linha <code>nomes2[0]</code> tem <b>6</b> bytes ("Bruno" + '\0' define a largura mínima). Valores conferidos em execução.</p>
<p><b>(b)</b></p>
<table><tr><th></th><th>nomes</th><th>nomes2</th></tr>
<tr><td>Os 24 / 18 bytes da variável</td><td>DATA (ponteiros inicializados com endereços ≠ 0)</td><td>DATA (cópias dos caracteres)</td></tr>
<tr><td>Os textos "Ana", "Bruno", "Caio"</td><td>RODATA (literais apontados)</td><td>não há literais separados: os caracteres estão dentro do próprio vetor</td></tr></table>
${C(R`
nomes (DATA)      RODATA
[0] ───────────► "Ana\0"
[1] ───────────► "Bruno\0"
[2] ───────────► "Caio\0"

nomes2 (DATA, 18 bytes)
A n a \0 \0 \0
B r u n o \0
C a i o \0 \0
`)}
<p><b>(c)</b></p>
<table><tr><th>Linha</th><th>Resultado</th></tr>
<tr><td>L1</td><td>Compila e funciona: muda o <b>ponteiro</b> nomes[0] para outro literal.</td></tr>
<tr><td>L2</td><td><b>Erro de compilação</b>: <code>nomes2[0]</code> é um vetor (char[6]) e vetor não é atribuível.</td></tr>
<tr><td>L3</td><td>Compila, mas escreve num literal (RODATA): <b>comportamento indefinido</b>; no Linux, Segmentation fault.</td></tr>
<tr><td>L4</td><td>OK: os bytes de nomes2 estão em DATA, graváveis → "bruno".</td></tr>
<tr><td>L5</td><td>Compila, mas "Beatriz" precisa de 8 bytes e a linha tem 6: <b>buffer overflow</b> (UB) que invade <code>nomes2[1]</code>.</td></tr></table>`,
    k: ['sizeof 24 / 18 / 6 com justificativa', 'distingue ponteiros em DATA apontando para RODATA de caracteres copiados em DATA', 'L2 erro de compilação, L3 UB/segfault, L4 ok', 'identifica overflow em L5 contando o \\0'] });

  /* 4 ─ argv */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`<p>O programa abaixo é executado como <code>$ ./prog abc de</code>.</p>${C(R`
int main(int argc, char **argv) {
    printf("argc=%d\n", argc);
    for (char **p = argv; *p != NULL;
         p++)
        printf("[%s] ", *p);
    printf("\n%c %c %c\n", argv[1][1],
           *(*(argv + 2) + 0), **argv);
    printf("%zu\n", sizeof(argv));
    return 0;
}`)}<p>(a) Escreva a saída. (b) Desenhe <code>argv</code> e as strings na memória. (c) Em que região elas estão e quem as colocou lá? (d) Por que o laço termina?</p>`,
    r: R`<p><b>(a)</b> (conferido em execução)</p>${C(R`
argc=3
[./prog] [abc] [de]
b d .
8
`)}
<p><code>argv[1][1]</code> = 2º char de "abc" = <b>b</b>; <code>*(*(argv+2)+0)</code> = <code>argv[2][0]</code> = <b>d</b>; <code>**argv</code> = <code>argv[0][0]</code> = <b>'.'</b> (de "./prog"); <code>sizeof(argv)</code> = 8 porque argv é um <code>char**</code> (um ponteiro), não o vetor.</p>
<p><b>(b)</b></p>${C(R`
argv (char**) ──► +---------+
           | argv[0] |──► "./prog\0"
                  | argv[1] |──► "abc\0"
                  | argv[2] |──► "de\0"
                  | argv[3] |  = NULL
                  +---------+
`)}
<p><b>(c)</b> No <b>topo da pilha</b> do processo. No <code>execve</code>, o kernel copia as strings dos argumentos e do ambiente para o topo da nova pilha, monta o vetor de ponteiros <code>argv</code> (e <code>envp</code>) e o código de inicialização (<code>_start</code> → <code>__libc_start_main</code>) passa <code>argc</code> e <code>argv</code> para main. (No teste: <code>argv</code> = 0x7ffd…848 e <code>argv[0]</code> = 0x7ffd…f5f, ambos na faixa da pilha, acima de ${K('&argc')}.)</p>
<p><b>(d)</b> O padrão C garante <code>argv[argc] == NULL</code>: o vetor tem uma sentinela; <code>p++</code> avança 8 bytes (um <code>char*</code>) por iteração até encontrar o NULL.</p>`,
    k: ['saída correta incluindo b d . e sizeof 8', 'desenho com argv → vetor de char* → strings, sentinela NULL', 'strings no topo da pilha, montadas pelo kernel no exec', 'explica p++ em char** (8 bytes) e argv[argc] == NULL'] });

  /* 5 ─ matriz dinâmica */
  Q.push({ f: true, t: 'Alocação dinâmica',
    q: R`${C(R`
int **cria(int lin, int col) {
    int **m =
        malloc(lin * sizeof(int *));
    for (int i = 0; i < lin; i++)
        m[i] = malloc(col * sizeof(int));
    return m;
}
void libera(int **m, int lin) {
    free(m);
    for (int i = 0; i < lin; i++)
        free(m[i]);
}`)}<p>(a) Para <code>cria(3, 4)</code>, quantas chamadas a malloc são feitas e quantos bytes são pedidos ao todo? Desenhe a estrutura. (b) Qual é o erro em <code>libera</code> e qual a versão correta? (c) Quanto valem <code>sizeof(m)</code> e <code>sizeof(m[0])</code> em main, se <code>int **m = cria(3,4);</code>? (d) Mostre como alocar a mesma matriz com um único malloc e compare.</p>`,
    r: R`<p><b>(a)</b> 1 + 3 = <b>4 mallocs</b>: 3 × 8 = 24 bytes para o vetor de ponteiros + 3 × (4 × 4) = 48 bytes de linhas = <b>72 bytes</b> pedidos (fora os cabeçalhos do alocador).</p>${C(R`
STACK          HEAP
m ──────► +------+
          | m[0] |──► [ 0][ 1][ 2][ 3]
          |      |    (16 bytes)
          | m[1] |──► [10][11][12][13]
          |      |    (em outro lugar)
          | m[2] |──► [20][21][22][23]
          +------+  (24 bytes)
`)}
<p><code>m[2][3]</code> ≡ <code>*(*(m+2)+3)</code>: primeiro lê o ponteiro <code>m[2]</code>, depois o int — dois acessos à memória.</p>
<p><b>(b)</b> <code>free(m)</code> vem primeiro; depois o laço lê <code>m[i]</code> de um bloco já liberado → <b>use-after-free</b> (UB), e se não falhar as linhas podem vazar. Ordem correta: primeiro cada linha, depois o vetor de ponteiros:</p>${C(R`
void libera(int **m, int lin) {
    for (int i = 0; i < lin; i++)
        free(m[i]);
    free(m);
}`)}
<p><b>(c)</b> Ambos <b>8</b>: <code>m</code> é <code>int**</code> e <code>m[0]</code> é <code>int*</code>; sizeof não sabe nada sobre o tamanho dos blocos.</p>
<p><b>(d)</b></p>${C(R`
int (*c)[4] = malloc(3 * sizeof *c);   /* sizeof *c = 16 → 48 bytes contíguos */
c[2][3] = 99;                           /* endereço = c + (2*4 + 3)*4          */
free(c);                                /* um único free                       */
`)}
<p>Vantagens da contígua: 1 malloc/1 free, sem vetor de ponteiros, elementos contíguos (melhor para cache), cálculo de endereço em vez de dupla indireção. Desvantagem: o número de colunas precisa ser conhecido no tipo (ou usa-se <code>int *c = malloc(L*C*sizeof(int))</code> com <code>c[i*C + j]</code>).</p>`,
    k: ['4 mallocs / 72 bytes com desenho', 'aponta use-after-free e corrige a ordem (linhas antes do vetor)', 'sizeof(m) = sizeof(m[0]) = 8', 'versão contígua correta e comparação'] });

  /* 6 ─ realloc */
  Q.push({ f: true, t: 'Alocação dinâmica',
    q: R`${C(R`
int *v = malloc(4 * sizeof(int));
for (int i = 0; i < 4; i++) v[i] = i;
int *terceiro = &v[2];
v = realloc(v, 1000 * sizeof(int));
*terceiro = 7;
printf("%d %d\n", v[2], v[500]);
`)}<p>Aponte <b>três</b> problemas deste trecho e reescreva-o corretamente.</p>`,
    r: R`<ol>
<li><b>Perda do bloco se realloc falhar:</b> em caso de falha realloc retorna NULL mas <b>não libera</b> o bloco original. Como o resultado foi atribuído direto a <code>v</code>, o endereço antigo se perde → vazamento, e o código ainda usaria <code>v == NULL</code>.</li>
<li><b>Ponteiro pendente:</b> realloc pode <b>mover</b> o bloco (copia o conteúdo para outro lugar e libera o antigo). <code>terceiro</code> continua apontando para o bloco velho → <code>*terceiro = 7</code> é <b>use-after-free</b> (UB). No teste real, crescer de 16 para 4000 bytes <b>moveu</b> o bloco (<i>moveu? sim</i>), enquanto encolher não moveu — mas nenhum dos dois é garantido.</li>
<li><b>Leitura de valor indeterminado:</b> os elementos novos (índices 4…999) não são inicializados; <code>v[500]</code> é lixo.</li>
</ol>
${C(R`
int *v = malloc(4 * sizeof *v);
if (!v) return 1;
for (int i = 0; i < 4; i++) v[i] = i;

int *tmp = realloc(v, 1000 * sizeof *v);
if (!tmp) { free(v); return 1; }     /* o bloco antigo ainda é válido */
v = tmp;
for (int i = 4; i < 1000; i++) v[i] = 0;
int *terceiro = &v[2];               /* obter ponteiros internos DEPOIS do realloc */
*terceiro = 7;
printf("%d %d\n", v[2], v[500]);     /* 7 0 */
free(v);
`)}
<p>Regra: depois de <code>realloc</code>, qualquer ponteiro para dentro do bloco antigo deve ser considerado inválido; guarde <b>índices</b> em vez de ponteiros se precisar.</p>`,
    k: ['usa ponteiro temporário para não perder o bloco se realloc retornar NULL', 'percebe que o bloco pode mover e terceiro vira dangling (UB)', 'novos elementos não inicializados', 'código corrigido com free'] });

  /* 7 ─ const */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
int a = 1, b = 2;
const int *p1 = &a;
int const *p2 = &a;
int *const p3 = &a;
const int *const p4 = &a;
p1 = &b;      /* L1 */
*p1 = 5;      /* L2 */
*p2 = 5;      /* L3 */
p3 = &b;      /* L4 */
*p3 = 5;      /* L5 */
p4 = &b;      /* L6 */
*p4 = 5;      /* L7 */
const int c = 3;
int *p5 = &c; /* L8 */
`)}<p>Para cada linha L1–L8 diga se compila e por quê. Explique a regra de leitura.</p>`,
    r: R`<p><b>Regra:</b> leia da direita para a esquerda; o <code>const</code> qualifica o que está à sua esquerda (ou à direita, se estiver no início). <code>const int *p</code> = "p é ponteiro para int constante" (protege o <b>apontado</b>); <code>int *const p</code> = "p é ponteiro constante para int" (protege o <b>ponteiro</b>).</p>
<table><tr><th>Linha</th><th>Compila?</th><th>Motivo</th></tr>
<tr><td>L1 <code>p1 = &amp;b</code></td><td>Sim</td><td>p1 em si não é const</td></tr>
<tr><td>L2 <code>*p1 = 5</code></td><td>Não</td><td>apontado é const — <i>assignment of read-only location '*p1'</i></td></tr>
<tr><td>L3 <code>*p2 = 5</code></td><td>Não</td><td><code>int const *</code> ≡ <code>const int *</code></td></tr>
<tr><td>L4 <code>p3 = &amp;b</code></td><td>Não</td><td>ponteiro constante — <i>assignment of read-only variable 'p3'</i></td></tr>
<tr><td>L5 <code>*p3 = 5</code></td><td>Sim</td><td>o int apontado não é const: a vira 5</td></tr>
<tr><td>L6 <code>p4 = &amp;b</code></td><td>Não</td><td>ponteiro const</td></tr>
<tr><td>L7 <code>*p4 = 5</code></td><td>Não</td><td>apontado const</td></tr>
<tr><td>L8 <code>int *p5 = &amp;c</code></td><td>Sim, com <b>aviso</b></td><td><i>initialization discards 'const' qualifier</i>; escrever depois em <code>*p5</code> seria comportamento indefinido</td></tr></table>
<p>(Mensagens obtidas compilando com gcc 12.) Note que <code>const</code> é verificação do <b>compilador</b>: <code>a</code> continua sendo uma variável comum gravável; só o acesso <b>através</b> de p1/p2/p4 é proibido.</p>`,
    k: ['L1 e L5 compilam; L2, L3, L4, L6, L7 não', 'L8 compila com aviso e escrita seria UB', 'explica regra de leitura direita→esquerda / o que cada const protege'] });

  /* 8 ─ múltiplos arquivos */
  Q.push({ f: true, t: 'Segmentos',
    q: R`${C(R`
/* contador.c */
int total = 0;
static int passos;
static void log_passo(void) { passos++; }
void incrementa(int n) {
    total += n; log_passo();
}
int le_passos(void) { return passos; }

/* main.c */
#include <stdio.h>
extern int total;
void incrementa(int n);
int le_passos(void);
int main(void) {
    incrementa(5); incrementa(2);
    printf("total=%d passos=%d\n",
           total, le_passos());
}
`)}<p>(a) Compilando com <code>gcc -c contador.c main.c</code>, qual a saída de <code>nm</code> para cada .o? (b) Qual a saída do programa ligado? (c) Em que segmento ficam <code>total</code> e <code>passos</code>? (d) Se um terceiro arquivo fizer <code>extern int passos;</code> e usar <code>passos</code>, o que acontece e em que etapa?</p>`,
    r: R`<p><b>(a)</b> (saída real)</p>${C(R`
$ nm contador.o
0000000000000016 T incrementa
000000000000003a T le_passos
0000000000000000 t log_passo
0000000000000004 b passos
0000000000000000 B total

$ nm main.o
                 U incrementa
                 U le_passos
0000000000000000 T main
                 U printf
                 U total
`)}
<ul><li><code>total</code>: <b>B</b> — global (maiúscula), inicializada com 0 → BSS.</li>
<li><code>passos</code>: <b>b</b> — static global: BSS, ligação interna (minúscula: o linker não exporta).</li>
<li><code>log_passo</code>: <b>t</b> — função static. <code>incrementa</code>, <code>le_passos</code>, <code>main</code>: <b>T</b>.</li>
<li>Em main.o, <code>total</code>, <code>incrementa</code>, <code>le_passos</code> e <code>printf</code> são <b>U</b> (usados mas não definidos aqui); <code>extern int total;</code> é só uma <b>declaração</b>, não reserva memória.</li></ul>
<p><b>(b)</b> <code>total=7 passos=2</code>.</p>
<p><b>(c)</b> Ambas na <b>BSS</b> (duração estática, valor inicial zero). Existe uma única cópia de <code>total</code>, compartilhada pelos dois arquivos.</p>
<p><b>(d)</b> Compila (o compilador aceita a declaração extern), mas falha na <b>ligação</b>: <code>undefined reference to 'passos'</code> / <i>ld returned 1 exit status</i>. O símbolo <code>passos</code> é local a contador.o (static), invisível ao linker para outros arquivos. Esse é o uso de <code>static</code> global: encapsular dados de um módulo.</p>`,
    k: ['nm correto: T/t, B/b e U com maiúscula=global e minúscula=local', 'extern declara sem definir; U resolvido pelo linker', 'total e passos na BSS', 'erro de ligação undefined reference para static de outro arquivo'] });

  /* 9 ─ prever relações de endereços */
  Q.push({ f: true, t: 'Segmentos',
    q: R`${C(R`
int g_init = 1;
int g_zero;
const int g_const = 5;
void nivel(int prof) {
    int local;
    printf("%p\n", (void*)&local);
    if (prof < 2) nivel(prof + 1);
}
int main(void) {
    int local = 0;
    char *lit = "texto";
    int *h1 = malloc(16);
    int *h2 = malloc(16);
    printf("%p %p %p %p\n",
           (void*)main, (void*)&g_const,
           (void*)lit, (void*)&g_init);
    printf("%p %p %p %p\n",
           (void*)&g_zero, (void*)h1,
           (void*)h2, (void*)&local);
    nivel(0);
}
`)}<p>Sem executar, ordene os endereços impressos do menor para o maior e diga quais relações são garantidas e quais apenas típicas. Os valores serão os mesmos numa segunda execução?</p>`,
    r: R`<p><b>Ordem típica no Linux x86-64</b> (execução real abaixo):</p>
<p><code>main</code> (TEXT) &lt; <code>&amp;g_const</code> ≈ <code>lit</code> (RODATA) &lt; <code>&amp;g_init</code> (DATA) &lt; <code>&amp;g_zero</code> (BSS) &lt; <code>h1</code> &lt; <code>h2</code> (HEAP) ≪ locais de <code>nivel</code> &lt; <code>&amp;local</code> de main (STACK).</p>${C(R`
main    0x5975fb1d81c4   TEXT
g_const 0x5975fb1d9008   RODATA
"texto" 0x5975fb1d9047   RODATA
g_init  0x5975fb1db020   DATA
g_zero  0x5975fb1db02c   BSS
h1      0x597631df52a0   HEAP
h2      0x597631df52c0   HEAP
        (32 bytes depois de h1)
&local  0x7ffe0dd2ca94   STACK (main)
nivel 0 0x7ffe0dd2ca6c   cada nível
        MAIS BAIXO que o anterior
nivel 1 0x7ffe0dd2ca3c
nivel 2 0x7ffe0dd2ca0c
`)}
<ul>
<li><b>Determinado pelo layout do executável</b> (ligador): TEXT &lt; RODATA &lt; DATA &lt; BSS — os quatro ficam juntos, perto do endereço base do executável.</li>
<li><b>Típico, não garantido pela linguagem:</b> heap acima da BSS (brk começa após o fim da BSS, com deslocamento aleatório), h2 &gt; h1 (depende do alocador), pilha nos endereços mais altos (0x7ff…), e cada chamada aninhada com locais em endereços <b>menores</b> (a pilha cresce para baixo).</li>
<li>O padrão C <b>não</b> define comparação de ponteiros de objetos distintos; isto é conhecimento do SO/ABI.</li>
<li><b>Não</b> se repetem: com ASLR o kernel sorteia as bases a cada execução (rodando de novo, main saiu em 0x62298d3321c4). A ordem e as distâncias <b>dentro</b> do executável (ex.: main − g_init) se mantêm.</li></ul>`,
    k: ['ordem TEXT < RODATA < DATA < BSS < HEAP < STACK', 'pilha cresce para baixo: nível mais profundo tem endereço menor', 'distingue garantido pelo layout de típico/dependente do alocador', 'ASLR: valores mudam entre execuções, relações não'] });

  /* 10 ─ frames aninhados */
  Q.push({ f: true, t: 'Segmentos',
    q: R`${C(R`
int soma(int x, int y) {
    int r = x + y; return r;
}
int media(int a, int b) {
    int s = soma(a, b); return s / 2;
}
int main(void) {
    int n1 = 8, n2 = 4;
    int m = media(n1, n2);
    printf("%d\n", m);
}
`)}<p>Desenhe a pilha no instante em que <code>soma</code> executa <code>return r;</code>, indicando o conteúdo de cada frame (variáveis, valores, endereço de retorno). Explique como os parâmetros chegam às funções no x86-64 e no RISC-V, e o que acontece com os frames ao final.</p>`,
    r: R`${C(R`
endereços ALTOS
+--------------------------------+
| frame de main                  |
|  n1 = 8  n2 = 4  m = ? (lixo)  |
+--------------------------------+
| end. de retorno → main         |
| frame de media                 |
|  fp salvo (rbp de main)        |
|  a = 8  b = 4  s = ? (ainda não)|
+--------------------------------+
| end. de retorno → media        |
| frame de soma      <── topo    |
|  fp salvo (rbp de media)       |
|  x = 8  y = 4  r = 12          |
+--------------------------------+
  <── rsp (x86-64) / sp (RISC-V)
endereços BAIXOS
`)}
<ul>
<li>Cada chamada empilha um frame <b>abaixo</b> do anterior. Execução real (gcc -O0): <code>&amp;x</code> de soma = 0x…3bc &lt; <code>&amp;a</code> de media = 0x…3ec &lt; <code>&amp;n1</code> de main = 0x…418.</li>
<li><b>Parâmetros:</b> no x86-64 (System V) os 6 primeiros inteiros/ponteiros vão em <code>rdi, rsi, rdx, rcx, r8, r9</code>; retorno em <code>rax</code>. No RISC-V vão em <code>a0–a7</code>, retorno em <code>a0</code>. Sem otimização o compilador copia os parâmetros para o frame (por isso eles têm endereço); com <code>-O2</code> podem ficar só em registradores.</li>
<li><b>Endereço de retorno:</b> no x86-64 <code>call</code> empilha; no RISC-V <code>jal ra, soma</code> guarda em <code>ra</code> e, como <code>media</code> chama outra função, ela precisa salvar seu próprio <code>ra</code> na pilha no prólogo e restaurar no epílogo.</li>
<li><b>Ao final:</b> <code>soma</code> retorna 12 (em rax/a0), seu frame é descartado apenas movendo o sp (os bytes continuam lá, mas inválidos); media calcula 12/2 = 6 e retorna; main imprime <b>6</b>.</li></ul>`,
    k: ['três frames empilhados main > media > soma com valores corretos (r = 12)', 'endereço de retorno e fp salvo em cada frame', 'parâmetros em registradores (rdi.../a0..a7) e cópia no frame em -O0', 'desempilhamento ao retornar e resultado 6'] });

  /* 11 ─ recursão e stack overflow */
  Q.push({ f: true, t: 'Segmentos',
    q: R`${C(R`
int prof = 0;
void rec(void) {
    char buf[1024];
    buf[0] = (char)prof;
    prof++;
    rec();
}
int main(void) { rec(); }
`)}<p>Compilado com <code>gcc -O0</code>. (a) O que acontece ao executar (Linux, <code>ulimit -s</code> = 8192)? Estime quantas chamadas ocorrem antes do erro. (b) Por que o erro é um Segmentation fault? (c) Em que segmentos estão <code>prof</code> e <code>buf</code>? (d) Cite duas formas de corrigir.</p>`,
    r: R`<p><b>(a)</b> Recursão sem caso base: cada chamada empilha um frame com pelo menos 1024 bytes de <code>buf</code> + endereço de retorno + fp salvo (≈ 1040 bytes, alinhado). Pilha de 8 MiB = 8 388 608 bytes → cerca de 8 388 608 / ~1050 ≈ <b>8000 chamadas</b>. Execução real: o contador passou de 8000 e o processo terminou com <i>Segmentation fault</i> (morto por SIGSEGV; shell mostra 139).</p>
<p><b>(b)</b> A pilha tem um tamanho máximo e, abaixo dela, uma <b>página de guarda</b> sem permissão. Quando o novo frame cruza esse limite, a MMU gera falha de página; o kernel não pode crescer mais a pilha (limite <code>RLIMIT_STACK</code>) e envia <b>SIGSEGV</b>. É o <b>stack overflow</b>.</p>
<p><b>(c)</b> <code>prof</code>: global sem valor inicial (= 0) → <b>BSS</b>, existe uma só cópia. <code>buf</code>: local automático → <b>STACK</b>, há uma cópia <b>por chamada ativa</b> (8000 cópias simultâneas no momento da falha).</p>
<p><b>(d)</b> Colocar um <b>caso base</b> (condição de parada); reescrever de forma <b>iterativa</b>; mover o buffer grande para o <b>heap</b> (malloc) ou torná-lo <code>static</code> se não precisa de uma cópia por chamada; em último caso, aumentar o limite (<code>ulimit -s</code>). Obs.: por isso o enunciado fixa <code>-O0</code>: com <code>-O2</code> o GCC remove o buffer morto e transforma a chamada final em laço (<code>.L2: jmp .L2</code>, testado) — o programa fica preso num laço infinito, sem segfault.</p>`,
    k: ['estimativa ≈ 8 MiB / ~1 KiB por frame ≈ 8000', 'explica guard page/limite → SIGSEGV (stack overflow)', 'prof na BSS (uma cópia) e buf na pilha (uma por chamada)', 'duas correções válidas'] });

  /* 12 ─ buffer overflow com strcpy */
  Q.push({ f: true, t: 'Strings',
    q: R`${C(R`
void copia(const char *entrada) {
    char nome[8];
    strcpy(nome, entrada);
    printf("nome = %s\n", nome);
}
int main(int argc, char **argv) {
    copia(argv[1]);
    puts("voltou ao main");
}
`)}<p>(a) Descreva a execução com <code>./bo Ana</code> e com <code>./bo AAAA…A</code> (40 letras). (b) O que é sobrescrito na pilha no segundo caso? (c) O que muda compilando com <code>-fstack-protector-strong</code>? (d) Corrija a função. (e) <code>./bo ABCDEFGH</code> (8 letras) é seguro?</p>`,
    r: R`<p><b>(a)</b> Com "Ana" (4 bytes com '\0') cabe: imprime <code>nome = Ana</code> e <code>voltou ao main</code>. Com 40 letras, <code>strcpy</code> não conhece o tamanho do destino e escreve 41 bytes a partir de <code>nome</code> → <b>buffer overflow</b>, comportamento indefinido. Execução real (gcc Debian, sem protetor): <i>Segmentation fault</i>, sem "voltou ao main".</p>
<p><b>(b)</b> A pilha cresce para baixo, mas o vetor é escrito para cima (endereços crescentes) — na direção do que foi empilhado <b>antes</b>:</p>${C(R`
endereços altos
| ...frame de main...                |
| end. de retorno (→ main) 8 B |
|   <- sobrescrito por "AAAAAAAA" |
|      (0x4141414141414141)        |
| rbp salvo  8 B  <- sobrescrito   |
| padding/locais  <- sobrescrito   |
| nome[0..7] 8 B <- início da cópia|
endereços baixos
`)}
<p>No <code>ret</code>, a CPU desempilha um "endereço de retorno" que agora é 0x4141… (não mapeado/não canônico) → falha → SIGSEGV. Um atacante que escolha os bytes pode redirecionar a execução (ataque clássico de <i>stack smashing</i>).</p>
<p><b>(c)</b> O compilador coloca um <b>canário</b> (valor aleatório) entre as locais e o endereço de retorno e o confere antes do <code>ret</code>. Teste real: <i>*** stack smashing detected ***: terminated</i>, processo abortado (SIGABRT, shell mostra 134) — falha detectada, mas o programa ainda é incorreto.</p>
<p><b>(d)</b></p>${C(R`
void copia(const char *entrada) {
    char nome[8];
    snprintf(nome, sizeof nome,
             "%s", entrada);   /* trunca e sempre põe '\0' */
    /* ou: strncpy(nome, entrada, sizeof nome - 1); nome[sizeof nome - 1] = '\0'; */
    printf("nome = %s\n", nome);
}`)}
<p><b>(e)</b> <b>Não</b>: 8 letras + '\0' = 9 bytes num vetor de 8 → overflow de 1 byte (off-by-one), também UB. Teste real (gcc 12, -O0): <b>Segmentation fault</b> — o '\0' extra zera o byte menos significativo do rbp salvo de main, e main cai ao usar o frame corrompido. Um único byte basta.</p>`,
    k: ['identifica overflow porque strcpy não checa tamanho; UB', 'desenha/explica sobrescrita de fp salvo e endereço de retorno → segfault no ret', 'explica canário e stack smashing detected', 'correção com snprintf/strncpy e conta o \\0 no caso de 8 letras'] });

  /* 13 ─ diferença/comparação de ponteiros */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
int w[6] = {0};
int *p = &w[1], *q = &w[4];
double dd[4];
double *dp = dd + 3;
char *c1 = (char *)p, *c2 = (char *)q;
`)}<p>Calcule e justifique: (a) <code>q - p</code>; (b) <code>c2 - c1</code>; (c) <code>p &lt; q</code>; (d) <code>dp - dd</code> e a distância em bytes; (e) <code>q - dp</code>; (f) <code>p + q</code>; (g) <code>*(p + 3) == w[4]</code>; (h) o tipo do resultado das subtrações e como imprimi-lo.</p>`,
    r: R`<table><tr><th>Item</th><th>Resultado</th><th>Justificativa</th></tr>
<tr><td>(a) <code>q - p</code></td><td><b>3</b></td><td>(endereço q − endereço p) / sizeof(int) = 12 / 4</td></tr>
<tr><td>(b) <code>c2 - c1</code></td><td><b>12</b></td><td>como <code>char*</code>, a unidade é 1 byte</td></tr>
<tr><td>(c) <code>p &lt; q</code></td><td><b>1</b></td><td>mesmo vetor, w[1] vem antes de w[4]</td></tr>
<tr><td>(d) <code>dp - dd</code></td><td><b>3</b> elementos = <b>24 bytes</b></td><td>sizeof(double) = 8</td></tr>
<tr><td>(e) <code>q - dp</code></td><td><b>erro de compilação</b></td><td>subtração exige ponteiros de tipos compatíveis (int* × double*); mesmo com cast, objetos diferentes → indefinido</td></tr>
<tr><td>(f) <code>p + q</code></td><td><b>erro de compilação</b></td><td>soma de dois ponteiros não tem significado</td></tr>
<tr><td>(g)</td><td><b>verdadeiro (1)</b></td><td><code>p + 3</code> = ${K('&w[1+3]')} = ${K('&w[4]')}</td></tr>
<tr><td>(h)</td><td><code>ptrdiff_t</code> (inteiro com sinal, 8 bytes)</td><td>imprimir com <code>%td</code></td></tr></table>
<p>Valores conferidos em execução: <code>q-p=3 p&lt;q=1 (char*)q-(char*)p=12 dp-dd=3 bytes=24</code>. Regras: subtração e comparação relacional só são definidas para ponteiros no <b>mesmo vetor</b> (ou uma posição após o fim); <code>==</code>/<code>!=</code> podem comparar quaisquer ponteiros do mesmo tipo (ou com NULL).</p>`,
    k: ['q - p = 3 (elementos) e 12 bytes via char*', 'dp - dd = 3 / 24 bytes', 'q - dp e p + q não compilam', 'resultado ptrdiff_t / %td e restrição de mesmo vetor'] });

  /* 14 ─ void* e qsort */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`<p>O protótipo de <code>qsort</code> é <code>void qsort(void *base, size_t n, size_t tam, int (*cmp)(const void *, const void *));</code></p>
<p>(a) Por que <code>qsort</code> usa <code>void *</code> e precisa de <code>tam</code>? (b) Escreva <code>cmp_int</code> para ordenar <code>int v[] = {42, -7, 15, 0, 8};</code> em ordem crescente e mostre a chamada e o resultado. (c) Escreva <code>cmp_str</code> para ordenar <code>char *n[] = {"Caio", "Ana", "Bruno"};</code> — atenção ao que <code>qsort</code> passa. (d) Por que <code>return x - y;</code> é arriscado?</p>`,
    r: R`<p><b>(a)</b> <code>qsort</code> é genérico: não sabe o tipo dos elementos. <code>void *</code> aceita o endereço de qualquer vetor; como não se pode fazer aritmética em <code>void*</code>, internamente ele trata a base como bytes e calcula o i-ésimo elemento como <code>(char*)base + i*tam</code>. Quem sabe interpretar os bytes é a função de comparação (ponteiro para função = <i>callback</i>), que recebe <b>endereços de dois elementos</b>.</p>
<p><b>(b)</b></p>${C(R`
int cmp_int(const void *a,
            const void *b) {
    int x = *(const int *)a;      /* converte void* para int* e desreferencia */
    int y = *(const int *)b;
    return (x > y) - (x < y);     /* -1, 0 ou 1 */
}
qsort(v, 5, sizeof v[0], cmp_int);   /* v = -7 0 8 15 42 */
`)}
<p><b>(c)</b> Os elementos de <code>n</code> são <code>char*</code>; logo qsort passa <b>ponteiros para <code>char*</code></b> (<code>char **</code>), não as strings:</p>${C(R`
int cmp_str(const void *a,
            const void *b) {
    return strcmp(*(char *const *)a,
                  *(char *const *)b);
}
qsort(n, 3, sizeof n[0], cmp_str);   /* Ana Bruno Caio  (sizeof n[0] = 8) */
`)}
<p>Erro comum: <code>strcmp((const char*)a, (const char*)b)</code> compara os <b>bytes dos ponteiros</b> como se fossem texto. Note que qsort troca os <b>ponteiros</b> dentro de n; os literais em RODATA não se movem.</p>
<p><b>(d)</b> <code>x - y</code> pode estourar o int (ex.: x = 2 000 000 000, y = −2 000 000 000) — overflow de inteiro com sinal é UB e o sinal do resultado pode sair errado. <code>(x &gt; y) - (x &lt; y)</code> nunca estoura. (Resultados de (b) e (c) conferidos em execução.)</p>`,
    k: ['explica void* genérico + tam para calcular endereços', 'cmp_int correto com cast e desreferência', 'cmp_str com char *const * (ponteiro para elemento)', 'overflow de x - y'] });

  /* 15 ─ tabela de ponteiros para função */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
int soma(int a, int b) { return a + b; }
int sub (int a, int b) { return a - b; }
int mul (int a, int b) { return a * b; }

int main(void) {
    int (*ops[3])(int, int) =
        {soma, sub, mul};
    char sim[] = "+-*";
    for (int i = 0; i < 3; i++)
        printf("7%c3=%d ", sim[i],
               ops[i](7, 3));
    printf("\n%zu %zu\n",
           sizeof ops, sizeof ops[0]);
}
`)}<p>(a) Qual a saída? (b) Explique a declaração de <code>ops</code> e reescreva-a com <code>typedef</code>. (c) Onde ficam <code>ops</code>, <code>sim</code>, o literal <code>"+-*"</code> e o código de <code>soma</code>? (d) Qual a diferença entre <code>int *f(int, int)</code> e <code>int (*f)(int, int)</code>?</p>`,
    r: R`<p><b>(a)</b> (execução real)</p>${C(R`
7+3=10 7-3=4 7*3=21
24 8
`)}
<p><b>(b)</b> Lendo de dentro para fora: <code>ops</code> é um vetor de 3 (<code>ops[3]</code>) ponteiros (<code>*</code>) para funções que recebem <code>(int, int)</code> e retornam <code>int</code>. Cada ponteiro tem 8 bytes → 24.</p>${C(R`
typedef int (*BinOp)(int, int);
BinOp ops[3] = {soma, sub, mul};
`)}
<p><b>(c)</b> <code>ops</code>: vetor local → <b>STACK</b> (24 bytes com os endereços das funções). <code>sim</code>: vetor local de 4 bytes → <b>STACK</b> (cópia de "+-*"). O literal <code>"+-*"</code> usado para inicializar o vetor não precisa existir separado (os bytes são copiados; o compilador pode gerá-los como constantes imediatas). O código de <code>soma</code>, <code>sub</code>, <code>mul</code>: <b>TEXT</b>. Os literais de formato do printf: RODATA.</p>
<p><b>(d)</b> <code>int *f(int,int)</code> declara uma <b>função</b> que retorna <code>int*</code> (o <code>()</code> liga antes do <code>*</code>). <code>int (*f)(int,int)</code> declara uma <b>variável ponteiro</b> para função. Chamada: <code>f(7,3)</code> ou <code>(*f)(7,3)</code>, equivalentes. Uso típico: tabelas de despacho (menus, interpretadores) em vez de <code>switch</code>, e callbacks.</p>`,
    k: ['saída correta incluindo 24 e 8', 'leitura da declaração e typedef', 'ops/sim na pilha, funções no TEXT', 'diferença entre função que retorna ponteiro e ponteiro para função'] });

  /* 16 ─ armadilhas de sizeof */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
struct S1 {
    char a; int b; char c; double d;
};
struct S2 {
    double d; int b; char a; char c;
};
typedef struct {
    int id; char tipo; double preco;
} Produto;

void g(int m[][4]) {
    printf("%zu %zu\n",
           sizeof(m), sizeof(*m));
}

int main(void) {
    char *s = "prova";
    char t[] = "prova";
    char u[20] = "prova";
    int m[3][4];
    printf("%zu %zu %zu\n",
           sizeof(struct S1),
           sizeof(struct S2),
           sizeof(Produto));
    printf("%zu %zu %zu %zu\n",
           sizeof s, sizeof t,
           sizeof u, strlen(u));
    printf("%zu %zu\n",
           sizeof m, sizeof m[0]);
    g(m);
}
`)}<p>Escreva a saída (x86-64) justificando cada número.</p>`,
    r: R`${C(R`
24 16 16
8 6 20 5
48 16
8 16
`)}
<p><b>Structs (padding):</b> cada campo fica em offset múltiplo do seu alinhamento; o tamanho total é múltiplo do maior alinhamento (8).</p>
<ul>
<li><b>S1</b>: a@0, 3 de padding, b@4–7, c@8, 7 de padding, d@16–23 → <b>24</b>.</li>
<li><b>S2</b>: d@0–7, b@8–11, a@12, c@13, 2 de padding final → <b>16</b>. Mesmos campos, ordem do maior para o menor economiza 8 bytes.</li>
<li><b>Produto</b>: id@0, tipo@4, 3 de padding, preco@8 → <b>16</b>.</li></ul>
<p><b>Strings:</b> <code>sizeof s</code> = 8 (ponteiro); <code>sizeof t</code> = 6 ("prova" + '\0'); <code>sizeof u</code> = 20 (tamanho declarado); <code>strlen(u)</code> = 5 (conta até o '\0').</p>
<p><b>Matriz:</b> <code>sizeof m</code> = 3×4×4 = 48; <code>sizeof m[0]</code> = uma linha = 16.</p>
<p><b>Na função:</b> <code>int m[][4]</code> como parâmetro é <code>int (*m)[4]</code>: <code>sizeof(m)</code> = <b>8</b> (ponteiro; o GCC avisa <i>'sizeof' on array function parameter</i>) e <code>sizeof(*m)</code> = <b>16</b> (uma linha). Todos os valores conferidos em execução.</p>`,
    k: ['24/16/16 com explicação de padding e alinhamento', '8 / 6 / 20 / 5 para s, t, u e strlen', '48 e 16 para a matriz', 'parâmetro decai: 8 e 16 em g'] });

  /* 17 ─ literais compartilhados */
  Q.push({ f: true, t: 'Strings',
    q: R`${C(R`
char *a = "oi";
char *b = "oi";
char  c[] = "oi";
printf("%d %d %d\n", a == b, a == c,
       strcmp(a, c) == 0);
c[0] = 'O';
a[0] = 'O';
printf("%s %s\n", b, c);
`)}<p>(a) O que imprime o primeiro printf? O resultado de <code>a == b</code> é garantido? (b) O que acontece em <code>c[0] = 'O'</code> e em <code>a[0] = 'O'</code>? (c) Por que é perigoso, mesmo em sistemas onde a escrita "funcionasse", modificar <code>a[0]</code>? (d) Como declarar <code>a</code> para o compilador detectar o erro?</p>`,
    r: R`<p><b>(a)</b> Execução real (gcc): <code>1 0 1</code>.</p>
<ul><li><code>a == b</code> → 1: o GCC <b>funde literais idênticos</b> em uma única cópia em RODATA, então a e b guardam o mesmo endereço. Isso <b>não é garantido</b> pelo padrão (é permitido, não obrigatório) — não dependa disso.</li>
<li><code>a == c</code> → 0: <code>c</code> é um vetor próprio (cópia na pilha/DATA), endereço diferente.</li>
<li><code>strcmp(a, c) == 0</code> → 1: o <b>conteúdo</b> é igual. Comparar strings se faz com <code>strcmp</code>, não com <code>==</code> (que compara endereços).</li></ul>
<p><b>(b)</b> <code>c[0] = 'O'</code>: correto, c é gravável → "Oi". <code>a[0] = 'O'</code>: modificar literal é <b>comportamento indefinido</b>; no Linux o literal está em RODATA (página só-leitura) → <b>Segmentation fault</b> (testado, shell mostra 139) e o segundo printf nunca roda.</p>
<p><b>(c)</b> Como o literal pode ser compartilhado, alterar "via a" mudaria também o texto visto por <code>b</code> e por qualquer outro uso de "oi" no programa — efeito à distância.</p>
<p><b>(d)</b> <code>const char *a = "oi";</code> — aí <code>a[0] = 'O'</code> vira <b>erro de compilação</b> (<i>assignment of read-only location</i>).</p>`,
    k: ['1 0 1 com explicação de endereço vs conteúdo', 'a == b depende de fusão de literais (não garantido)', 'c[0] ok; a[0] UB/segfault por RODATA', 'const char * para detectar em compilação'] });

  /* 18 ─ static buf e reentrância */
  Q.push({ f: true, t: 'Segmentos',
    q: R`${C(R`
char *formata(int x) {
    static char buf[32];
    static const int base = 10;
    const int k = 2;
    if (x > base * k) x = 0;
    sprintf(buf, "<%d>", x);
    return buf;
}
int main(void) {
    char *a = formata(1);
    char *b = formata(2);
    printf("%s %s %d\n", a, b, a == b);
    printf("%s %s\n",
           formata(3), formata(4));
}
`)}<p>(a) Em que segmento estão <code>buf</code>, <code>base</code>, <code>k</code>, <code>"&lt;%d&gt;"</code>, <code>a</code>? (b) Retornar <code>buf</code> é válido? (c) Qual a saída? Explique. (d) Qual problema de projeto aparece e como resolver?</p>`,
    r: R`<p><b>(a)</b></p><table><tr><th>Item</th><th>Segmento</th><th>Motivo</th></tr>
<tr><td><code>buf</code></td><td>BSS (<code>b buf.0</code> no nm)</td><td>static local sem inicializador: duração estática, zerada</td></tr>
<tr><td><code>base</code></td><td>RODATA (<code>r base.1</code>, sem otimização)</td><td>static const; com <code>-O1</code> ela vira imediato e nem aparece no nm (testado)</td></tr>
<tr><td><code>k</code></td><td>STACK</td><td><code>const</code> local continua automático (pode virar imediato no código)</td></tr>
<tr><td><code>"&lt;%d&gt;"</code></td><td>RODATA</td><td>literal</td></tr>
<tr><td><code>a</code>, <code>b</code></td><td>STACK</td><td>ponteiros locais de main</td></tr></table>
<p><b>(b)</b> Sim: <code>buf</code> tem duração estática, existe durante todo o programa, então o ponteiro não fica pendente (ao contrário de um <code>char buf[32]</code> sem static).</p>
<p><b>(c)</b> Saída real (gcc 12, x86-64):</p>${C(R`
<2> <2> 1
<3> <3>
`)}
<p>Existe <b>um único</b> <code>buf</code>: a segunda chamada sobrescreve o texto da primeira, e <code>a</code> e <code>b</code> apontam para o mesmo endereço (<code>a == b</code> → 1). No segundo printf, as duas chamadas acontecem antes da impressão; a <b>ordem de avaliação dos argumentos não é especificada</b> em C (o GCC avaliou <code>formata(4)</code> antes de <code>formata(3)</code>), mas em qualquer ordem os dois <code>%s</code> mostram o mesmo texto.</p>
<p><b>(d)</b> A função <b>não é reentrante</b> nem segura para threads (estado compartilhado escondido) — mesmo problema de <code>strtok</code>, <code>asctime</code>. Soluções: o chamador fornece o buffer (<code>void formata(int x, char *dst, size_t n)</code> com <code>snprintf</code>) ou a função retorna um bloco de <code>malloc</code> (o chamador faz <code>free</code>).</p>`,
    k: ['buf BSS, base RODATA, k pilha, literal RODATA', 'retornar buf static é válido (duração estática)', 'explica sobrescrita do buffer único e a == b', 'reentrância e solução com buffer do chamador ou malloc'] });

  /* 19 ─ calloc vs malloc+memset */
  Q.push({ f: true, t: 'Alocação dinâmica',
    q: R`${C(R`
int n = 4;
int *a = malloc(n * sizeof(int));
int *b = calloc(n, sizeof(int));
int *c = malloc(n * sizeof(int));
memset(c, 0, sizeof(c));
int *d = malloc(n * sizeof(int));
memset(d, 1, n * sizeof(int));
`)}<p>(a) Qual o conteúdo de cada vetor logo após essas linhas? (b) Quais as diferenças entre <code>calloc(n, t)</code> e <code>malloc(n*t)</code> + <code>memset</code>? (c) Corrija o que estiver errado.</p>`,
    r: R`<table><tr><th>Vetor</th><th>Conteúdo</th><th>Por quê</th></tr>
<tr><td>a</td><td><b>indeterminado</b> (lixo)</td><td>malloc não inicializa; ler antes de escrever é erro (pode até "dar 0" em páginas novas, mas não é garantido)</td></tr>
<tr><td>b</td><td>0 0 0 0</td><td>calloc zera (testado)</td></tr>
<tr><td>c</td><td>só os <b>8 primeiros bytes</b> zerados (c[0], c[1]); c[2], c[3] lixo</td><td><code>sizeof(c)</code> é o tamanho do <b>ponteiro</b> (8), não do bloco (16)</td></tr>
<tr><td>d</td><td>16843009 em cada posição</td><td>memset preenche <b>bytes</b>: cada int vira 0x01010101 = 16 843 009 (testado)</td></tr></table>
<p><b>(b)</b></p><ul>
<li>calloc devolve memória <b>zerada</b>; malloc não.</li>
<li>calloc recebe quantidade e tamanho separados e <b>detecta overflow</b> da multiplicação (retorna NULL); em <code>malloc(n*t)</code> o produto pode estourar silenciosamente e alocar menos do que se pensa.</li>
<li>Para blocos grandes, calloc pode aproveitar páginas novas do SO que já vêm zeradas (via mmap) e evitar escrever os zeros — pode ser mais barato que malloc + memset.</li>
<li>Os dois retornam <code>void*</code>, ficam no HEAP e são liberados com <code>free</code>.</li></ul>
<p><b>(c)</b> <code>memset(c, 0, n * sizeof *c);</code> (ou usar calloc). Para preencher inteiros com um valor ≠ 0 use um laço (<code>for (i…) d[i] = 1;</code>). Testar todos contra NULL e liberar os quatro com <code>free</code>.</p>`,
    k: ['a lixo, b zerado', 'c: sizeof(c) = 8 zera só 2 ints', 'd: memset por byte → 0x01010101 = 16843009', 'diferenças: zeragem, overflow da multiplicação, laço para valor ≠ 0'] });

  /* 20 ─ vazamentos */
  Q.push({ f: true, t: 'Alocação dinâmica',
    q: R`${C(R`
char *duplica(const char *s) {
    char *d = malloc(strlen(s) + 1);
    strcpy(d, s);
    return d;
}
int main(void) {
    int *v = malloc(10 * sizeof(int));
    v = malloc(20 * sizeof(int));
    char *n = duplica("arquitetura");
    n = duplica("prova");
    free(v);
    free(n);
    int *w = malloc(8);
    w[0] = 1;
    return 0;
}
`)}<p>(a) Quantos bytes vazam e em quantos blocos? Mostre o raciocínio linha a linha. (b) Quantas alocações, liberações e bytes alocados no total? (c) Como confirmar com uma ferramenta, e como corrigir?</p>`,
    r: R`<p><b>(a)</b> Acompanhe cada bloco e quem aponta para ele:</p>
<table><tr><th>Linha</th><th>Bloco</th><th>Situação final</th></tr>
<tr><td><code>v = malloc(40)</code></td><td>B1, 40 bytes</td><td><b>perdido</b> quando v recebe o B2 (ninguém mais guarda o endereço)</td></tr>
<tr><td><code>v = malloc(80)</code></td><td>B2, 80 bytes</td><td>liberado por <code>free(v)</code></td></tr>
<tr><td><code>duplica("arquitetura")</code></td><td>B3, 11 + 1 = 12 bytes</td><td><b>perdido</b> quando n recebe B4</td></tr>
<tr><td><code>duplica("prova")</code></td><td>B4, 6 bytes</td><td>liberado por <code>free(n)</code></td></tr>
<tr><td><code>w = malloc(8)</code></td><td>B5, 8 bytes</td><td><b>nunca liberado</b></td></tr></table>
<p>Vazam <b>40 + 12 + 8 = 60 bytes em 3 blocos</b>.</p>
<p><b>(b)</b> 5 alocações, 2 liberações, 40 + 80 + 12 + 6 + 8 = <b>146 bytes</b>.</p>
<p><b>(c)</b> <code>gcc -g leak.c -o leak &amp;&amp; valgrind --leak-check=full ./leak</code>. Saída real:</p>${C(R`
in use at exit: 60 bytes in 3 blocks
total heap usage: 5 allocs, 2 frees,
  146 bytes allocated
8 bytes in 1 blocks are
  definitely lost ...
12 bytes in 1 blocks are
  definitely lost ...
40 bytes in 1 blocks are
  definitely lost ...
definitely lost: 60 bytes in 3 blocks
`)}
<p>Correção: <code>free(v)</code> antes de reatribuir (ou usar outra variável / realloc), <code>free(n)</code> antes de <code>n = duplica("prova")</code>, e <code>free(w)</code> antes do return. Observação: ao terminar, o SO recupera toda a memória do processo; vazamento importa em programas de longa duração (servidores, laços), onde a memória usada cresce sem parar.</p>`,
    k: ['identifica os 3 blocos perdidos: 40, 12 e 8', 'total 60 bytes; 5 allocs / 2 frees / 146 bytes', 'cita valgrind --leak-check=full', 'correções com free no ponto certo'] });

  /* 21 ─ endereço absoluto */
  Q.push({ f: true, t: 'Segmentos',
    q: R`${C(R`
int main(void) {
    int *p = (int *)0x1000;
    *p = 1;
    return 0;
}
`)}<p>(a) O programa compila? Por que o cast é necessário? (b) O que acontece ao executar num Linux x86-64? Explique o mecanismo, do acesso até o término do processo. (c) Em que tipo de sistema uma linha parecida seria comum e correta?</p>`,
    r: R`<p><b>(a)</b> Compila. Converter um inteiro em ponteiro exige cast explícito (sem ele o gcc 12 dá aviso <i>makes pointer from integer without a cast</i>; a partir do gcc 14 é erro); o resultado é <b>definido pela implementação</b> — o C não garante que 0x1000 seja um endereço utilizável.</p>
<p><b>(b)</b> Termina com <b>Segmentation fault</b> (testado: processo morto por SIGSEGV; o shell mostra $? = 139 = 128 + 11).</p><ol>
<li>0x1000 é um endereço <b>virtual</b> do processo. O Linux nunca mapeia os primeiros 64 KiB (<code>vm.mmap_min_addr</code> = 65536 no teste), justamente para pegar acessos a NULL e a ponteiros pequenos.</li>
<li>O <code>mov</code>/<code>sw</code> leva a MMU a procurar a página na tabela de páginas do processo; não há mapeamento → <b>falha de página</b> (exceção).</li>
<li>O kernel trata a exceção, verifica que o endereço não pertence a nenhuma região válida (não é TEXT, DATA, heap, pilha…) e envia o sinal <b>SIGSEGV</b>.</li>
<li>Sem tratador instalado, a ação padrão é terminar o processo (e gerar core dump).</li></ol>
<p>Do ponto de vista do C, escrever por um ponteiro que não aponta para um objeto é <b>comportamento indefinido</b>; o segfault é o comportamento do Linux.</p>
<p><b>(c)</b> Em <b>sistemas embarcados/microcontroladores sem MMU</b> ou em drivers, onde endereços fixos correspondem a registradores de periféricos mapeados em memória (I/O mapeado em memória). Ali se escreve <code>volatile uint32_t *reg = (volatile uint32_t *)0x40021000; *reg = 1;</code>, e o endereço é físico e documentado pelo fabricante.</p>`,
    k: ['compila; cast inteiro→ponteiro definido pela implementação', 'endereço virtual não mapeado (< mmap_min_addr) → falha de página', 'kernel envia SIGSEGV, processo termina (139); UB em C', 'menciona I/O mapeado em memória em sistemas sem MMU'] });

  /* 22 ─ union e endianness */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
union U {
    unsigned int x;
    unsigned char b[4];
};
int main(void) {
    union U u;
    u.x = 0x11223344;
    printf("%02X %02X %02X %02X\n",
           u.b[0], u.b[1],
           u.b[2], u.b[3]);
    u.b[0] = 0xFF;
    printf("x=0x%08X\n", u.x);
}
`)}<p>(a) Qual a saída em x86-64? (b) E numa máquina big-endian? (c) Qual o <code>sizeof(union U)</code> e por quê? (d) Escreva uma função <code>int eh_little(void)</code> usando um ponteiro <code>unsigned char *</code>.</p>`,
    r: R`<p>Numa <code>union</code> todos os campos começam no <b>mesmo endereço</b> (compartilham os bytes); <code>b[i]</code> mostra o byte de endereço base + i de <code>x</code>.</p>
<p><b>(a)</b> x86-64 é <b>little-endian</b> (byte menos significativo no menor endereço). Saída real:</p>${C(R`
44 33 22 11
x=0x112233FF
`)}
<p>b[0] é o byte <b>menos</b> significativo; trocá-lo por FF muda o final do número.</p>
<p><b>(b)</b> Big-endian: <code>11 22 33 44</code> e <code>x=0xFF223344</code> (b[0] seria o byte mais significativo).</p>
<table><tr><th>endereço</th><th>base+0</th><th>+1</th><th>+2</th><th>+3</th></tr>
<tr><td>little</td><td>44</td><td>33</td><td>22</td><td>11</td></tr>
<tr><td>big</td><td>11</td><td>22</td><td>33</td><td>44</td></tr></table>
<p><b>(c)</b> <b>4</b>: o tamanho de uma union é o do maior membro (aqui ambos têm 4), arredondado para o alinhamento — diferente de struct, que soma os campos.</p>
<p><b>(d)</b></p>${C(R`
int eh_little(void) {
    unsigned int um = 1;                       /* bytes 01 00 00 00 ou 00 00 00 01 */
    return *(unsigned char *)&um == 1;         /* lê o byte do menor endereço       */
}
`)}
<p>(retorna 1 no x86-64, testado). Usa-se <code>unsigned char *</code> porque o C permite inspecionar a representação de qualquer objeto como bytes através de ponteiro para char.</p>`,
    k: ['44 33 22 11 e 0x112233FF no little-endian', 'versão big-endian correta', 'sizeof(union) = maior membro (4)', 'eh_little com cast para unsigned char*'] });

  /* 23 ─ assembly RV32I de laço com ponteiro */
  Q.push({ f: true, t: 'GCC e assembly',
    q: R`<p>A função abaixo foi compilada com <code>riscv64-linux-gnu-gcc -march=rv32i -mabi=ilp32 -O1 -S</code> (saída real, diretivas removidas):</p>${C(R`
int soma_vetor(int *v, int n) {
    int s = 0;
    for (int i = 0; i < n; i++)
        s += v[i];
    return s;
}
`)}${C(R`
soma_vetor:
        ble     a1,zero,.L4
        mv      a5,a0
        slli    a1,a1,2
        add     a3,a0,a1
        li      a0,0
.L3:
        lw      a4,0(a5)
        add     a0,a0,a4
        addi    a5,a5,4
        bne     a5,a3,.L3
        ret
.L4:
        li      a0,0
        ret
`)}<p>(a) Em que registradores chegam <code>v</code> e <code>n</code> e onde sai o resultado? (b) Comente cada instrução. (c) Por que <code>slli a1,a1,2</code> e <code>addi a5,a5,4</code>? (d) Reescreva a função em C da forma que o compilador "pensou" (com ponteiros). (e) Por que não há acesso à pilha?</p>`,
    r: R`<p><b>(a)</b> Convenção RISC-V: argumentos em <code>a0</code> (v, endereço do vetor) e <code>a1</code> (n); retorno em <code>a0</code> (por isso <code>s</code> é mantido em a0).</p>
<p><b>(b)</b></p>${C(R`
soma_vetor:
    ble  a1,zero,.L4    # se n <= 0, pula para retornar 0   (pseudo: bge zero,a1,.L4)
    mv   a5,a0          # a5 = p = v                         (pseudo: addi a5,a0,0)
    slli a1,a1,2        # a1 = n * 4  (bytes do vetor)
    add  a3,a0,a1       # a3 = fim = v + n  (endereço logo após o último)
    li   a0,0           # s = 0                              (pseudo: addi a0,zero,0)
.L3:
    lw   a4,0(a5)       # a4 = *p          (carrega 4 bytes da memória)
    add  a0,a0,a4       # s += *p
    addi a5,a5,4        # p++  -> anda 4 bytes (sizeof(int))
    bne  a5,a3,.L3      # enquanto p != fim, repete
    ret                 # retorna s em a0  (jalr zero,0(ra))
.L4:
    li   a0,0
    ret
`)}
<p><b>(c)</b> O hardware endereça <b>bytes</b>; a aritmética de ponteiros do C é escalada por <code>sizeof(int)</code> = 4. Multiplicar por 4 = deslocar 2 bits à esquerda (<code>slli … 2</code>), e avançar um elemento = somar 4 ao endereço.</p>
<p><b>(d)</b></p>${C(R`
int soma_vetor(int *v, int n) {
    int s = 0;
    if (n <= 0) return 0;
    int *p = v, *fim = v + n;
    do { s += *p; p++; }
    while (p != fim);
    return s;
}
`)}
<p>O compilador trocou o índice <code>i</code> por um ponteiro que anda (<i>strength reduction</i>): em vez de calcular <code>v + i*4</code> a cada volta, só soma 4.</p>
<p><b>(e)</b> É uma função folha (não chama ninguém) e todas as variáveis cabem em registradores temporários (a3–a5), então com -O1 não precisa de frame: não salva <code>ra</code> nem usa <code>sp</code>. Com -O0 apareceriam <code>sw</code>/<code>lw</code> de s e i na pilha.</p>`,
    k: ['a0 = v, a1 = n, retorno em a0', 'comenta lw/add/addi/bne e o cálculo do fim', 'slli por 2 e addi 4 = escala por sizeof(int)', 'equivalente em C com ponteiro e motivo de não usar a pilha'] });

  /* 24 ─ etapas do gcc + zera() */
  Q.push({ f: true, t: 'GCC e assembly',
    q: R`<p>(a) Descreva as etapas executadas por <code>gcc prog.c -o prog</code>, o arquivo gerado em cada uma e a opção do gcc que para em cada etapa. (b) A função abaixo gerou (RV32I, -O1, saída real):</p>${C(R`
void zera(int *p, int *fim) {
    while (p != fim)
        *p++ = 0;
}
void incrementa(int *x) { (*x)++; }
`)}${C(R`
zera:
        beq     a0,a1,.L6
.L8:
        addi    a0,a0,4
        sw      zero,-4(a0)
        bne     a1,a0,.L8
.L6:
        ret
incrementa:
        lw      a5,0(a0)
        addi    a5,a5,1
        sw      a5,0(a0)
        ret
`)}<p>Explique como <code>*p++ = 0</code> virou <code>addi</code> + <code>sw zero,-4(a0)</code>, e por que <code>(*x)++</code> precisa de três instruções.</p>`,
    r: R`<p><b>(a)</b></p><table><tr><th>Etapa</th><th>Ferramenta</th><th>Saída</th><th>Parar com</th></tr>
<tr><td>Pré-processamento (#include, #define, comentários)</td><td>cpp</td><td><code>prog.i</code></td><td><code>gcc -E</code></td></tr>
<tr><td>Compilação (C → assembly; define .text/.data/.bss/.rodata)</td><td>cc1</td><td><code>prog.s</code></td><td><code>gcc -S</code></td></tr>
<tr><td>Montagem (assembly → código de máquina relocável + símbolos)</td><td>as</td><td><code>prog.o</code></td><td><code>gcc -c</code></td></tr>
<tr><td>Ligação (junta .o e bibliotecas, resolve símbolos U, fixa endereços)</td><td>ld (collect2)</td><td><code>prog</code> (ELF)</td><td>—</td></tr></table>
<p>Depois, ao executar, o <b>loader</b> (execve + ld-linux) mapeia o ELF na memória do processo.</p>
<p><b>(b)</b> <code>zera</code>: p chega em <code>a0</code>, fim em <code>a1</code>.</p>${C(R`
zera:
    beq  a0,a1,.L6      # se p == fim, nada a fazer
.L8:
    addi a0,a0,4        # p++  (primeiro avança 4 bytes)
    sw   zero,-4(a0)    # *(p-1) = 0  -> grava no elemento ANTIGO (x0 = registrador zero)
    bne  a1,a0,.L8      # enquanto p != fim
.L6:
    ret
`)}
<p><code>*p++ = 0</code> significa "grava 0 em <code>*p</code> e depois incrementa p" (o pós-incremento liga antes do <code>*</code>, mas entrega o valor antigo de p). O compilador reordenou: incrementa primeiro e grava com deslocamento −4, que é exatamente o endereço antigo — mesmo efeito. <code>zero</code> (x0) é o registrador sempre 0 do RISC-V, por isso não precisa de <code>li</code>.</p>
<p><code>incrementa</code>: RISC-V é uma arquitetura <b>load/store</b>: a ULA só opera sobre registradores, então incrementar um valor na memória exige <b>ler</b> (<code>lw a5,0(a0)</code>, a0 = x), <b>somar</b> (<code>addi a5,a5,1</code>) e <b>escrever</b> de volta (<code>sw a5,0(a0)</code>). Isso também mostra que <code>(*x)++</code> não é atômico.</p>`,
    k: ['quatro etapas com .i/.s/.o/executável e -E/-S/-c', 'explica addi + sw -4 como *p++ (valor antigo de p)', 'registrador zero / x0', 'load-modify-store em arquitetura load/store'] });

  /* 25 ─ ponteiro para vetor x vetor de ponteiros */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
int m[3][4] = { {1,2,3,4}, {5,6,7,8},
                {9,10,11,12} };
int (*pl)[4] = m;
int *vp[4];
int *pi = &m[0][0];
`)}<p>(a) Dê o tipo e o <code>sizeof</code> de <code>pl</code>, <code>*pl</code>, <code>vp</code>, <code>vp[0]</code>. (b) Quantos bytes andam <code>pl + 1</code>, <code>pi + 1</code> e <code>vp + 1</code>? (c) Calcule <code>(*(pl + 2))[1]</code>, <code>*(pi + 6)</code>, <code>*(*(m + 1) + 3)</code> e <code>pl[1][2]</code>. (d) Escreva dois protótipos equivalentes para uma função que recebe <code>m</code>.</p>`,
    r: R`<p><b>(a)</b></p><table><tr><th>Expressão</th><th>Tipo</th><th>sizeof</th></tr>
<tr><td><code>pl</code></td><td><code>int (*)[4]</code> — UM ponteiro para vetor de 4 int</td><td>8</td></tr>
<tr><td><code>*pl</code></td><td><code>int[4]</code> — a linha inteira</td><td>16</td></tr>
<tr><td><code>vp</code></td><td><code>int *[4]</code> — vetor de 4 ponteiros</td><td>32</td></tr>
<tr><td><code>vp[0]</code></td><td><code>int *</code></td><td>8</td></tr></table>
<p>Regra de leitura: <code>[]</code> liga antes de <code>*</code>; os parênteses em <code>(*pl)</code> forçam "pl é ponteiro" primeiro. (sizeof conferidos: 8, 16, 32.)</p>
<p><b>(b)</b> <code>pl + 1</code>: <b>16</b> bytes (uma linha); <code>pi + 1</code>: <b>4</b>; <code>vp + 1</code> (decai para <code>int**</code>): <b>8</b>.</p>
<p><b>(c)</b> Row-major: elemento [i][j] está na posição i×4 + j.</p><ul>
<li><code>(*(pl+2))[1]</code> = m[2][1] = <b>10</b></li>
<li><code>*(pi+6)</code> = posição 6 = m[1][2] = <b>7</b></li>
<li><code>*(*(m+1)+3)</code> = m[1][3] = <b>8</b></li>
<li><code>pl[1][2]</code> = m[1][2] = <b>7</b></li></ul>
<p><b>(d)</b> <code>void f(int m[][4], int lin);</code> ≡ <code>void f(int (*m)[4], int lin);</code> (o número de colunas é obrigatório para o compilador calcular <code>i*4 + j</code>). <b>Não</b> é <code>int **m</code>: m[3][4] não contém ponteiros, e passar <code>m</code> como <code>int**</code> faria a função ler inteiros como se fossem endereços.</p>`,
    k: ['tipos e sizeof 8/16/32/8', 'passos 16 / 4 / 8 bytes', 'valores 10, 7, 8, 7 por row-major', 'protótipo com int (*m)[4] e por que não int**'] });

  /* 26 ─ strcpy/strlen com ponteiros */
  Q.push({ f: true, t: 'Strings',
    q: R`${C(R`
size_t meu_strlen(const char *s) {
    const char *p = s;
    while (*p) p++;
    return p - s;
}
void meu_strcpy(char *d, const char *s) {
    while ((*d++ = *s++))
        ;
}
int main(void) {
    char buf[16];
    meu_strcpy(buf, "prova");
    printf("%s %zu %zu\n", buf,
           meu_strlen(buf), sizeof buf);
}
`)}<p>(a) Qual a saída? (b) Faça um rastreio de <code>meu_strcpy</code> mostrando, a cada iteração, o caractere copiado e as posições de d e s. Quantas iterações ocorrem e por que o laço para? (c) Por que há parênteses duplos no while? (d) O que acontece se <code>buf</code> fosse <code>char buf[5]</code>?</p>`,
    r: R`<p><b>(a)</b> <code>prova 5 16</code> (execução real: "prova 5"; <code>sizeof buf</code> é o vetor declarado, 16).</p>
<p><b>(b)</b> <code>*d++ = *s++</code>: lê <code>*s</code>, grava em <code>*d</code>, avança os dois ponteiros (pós-incremento); o valor da atribuição é o caractere copiado, usado como condição.</p>
<table><tr><th>Iteração</th><th>copiado</th><th>d depois</th><th>s depois</th><th>condição</th></tr>
<tr><td>1</td><td>'p'</td><td>buf+1</td><td>"prova"+1</td><td>≠ 0, continua</td></tr>
<tr><td>2</td><td>'r'</td><td>buf+2</td><td>+2</td><td>continua</td></tr>
<tr><td>3</td><td>'o'</td><td>buf+3</td><td>+3</td><td>continua</td></tr>
<tr><td>4</td><td>'v'</td><td>buf+4</td><td>+4</td><td>continua</td></tr>
<tr><td>5</td><td>'a'</td><td>buf+5</td><td>+5</td><td>continua</td></tr>
<tr><td>6</td><td>'\0'</td><td>buf+6</td><td>+6</td><td><b>0 → para</b></td></tr></table>
<p>6 cópias: o '\0' <b>é copiado</b> antes do teste falhar, então buf termina corretamente. Em <code>meu_strlen</code>, p para sobre o '\0' (s+5) e <code>p - s</code> = 5 (diferença de ponteiros <code>char*</code>).</p>
<p><b>(c)</b> Para indicar ao compilador (e ao leitor) que a atribuição dentro da condição é intencional; sem eles o GCC avisa <i>suggest parentheses around assignment used as truth value</i> (-Wparentheses).</p>
<p><b>(d)</b> "prova" precisa de 6 bytes; com <code>buf[5]</code> o '\0' seria gravado em buf[5], fora do vetor → <b>buffer overflow</b> de 1 byte, comportamento indefinido (e <code>meu_strlen</code> poderia continuar lendo além do vetor).</p>`,
    k: ['saída prova 5 16', 'rastreio com 6 iterações incluindo cópia do \\0', 'p - s como contagem de caracteres', 'overflow com buf[5]'] });

  /* 27 ─ caça aos bugs */
  Q.push({ f: true, t: 'Alocação dinâmica',
    q: R`${C(R`
int main(void) {
    int *a;
    *a = 5;                          /* L1 */
    int *b = malloc(sizeof *b);      /* L2 */
    *b = 10;
    int *c = b;
    free(b);                         /* L3 */
    printf("%d\n", *c);              /* L4 */
    free(c);                         /* L5 */
    char *s = malloc(5);
    strcpy(s, "hello");              /* L6 */
    int *v = malloc(3 * sizeof(int));
    v[3] = 1;                        /* L7 */
    free(s); free(v);
    s = NULL;
    free(s);                         /* L8 */
}
`)}<p>Classifique o problema (se houver) de cada linha marcada, diga o segmento envolvido e uma correção.</p>`,
    r: R`<table><tr><th>Linha</th><th>Problema</th><th>Segmento</th><th>Correção</th></tr>
<tr><td>L1</td><td><b>Wild pointer</b>: <code>a</code> é local não inicializado (lixo); escrever em <code>*a</code> é UB</td><td>a na pilha; destino desconhecido</td><td>inicializar: ${K('int x; int *a = &x;')} ou malloc</td></tr>
<tr><td>L2</td><td>sem erro, mas falta testar <code>b == NULL</code></td><td>bloco no heap</td><td><code>if (!b) …</code></td></tr>
<tr><td>L3</td><td>ok em si; a partir daqui <b>c e b ficam pendentes</b> (apontam para memória liberada)</td><td>heap</td><td><code>b = c = NULL;</code></td></tr>
<tr><td>L4</td><td><b>Use-after-free</b>: lê bloco já liberado — UB (pode imprimir 10, lixo, ou falhar)</td><td>heap</td><td>usar antes do free</td></tr>
<tr><td>L5</td><td><b>Double free</b>: c é o mesmo endereço de b. glibc detecta e aborta: <i>free(): double free detected in tcache 2</i> (testado, SIGABRT, shell mostra 134)</td><td>heap</td><td>um único dono; liberar uma vez</td></tr>
<tr><td>L6</td><td><b>Heap overflow</b>: "hello" + '\0' = 6 bytes em bloco de 5 — corrompe metadados do alocador (UB)</td><td>heap</td><td><code>malloc(strlen("hello") + 1)</code></td></tr>
<tr><td>L7</td><td><b>Off-by-one</b>: índices válidos 0..2; v[3] está fora (UB)</td><td>heap</td><td>alocar 4 ou usar índice &lt; 3</td></tr>
<tr><td>L8</td><td><b>Nenhum</b>: <code>free(NULL)</code> é definido e não faz nada — por isso zerar o ponteiro após free é boa prática</td><td>—</td><td>—</td></tr></table>
<p>Importante: todos (exceto L8) são <b>comportamento indefinido</b>; não se pode afirmar uma saída. Ferramentas que detectam: valgrind (<i>Invalid read/write</i>, <i>Invalid free</i>) e <code>-fsanitize=address</code>.</p>`,
    k: ['L1 wild pointer', 'L4 use-after-free e L5 double free (mesmo bloco)', 'L6 heap overflow por falta do \\0 e L7 off-by-one', 'L8 free(NULL) é válido; menciona UB'] });

  /* 28 ─ struct por valor x por ponteiro */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
typedef struct {
    char nome[20];
    int idade;
    double nota;
} Aluno;

void aumenta_v(Aluno a)
    { a.nota += 1; }
void aumenta_p(Aluno *a)
    { a->nota += 1; }
double media2(const Aluno *a,
              const Aluno *b) {
    return (a->nota + b->nota) / 2;
}

int main(void) {
    Aluno x = {"Bia", 20, 7.0};
    Aluno y = {"Caio", 21, 9.0};
    aumenta_v(x);
    printf("%.1f\n", x.nota);
    aumenta_p(&x);
    printf("%.1f\n", x.nota);
    printf("%.1f\n", media2(&x, &y));
}
`)}<p>(a) Qual a saída? (b) Desenhe a pilha durante <code>aumenta_v</code> e durante <code>aumenta_p</code>, indicando quantos bytes são copiados como argumento em cada caso. (c) Qual o papel de <code>const</code> em <code>media2</code>? O que aconteceria com <code>a-&gt;nota = 0;</code> dentro dela?</p>`,
    r: R`<p><b>(a)</b> <code>7.0</code>, <code>8.0</code>, <code>8.5</code> (as duas primeiras conferidas em execução; (8.0 + 9.0)/2 = 8.5).</p>
<p><b>(b)</b></p>${C(R`
aumenta_v(x):
+------------------------------+
| main: x {"Bia",20,7.0}  32 B |
| cópia de x (área de          |
|  argumentos) 7.0 → 8.0  32 B |
+------------------------------+
| end. de retorno → main       |
| aumenta_v: rbp salvo         |
|  (lê a cópia em 16(%rbp))    |
+------------------------------+
a cópia some ao voltar:
x.nota continua 7.0

aumenta_p(&x):
+------------------------------+
| main: x {...,7.0 → 8.0} <-+  |
+---------------------------|--+
| aumenta_p: a = &x (8 B) --+  |
+------------------------------+
`)}
<p>Por valor, a struct inteira (32 bytes) é copiada; a função altera só a cópia. No x86-64 System V, struct maior que 16 bytes é passada "em memória": o <b>chamador</b> copia os 32 bytes para o topo do <b>próprio</b> frame, logo acima do endereço de retorno, e a função chamada acessa essa cópia em <code>16(%rbp)</code> (conferido no assembly do gcc 12: <code>subq $32,%rsp</code> + 4 <code>movq</code> antes do <code>call</code>). Por ponteiro, copia-se apenas o endereço (8 bytes) e <code>a-&gt;nota</code> altera o x de main. Para structs grandes, passar ponteiro também evita o custo da cópia.</p>
<p><b>(c)</b> <code>const Aluno *</code> documenta e garante que a função <b>só lê</b> os alunos, mantendo a eficiência da passagem por ponteiro. <code>a-&gt;nota = 0;</code> seria <b>erro de compilação</b> (<i>assignment of member 'nota' in read-only object</i>).</p>`,
    k: ['saída 7.0 / 8.0 / 8.5', 'por valor copia 32 bytes (no SysV, o chamador monta a cópia) e altera a cópia', 'por ponteiro copia 8 bytes e altera o original', 'const Aluno* impede escrita (erro de compilação)'] });

  /* 29 ─ armadilhas de nm */
  Q.push({ f: true, t: 'Segmentos',
    q: R`<p>Para o arquivo abaixo, o comando <code>nm</code> listou (trecho real): <code>R MAX · R ZERO_C · D total · d fator · D msg · D saudacao · D ptr_total · B contagem · B buffer · B ptr_nulo · b zerada · b chamadas.2 · d limite.1 · r TAB.0 · t auxiliar · T dobra</code>.</p>${C(R`
int total = 10;
int contagem;
static int zerada = 0;
static double fator = 1.5;
const int MAX = 100;
const int ZERO_C = 0;
const char *msg = "ola";
char saudacao[] = "bom dia";
char *buffer;
int *ptr_nulo = NULL;
int *ptr_total = &total;
static int auxiliar(int y) {
    return y + 1;
}
int dobra(int x) {
    static int chamadas = 0;
    static int limite = 5;
    static const int TAB[3] = {1,2,3};
    int r = 2 * x;
    chamadas++;
    if (chamadas > limite) r = TAB[0];
    return auxiliar(r);
}
`)}<p>Justifique as quatro "armadilhas": (a) <code>ZERO_C</code> é R e não B; (b) <code>ptr_nulo</code> é B mas <code>ptr_total</code> é D; (c) <code>msg</code> é D embora tenha <code>const</code> — e onde está <code>"ola"</code>?; (d) por que aparecem <code>chamadas.2</code> e <code>limite.1</code>, e por que <code>x</code>, <code>r</code> e <code>y</code> não aparecem. (e) A coluna <code>text</code> do comando <code>size</code> inclui MAX? Por quê?</p>`,
    r: R`<ul>
<li><b>(a)</b> A decisão segue a ordem: duração estática → <b>const?</b> → valor zero? Como o objeto é <code>const</code>, vai para a seção só-leitura <b>.rodata</b> (R) mesmo valendo 0; a BSS é gravável e serve para dados que <i>podem</i> mudar.</li>
<li><b>(b)</b> <code>NULL</code> é o valor zero → <code>ptr_nulo</code> vai para a <b>BSS</b> (não precisa gravar 8 bytes zero no arquivo). <code>ptr_total = &amp;total</code> começa com um endereço ≠ 0 → <b>DATA</b> (em executáveis PIE o valor final é ajustado por relocação na carga).</li>
<li><b>(c)</b> Em <code>const char *msg</code> o <code>const</code> se aplica aos <b>caracteres apontados</b>, não ao ponteiro. A variável <code>msg</code> (8 bytes, gravável: pode-se fazer <code>msg = "x";</code>) tem valor inicial ≠ 0 → <b>DATA</b> (D, global). O literal <code>"ola"</code> está em <b>.rodata</b>, sem símbolo próprio (visível em <code>objdump -s -j .rodata</code>). Para o ponteiro também ser só-leitura seria <code>const char *const msg</code> — e, como ele guarda um endereço, no executável PIE (padrão do Debian) ele iria para <code>.data.rel.ro</code> (nm: D), não para .rodata; com <code>-fno-pie</code> iria para .rodata (R). Testado com gcc 12.</li>
<li><b>(d)</b> Variáveis <code>static</code> locais têm duração estática e precisam de um símbolo, mas o nome pode repetir em outras funções; o GCC acrescenta um sufixo numérico (<code>.0</code>, <code>.1</code>, <code>.2</code>) e as marca como locais (minúsculas): <code>chamadas</code> (= 0) → b; <code>limite</code> (= 5) → d; <code>TAB</code> (static const) → r. <code>x</code>, <code>r</code> e <code>y</code> são automáticas (pilha/registradores): só existem durante a chamada e não têm endereço fixo, por isso <b>não são símbolos</b>.</li>
<li><b>(e)</b> <b>Sim</b>. O <code>size</code> no formato Berkeley soma em "text" todas as seções só-leitura carregáveis: .text, <b>.rodata</b>, .eh_frame etc. Por isso MAX, ZERO_C, TAB e os literais aumentam "text", não "data". (Execução real: text = 2014, enquanto .text sozinho tem 568 e .rodata 60 bytes.)</li></ul>`,
    k: ['const tem prioridade sobre zero: ZERO_C em RODATA', 'NULL é zero → BSS; &total ≠ 0 → DATA', 'const char * protege o apontado: msg em DATA, "ola" em RODATA', 'sufixos de static locais; locais automáticas não aparecem; size conta .rodata em text'] });

  /* 30 ─ VLA na pilha */
  Q.push({ f: true, t: 'Segmentos',
    q: R`<p>Compilado com <code>gcc -O0</code> (x86-64, <code>ulimit -s</code> = 8192):</p>${C(R`
int g;
void f(int n) {
    int v[n];      /* VLA */
    int local;
    printf("%zu %p %p %p\n", sizeof v,
           (void *)v, (void *)&local,
           (void *)&g);
    v[0] = n; v[n - 1] = n;
}
int main(int argc, char **argv) {
    f(10);
    f(atoi(argv[1]));
}
`)}<p>(a) Em que segmento fica <code>v</code>? E <code>g</code>? (b) Quanto imprime <code>sizeof v</code> em <code>f(10)</code> e em <code>f(3)</code>? Em que momento esse valor é calculado? (c) O que acontece com <code>./vla 5000000</code>? (d) Compare com <code>int *v = malloc(n * sizeof *v);</code>.</p>`,
    r: R`<p><b>(a)</b> <code>v</code> é um vetor de tamanho variável (VLA): variável local automática → <b>STACK</b>, no frame de f (o compilador abre o espaço subtraindo <code>n*4</code> do <code>rsp</code> em tempo de execução). <code>g</code> é global sem inicializador → <b>BSS</b>. Teste real: <code>&amp;v[0]</code> e <code>&amp;local</code> em 0x7fff…36xx (pilha), <code>&amp;g</code> em 0x56d0…b02c (perto do executável).</p>
<p><b>(b)</b> <b>40</b> e <b>12</b> (n × 4). É a única situação em que <code>sizeof</code> é calculado em <b>tempo de execução</b>: para VLA o operando é avaliado; para todo o resto sizeof é constante de compilação.</p>
<p><b>(c)</b> 5 000 000 × 4 = 20 MB num frame, mas a pilha tem 8 MiB → <b>stack overflow</b>: o acesso cai fora da região da pilha, falha de página, SIGSEGV (testado: Segmentation fault, shell mostra 139). Nenhum aviso em compilação: o tamanho só é conhecido na execução.</p>
<p><b>(d)</b> <code>malloc</code>: bloco no <b>HEAP</b>, limitado pela memória disponível (não pelos 8 MiB), falha detectável (<code>NULL</code>), mas exige <code>free</code>. VLA (e <code>alloca</code>): rápido e liberado sozinho no return, mas não há como detectar falta de espaço, e o tamanho deve ser pequeno. VLA é opcional desde C11 (<code>__STDC_NO_VLA__</code>).</p>`,
    k: ['VLA é local automática → STACK; g na BSS', 'sizeof v = 40 e 12, avaliado em tempo de execução', 'n grande estoura os 8 MiB da pilha → SIGSEGV', 'compara com malloc (heap, NULL, free)'] });

  /* 31 ─ free inválido */
  Q.push({ f: true, t: 'Alocação dinâmica',
    q: R`<p>Cada caso é executado separadamente (gcc 12, glibc):</p>${C(R`
int x = 5;
int *v = malloc(4 * sizeof *v);
char *s = "abc";

/* caso 1 */ free(v + 1);
/* caso 2 */ free(&x);
/* caso 3 */ free(s);
/* caso 4 */ free(v); free(NULL);
`)}<p>(a) Para cada caso, diga se é válido e o que acontece. (b) Que regra do <code>free</code> os casos 1–3 violam? (c) Em que segmento está o objeto que cada caso tenta liberar?</p>`,
    r: R`<table><tr><th>Caso</th><th>Válido?</th><th>Resultado real</th></tr>
<tr><td>1 <code>free(v + 1)</code></td><td>Não (UB)</td><td>gcc avisa <i>'free' called on pointer 'v' with nonzero offset 4</i>; glibc aborta: <i>free(): invalid pointer</i> (SIGABRT, 134)</td></tr>
<tr><td>2 <code>free(&amp;x)</code></td><td>Não (UB)</td><td>aviso <i>'free' called on unallocated object 'x'</i>; <i>free(): invalid pointer</i>, aborta</td></tr>
<tr><td>3 <code>free(s)</code></td><td>Não (UB)</td><td>aviso <i>called on a pointer to an unallocated object '"abc"'</i>; aborta</td></tr>
<tr><td>4</td><td>Sim</td><td>libera o bloco; <code>free(NULL)</code> não faz nada</td></tr></table>
<p><b>(b)</b> Só se pode passar a <code>free</code> exatamente um ponteiro devolvido por <code>malloc</code>/<code>calloc</code>/<code>realloc</code> (e ainda não liberado), ou NULL. O alocador lê os metadados (tamanho do bloco) logo <b>antes</b> do endereço recebido; com outro endereço esses "metadados" são lixo.</p>
<p><b>(c)</b> Caso 1: dentro de um bloco do <b>HEAP</b> (mas não no início). Caso 2: <code>x</code> na <b>STACK</b>. Caso 3: literal em <b>RODATA</b>. Só o bloco do heap, pelo seu endereço inicial, pode ser liberado.</p>`,
    k: ['casos 1, 2 e 3 são UB; 4 é válido (free(NULL) não faz nada)', 'regra: só o ponteiro devolvido por malloc/calloc/realloc', 'metadados antes do bloco explicam o abort', 'segmentos: heap (interior), pilha, rodata'] });

  /* 32 ─ strict aliasing */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
int foo(int *i, float *f) {
    *i = 1;
    *f = 0.0f;
    return *i;
}
int main(void) {
    int x;
    printf("%d\n", foo(&x, (float *)&x));
}
`)}<p>(a) Com <code>gcc -O0</code> o programa imprime 0; com <code>gcc -O2</code> imprime 1. Por que dois resultados diferentes não são um bug do compilador? (b) Como ler os bits de um <code>float</code> como inteiro de forma correta? Qual o resultado para 1.0f? (c) Por que o cast para <code>unsigned char *</code> (usado para ver endianness) é permitido?</p>`,
    r: R`<p><b>(a)</b> Regra de <b>strict aliasing</b> (C11 6.5p7): um objeto só pode ser acessado por um lvalue do seu tipo (ou compatível, com/sem sinal, ou <code>char</code>). Escrever em <code>x</code> (int) através de um <code>float *</code> é <b>comportamento indefinido</b>. Com -O2 o GCC assume que <code>int *</code> e <code>float *</code> nunca apontam para o mesmo lugar, então <code>*f = 0.0f</code> não pode mudar <code>*i</code> e ele retorna a constante 1 sem reler a memória. Testado: -O0 → <code>0</code>, -O2 → <code>1</code>.</p>
<p><b>(b)</b> Copiando os bytes:</p>${C(R`
float fl = 1.0f;
unsigned int u;
memcpy(&u, &fl, sizeof u);
printf("0x%08X\n", u);   /* 0x3F800000 */
`)}
<p>(ou uma <code>union</code>, permitida em C). <code>*(unsigned *)&amp;fl</code> viola a regra.</p>
<p><b>(c)</b> A regra tem exceção explícita para tipos <b>caractere</b>: qualquer objeto pode ser examinado byte a byte por <code>char *</code>/<code>unsigned char *</code>.</p>`,
    k: ['nomeia strict aliasing e UB', 'explica que o otimizador assume que int* e float* não se sobrepõem', 'memcpy (ou union) e 0x3F800000', 'exceção para unsigned char *'] });

  /* 33 ─ modificações sem sequência */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
int i = 1, v[4] = {0};
i = i++ + 1;                /* L1 */
int k = 1;
v[k] = k++;                 /* L2 */
int a[3] = {1, 2, 3}, *p = a;
int x = *p++ + *p;          /* L3 */
int y = *p++; int z = *p;   /* L4 */
`)}<p>Diga, para cada linha, se o resultado é definido pelo padrão C e por quê. O que o <code>gcc -Wall</code> avisa?</p>`,
    r: R`<p>Regra (C11 6.5p2): se um objeto é <b>modificado</b> e também lido ou modificado de novo na mesma expressão, sem uma ordem definida entre as duas operações ("sem sequência"), o comportamento é <b>indefinido</b>.</p>
<table><tr><th>Linha</th><th>Situação</th></tr>
<tr><td>L1</td><td><b>UB</b>: <code>i</code> é modificado pelo <code>++</code> e pela atribuição sem ordem entre eles. gcc: <i>operation on 'i' may be undefined [-Wsequence-point]</i>. (gcc 12 imprimiu 2; outro compilador pode dar 3.)</td></tr>
<tr><td>L2</td><td><b>UB</b>: <code>k</code> é lido no índice e modificado pelo <code>k++</code>. Mesmo aviso. Teste: o gcc gravou em <code>v[2]</code> (avaliou o <code>k++</code> antes do índice).</td></tr>
<tr><td>L3</td><td><b>UB</b>: <code>p</code> é modificado (<code>p++</code>) e lido (<code>*p</code>) sem sequência.</td></tr>
<tr><td>L4</td><td><b>Definido</b>: o <code>;</code> separa as expressões. y = a[0] = 1 e z = a[1] = 2.</td></tr></table>
<p>Na prova: não "calcule" L1–L3; responda que é UB e reescreva em duas instruções (como L4).</p>`,
    k: ['L1, L2 e L3 são UB (modificação sem sequência)', 'L4 é definida (o ; ordena)', 'cita o aviso -Wsequence-point', 'reescreve separando em instruções'] });

  /* 34 ─ cópia rasa de struct */
  Q.push({ f: true, t: 'Alocação dinâmica',
    q: R`${C(R`
typedef struct {
    char *nome;
    int idade;
} Pessoa;

int main(void) {
    Pessoa a = { strdup("Ana"), 20 };
    Pessoa b = a;
    b.nome[0] = 'E';
    b.idade = 30;
    printf("%s %d | %s %d\n",
           a.nome, a.idade,
           b.nome, b.idade);
    free(a.nome);
    free(b.nome);
}
`)}<p>(a) Qual a saída do printf? (b) Desenhe a memória depois de <code>Pessoa b = a;</code> indicando os segmentos. (c) O que acontece nos dois <code>free</code>? (d) Corrija com uma "cópia profunda".</p>`,
    r: R`<p><b>(a)</b> <code>Ena 20 | Ena 30</code>. A atribuição de struct copia os <b>campos</b>: <code>idade</code> é copiada (cada um tem a sua), mas <code>nome</code> é um ponteiro — copia-se o <b>endereço</b>, não o texto. Os dois apontam para o mesmo bloco (cópia rasa).</p>
<p><b>(b)</b></p>${C(R`
STACK (main)               HEAP (4 bytes)
a { nome ──────────┐
    idade = 20 }   ├──► "Ena\0"
b { nome ──────────┘
    idade = 30 }
literal "Ana" (RODATA) foi copiado
para o heap pelo strdup
`)}
<p><b>(c)</b> O primeiro <code>free</code> libera o bloco; o segundo recebe o mesmo endereço → <b>double free</b> (UB). Teste real: <i>free(): double free detected in tcache 2</i>, SIGABRT.</p>
<p><b>(d)</b></p>${C(R`
Pessoa b = a;
b.nome = strdup(a.nome);  /* bloco próprio */
if (!b.nome) return 1;
`)}
<p>Agora cada struct tem seu bloco; os dois <code>free</code> são corretos.</p>`,
    k: ['saída Ena 20 | Ena 30', 'atribuição de struct copia o ponteiro (cópia rasa): mesmo bloco no heap', 'segundo free = double free', 'cópia profunda com strdup/malloc+strcpy'] });

  /* 35 ─ imprimir ponteiros */
  Q.push({ f: true, t: 'Ponteiros',
    q: R`${C(R`
int x = 7;
int *p = &x;
printf("%p\n", (void *)p);
printf("%d\n", p);
printf("%zu %zu\n", sizeof p,
       sizeof(int));
`)}<p>(a) Qual linha está errada e o que o <code>gcc -Wall</code> diz? (b) Por que o <code>%d</code> pode mostrar um número que não é o endereço? (c) Por que o cast para <code>void *</code> no <code>%p</code>?</p>`,
    r: R`<p><b>(a)</b> A segunda. Aviso real: <i>format '%d' expects argument of type 'int', but argument 2 has type 'int *' [-Wformat=]</i>. Especificador incompatível com o argumento é <b>comportamento indefinido</b>.</p>
<p><b>(b)</b> No x86-64 o ponteiro tem 8 bytes e o <code>int</code> 4 (saída da 3ª linha: <code>8 4</code>). O <code>%d</code> interpreta só os 32 bits baixos do registrador: no teste, <code>%p</code> mostrou <code>0x7ffc79262544</code> e <code>%d</code> mostrou <code>2032543044</code> (= 0x79262544, o endereço truncado).</p>
<p><b>(c)</b> O padrão define <code>%p</code> para um argumento <code>void *</code>; outros tipos de ponteiro devem ser convertidos. Para guardar um endereço num inteiro use <code>uintptr_t</code> (<code>&lt;stdint.h&gt;</code>) e imprima com <code>PRIxPTR</code>.</p>`,
    k: ['%d com ponteiro é UB (aviso -Wformat)', 'ponteiro 8 bytes × int 4: endereço truncado', '%p exige void * (cast)', 'uintptr_t para guardar endereço em inteiro'] });

  /* "Na folha": versão curta (5–8 linhas) de cada resposta-modelo */
  var FOLHA = [
    ['sizeof(Aluno) = 32: nome 0–19, idade 20–23, nota 24–31 (24 já é múltiplo de 8: sem padding).', 'turma: BSS (global sem inicializador); a, p, q: STACK; bloco do malloc: HEAP; "Bia": RODATA (copiado para o heap pelo strcpy).', '(char*)(q+1) − (char*)q = 32 bytes; q − turma = 2 elementos.', '. tem precedência maior que *: *p.idade = *(p.idade) não compila; p->idade ≡ (*p).idade.'],
    ['Saída: 1 -> 7 -> 3 -> NULL (inserção no início inverte a ordem).', 'lista (main) na STACK; os três nós no HEAP, encadeados até NULL.', 'sizeof(No) = 4 (int) + 4 (padding) + 8 (ponteiro) = 16.', 'insere_inicio2 recebe No** porque C passa por valor: precisa do endereço de lista para alterá-la.', 'Nó local + return &novo: frame descartado → ponteiro pendente (UB); por isso nós vêm do heap.'],
    ['sizeof: nomes = 3 × 8 = 24; nomes2 = 3 × 6 = 18; nomes2[0] = 6.', 'nomes: 24 bytes de ponteiros em DATA apontando para literais em RODATA; nomes2: os caracteres copiados em DATA.', 'L1 ok (troca o ponteiro); L2 erro de compilação (vetor não é atribuível).', 'L3 compila mas escreve em literal: UB (segfault no Linux); L4 ok ("bruno").', 'L5: "Beatriz" tem 8 bytes com o \\0, a linha tem 6 → buffer overflow (UB).'],
    ['Saída: argc=3 / [./prog] [abc] [de] / b d . / 8.', 'argv (char**) → vetor de char* → strings; argv[3] = NULL (sentinela).', 'Strings e vetor ficam no topo da pilha, montados pelo kernel no execve.', 'p++ em char** anda 8 bytes; o laço para porque o padrão garante argv[argc] == NULL.'],
    ['cria(3,4): 4 mallocs, 24 + 48 = 72 bytes; vetor de 3 ponteiros → 3 linhas de 16 bytes, não contíguas.', 'Erro: free(m) antes de free(m[i]) → use-after-free (UB) e vazamento; liberar as linhas primeiro, depois m.', 'sizeof(m) = sizeof(m[0]) = 8 (ponteiros).', 'Contígua: int (*c)[4] = malloc(3 * sizeof *c); um malloc, um free, melhor para cache.'],
    ['1) v = realloc(v, …): se falhar retorna NULL e o bloco antigo se perde (vazamento) → usar ponteiro temporário.', '2) realloc pode mover o bloco: terceiro fica pendente; *terceiro = 7 é use-after-free (UB).', '3) v[500] não foi inicializado: valor indeterminado.', 'Correção: tmp = realloc(…); if (!tmp) { free(v); … } v = tmp; inicializar o novo trecho; pegar &v[2] depois.'],
    ['Regra: o const protege o que está à sua esquerda (ou à direita, se vier primeiro).', 'const int *p / int const *p: ponteiro para int constante (protege o apontado).', 'int *const p: ponteiro constante (protege o ponteiro).', 'Compilam: L1 e L5. Não compilam: L2, L3, L4, L6, L7.', 'L8 compila com aviso (descarta const); escrever por p5 seria UB.'],
    ['nm contador.o: T incrementa, T le_passos, t log_passo, B total, b passos.', 'nm main.o: T main; U incrementa, U le_passos, U printf, U total (extern só declara).', 'Saída: total=7 passos=2.', 'total e passos: BSS (estáticas com valor zero); uma única cópia de total.', 'extern int passos em outro arquivo: compila, mas o ligador dá undefined reference (passos é static).'],
    ['Ordem típica: main (TEXT) < g_const ≈ "texto" (RODATA) < g_init (DATA) < g_zero (BSS) < h1 < h2 (HEAP) ≪ locais (STACK).', 'Cada chamada de nivel tem local em endereço menor: a pilha cresce para baixo.', 'Garantido pelo layout do ligador: TEXT < RODATA < DATA < BSS. Típico: heap acima da BSS, h2 > h1, pilha no alto.', 'O C não define comparação entre objetos distintos; com ASLR os valores mudam a cada execução, as relações não.'],
    ['Pilha (de cima para baixo): frame de main (n1=8, n2=4, m=?) → ret. → frame de media (a=8, b=4, s=?) → ret. → frame de soma (x=8, y=4, r=12) ← sp.', 'Cada frame tem endereço de retorno e fp salvo; frames mais novos em endereços menores.', 'Parâmetros: x86-64 em rdi, rsi, …; RISC-V em a0–a7; retorno em rax/a0. Em -O0 são copiados para o frame.', 'Ao retornar, o frame é descartado movendo sp; soma devolve 12, media 6, main imprime 6.'],
    ['Sem caso base: cada chamada empilha ≈ 1040 bytes; 8 MiB / ~1 KiB ≈ 8000 chamadas.', 'Ao passar do limite, o acesso cai fora da pilha (guarda): falha de página → SIGSEGV (stack overflow).', 'prof: BSS, uma cópia; buf: STACK, uma cópia por chamada ativa.', 'Correções: caso base; versão iterativa; buffer no heap/static (com -O2 vira laço infinito).'],
    ['"Ana" cabe; 40 letras: strcpy escreve 41 bytes em nome[8] → buffer overflow (UB).', 'Sobrescreve, para cima, rbp salvo e endereço de retorno; o ret salta para 0x4141… → SIGSEGV.', '-fstack-protector-strong: canário antes do retorno; "stack smashing detected", abort.', 'Correção: snprintf(nome, sizeof nome, "%s", entrada).', '8 letras também é overflow (o \\0 é o 9º byte): UB; no teste, segfault.'],
    ['q − p = 3 (elementos); c2 − c1 = 12 (bytes); p < q = 1.', 'dp − dd = 3 elementos = 24 bytes.', 'q − dp e p + q: erro de compilação (tipos diferentes; soma de ponteiros não existe).', '*(p + 3) == w[4]: verdadeiro.', 'Subtração dá ptrdiff_t (%td); só definida dentro do mesmo vetor.'],
    ['qsort é genérico: void * aceita qualquer vetor e tam permite calcular (char*)base + i*tam.', 'cmp_int: x = *(const int *)a; y = *(const int *)b; return (x > y) − (x < y);', 'cmp_str: qsort passa ponteiros para os elementos (char **): strcmp(*(char *const *)a, *(char *const *)b).', 'return x − y pode estourar int (UB) e inverter o sinal.'],
    ['Saída: 7+3=10 7-3=4 7*3=21 / 24 8.', 'ops: vetor de 3 ponteiros para função (int,int)→int; typedef int (*BinOp)(int,int); BinOp ops[3].', 'ops e sim: STACK; literais do printf: RODATA; código de soma/sub/mul: TEXT.', 'int *f(int,int) é função que retorna int*; int (*f)(int,int) é ponteiro para função.'],
    ['Saída: 24 16 16 / 8 6 20 5 / 48 16 / 8 16.', 'S1: 1+3 pad+4+1+7 pad+8 = 24; S2: 8+4+1+1+2 pad = 16; Produto: 4+1+3 pad+8 = 16.', 's ponteiro 8; t "prova\\0" 6; u 20; strlen 5.', 'm: 48, linha 16; em g, m é int (*)[4]: sizeof 8 e *m 16.'],
    ['Saída: 1 0 1. a == b depende da fusão de literais (permitida, não garantida).', 'a == c é 0: c é vetor próprio; strcmp compara conteúdo → 1.', 'c[0] = \'O\' ok; a[0] = \'O\' escreve em literal (RODATA): UB, segfault no Linux.', 'Mudar o literal afetaria todos os usos de "oi"; usar const char *a para o compilador barrar.'],
    ['buf: BSS (static sem inicializador); base: RODATA (static const); k: STACK; "<%d>": RODATA; a, b: STACK.', 'Retornar buf é válido: duração estática.', 'Saída: <2> <2> 1 / <3> <3> — um único buf, sobrescrito a cada chamada; ordem de avaliação dos argumentos não especificada.', 'Não reentrante: passar o buffer pelo chamador (snprintf) ou devolver malloc.'],
    ['a: lixo (malloc não inicializa); b: 0 0 0 0 (calloc zera).', 'c: sizeof(c) = 8 (ponteiro): zera só 2 ints, c[2] e c[3] lixo.', 'd: memset por byte → 0x01010101 = 16843009 em cada int.', 'calloc zera e detecta overflow de n*t; corrigir com memset(c, 0, n * sizeof *c) e laço para valor ≠ 0.'],
    ['Perdidos: 40 bytes (1º malloc de v), 12 ("arquitetura"), 8 (w) = 60 bytes em 3 blocos.', 'Total: 5 alocações, 2 liberações, 146 bytes.', 'Confirmar: valgrind --leak-check=full ("definitely lost: 60 bytes in 3 blocks").', 'Corrigir: free antes de reatribuir v e n; free(w) antes do return.'],
    ['Compila: o cast inteiro→ponteiro é obrigatório e seu resultado é definido pela implementação.', '0x1000 é endereço virtual abaixo de vm.mmap_min_addr (64 KiB): nunca mapeado.', 'O acesso gera falha de página; o kernel não acha região válida e envia SIGSEGV; o processo termina.', 'Em C é UB. Em microcontroladores sem MMU, endereços fixos são registradores de E/S (volatile).'],
    ['Saída little-endian: 44 33 22 11 / x=0x112233FF.', 'Big-endian: 11 22 33 44 / x=0xFF223344.', 'sizeof(union U) = 4: tamanho do maior membro (campos compartilham os bytes).', 'eh_little: unsigned int um = 1; return *(unsigned char *)&um == 1;'],
    ['v chega em a0, n em a1; resultado em a0.', 'ble pula se n ≤ 0; mv a5 = p = v; slli/add calculam fim = v + n*4; li s = 0.', 'Laço: lw lê *p, add acumula, addi p += 4, bne repete até p == fim.', 'slli 2 e addi 4: escala por sizeof(int).', 'Em C: int *p = v, *fim = v + n; do s += *p++; while (p != fim). Função folha em registradores: sem pilha.'],
    ['Etapas: pré-processamento (gcc -E, .i), compilação (gcc -S, .s), montagem (gcc -c, .o), ligação (executável).', 'zera: addi a0 += 4 e depois sw zero,−4(a0) grava no elemento antigo — o mesmo efeito de *p++ = 0.', 'zero (x0) é o registrador sempre 0: não precisa de li.', '(*x)++: RISC-V é load/store → lw, addi, sw (ler, somar, escrever); não é atômico.'],
    ['pl: int (*)[4], 8; *pl: int[4], 16; vp: int *[4], 32; vp[0]: int *, 8.', 'pl + 1 anda 16 bytes; pi + 1 anda 4; vp + 1 anda 8.', 'Valores: (*(pl+2))[1] = 10; *(pi+6) = 7; *(*(m+1)+3) = 8; pl[1][2] = 7.', 'Protótipos: void f(int m[][4], int lin) ≡ void f(int (*m)[4], int lin) — não int **.'],
    ['Saída: prova 5 16.', 'meu_strcpy copia 6 vezes (p, r, o, v, a, \\0); o laço para quando o \\0 copiado vale 0.', 'meu_strlen: p para no \\0 e p − s = 5.', 'Parênteses duplos: atribuição intencional na condição (evita -Wparentheses).', 'buf[5]: o \\0 cai fora do vetor → overflow de 1 byte (UB).'],
    ['L1 wild pointer (a não inicializado): UB.', 'L2 ok, mas falta testar NULL; L3 ok, mas b e c ficam pendentes.', 'L4 use-after-free; L5 double free (c == b) → glibc aborta.', 'L6 heap overflow ("hello" precisa de 6 bytes); L7 off-by-one (v[3]).', 'L8 free(NULL) é válido. Todos os outros: UB.'],
    ['Saída: 7.0 / 8.0 / 8.5.', 'Por valor: 32 bytes copiados (no SysV o chamador monta a cópia); a função muda só a cópia.', 'Por ponteiro: 8 bytes copiados; a->nota altera o x de main.', 'const Aluno *: só leitura sem custo de cópia; a->nota = 0 seria erro de compilação.'],
    ['(a) const vem antes do zero: ZERO_C é só leitura → .rodata (R), não BSS.', '(b) NULL é zero → ptr_nulo na BSS; &total ≠ 0 → ptr_total em DATA.', '(c) const char *msg protege os chars, não o ponteiro: msg em DATA; "ola" em .rodata sem símbolo.', '(d) static locais ganham sufixo (.0, .1); x, r, y são automáticas e não aparecem no nm.', '(e) size soma .rodata na coluna text: MAX conta em text.'],
    ['v: VLA local → STACK; g: BSS.', 'sizeof v = 40 e 12, calculado em tempo de execução (único caso de sizeof não constante).', 'n = 5 000 000 → 20 MB > 8 MiB: stack overflow, SIGSEGV.', 'malloc: heap, falha detectável (NULL), exige free; VLA: automático mas sem detecção de falta de espaço.'],
    ['Casos 1, 2 e 3: UB — free só aceita o ponteiro exato devolvido por malloc/calloc/realloc (ou NULL).', 'glibc aborta com "free(): invalid pointer" (gcc ainda avisa -Wfree-nonheap-object).', 'Caso 4 válido; free(NULL) não faz nada.', 'Objetos: interior de bloco do HEAP, x na STACK, literal na RODATA.'],
    ['Acessar um int através de float * viola o strict aliasing: UB.', 'Com -O2 o compilador assume que int* e float* não se sobrepõem e retorna 1 sem reler: resultados diferentes são permitidos.', 'Correto: memcpy(&u, &fl, sizeof u) → 0x3F800000 para 1.0f (ou union).', 'unsigned char * é exceção: pode ler os bytes de qualquer objeto.'],
    ['L1, L2, L3: UB — o mesmo objeto é modificado e lido/modificado sem ordem definida na mesma expressão.', 'gcc -Wall: "operation on \'i\' may be undefined [-Wsequence-point]".', 'L4 é definida: o ; separa; y = 1, z = 2.', 'Na prova: dizer que é UB e reescrever em instruções separadas.'],
    ['Saída: Ena 20 | Ena 30.', 'Pessoa b = a copia os campos: idade independente, mas nome é o mesmo endereço (cópia rasa) → um só bloco no HEAP.', 'Segundo free recebe o mesmo endereço: double free (UB; glibc aborta).', 'Cópia profunda: b.nome = strdup(a.nome).'],
    ['Linha 2 errada: %d com int * é UB; gcc avisa -Wformat.', 'Ponteiro 8 bytes, int 4: o %d mostra o endereço truncado.', '%p exige void *: printf("%p", (void *)p).', 'Para guardar endereço em inteiro: uintptr_t.']
  ];
  Q.forEach(function (q, i) {
    if (!FOLHA[i]) return;
    q.r = '<div class="folha"><p class="folha-t">Na folha</p><ul>' + FOLHA[i].map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') +
      '</ul></div><p class="entender-t">Para entender</p>' + q.r;
  });

  window.ARQ_LICOES = { ponteiros: ponteiros, segmentos: segmentos };
  window.ARQ_DISC_EXTRA = Q;
})();
