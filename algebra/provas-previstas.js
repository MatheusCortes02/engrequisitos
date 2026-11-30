/* Provas previstas — recuperação discursiva de Álgebra para Computação (seg 07/12/2026).
   3 provas (A, B, C) × 8 questões: 4 do 1º bimestre + 4 do 2º bimestre, 1,25 ponto cada (5 + 5 = 10).
   q = enunciado (HTML), r = resolução escrita como se espera na prova, k = critérios de correção.
   Todas as contas foram conferidas por força bruta (Python): MDC/MMC, potências mod n, contagens,
   propriedades e fechos de relações, coberturas do Hasse e identidades da indução. */
window.ALG_PROVAS_PREVISTAS = [
/* ======================================================================
   PROVA A
   ====================================================================== */
{ id: 'A', titulo: 'Prova prevista A', questoes: [

{ n: 1, bimestre: 1, pts: 1.25, topico: 'Conjuntos · conjunto das partes · produto cartesiano',
  q: `<p>Sejam <b>A = {∅, 1, {1}}</b> e <b>B = {1, 2}</b>.</p>
<p class="it"><b>a)</b> (0,4) Escreva P(A) e diga quantos elementos ele tem.</p>
<p class="it"><b>b)</b> (0,5) Classifique em V ou F, justificando cada item: (i) {1} ∈ A; (ii) {1} ⊆ A; (iii) {∅} ⊆ A; (iv) {∅} ∈ P(A); (v) ∅ ∈ A ∩ B.</p>
<p class="it"><b>c)</b> (0,35) Determine A ∩ B, A − B e (A − B) × B.</p>`,
  r: `<p><b>a)</b> A tem 3 elementos: ∅, 1 e {1}. Os subconjuntos são:</p>
<div class="eq">P(A) = { ∅, {∅}, {1}, {{1}}, {∅, 1}, {∅, {1}}, {1, {1}}, {∅, 1, {1}} }<br>|P(A)| = 2<sup>|A|</sup> = 2³ = 8</div>
<p>Atenção: {1} (subconjunto formado pelo elemento 1) e {{1}} (subconjunto formado pelo elemento {1}) são subconjuntos <i>diferentes</i>.</p>
<p><b>b)</b></p>
<p>(i) <span class="ok">V</span>: {1} aparece na lista de elementos de A.</p>
<p>(ii) <span class="ok">V</span>: o único elemento de {1} é 1, e 1 ∈ A.</p>
<p>(iii) <span class="ok">V</span>: o único elemento de {∅} é ∅, e ∅ ∈ A.</p>
<p>(iv) <span class="ok">V</span>: {∅} ⊆ A pelo item (iii); logo {∅} ∈ P(A) pela definição de P(A).</p>
<p>(v) <span class="no">F</span>: A ∩ B = {1} (ver item c), cujo único elemento é 1 ≠ ∅. (Não confundir com ∅ ⊆ A ∩ B, que é verdadeiro.)</p>
<p><b>c)</b></p>
<div class="eq">A ∩ B = {1} &nbsp;(1 é o único elemento comum; ∅ e {1} não pertencem a B)<br>A − B = {∅, {1}}<br>(A − B) × B = { (∅, 1), (∅, 2), ({1}, 1), ({1}, 2) } &nbsp;→ 2 · 2 = 4 pares</div>
<div class="ans">P(A) com 8 elementos · V, V, V, V, F · A − B = {∅, {1}}</div>`,
  k: ['a) 0,4: lista completa dos 8 subconjuntos (0,3) + |P(A)| = 2³ = 8 (0,1). Faltando 1 subconjunto: 0,2; confundir {1} com {{1}}: no máximo 0,15.',
      'b) 0,1 por item, só com justificativa pela definição (∈ para elemento, ⊆ para subconjunto). V/F sem justificativa vale metade.',
      'c) 0,1 para A ∩ B, 0,1 para A − B, 0,15 para o produto (pares ordenados com parênteses; trocar a ordem dos pares zera o item).'] },

{ n: 2, bimestre: 1, pts: 1.25, topico: 'Relações · dígrafo · propriedades · fechos',
  q: `<p>Seja A = {1, 2, 3, 4} e R a relação em A dada por <b>R = {(1, 2), (2, 3), (3, 1), (4, 4)}</b>.</p>
<p class="it"><b>a)</b> (0,2) Represente R pela matriz e descreva (ou desenhe) seu dígrafo.</p>
<p class="it"><b>b)</b> (0,4) Verifique se R é reflexiva, simétrica, antissimétrica e transitiva, justificando.</p>
<p class="it"><b>c)</b> (0,45) Determine os fechos reflexivo, simétrico e transitivo de R.</p>
<p class="it"><b>d)</b> (0,2) O fecho transitivo t(R) é uma relação de equivalência? Se for, dê as classes.</p>`,
  r: `<p><b>a)</b> Matriz (linha = 1º elemento do par, coluna = 2º):</p>
<div class="mx"><table class="mat"><tr><th>R</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td>0</td><td class="one">1</td><td>0</td><td>0</td></tr><tr><th>2</th><td>0</td><td>0</td><td class="one">1</td><td>0</td></tr><tr><th>3</th><td class="one">1</td><td>0</td><td>0</td><td>0</td></tr><tr><th>4</th><td>0</td><td>0</td><td>0</td><td class="one">1</td></tr></table></div>
<p>Dígrafo: vértices 1, 2, 3, 4; setas 1 → 2, 2 → 3, 3 → 1 (um ciclo) e um laço em 4.</p>
<svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="Dígrafo de R" style="max-width:100%;height:auto;display:block;margin:8px 0"><defs><marker id="mkA2a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><line x1="51.7" y1="130.6" x2="127.5" y2="70.0" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkA2a)"/><line x1="151.7" y1="69.4" x2="227.5" y2="130.0" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkA2a)"/><line x1="225.0" y1="140.0" x2="56.0" y2="140.0" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkA2a)"/><path d="M232,47 C218,18 262,18 248,47" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkA2a)"/><circle cx="40" cy="140" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="40" y="145" text-anchor="middle" font-size="14" fill="currentColor">1</text><circle cx="140" cy="60" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="140" y="65" text-anchor="middle" font-size="14" fill="currentColor">2</text><circle cx="240" cy="140" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="240" y="145" text-anchor="middle" font-size="14" fill="currentColor">3</text><circle cx="240" cy="60" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="240" y="65" text-anchor="middle" font-size="14" fill="currentColor">4</text></svg>
<p><b>b)</b></p>
<p>Reflexiva: <span class="no">não</span>, pois 1 ∈ A e (1, 1) ∉ R.</p>
<p>Simétrica: <span class="no">não</span>, pois (1, 2) ∈ R e (2, 1) ∉ R.</p>
<p>Antissimétrica: <span class="ok">sim</span>. Os pares com a ≠ b são (1, 2), (2, 3), (3, 1) e nenhum deles tem o par de volta ((2, 1), (3, 2), (1, 3) ∉ R). Logo nunca ocorre (a, b), (b, a) ∈ R com a ≠ b.</p>
<p>Transitiva: <span class="no">não</span>, pois (1, 2) ∈ R e (2, 3) ∈ R, mas (1, 3) ∉ R.</p>
<p><b>c)</b></p>
<div class="eq">r(R) = R ∪ Δ<sub>A</sub> = R ∪ {(1, 1), (2, 2), (3, 3)} &nbsp;((4, 4) já estava)<br>= {(1, 1), (1, 2), (2, 2), (2, 3), (3, 1), (3, 3), (4, 4)}<br><br>s(R) = R ∪ R⁻¹ = R ∪ {(2, 1), (3, 2), (1, 3)}<br>= {(1, 2), (2, 1), (2, 3), (3, 2), (1, 3), (3, 1), (4, 4)}</div>
<p>Fecho transitivo: t(R) = R ∪ R² ∪ R³ ∪ …</p>
<div class="eq">R² = R ∘ R = {(1, 3), (2, 1), (3, 2), (4, 4)} &nbsp;(1→2→3, 2→3→1, 3→1→2, 4→4→4)<br>R³ = {(1, 1), (2, 2), (3, 3), (4, 4)} &nbsp;(dar a volta no ciclo)<br>R⁴ = R, então nada novo aparece depois de R³.<br>t(R) = {(1, 1), (1, 2), (1, 3), (2, 1), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3), (4, 4)}</div>
<p>Ou seja, t(R) = ({1, 2, 3} × {1, 2, 3}) ∪ {(4, 4)}, com 9 + 1 = 10 pares. Conferência: em t(R), todo caminho de duas setas tem atalho.</p>
<svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="Dígrafo do fecho transitivo" style="max-width:100%;height:auto;display:block;margin:8px 0"><defs><marker id="mkA2b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><line x1="52.5" y1="130.0" x2="127.5" y2="70.0" stroke="currentColor" stroke-width="1.4" marker-start="url(#mkA2b)" marker-end="url(#mkA2b)"/><line x1="152.5" y1="70.0" x2="227.5" y2="130.0" stroke="currentColor" stroke-width="1.4" marker-start="url(#mkA2b)" marker-end="url(#mkA2b)"/><line x1="224.0" y1="140.0" x2="56.0" y2="140.0" stroke="currentColor" stroke-width="1.4" marker-start="url(#mkA2b)" marker-end="url(#mkA2b)"/><path d="M32,127 C18,98 62,98 48,127" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkA2b)"/><path d="M132,47 C118,18 162,18 148,47" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkA2b)"/><path d="M232,127 C218,98 262,98 248,127" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkA2b)"/><path d="M232,47 C218,18 262,18 248,47" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkA2b)"/><circle cx="40" cy="140" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="40" y="145" text-anchor="middle" font-size="14" fill="currentColor">1</text><circle cx="140" cy="60" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="140" y="65" text-anchor="middle" font-size="14" fill="currentColor">2</text><circle cx="240" cy="140" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="240" y="145" text-anchor="middle" font-size="14" fill="currentColor">3</text><circle cx="240" cy="60" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="240" y="65" text-anchor="middle" font-size="14" fill="currentColor">4</text></svg>
<p><b>d)</b> Sim. t(R) é reflexiva ((1, 1), (2, 2), (3, 3), (4, 4) ∈ t(R)), simétrica (dentro de {1, 2, 3} estão todos os pares, e (4, 4) é laço) e transitiva (é fecho transitivo). Logo é de equivalência, com classes:</p>
<div class="ans">[1] = [2] = [3] = {1, 2, 3} &nbsp;e&nbsp; [4] = {4} &nbsp;→ partição {{1, 2, 3}, {4}}</div>`,
  k: ['a) 0,2: matriz correta (0,1) e dígrafo com o laço em 4 (0,1).',
      'b) 0,1 por propriedade. “Não” só vale com o contraexemplo exato; antissimétrica precisa do argumento de que nenhum par tem volta.',
      'c) r(R) 0,1; s(R) 0,1; t(R) 0,25 (mostrar R², R³ ou as iterações; faltar os laços (1,1), (2,2), (3,3) no fecho transitivo é o erro clássico: −0,15).',
      'd) 0,2: verificar as três propriedades (0,1) e dar as classes (0,1).'] },

{ n: 3, bimestre: 1, pts: 1.25, topico: 'Ordem parcial · diagrama de Hasse',
  q: `<p>Considere S = {2, 3, 4, 6, 9, 12, 18} com a relação de divisibilidade: a ≼ b ⇔ a | b.</p>
<p class="it"><b>a)</b> (0,4) Mostre que ≼ é uma relação de ordem parcial em S.</p>
<p class="it"><b>b)</b> (0,45) Desenhe o diagrama de Hasse de (S, |), dizendo quais pares da relação não aparecem nele e por quê.</p>
<p class="it"><b>c)</b> (0,4) Determine os elementos minimais, maximais, o mínimo e o máximo (se existirem). A ordem é total? Justifique.</p>`,
  r: `<p><b>a)</b> Sejam a, b, c ∈ S (inteiros positivos).</p>
<p>Reflexiva: a = a · 1, logo a | a. ✓</p>
<p>Antissimétrica: se a | b e b | a, então b = a·k e a = b·m com k, m inteiros positivos. Daí a = a·k·m ⇒ k·m = 1 ⇒ k = m = 1 ⇒ a = b. ✓</p>
<p>Transitiva: se a | b e b | c, então b = a·k e c = b·m, logo c = a·(k·m), isto é, a | c. ✓</p>
<p>Portanto | é reflexiva, antissimétrica e transitiva: ordem parcial em S.</p>
<p><b>b)</b> Pares a | b com a ≠ b: 2|4, 2|6, 2|12, 2|18, 3|6, 3|9, 3|12, 3|18, 4|12, 6|12, 6|18, 9|18.</p>
<p>Saem do diagrama: os laços (a | a, pela reflexividade) e as arestas transitivas: 2 | 12 (via 2 | 4 | 12 ou 2 | 6 | 12), 2 | 18 (via 2 | 6 | 18), 3 | 12 (via 3 | 6 | 12) e 3 | 18 (via 3 | 6 | 18 ou 3 | 9 | 18).</p>
<p>Ficam as coberturas: <b>2–4, 2–6, 3–6, 3–9, 4–12, 6–12, 6–18, 9–18</b> (o menor embaixo).</p>
<svg viewBox="0 0 250 190" width="250" height="190" role="img" aria-label="Diagrama de Hasse" style="max-width:100%;height:auto;display:block;margin:8px 0"><line x1="66.9" y1="152.4" x2="38.1" y2="107.6" stroke="currentColor" stroke-width="1.5"/><line x1="83.7" y1="152.8" x2="116.3" y2="107.2" stroke="currentColor" stroke-width="1.5"/><line x1="166.3" y1="152.8" x2="133.7" y2="107.2" stroke="currentColor" stroke-width="1.5"/><line x1="183.1" y1="152.4" x2="211.9" y2="107.6" stroke="currentColor" stroke-width="1.5"/><line x1="38.1" y1="82.4" x2="66.9" y2="37.6" stroke="currentColor" stroke-width="1.5"/><line x1="116.3" y1="82.8" x2="83.7" y2="37.2" stroke="currentColor" stroke-width="1.5"/><line x1="133.7" y1="82.8" x2="166.3" y2="37.2" stroke="currentColor" stroke-width="1.5"/><line x1="211.9" y1="82.4" x2="183.1" y2="37.6" stroke="currentColor" stroke-width="1.5"/><circle cx="75" cy="165" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="75" y="170" text-anchor="middle" font-size="14" fill="currentColor">2</text><circle cx="175" cy="165" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="175" y="170" text-anchor="middle" font-size="14" fill="currentColor">3</text><circle cx="30" cy="95" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="30" y="100" text-anchor="middle" font-size="14" fill="currentColor">4</text><circle cx="125" cy="95" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="125" y="100" text-anchor="middle" font-size="14" fill="currentColor">6</text><circle cx="220" cy="95" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="220" y="100" text-anchor="middle" font-size="14" fill="currentColor">9</text><circle cx="75" cy="25" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="75" y="30" text-anchor="middle" font-size="14" fill="currentColor">12</text><circle cx="175" cy="25" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="175" y="30" text-anchor="middle" font-size="14" fill="currentColor">18</text></svg>
<p><b>c)</b></p>
<div class="eq">Minimais: 2 e 3 (nenhum outro elemento de S os divide)<br>Maximais: 12 e 18 (não dividem nenhum outro elemento de S)<br>Mínimo: não existe — teria de dividir todos, mas 2 ∤ 3 e 3 ∤ 2<br>Máximo: não existe — 12 ∤ 18 e 18 ∤ 12</div>
<p>Não é ordem total: 2 e 3 são incomparáveis (2 ∤ 3 e 3 ∤ 2). Outro exemplo: 4 e 9.</p>
<div class="ans">Minimais {2, 3} · maximais {12, 18} · sem mínimo e sem máximo · ordem parcial, não total</div>`,
  k: ['a) 0,4: reflexiva 0,1; antissimétrica 0,15 (precisa usar que são positivos); transitiva 0,15. Com exemplos numéricos em vez de a, b, c genéricos: no máximo 0,15.',
      'b) 0,45: as 8 coberturas corretas (0,3) e a justificativa de laços/transitivas omitidas (0,15). Cada aresta transitiva desenhada: −0,1.',
      'c) 0,4: minimais 0,1; maximais 0,1; “não existe” mínimo e máximo com justificativa 0,1; ordem não total com par incomparável 0,1.'] },

{ n: 4, bimestre: 1, pts: 1.25, topico: 'MDC e MMC · congruência',
  q: `<p class="it"><b>a)</b> (0,5) Calcule mdc(391, 299) pelo algoritmo de Euclides e use o resultado para obter mmc(391, 299).</p>
<p class="it"><b>b)</b> (0,4) Usando o algoritmo de Euclides, mostre que 17 tem inverso módulo 43 e calcule esse inverso.</p>
<p class="it"><b>c)</b> (0,35) Resolva a congruência 17x ≡ 5 (mod 43) e confira a solução.</p>`,
  r: `<p><b>a)</b> Divisões sucessivas:</p>
<div class="mx"><table class="tb2"><tr><th>dividendo</th><th>=</th><th>divisor · quociente</th><th>+ resto</th></tr><tr><td>391</td><td>=</td><td>299 · 1</td><td>+ 92</td></tr><tr><td>299</td><td>=</td><td>92 · 3</td><td>+ 23</td></tr><tr><td>92</td><td>=</td><td>23 · 4</td><td>+ 0</td></tr></table></div>
<p>O último resto não nulo é 23, logo <b>mdc(391, 299) = 23</b>. (Conferência: 391 = 17 · 23 e 299 = 13 · 23.)</p>
<div class="eq">mdc · mmc = a · b ⇒ mmc(391, 299) = 391 · 299 / 23 = 17 · 299 = 5083</div>
<p><b>b)</b> 17 tem inverso mod 43 ⇔ mdc(17, 43) = 1. Euclides:</p>
<div class="eq">43 = 17 · 2 + 9<br>17 = 9 · 1 + 8<br>9 = 8 · 1 + 1 &nbsp;→ mdc(17, 43) = 1 ✓</div>
<p>Voltando (Bézout):</p>
<div class="eq">1 = 9 − 8<br>= 9 − (17 − 9) = 2 · 9 − 17<br>= 2 · (43 − 2 · 17) − 17 = 2 · 43 − 5 · 17</div>
<p>Logo 17 · (−5) ≡ 1 (mod 43), e −5 ≡ 38 (mod 43). O inverso é <b>38</b>. Conferência: 17 · 38 = 646 = 43 · 15 + 1 ✓.</p>
<p><b>c)</b> Multiplicando 17x ≡ 5 (mod 43) pelo inverso 38:</p>
<div class="eq">x ≡ 38 · 5 = 190 ≡ 190 − 4 · 43 = 18 (mod 43)<br>Conferência: 17 · 18 = 306 = 43 · 7 + 5 ⇒ 306 ≡ 5 (mod 43) ✓</div>
<p>Como mdc(17, 43) = 1, a solução é única módulo 43.</p>
<div class="ans">mdc = 23 · mmc = 5083 · 17⁻¹ ≡ 38 · x ≡ 18 (mod 43), isto é, x = 18 + 43t, t ∈ ℤ</div>`,
  k: ['a) 0,5: tabela de Euclides completa (0,3) + mmc pela relação mdc · mmc = a · b (0,2).',
      'b) 0,4: mdc(17, 43) = 1 justificando a existência (0,15) + volta do Euclides até 2·43 − 5·17 = 1 (0,15) + inverso 38 (0,1). Achar 38 por tentativa com conferência: 0,25.',
      'c) 0,35: x ≡ 18 (0,2), conferência substituindo (0,1), “mod 43” escrito / solução geral (0,05).'] },

{ n: 5, bimestre: 2, pts: 1.25, topico: 'Funções · injetora · sobrejetora · bijetora',
  q: `<p class="it"><b>a)</b> (0,4) Sejam A = {1, 2, 3, 4}, B = {a, b, c} e f = {(1, b), (2, a), (3, c), (4, b)}. Justifique que f é função de A em B, dê domínio, contradomínio e imagem e classifique f.</p>
<p class="it"><b>b)</b> (0,5) Seja h: ℕ → ℕ, h(n) = ⌊n/2⌋ (parte inteira de n/2), com ℕ = {0, 1, 2, …}. Decida se h é injetora e se é sobrejetora, provando ou dando contraexemplo.</p>
<p class="it"><b>c)</b> (0,35) Quantas funções existem de A em B? Quantas delas são injetoras? Quantas funções injetoras existem de B em A?</p>`,
  r: `<p><b>a)</b> Cada elemento de A (1, 2, 3 e 4) aparece exatamente uma vez como 1ª coordenada, com imagem em B. Logo f é função.</p>
<div class="eq">D(f) = A = {1, 2, 3, 4} · CD(f) = B = {a, b, c} · Im(f) = {a, b, c}</div>
<p>Não é injetora: 1 ≠ 4 e f(1) = f(4) = b. É sobrejetora: Im(f) = {a, b, c} = CD(f). Logo <b>sobrejetora, não injetora</b> (não bijetora).</p>
<p><b>b)</b> Valores: h(0) = 0, h(1) = 0, h(2) = 1, h(3) = 1, h(4) = 2, …</p>
<p>Não é injetora: 0 ≠ 1 e h(0) = h(1) = 0.</p>
<p>É sobrejetora: dado m ∈ ℕ qualquer, tome n = 2m ∈ ℕ. Então h(2m) = ⌊2m/2⌋ = m. Todo m do contradomínio tem pré-imagem.</p>
<div class="ans">h é sobrejetora e não injetora</div>
<p><b>c)</b> Cada um dos 4 elementos de A escolhe sua imagem entre 3 elementos de B (PFC):</p>
<div class="eq">nº de funções A → B = 3 · 3 · 3 · 3 = 3⁴ = 81<br>Injetoras A → B: 0, pois |A| = 4 > 3 = |B| (pelo princípio da casa dos pombos, dois elementos de A teriam a mesma imagem)<br>Injetoras B → A: 4 · 3 · 2 = A(4, 3) = 24</div>`,
  k: ['a) 0,4: justificar que é função (0,1); D, CD e Im (0,15); classificação com o contraexemplo f(1) = f(4) (0,15).',
      'b) 0,5: não injetora com contraexemplo numérico (0,2); sobrejetora com y genérico e n = 2m (0,3). Mostrar só alguns valores não prova sobrejetividade (máx. 0,1).',
      'c) 0,35: 81 (0,15); 0 injetoras com justificativa |A| > |B| (0,1); 24 (0,1).'] },

{ n: 6, bimestre: 2, pts: 1.25, topico: 'Função composta · função inversa',
  q: `<p>Sejam f: ℝ → ℝ, f(x) = 3x − 4, e g: ℝ − {1/2} → ℝ − {1/2}, g(x) = (x + 3)/(2x − 1).</p>
<p class="it"><b>a)</b> (0,35) Determine (g ∘ f)(x) e o seu domínio.</p>
<p class="it"><b>b)</b> (0,25) Determine (f ∘ g)(x). Vale f ∘ g = g ∘ f?</p>
<p class="it"><b>c)</b> (0,4) Determine f⁻¹ e g⁻¹. O que se observa em g⁻¹?</p>
<p class="it"><b>d)</b> (0,25) Verifique, no ponto x = 3, que (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.</p>`,
  r: `<p><b>a)</b> Primeiro f, depois g:</p>
<div class="eq">(g ∘ f)(x) = g(f(x)) = g(3x − 4) = [(3x − 4) + 3] / [2(3x − 4) − 1] = (3x − 1)/(6x − 9)</div>
<p>Domínio: x ∈ ℝ com f(x) ∈ D(g), isto é, 3x − 4 ≠ 1/2 ⇔ x ≠ 3/2 (o mesmo que 6x − 9 ≠ 0). <b>D(g ∘ f) = ℝ − {3/2}</b>.</p>
<p><b>b)</b></p>
<div class="eq">(f ∘ g)(x) = f(g(x)) = 3 · (x + 3)/(2x − 1) − 4 = [3x + 9 − 4(2x − 1)]/(2x − 1) = (13 − 5x)/(2x − 1), x ≠ 1/2</div>
<p>Não são iguais: (g ∘ f)(0) = (−1)/(−9) = 1/9, enquanto (f ∘ g)(0) = 13/(−1) = −13.</p>
<p><b>c)</b> f é bijetora (afim com coeficiente 3 ≠ 0). y = 3x − 4 ⇒ x = (y + 4)/3. Trocando x ↔ y: <b>f⁻¹(x) = (x + 4)/3</b>, x ∈ ℝ.</p>
<p>Para g: y = (x + 3)/(2x − 1) ⇒ y(2x − 1) = x + 3 ⇒ 2xy − y = x + 3 ⇒ x(2y − 1) = y + 3 ⇒ x = (y + 3)/(2y − 1), que existe para y ≠ 1/2 (logo Im(g) = ℝ − {1/2} e g é bijetora). Trocando x ↔ y:</p>
<div class="eq">g⁻¹(x) = (x + 3)/(2x − 1) = g(x), &nbsp;D(g⁻¹) = ℝ − {1/2}</div>
<p>Observação: <b>g é a sua própria inversa</b> (g ∘ g = id). Conferência: g(0) = −3 e g(−3) = 0/(−7) = 0 ✓.</p>
<p><b>d)</b> (g ∘ f)(3) = (9 − 1)/(18 − 9) = 8/9, então (g ∘ f)⁻¹(8/9) = 3. Pelo outro lado:</p>
<div class="eq">(f⁻¹ ∘ g⁻¹)(8/9) = f⁻¹(g(8/9)) = f⁻¹( (8/9 + 3)/(16/9 − 1) ) = f⁻¹( (35/9)/(7/9) ) = f⁻¹(5) = (5 + 4)/3 = 3 ✓</div>
<div class="ans">g ∘ f = (3x − 1)/(6x − 9), x ≠ 3/2 · f ∘ g = (13 − 5x)/(2x − 1) · f⁻¹ = (x + 4)/3 · g⁻¹ = g</div>`,
  k: ['a) 0,35: substituição com parênteses e simplificação (0,25); domínio x ≠ 3/2 (0,1).',
      'b) 0,25: f ∘ g correta (0,15); não comutatividade com valor numérico (0,1).',
      'c) 0,4: f⁻¹ (0,1); isolamento de x em g com todos os passos (0,2); domínio de g⁻¹ e a observação g⁻¹ = g (0,1).',
      'd) 0,25: cálculo dos dois lados no ponto. Escrever (g ∘ f)⁻¹ = g⁻¹ ∘ f⁻¹ (ordem errada) zera o item.'] },

{ n: 7, bimestre: 2, pts: 1.25, topico: 'Contagem · PFC · arranjo · combinação',
  q: `<p>Um campeonato de e-sports tem 10 equipes, entre elas a equipe X.</p>
<p class="it"><b>a)</b> (0,25) Na fase de grupos, cada equipe enfrenta cada uma das outras exatamente uma vez. Quantos jogos há?</p>
<p class="it"><b>b)</b> (0,3) Quantos pódios (1º, 2º e 3º lugares) são possíveis?</p>
<p class="it"><b>c)</b> (0,35) Em quantos desses pódios a equipe X aparece?</p>
<p class="it"><b>d)</b> (0,35) De quantas formas as 10 equipes podem ser divididas em dois grupos de 5, sendo os grupos chamados “Grupo Norte” e “Grupo Sul”? E se os grupos não tiverem nome?</p>`,
  r: `<p><b>a)</b> Um jogo é um par de equipes, e a ordem não importa (X × Y é o mesmo jogo que Y × X): combinação.</p>
<div class="eq">C(10, 2) = 10!/(2! · 8!) = (10 · 9)/2 = 45 jogos</div>
<p><b>b)</b> A ordem importa (trocar o 1º com o 2º muda o pódio): arranjo.</p>
<div class="eq">A(10, 3) = 10 · 9 · 8 = 720 pódios</div>
<p><b>c)</b> Escolhe-se a posição de X (3 modos) e preenchem-se as outras duas posições, em ordem, com as 9 equipes restantes (PFC):</p>
<div class="eq">3 · 9 · 8 = 216 pódios<br>(Pelo complementar: 720 − A(9, 3) = 720 − 504 = 216 ✓)</div>
<p><b>d)</b> Com nomes: basta escolher as 5 equipes do Grupo Norte; as outras 5 vão para o Sul. Dentro de cada grupo a ordem não importa:</p>
<div class="eq">C(10, 5) = 252 divisões</div>
<p>Sem nomes: cada divisão foi contada duas vezes (escolher {grupo P} para o Norte ou para o Sul gera a mesma divisão), logo 252/2 = <b>126</b>.</p>
<div class="ans">45 · 720 · 216 · 252 (com nomes) e 126 (sem nomes)</div>`,
  k: ['Em cada item: dizer se a ordem importa e por quê (≈ 40% do item), fórmula com números (≈ 30%) e resultado (≈ 30%).',
      'a) 0,25: C(10, 2) = 45. Responder 90 (arranjo) vale 0,05.',
      'b) 0,3: A(10, 3) = 720. Usar C(10, 3) = 120 zera o resultado.',
      'c) 0,35: 3 · 9 · 8 = 216 com o PFC explicado. Esquecer o fator 3 (posição de X): 0,15.',
      'd) 0,35: 252 (0,2) e a divisão por 2 justificada (0,15).'] },

{ n: 8, bimestre: 2, pts: 1.25, topico: 'Sequências · indução matemática',
  q: `<p>Uma sequência é definida por recorrência: <b>a₁ = 3</b> e <b>aₙ = aₙ₋₁ + 2n + 1</b>, para n ≥ 2.</p>
<p class="it"><b>a)</b> (0,25) Calcule a₂, a₃, a₄ e a₅. A sequência é uma PA? Justifique.</p>
<p class="it"><b>b)</b> (0,2) Observando os termos, proponha uma fórmula fechada para aₙ.</p>
<p class="it"><b>c)</b> (0,8) Prove, por indução matemática, que aₙ = n(n + 2) para todo n ≥ 1.</p>`,
  r: `<p><b>a)</b></p>
<div class="eq">a₂ = a₁ + 2·2 + 1 = 3 + 5 = 8<br>a₃ = 8 + 2·3 + 1 = 15<br>a₄ = 15 + 2·4 + 1 = 24<br>a₅ = 24 + 2·5 + 1 = 35</div>
<p>Não é PA: a₂ − a₁ = 5 e a₃ − a₂ = 7 (as diferenças não são constantes).</p>
<p><b>b)</b> 3 = 1·3, 8 = 2·4, 15 = 3·5, 24 = 4·6, 35 = 5·7. Conjectura: <b>aₙ = n(n + 2)</b> (= (n + 1)² − 1).</p>
<p><b>c)</b> <b>Afirmação.</b> P(n): aₙ = n(n + 2), para n ≥ 1.</p>
<p><b>Base (n = 1).</b> Pela definição, a₁ = 3; pela fórmula, 1·(1 + 2) = 3. Iguais ⇒ P(1) é verdadeira.</p>
<p><b>Hipótese de indução.</b> Suponha que, para algum k ≥ 1, P(k) é verdadeira: a<sub>k</sub> = k(k + 2).</p>
<p><b>Passo.</b> Queremos provar P(k + 1): a<sub>k+1</sub> = (k + 1)(k + 3). Pela recorrência (com n = k + 1 ≥ 2):</p>
<div class="eq">a<sub>k+1</sub> = a<sub>k</sub> + 2(k + 1) + 1<br>= k(k + 2) + 2k + 3 &nbsp;&nbsp;(pela HI)<br>= k² + 4k + 3<br>= (k + 1)(k + 3) &nbsp;&nbsp;(pois (k + 1)(k + 3) = k² + 4k + 3)</div>
<p>Logo P(k) ⇒ P(k + 1).</p>
<p><b>Conclusão.</b> Pelo Princípio da Indução Matemática, aₙ = n(n + 2) para todo n ≥ 1.</p>
<div class="ans">aₙ = n(n + 2) · a₅ = 35 ✓ (5 · 7)</div>`,
  k: ['a) 0,25: quatro termos (0,15) e “não é PA” com as diferenças 5 e 7 (0,1).',
      'b) 0,2: fórmula coerente com os termos.',
      'c) 0,8: afirmação 0,05; base 0,15; hipótese escrita para k 0,15; passo usando a recorrência e indicando onde entra a HI 0,35; conclusão 0,1. Supor P(k + 1) zera o passo; conferir n = 1, 2, 3 não é prova (máx. 0,15).'] }
] },

/* ======================================================================
   PROVA B
   ====================================================================== */
{ id: 'B', titulo: 'Prova prevista B', questoes: [

{ n: 1, bimestre: 1, pts: 1.25, topico: 'Conjuntos · prova por dupla inclusão · partes · produto',
  q: `<p class="it"><b>a)</b> (0,55) Prove, por dupla inclusão, que para quaisquer conjuntos A, B e C: <b>A − (B ∪ C) = (A − B) ∩ (A − C)</b>.</p>
<p class="it"><b>b)</b> (0,3) Confira a igualdade com U = {1, 2, …, 8}, A = {1, 2, 3, 4, 5, 6}, B = {2, 4, 8} e C = {3, 4, 7}.</p>
<p class="it"><b>c)</b> (0,4) Com os conjuntos do item b, calcule |P(A − B)|, |(A − B) × C| e |P(A) ∩ P(B)|, justificando.</p>`,
  r: `<p><b>a)</b> (⊆) Seja x ∈ A − (B ∪ C). Então x ∈ A e x ∉ B ∪ C. Como x ∉ B ∪ C, x ∉ B <i>e</i> x ∉ C. Assim x ∈ A e x ∉ B, isto é, x ∈ A − B; e x ∈ A e x ∉ C, isto é, x ∈ A − C. Logo x ∈ (A − B) ∩ (A − C).</p>
<p>(⊇) Seja x ∈ (A − B) ∩ (A − C). Então x ∈ A − B (x ∈ A, x ∉ B) e x ∈ A − C (x ∈ A, x ∉ C). Como x ∉ B e x ∉ C, temos x ∉ B ∪ C. Com x ∈ A, segue x ∈ A − (B ∪ C).</p>
<p>Pelas duas inclusões, A − (B ∪ C) = (A − B) ∩ (A − C). ∎</p>
<p><b>b)</b></p>
<div class="eq">B ∪ C = {2, 3, 4, 7, 8} ⇒ A − (B ∪ C) = {1, 5, 6}<br>A − B = {1, 3, 5, 6} · A − C = {1, 2, 5, 6} ⇒ (A − B) ∩ (A − C) = {1, 5, 6} ✓</div>
<p><b>c)</b></p>
<div class="eq">|A − B| = 4 ⇒ |P(A − B)| = 2⁴ = 16<br>|(A − B) × C| = |A − B| · |C| = 4 · 3 = 12<br>X ∈ P(A) ∩ P(B) ⇔ X ⊆ A e X ⊆ B ⇔ X ⊆ A ∩ B, logo P(A) ∩ P(B) = P(A ∩ B)<br>A ∩ B = {2, 4} ⇒ |P(A) ∩ P(B)| = 2² = 4 &nbsp;(são ∅, {2}, {4}, {2, 4})</div>
<div class="ans">{1, 5, 6} nos dois lados · 16 · 12 · 4</div>`,
  k: ['a) 0,55: inclusão ⊆ com elemento genérico (0,25); inclusão ⊇ (0,25); conclusão (0,05). Diagrama de Venn ou exemplo numérico não é prova (máx. 0,15).',
      'b) 0,3: os dois lados calculados (0,15 cada).',
      'c) 0,4: 16 (0,1); 12 (0,1); 4 com a justificativa P(A) ∩ P(B) = P(A ∩ B) ou listando os subconjuntos (0,2).'] },

{ n: 2, bimestre: 1, pts: 1.25, topico: 'Relação de equivalência · classes · dígrafo',
  q: `<p>Em ℤ, defina a relação <b>a R b ⇔ 5 | (2a + 3b)</b>.</p>
<p class="it"><b>a)</b> (0,6) Prove que R é uma relação de equivalência.</p>
<p class="it"><b>b)</b> (0,3) Mostre que a R b ⇔ a ≡ b (mod 5) e descreva as classes de equivalência.</p>
<p class="it"><b>c)</b> (0,35) Considere a restrição de R ao conjunto A = {1, 2, 3, 6, 7, 8}. Liste os pares, descreva o dígrafo e dê a partição de A induzida por R.</p>`,
  r: `<p><b>a)</b> Sejam a, b, c ∈ ℤ.</p>
<p>Reflexiva: 2a + 3a = 5a = 5 · a, logo 5 | (2a + 3a) e a R a. ✓</p>
<p>Simétrica: se a R b, então 2a + 3b = 5m (m ∈ ℤ). Daí 2b + 3a = 5a + 5b − (2a + 3b) = 5(a + b − m), logo 5 | (2b + 3a) e b R a. ✓</p>
<p>Transitiva: se a R b e b R c, então 2a + 3b = 5m e 2b + 3c = 5p. Somando: 2a + 5b + 3c = 5(m + p) ⇒ 2a + 3c = 5(m + p − b), logo a R c. ✓</p>
<p>Portanto R é reflexiva, simétrica e transitiva: relação de equivalência.</p>
<p><b>b)</b> Como 2a + 3b = 2(a − b) + 5b:</p>
<div class="eq">5 | (2a + 3b) ⇔ 5 | 2(a − b) ⇔ 5 | (a − b) &nbsp;(pois mdc(2, 5) = 1) ⇔ a ≡ b (mod 5)</div>
<p>Então as classes são as classes residuais módulo 5:</p>
<div class="eq">[0] = {…, −5, 0, 5, 10, …} · [1] = {…, −4, 1, 6, 11, …} · [2] = {…, −3, 2, 7, 12, …}<br>[3] = {…, −2, 3, 8, 13, …} · [4] = {…, −1, 4, 9, 14, …} &nbsp;→ ℤ = [0] ∪ [1] ∪ [2] ∪ [3] ∪ [4] (disjuntas)</div>
<p><b>c)</b> Em A, a R b ⇔ a e b têm o mesmo resto na divisão por 5:</p>
<div class="eq">R|<sub>A</sub> = {(1, 1), (2, 2), (3, 3), (6, 6), (7, 7), (8, 8), (1, 6), (6, 1), (2, 7), (7, 2), (3, 8), (8, 3)} &nbsp;(12 pares)</div>
<p>Dígrafo: laço em cada um dos 6 vértices e setas nos dois sentidos entre 1 e 6, entre 2 e 7 e entre 3 e 8.</p>
<svg viewBox="0 0 330 120" width="330" height="120" role="img" aria-label="Dígrafo da restrição de R" style="max-width:100%;height:auto;display:block;margin:8px 0"><defs><marker id="mkB2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><line x1="46.0" y1="90.0" x2="84.0" y2="90.0" stroke="currentColor" stroke-width="1.4" marker-start="url(#mkB2)" marker-end="url(#mkB2)"/><line x1="156.0" y1="90.0" x2="194.0" y2="90.0" stroke="currentColor" stroke-width="1.4" marker-start="url(#mkB2)" marker-end="url(#mkB2)"/><line x1="266.0" y1="90.0" x2="299.0" y2="90.0" stroke="currentColor" stroke-width="1.4" marker-start="url(#mkB2)" marker-end="url(#mkB2)"/><path d="M22,77 C8,48 52,48 38,77" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkB2)"/><path d="M92,77 C78,48 122,48 108,77" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkB2)"/><path d="M132,77 C118,48 162,48 148,77" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkB2)"/><path d="M202,77 C188,48 232,48 218,77" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkB2)"/><path d="M242,77 C228,48 272,48 258,77" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkB2)"/><path d="M307,77 C293,48 337,48 323,77" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkB2)"/><circle cx="30" cy="90" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="30" y="95" text-anchor="middle" font-size="14" fill="currentColor">1</text><circle cx="100" cy="90" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="100" y="95" text-anchor="middle" font-size="14" fill="currentColor">6</text><circle cx="140" cy="90" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="140" y="95" text-anchor="middle" font-size="14" fill="currentColor">2</text><circle cx="210" cy="90" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="210" y="95" text-anchor="middle" font-size="14" fill="currentColor">7</text><circle cx="250" cy="90" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="250" y="95" text-anchor="middle" font-size="14" fill="currentColor">3</text><circle cx="315" cy="90" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="315" y="95" text-anchor="middle" font-size="14" fill="currentColor">8</text></svg>
<div class="ans">Partição de A: {{1, 6}, {2, 7}, {3, 8}}</div>`,
  k: ['a) 0,6: 0,2 por propriedade, com a, b, c genéricos e o inteiro m explícito. Verificar com números não prova.',
      'b) 0,3: equivalência com a ≡ b (mod 5) justificada (0,15) e as 5 classes (0,15).',
      'c) 0,35: 12 pares (0,15; esquecer os laços −0,1); dígrafo (0,1); partição (0,1).'] },

{ n: 3, bimestre: 1, pts: 1.25, topico: 'MDC e MMC · Euclides · problema',
  q: `<p class="it"><b>a)</b> (0,45) Calcule mdc(2024, 1449) pelo algoritmo de Euclides.</p>
<p class="it"><b>b)</b> (0,35) Fatore 2024 e 1449, confira o mdc e calcule mmc(2024, 1449) de duas maneiras.</p>
<p class="it"><b>c)</b> (0,45) Três linhas de ônibus saem juntas de um terminal às 6h. A linha 1 parte a cada 20 min, a linha 2 a cada 30 min e a linha 3 a cada 45 min. A que horas as três voltam a sair juntas pela primeira vez? Quantas vezes as três saem juntas entre 6h e 18h, contando os dois horários?</p>`,
  r: `<p><b>a)</b></p>
<div class="mx"><table class="tb2"><tr><th>dividendo</th><th>=</th><th>divisor · quociente</th><th>+ resto</th></tr><tr><td>2024</td><td>=</td><td>1449 · 1</td><td>+ 575</td></tr><tr><td>1449</td><td>=</td><td>575 · 2</td><td>+ 299</td></tr><tr><td>575</td><td>=</td><td>299 · 1</td><td>+ 276</td></tr><tr><td>299</td><td>=</td><td>276 · 1</td><td>+ 23</td></tr><tr><td>276</td><td>=</td><td>23 · 12</td><td>+ 0</td></tr></table></div>
<p>Último resto não nulo: <b>mdc(2024, 1449) = 23</b>.</p>
<p><b>b)</b></p>
<div class="eq">2024 = 2³ · 11 · 23 &nbsp;&nbsp; 1449 = 3² · 7 · 23<br>mdc = primos comuns com menor expoente = 23 ✓<br>mmc = todos os primos com maior expoente = 2³ · 3² · 7 · 11 · 23 = 127 512<br>Pela relação: mmc = 2024 · 1449 / 23 = 2024 · 63 = 127 512 ✓</div>
<p><b>c)</b> As saídas da linha i acontecem nos múltiplos do seu intervalo (a partir das 6h); as três coincidem nos múltiplos comuns, e a primeira vez é no <b>mmc</b>:</p>
<div class="eq">20 = 2² · 5 &nbsp; 30 = 2 · 3 · 5 &nbsp; 45 = 3² · 5<br>mmc(20, 30, 45) = 2² · 3² · 5 = 180 min = 3 h</div>
<p>Primeira coincidência após 6h: <b>9h</b>. As coincidências ocorrem a cada 3 h: 6h, 9h, 12h, 15h e 18h.</p>
<div class="ans">mdc = 23 · mmc = 127 512 · ônibus: 9h; 5 saídas conjuntas entre 6h e 18h</div>`,
  k: ['a) 0,45: tabela completa com todas as divisões (0,35) e conclusão (0,1). Errar um quociente e propagar: máx. 0,2.',
      'b) 0,35: fatorações (0,15); mmc por fatoração (0,1) e pela relação mdc · mmc = a · b (0,1).',
      'c) 0,45: identificar que é mmc e por quê (0,15); mmc = 180 (0,15); 9h e 5 vezes (0,15).'] },

{ n: 4, bimestre: 1, pts: 1.25, topico: 'Congruência · potências · equação linear',
  q: `<p class="it"><b>a)</b> (0,4) Determine o resto da divisão de 5<sup>2026</sup> por 13.</p>
<p class="it"><b>b)</b> (0,45) Resolva 9x ≡ 6 (mod 15), dando todas as soluções módulo 15.</p>
<p class="it"><b>c)</b> (0,4) Mostre que, para todo inteiro n, n² ≡ 0 ou n² ≡ 1 (mod 4). Conclua que 2027 não é soma de dois quadrados perfeitos.</p>`,
  r: `<p><b>a)</b> Potências de 5 módulo 13 até achar o ciclo:</p>
<div class="eq">5¹ ≡ 5 (mod 13)<br>5² = 25 ≡ 12 ≡ −1 (mod 13)<br>5⁴ = (5²)² ≡ (−1)² = 1 (mod 13)</div>
<p>Como 2026 = 4 · 506 + 2:</p>
<div class="eq">5<sup>2026</sup> = (5⁴)<sup>506</sup> · 5² ≡ 1<sup>506</sup> · 12 ≡ 12 (mod 13)</div>
<div class="ans">Resto 12</div>
<p><b>b)</b> d = mdc(9, 15) = 3 e 3 | 6, logo há exatamente 3 soluções módulo 15. Dividindo a, b e o módulo por 3:</p>
<div class="eq">9x ≡ 6 (mod 15) ⇔ 3x ≡ 2 (mod 5)<br>Inverso de 3 mod 5 é 2 (3 · 2 = 6 ≡ 1), então x ≡ 2 · 2 = 4 (mod 5)<br>Soluções mod 15: x ≡ 4, 9, 14 (mod 15)</div>
<p>Conferência: 9·4 = 36 = 2·15 + 6 ✓; 9·9 = 81 = 5·15 + 6 ✓; 9·14 = 126 = 8·15 + 6 ✓.</p>
<p><b>c)</b> Todo inteiro n é congruente a 0, 1, 2 ou 3 (mod 4). Como n ≡ r ⇒ n² ≡ r²:</p>
<div class="eq">n ≡ 0 ⇒ n² ≡ 0 &nbsp;|&nbsp; n ≡ 1 ⇒ n² ≡ 1 &nbsp;|&nbsp; n ≡ 2 ⇒ n² ≡ 4 ≡ 0 &nbsp;|&nbsp; n ≡ 3 ⇒ n² ≡ 9 ≡ 1 &nbsp;(mod 4)</div>
<p>Logo n² ≡ 0 ou 1 (mod 4). A soma de dois quadrados é então ≡ 0 + 0, 0 + 1 ou 1 + 1, isto é, ≡ 0, 1 ou 2 (mod 4) — nunca 3. Mas 2027 = 4 · 506 + 3 ≡ 3 (mod 4). Logo <b>2027 não é soma de dois quadrados</b>. ∎</p>`,
  k: ['a) 0,4: ciclo 5⁴ ≡ 1 (0,2); redução do expoente 2026 = 4·506 + 2 (0,1); resto 12 (0,1). “mod 13” ausente nas linhas: −0,05.',
      'b) 0,45: d = 3, 3 | 6 e “3 soluções” (0,15); redução para 3x ≡ 2 (mod 5) (0,15); as três soluções com conferência (0,15). Dividir só um lado (3x ≡ 2 mod 15): máx. 0,1.',
      'c) 0,4: os 4 casos (0,2); argumento da soma ≡ 0, 1, 2 (0,1); 2027 ≡ 3 e conclusão (0,1).'] },

{ n: 5, bimestre: 2, pts: 1.25, topico: 'Funções reais · domínio · imagem · classificação',
  q: `<p class="it"><b>a)</b> (0,3) Determine o domínio de f(x) = √(6 − 2x) / (x + 1).</p>
<p class="it"><b>b)</b> (0,55) Seja g: ℝ → ℝ, g(x) = x² − 6x + 10. Determine Im(g) e decida se g é injetora e se é sobrejetora. Restrinja domínio e contradomínio para que g fique bijetora.</p>
<p class="it"><b>c)</b> (0,4) Prove que h: ℝ → ℝ, h(x) = 5 − 2x, é bijetora.</p>`,
  r: `<p><b>a)</b> Duas condições: radicando ≥ 0 e denominador ≠ 0.</p>
<div class="eq">6 − 2x ≥ 0 ⇔ x ≤ 3 &nbsp;&nbsp; e &nbsp;&nbsp; x + 1 ≠ 0 ⇔ x ≠ −1<br>D(f) = {x ∈ ℝ | x ≤ 3 e x ≠ −1} = (−∞, −1) ∪ (−1, 3]</div>
<p><b>b)</b> Completando quadrado: g(x) = (x − 3)² + 1. Como (x − 3)² ≥ 0, g(x) ≥ 1, e todo y ≥ 1 é atingido (x = 3 + √(y − 1)). Logo <b>Im(g) = [1, +∞)</b>.</p>
<p>Não é injetora: 2 ≠ 4 e g(2) = 4 − 12 + 10 = 2 = 16 − 24 + 10 = g(4).</p>
<p>Não é sobrejetora: 0 ∈ CD(g) = ℝ, mas 0 ∉ Im(g) (g(x) ≥ 1 para todo x).</p>
<p>Restrição: g: [3, +∞) → [1, +∞) é bijetora. Injetora: se x₁, x₂ ≥ 3 e (x₁ − 3)² + 1 = (x₂ − 3)² + 1, então (x₁ − 3)² = (x₂ − 3)² com x₁ − 3, x₂ − 3 ≥ 0, logo x₁ − 3 = x₂ − 3 e x₁ = x₂. Sobrejetora: dado y ≥ 1, x = 3 + √(y − 1) ≥ 3 e g(x) = y.</p>
<p><b>c)</b> Injetora: h(x₁) = h(x₂) ⇒ 5 − 2x₁ = 5 − 2x₂ ⇒ −2x₁ = −2x₂ ⇒ x₁ = x₂. ✓</p>
<p>Sobrejetora: dado y ∈ ℝ qualquer, tome x = (5 − y)/2 ∈ ℝ. Então h(x) = 5 − 2 · (5 − y)/2 = 5 − (5 − y) = y. ✓</p>
<div class="ans">D(f) = (−∞, −1) ∪ (−1, 3] · Im(g) = [1, +∞), g nem injetora nem sobrejetora · h bijetora</div>`,
  k: ['a) 0,3: as duas condições (0,2) e a resposta em intervalo ou conjunto (0,1). Esquecer x ≠ −1: 0,15.',
      'b) 0,55: Im(g) com justificativa (0,15); não injetora com contraexemplo (0,1); não sobrejetora com y sem pré-imagem (0,1); restrição correta e justificada (0,2).',
      'c) 0,4: injetora com x₁, x₂ genéricos (0,2); sobrejetora com y genérico e conferência h(x) = y (0,2).'] },

{ n: 6, bimestre: 2, pts: 1.25, topico: 'Função composta · inversa da composta',
  q: `<p class="it"><b>a)</b> (0,5) Sejam f(x) = x² + 1 e g(x) = √(x − 2). Determine f ∘ g e g ∘ f, cada uma com seu domínio.</p>
<p class="it"><b>b)</b> (0,35) Sabendo que p(x) = 4x − 1 e (q ∘ p)(x) = 8x + 3 para todo x real, determine q(x).</p>
<p class="it"><b>c)</b> (0,4) Determine (q ∘ p)⁻¹ e verifique que (q ∘ p)⁻¹ = p⁻¹ ∘ q⁻¹.</p>`,
  r: `<p><b>a)</b></p>
<div class="eq">(f ∘ g)(x) = f(√(x − 2)) = (√(x − 2))² + 1 = (x − 2) + 1 = x − 1</div>
<p>Domínio: só entram x com g(x) definido, isto é, x − 2 ≥ 0. <b>D(f ∘ g) = [2, +∞)</b> (a expressão x − 1 é simples, mas o domínio <i>não</i> é ℝ).</p>
<div class="eq">(g ∘ f)(x) = g(x² + 1) = √((x² + 1) − 2) = √(x² − 1)</div>
<p>Domínio: x² − 1 ≥ 0 ⇔ x ≤ −1 ou x ≥ 1. <b>D(g ∘ f) = (−∞, −1] ∪ [1, +∞)</b>.</p>
<p><b>b)</b> q(p(x)) = q(4x − 1) = 8x + 3. Fazendo t = 4x − 1, isto é, x = (t + 1)/4:</p>
<div class="eq">q(t) = 8 · (t + 1)/4 + 3 = 2(t + 1) + 3 = 2t + 5 ⇒ q(x) = 2x + 5<br>Conferência: q(p(x)) = 2(4x − 1) + 5 = 8x + 3 ✓</div>
<p><b>c)</b> (q ∘ p)(x) = 8x + 3 é afim com coeficiente 8 ≠ 0, logo bijetora. y = 8x + 3 ⇒ x = (y − 3)/8:</p>
<div class="eq">(q ∘ p)⁻¹(x) = (x − 3)/8</div>
<p>p⁻¹: y = 4x − 1 ⇒ p⁻¹(x) = (x + 1)/4. q⁻¹: y = 2x + 5 ⇒ q⁻¹(x) = (x − 5)/2. Então:</p>
<div class="eq">(p⁻¹ ∘ q⁻¹)(x) = p⁻¹((x − 5)/2) = [(x − 5)/2 + 1]/4 = [(x − 3)/2]/4 = (x − 3)/8 = (q ∘ p)⁻¹(x) ✓</div>
<div class="ans">f ∘ g = x − 1 em [2, +∞) · g ∘ f = √(x² − 1) em |x| ≥ 1 · q(x) = 2x + 5 · (q ∘ p)⁻¹ = (x − 3)/8</div>`,
  k: ['a) 0,5: cada composta 0,25 (expressão 0,15 + domínio 0,1). Dar D(f ∘ g) = ℝ perde 0,1.',
      'b) 0,35: substituição t = 4x − 1 (ou comparação de coeficientes) (0,25) e conferência (0,1).',
      'c) 0,4: (q ∘ p)⁻¹ (0,15); p⁻¹ e q⁻¹ (0,1); composição na ordem p⁻¹ ∘ q⁻¹ e igualdade (0,15).'] },

{ n: 7, bimestre: 2, pts: 1.25, topico: 'Contagem · permutação simples',
  q: `<p>Considere os anagramas da palavra <b>PRIMOS</b>.</p>
<p class="it"><b>a)</b> (0,25) Quantos são?</p>
<p class="it"><b>b)</b> (0,35) Quantos começam e terminam por consoante?</p>
<p class="it"><b>c)</b> (0,35) Quantos têm as vogais juntas?</p>
<p class="it"><b>d)</b> (0,3) Quantos têm as vogais separadas?</p>`,
  r: `<p>PRIMOS tem 6 letras distintas: consoantes P, R, M, S (4) e vogais I, O (2).</p>
<p><b>a)</b> Permutação simples das 6 letras: <b>P(6) = 6! = 720</b>.</p>
<p><b>b)</b> PFC, começando pelas posições restritas:</p>
<div class="eq">1ª letra: 4 consoantes · última letra: 3 consoantes restantes · meio: 4 letras em 4 posições = 4!<br>4 · 3 · 4! = 12 · 24 = 288</div>
<p><b>c)</b> Trata-se o bloco [IO] como uma letra: P, R, M, S, [IO] são 5 objetos, permutados de 5! modos; dentro do bloco, I e O trocam de 2! modos.</p>
<div class="eq">5! · 2! = 120 · 2 = 240</div>
<p><b>d)</b> Pelo complementar (separadas = total − juntas):</p>
<div class="eq">720 − 240 = 480</div>
<div class="ans">720 · 288 · 240 · 480</div>`,
  k: ['a) 0,25: 6! = 720 identificando permutação simples.',
      'b) 0,35: PFC descrito posição a posição (0,2) e 288 (0,15). Usar 4 · 4 · 4!: 0,1.',
      'c) 0,35: bloco (0,15) e o fator 2! (0,1) e resultado (0,1). Esquecer 2!: 0,2.',
      'd) 0,3: complementar justificado (0,2) e 480 (0,1).'] },

{ n: 8, bimestre: 2, pts: 1.25, topico: 'Sequências (PG) · indução matemática',
  q: `<p class="it"><b>a)</b> (0,35) Numa PG, a₂ = 6 e a₅ = 162. Determine a razão q, o primeiro termo, o termo geral e a soma S₆ dos 6 primeiros termos.</p>
<p class="it"><b>b)</b> (0,5) Prove, por indução, que a soma dos n primeiros termos dessa PG é <b>Sₙ = 3ⁿ − 1</b>, para todo n ≥ 1.</p>
<p class="it"><b>c)</b> (0,4) Prove, por indução, que 8 | (9ⁿ − 1) para todo n ≥ 1.</p>`,
  r: `<p><b>a)</b></p>
<div class="eq">a₅ = a₂ · q³ ⇒ 162 = 6 · q³ ⇒ q³ = 27 ⇒ q = 3<br>a₁ = a₂ / q = 2 · termo geral: aₙ = 2 · 3ⁿ⁻¹<br>S₆ = a₁(q⁶ − 1)/(q − 1) = 2(729 − 1)/2 = 728 &nbsp;(conferência: 2 + 6 + 18 + 54 + 162 + 486 = 728 ✓)</div>
<p><b>b)</b> <b>Afirmação.</b> P(n): 2 + 2·3 + 2·3² + … + 2·3ⁿ⁻¹ = 3ⁿ − 1.</p>
<p><b>Base (n = 1).</b> Lado esquerdo: 2. Lado direito: 3¹ − 1 = 2. P(1) verdadeira.</p>
<p><b>Hipótese de indução.</b> Para algum k ≥ 1: 2 + 2·3 + … + 2·3<sup>k−1</sup> = 3<sup>k</sup> − 1.</p>
<p><b>Passo.</b> Queremos: 2 + … + 2·3<sup>k−1</sup> + 2·3<sup>k</sup> = 3<sup>k+1</sup> − 1.</p>
<div class="eq">2 + … + 2·3<sup>k−1</sup> + 2·3<sup>k</sup> = (3<sup>k</sup> − 1) + 2·3<sup>k</sup> &nbsp;&nbsp;(pela HI)<br>= 3·3<sup>k</sup> − 1 = 3<sup>k+1</sup> − 1</div>
<p><b>Conclusão.</b> Pelo Princípio da Indução, Sₙ = 3ⁿ − 1 para todo n ≥ 1.</p>
<p><b>c)</b> <b>Afirmação.</b> P(n): 8 | (9ⁿ − 1), isto é, 9ⁿ − 1 = 8m para algum m ∈ ℤ.</p>
<p><b>Base (n = 1).</b> 9¹ − 1 = 8 = 8 · 1. P(1) verdadeira.</p>
<p><b>Hipótese de indução.</b> Para algum k ≥ 1, 9<sup>k</sup> − 1 = 8m, com m ∈ ℤ (ou seja, 9<sup>k</sup> = 8m + 1).</p>
<p><b>Passo.</b> Queremos 8 | (9<sup>k+1</sup> − 1).</p>
<div class="eq">9<sup>k+1</sup> − 1 = 9 · 9<sup>k</sup> − 1 = 9(8m + 1) − 1 &nbsp;&nbsp;(pela HI)<br>= 72m + 8 = 8(9m + 1), e 9m + 1 ∈ ℤ</div>
<p>Logo 8 | (9<sup>k+1</sup> − 1). <b>Conclusão.</b> Pelo Princípio da Indução, 8 | (9ⁿ − 1) para todo n ≥ 1.</p>
<div class="ans">q = 3, a₁ = 2, aₙ = 2·3ⁿ⁻¹, S₆ = 728 · as duas induções provadas</div>`,
  k: ['a) 0,35: q = 3 (0,15); a₁ e termo geral (0,1); S₆ = 728 (0,1).',
      'b) 0,5: base 0,1; HI 0,1; passo separando o último termo e marcando a HI 0,25; conclusão 0,05.',
      'c) 0,4: base 0,05; HI como 9ᵏ − 1 = 8m 0,1; passo chegando a 8 · (inteiro) 0,2; conclusão 0,05.'] }
] },

/* ======================================================================
   PROVA C
   ====================================================================== */
{ id: 'C', titulo: 'Prova prevista C', questoes: [

{ n: 1, bimestre: 1, pts: 1.25, topico: 'Produto cartesiano · conjunto das partes',
  q: `<p>Sejam <b>A = {a, b}</b> e <b>B = {b, c, d}</b>.</p>
<p class="it"><b>a)</b> (0,35) Determine A × B, B × A e (A × B) ∩ (B × A).</p>
<p class="it"><b>b)</b> (0,3) Quantas relações de A em B existem? Justifique usando P(A × B).</p>
<p class="it"><b>c)</b> (0,25) Determine P(A) ∩ P(B) e o número de elementos de P(A) ∪ P(B).</p>
<p class="it"><b>d)</b> (0,35) Prove que, para quaisquer conjuntos X e Y, (X × Y) ∩ (Y × X) = (X ∩ Y) × (X ∩ Y). Confira com o item a.</p>`,
  r: `<p><b>a)</b></p>
<div class="eq">A × B = {(a, b), (a, c), (a, d), (b, b), (b, c), (b, d)} &nbsp;(2 · 3 = 6 pares)<br>B × A = {(b, a), (b, b), (c, a), (c, b), (d, a), (d, b)}<br>(A × B) ∩ (B × A) = {(b, b)}</div>
<p>Note que A × B ≠ B × A: por exemplo, (a, c) ∈ A × B, mas (a, c) ∉ B × A.</p>
<p><b>b)</b> Uma relação de A em B é, por definição, um subconjunto de A × B. Então o conjunto das relações é P(A × B):</p>
<div class="eq">|P(A × B)| = 2<sup>|A × B|</sup> = 2<sup>6</sup> = 64 relações</div>
<p><b>c)</b> Um conjunto está em P(A) ∩ P(B) ⇔ está contido em A e em B ⇔ está contido em A ∩ B = {b}:</p>
<div class="eq">P(A) ∩ P(B) = P({b}) = {∅, {b}}<br>|P(A) ∪ P(B)| = |P(A)| + |P(B)| − |P(A) ∩ P(B)| = 4 + 8 − 2 = 10</div>
<p><b>d)</b> (⊆) Seja (x, y) ∈ (X × Y) ∩ (Y × X). De (x, y) ∈ X × Y: x ∈ X e y ∈ Y. De (x, y) ∈ Y × X: x ∈ Y e y ∈ X. Logo x ∈ X ∩ Y e y ∈ X ∩ Y, isto é, (x, y) ∈ (X ∩ Y) × (X ∩ Y).</p>
<p>(⊇) Seja (x, y) ∈ (X ∩ Y) × (X ∩ Y). Então x, y ∈ X e x, y ∈ Y. Assim x ∈ X e y ∈ Y, logo (x, y) ∈ X × Y; e x ∈ Y, y ∈ X, logo (x, y) ∈ Y × X. Portanto (x, y) está na interseção. ∎</p>
<p>Conferência: A ∩ B = {b} ⇒ (A ∩ B) × (A ∩ B) = {(b, b)}, igual ao item a ✓.</p>
<div class="ans">(A × B) ∩ (B × A) = {(b, b)} · 64 relações · P(A) ∩ P(B) = {∅, {b}} · |P(A) ∪ P(B)| = 10</div>`,
  k: ['a) 0,35: A × B (0,15), B × A (0,1), interseção (0,1). Usar chaves no lugar de parênteses nos pares: −0,1.',
      'b) 0,3: relação ⊆ A × B (0,15) e 2⁶ = 64 (0,15).',
      'c) 0,25: P(A) ∩ P(B) (0,15) e 10 (0,1). Responder 12 (sem tirar a interseção): 0,1.',
      'd) 0,35: as duas inclusões com par genérico (0,15 cada) e conferência (0,05).'] },

{ n: 2, bimestre: 1, pts: 1.25, topico: 'Relações · matriz · fecho transitivo (Warshall)',
  q: `<p>Seja A = {a, b, c, d} e <b>R = {(a, b), (b, c), (c, d), (d, b)}</b>.</p>
<p class="it"><b>a)</b> (0,2) Dê a matriz de R e descreva seu dígrafo.</p>
<p class="it"><b>b)</b> (0,4) Verifique se R é reflexiva, simétrica, antissimétrica e transitiva.</p>
<p class="it"><b>c)</b> (0,45) Calcule o fecho transitivo t(R) pelo algoritmo de Warshall, mostrando as matrizes intermediárias.</p>
<p class="it"><b>d)</b> (0,2) t(R) é antissimétrica? t(R) é ordem parcial? Justifique.</p>`,
  r: `<p><b>a)</b> Matriz (ordem a, b, c, d):</p>
<div class="mx"><table class="mat"><tr><th>R</th><th>a</th><th>b</th><th>c</th><th>d</th></tr><tr><th>a</th><td>0</td><td class="one">1</td><td>0</td><td>0</td></tr><tr><th>b</th><td>0</td><td>0</td><td class="one">1</td><td>0</td></tr><tr><th>c</th><td>0</td><td>0</td><td>0</td><td class="one">1</td></tr><tr><th>d</th><td>0</td><td class="one">1</td><td>0</td><td>0</td></tr></table></div>
<p>Dígrafo: a → b, e o ciclo b → c → d → b; nenhum laço.</p>
<svg viewBox="0 0 260 170" width="260" height="170" role="img" aria-label="Dígrafo de R" style="max-width:100%;height:auto;display:block;margin:8px 0"><defs><marker id="mkC2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><line x1="45.0" y1="85.0" x2="94.0" y2="85.0" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkC2)"/><line x1="123.1" y1="77.8" x2="196.0" y2="37.7" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkC2)"/><line x1="210.0" y1="45.0" x2="210.0" y2="124.0" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkC2)"/><line x1="196.9" y1="132.8" x2="124.0" y2="92.7" stroke="currentColor" stroke-width="1.4" marker-end="url(#mkC2)"/><circle cx="30" cy="85" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="30" y="90" text-anchor="middle" font-size="14" fill="currentColor">a</text><circle cx="110" cy="85" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="110" y="90" text-anchor="middle" font-size="14" fill="currentColor">b</text><circle cx="210" cy="30" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="210" y="35" text-anchor="middle" font-size="14" fill="currentColor">c</text><circle cx="210" cy="140" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="210" y="145" text-anchor="middle" font-size="14" fill="currentColor">d</text></svg>
<p><b>b)</b></p>
<p>Reflexiva: <span class="no">não</span>, (a, a) ∉ R (não há nenhum laço).</p>
<p>Simétrica: <span class="no">não</span>, (a, b) ∈ R e (b, a) ∉ R.</p>
<p>Antissimétrica: <span class="ok">sim</span>; nenhum dos pares (a, b), (b, c), (c, d), (d, b) tem o par de volta em R ((b, a), (c, b), (d, c), (b, d) ∉ R).</p>
<p>Transitiva: <span class="no">não</span>, (a, b), (b, c) ∈ R mas (a, c) ∉ R.</p>
<p><b>c)</b> Warshall: para k = a, b, c, d, toda linha que tem 1 na coluna k recebe o “OU” da linha k. Linhas na ordem a, b, c, d:</p>
<div class="eq">W₀ = M<sub>R</sub>: a: 0100 · b: 0010 · c: 0001 · d: 0100<br>k = a: coluna a é toda 0 ⇒ nada muda (W₁ = W₀)<br>k = b: linhas com 1 na coluna b: a, d; recebem OU da linha b (0010) ⇒ a: 0110 · d: 0110<br>k = c: linhas com 1 na coluna c: a, b, d; recebem OU da linha c (0001) ⇒ a: 0111 · b: 0011 · d: 0111<br>k = d: linhas com 1 na coluna d: a, b, c, d; recebem OU da linha d (0111) ⇒ a: 0111 · b: 0111 · c: 0111 · d: 0111</div>
<div class="mx"><table class="mat"><tr><th>t(R)</th><th>a</th><th>b</th><th>c</th><th>d</th></tr><tr><th>a</th><td>0</td><td class="one">1</td><td class="one">1</td><td class="one">1</td></tr><tr><th>b</th><td>0</td><td class="one">1</td><td class="one">1</td><td class="one">1</td></tr><tr><th>c</th><td>0</td><td class="one">1</td><td class="one">1</td><td class="one">1</td></tr><tr><th>d</th><td>0</td><td class="one">1</td><td class="one">1</td><td class="one">1</td></tr></table></div>
<div class="eq">t(R) = {(a, b), (a, c), (a, d)} ∪ ({b, c, d} × {b, c, d}) &nbsp;(3 + 9 = 12 pares)</div>
<p>Interpretação: de a se chega a b, c, d; dentro do ciclo b → c → d → b, cada vértice alcança todos os outros e ele mesmo. (a, a) <i>não</i> entra: não existe caminho que volte para a.</p>
<p><b>d)</b> t(R) não é antissimétrica: (b, c) ∈ t(R) e (c, b) ∈ t(R) com b ≠ c. Também não é reflexiva ((a, a) ∉ t(R)). Logo <b>não é ordem parcial</b> (que exige reflexiva, antissimétrica e transitiva).</p>
<div class="ans">R: só antissimétrica · t(R) com 12 pares · t(R) transitiva, mas não antissimétrica nem reflexiva ⇒ não é ordem parcial</div>`,
  k: ['a) 0,2: matriz (0,1) e dígrafo (0,1).',
      'b) 0,1 por propriedade, com contraexemplo concreto em cada “não”.',
      'c) 0,45: as quatro etapas k = a, b, c, d (0,3) e t(R) final em matriz ou pares (0,15). Resultado certo sem as etapas: 0,2. Incluir (a, a): −0,1.',
      'd) 0,2: contraexemplo da antissimetria (0,1) e conclusão sobre ordem parcial (0,1).'] },

{ n: 3, bimestre: 1, pts: 1.25, topico: 'Ordem parcial · Hasse · elementos notáveis',
  q: `<p>Em S = {a, b, c, d, e} considere a relação</p>
<p><b>≼ = {(a, a), (b, b), (c, c), (d, d), (e, e), (a, c), (a, d), (a, e), (b, d), (b, e), (c, e), (d, e)}</b>.</p>
<p class="it"><b>a)</b> (0,35) Verifique que ≼ é uma ordem parcial em S.</p>
<p class="it"><b>b)</b> (0,35) Desenhe o diagrama de Hasse, indicando os pares que foram omitidos.</p>
<p class="it"><b>c)</b> (0,3) Determine minimais, maximais, mínimo e máximo.</p>
<p class="it"><b>d)</b> (0,25) Determine o supremo de {a, b} e o ínfimo de {c, d}. Os elementos c e d são comparáveis?</p>`,
  r: `<p><b>a)</b> Reflexiva: (x, x) ∈ ≼ para x = a, b, c, d, e. ✓</p>
<p>Antissimétrica: entre os pares com x ≠ y — (a, c), (a, d), (a, e), (b, d), (b, e), (c, e), (d, e) — nenhum aparece invertido ((c, a), (d, a), (e, a), (d, b), (e, b), (e, c), (e, d) ∉ ≼). ✓</p>
<p>Transitiva: os encadeamentos (x, y), (y, z) com x ≠ y ≠ z são: a ≼ c ≼ e, a ≼ d ≼ e, b ≼ d ≼ e, e em todos (x, z) = (a, e), (a, e), (b, e) ∈ ≼. Encadeamentos com laços são imediatos. ✓</p>
<p>Logo ≼ é ordem parcial.</p>
<p><b>b)</b> Omitem-se os 5 laços e as arestas transitivas (a, e) (pois a ≼ c ≼ e) e (b, e) (pois b ≼ d ≼ e). Ficam as coberturas <b>a–c, a–d, b–d, c–e, d–e</b>:</p>
<svg viewBox="0 0 220 180" width="220" height="180" role="img" aria-label="Diagrama de Hasse" style="max-width:100%;height:auto;display:block;margin:8px 0"><line x1="53.7" y1="141.4" x2="36.3" y2="103.6" stroke="currentColor" stroke-width="1.5"/><line x1="71.0" y1="144.8" x2="119.0" y2="100.2" stroke="currentColor" stroke-width="1.5"/><line x1="153.7" y1="141.4" x2="136.3" y2="103.6" stroke="currentColor" stroke-width="1.5"/><line x1="39.1" y1="78.1" x2="70.9" y2="36.9" stroke="currentColor" stroke-width="1.5"/><line x1="120.9" y1="78.1" x2="89.1" y2="36.9" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="155" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="60" y="160" text-anchor="middle" font-size="14" fill="currentColor">a</text><circle cx="160" cy="155" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="160" y="160" text-anchor="middle" font-size="14" fill="currentColor">b</text><circle cx="30" cy="90" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="30" y="95" text-anchor="middle" font-size="14" fill="currentColor">c</text><circle cx="130" cy="90" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="130" y="95" text-anchor="middle" font-size="14" fill="currentColor">d</text><circle cx="80" cy="25" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="80" y="30" text-anchor="middle" font-size="14" fill="currentColor">e</text></svg>
<p><b>c)</b></p>
<div class="eq">Minimais: a e b (nada abaixo deles) · Maximal: e<br>Máximo: e, pois x ≼ e para todo x ∈ S<br>Mínimo: não existe — a e b são incomparáveis ((a, b), (b, a) ∉ ≼)</div>
<p><b>d)</b> Cotas superiores de {a, b}: elementos z com a ≼ z e b ≼ z ⇒ {d, e}. A menor delas é d (d ≼ e), logo <b>sup{a, b} = d</b>.</p>
<p>Cotas inferiores de {c, d}: z com z ≼ c e z ≼ d ⇒ {a} (b ⋠ c). Logo <b>inf{c, d} = a</b>.</p>
<p>c e d não são comparáveis: (c, d) ∉ ≼ e (d, c) ∉ ≼.</p>
<div class="ans">Coberturas a–c, a–d, b–d, c–e, d–e · minimais a, b · máximo e · sem mínimo · sup{a, b} = d · inf{c, d} = a</div>`,
  k: ['a) 0,35: as três propriedades verificadas (0,1; 0,1; 0,15 para transitiva com os encadeamentos listados).',
      'b) 0,35: Hasse correto (0,25) e identificação de (a, e), (b, e) e laços como omitidos (0,1).',
      'c) 0,3: minimais, maximal/máximo e “não existe mínimo” justificado (0,1 cada).',
      'd) 0,25: sup (0,1), inf (0,1), incomparabilidade (0,05).'] },

{ n: 4, bimestre: 1, pts: 1.25, topico: 'MDC · congruência · Fermat · equação linear',
  q: `<p class="it"><b>a)</b> (0,45) Usando o algoritmo de Euclides, prove que mdc(5n + 3, 3n + 2) = 1 para todo inteiro n ≥ 1. Quanto vale mmc(5n + 3, 3n + 2)? Confira para n = 4.</p>
<p class="it"><b>b)</b> (0,4) Use o Pequeno Teorema de Fermat para determinar o resto de 6<sup>2026</sup> por 11.</p>
<p class="it"><b>c)</b> (0,4) Resolva 6x ≡ 9 (mod 21).</p>`,
  r: `<p><b>a)</b> Para n ≥ 1, cada resto abaixo é não negativo e menor que o divisor (2n + 1 &lt; 3n + 2, n + 1 &lt; 2n + 1, n &lt; n + 1):</p>
<div class="eq">5n + 3 = (3n + 2) · 1 + (2n + 1)<br>3n + 2 = (2n + 1) · 1 + (n + 1)<br>2n + 1 = (n + 1) · 1 + n<br>n + 1 = n · 1 + 1<br>n = 1 · n + 0</div>
<p>O último resto não nulo é 1, logo <b>mdc(5n + 3, 3n + 2) = 1</b>: são primos entre si. Então mmc = produto/mdc = <b>(5n + 3)(3n + 2)</b>.</p>
<p>Conferência n = 4: 23 e 14; 23 = 14·1 + 9, 14 = 9·1 + 5, 9 = 5·1 + 4, 5 = 4·1 + 1 ⇒ mdc = 1 ✓ e mmc(23, 14) = 322 = 23 · 14 ✓.</p>
<p><b>b)</b> 11 é primo e 11 ∤ 6, então, por Fermat, 6<sup>10</sup> ≡ 1 (mod 11). Como 2026 = 10 · 202 + 6:</p>
<div class="eq">6<sup>2026</sup> = (6<sup>10</sup>)<sup>202</sup> · 6⁶ ≡ 1 · 6⁶ (mod 11)<br>6² = 36 ≡ 3 (mod 11)<br>6⁴ = (6²)² ≡ 3² = 9 (mod 11)<br>6⁶ = 6⁴ · 6² ≡ 9 · 3 = 27 ≡ 5 (mod 11)</div>
<div class="ans">Resto 5</div>
<p><b>c)</b> d = mdc(6, 21) = 3 e 3 | 9 ⇒ há 3 soluções módulo 21. Dividindo tudo (inclusive o módulo) por 3:</p>
<div class="eq">6x ≡ 9 (mod 21) ⇔ 2x ≡ 3 (mod 7)<br>Inverso de 2 mod 7 é 4 (2 · 4 = 8 ≡ 1) ⇒ x ≡ 4 · 3 = 12 ≡ 5 (mod 7)<br>Soluções mod 21: x ≡ 5, 12, 19 (mod 21)</div>
<p>Conferência: 6·5 = 30 = 21 + 9 ✓; 6·12 = 72 = 3·21 + 9 ✓; 6·19 = 114 = 5·21 + 9 ✓.</p>`,
  k: ['a) 0,45: divisões sucessivas em função de n (0,3), conclusão mdc = 1 e mmc = produto (0,1), conferência numérica (0,05). Só o teste com n = 4 não prova (máx. 0,1).',
      'b) 0,4: hipóteses de Fermat (0,1); redução 2026 = 10·202 + 6 (0,15); cálculo de 6⁶ mod 11 = 5 (0,15).',
      'c) 0,4: d = 3 e número de soluções (0,1); redução para 2x ≡ 3 (mod 7) (0,15); as 3 soluções com conferência (0,15).'] },

{ n: 5, bimestre: 2, pts: 1.25, topico: 'Funções finitas · composta',
  q: `<p>Em A = {1, 2, 3, 4}, sejam as funções f, g: A → A</p>
<p><b>f = {(1, 3), (2, 4), (3, 1), (4, 2)}</b> &nbsp;e&nbsp; <b>g = {(1, 2), (2, 2), (3, 4), (4, 1)}</b>.</p>
<p class="it"><b>a)</b> (0,3) Classifique f e g (injetora, sobrejetora, bijetora), dando Im(f) e Im(g).</p>
<p class="it"><b>b)</b> (0,45) Determine g ∘ f e f ∘ g (como conjuntos de pares) e classifique-as.</p>
<p class="it"><b>c)</b> (0,25) Calcule f ∘ f. O que isso diz sobre f⁻¹?</p>
<p class="it"><b>d)</b> (0,25) Quantas funções de A em A existem? Quantas são bijetoras?</p>`,
  r: `<p><b>a)</b> Im(f) = {3, 4, 1, 2} = A. Como A é finito e |Im(f)| = |A| = 4, cada imagem vem de um único elemento: f é <b>bijetora</b>.</p>
<p>Im(g) = {2, 4, 1} ≠ A. g <b>não é injetora</b> (1 ≠ 2 e g(1) = g(2) = 2) e <b>não é sobrejetora</b> (3 ∈ A não tem pré-imagem).</p>
<p><b>b)</b> (g ∘ f)(x) = g(f(x)) — primeiro f:</p>
<div class="eq">1 →<sub>f</sub> 3 →<sub>g</sub> 4; &nbsp;2 → 4 → 1; &nbsp;3 → 1 → 2; &nbsp;4 → 2 → 2<br>g ∘ f = {(1, 4), (2, 1), (3, 2), (4, 2)}</div>
<div class="eq">(f ∘ g)(x) = f(g(x)): 1 →<sub>g</sub> 2 →<sub>f</sub> 4; &nbsp;2 → 2 → 4; &nbsp;3 → 4 → 2; &nbsp;4 → 1 → 3<br>f ∘ g = {(1, 4), (2, 4), (3, 2), (4, 3)}</div>
<p>g ∘ f ≠ f ∘ g (em 2: (g ∘ f)(2) = 1 e (f ∘ g)(2) = 4). Nenhuma das duas é injetora ((g ∘ f)(3) = (g ∘ f)(4) = 2; (f ∘ g)(1) = (f ∘ g)(2) = 4) nem sobrejetora (3 ∉ Im(g ∘ f) = {1, 2, 4}; 1 ∉ Im(f ∘ g) = {2, 3, 4}).</p>
<p><b>c)</b> 1 → 3 → 1, 2 → 4 → 2, 3 → 1 → 3, 4 → 2 → 4, logo <b>f ∘ f = id<sub>A</sub></b>. Como f ∘ f = id, f é a sua própria inversa: <b>f⁻¹ = f</b> (de fato, invertendo os pares de f obtém-se o mesmo conjunto).</p>
<p><b>d)</b> Cada um dos 4 elementos tem 4 imagens possíveis: 4⁴ = <b>256</b> funções. Bijetoras são as permutações de A: 4! = <b>24</b>.</p>
<div class="ans">f bijetora, g nenhuma · g ∘ f = {(1,4),(2,1),(3,2),(4,2)} · f ∘ g = {(1,4),(2,4),(3,2),(4,3)} · f⁻¹ = f · 256 e 24</div>`,
  k: ['a) 0,3: imagens (0,1) e classificações com justificativa/contraexemplo (0,2).',
      'b) 0,45: g ∘ f (0,15), f ∘ g (0,15), classificação de ambas (0,15). Inverter a ordem (calcular f(g(x)) para g ∘ f) zera a composta correspondente.',
      'c) 0,25: f ∘ f = id (0,15) e conclusão f⁻¹ = f (0,1).',
      'd) 0,25: 4⁴ = 256 (0,15) e 4! = 24 (0,1).'] },

{ n: 6, bimestre: 2, pts: 1.25, topico: 'Função inversa',
  q: `<p class="it"><b>a)</b> (0,6) Seja f: ℝ → ℝ, f(x) = x³ − 6x² + 12x. Mostre que f(x) = (x − 2)³ + 8, prove que f é bijetora e determine f⁻¹.</p>
<p class="it"><b>b)</b> (0,2) Calcule f⁻¹(35) e confira.</p>
<p class="it"><b>c)</b> (0,45) Seja ℓ: ℝ → ℝ, ℓ(x) = ax + b, com a ≠ 0. Determine ℓ⁻¹ e encontre todos os valores de a e b para os quais ℓ⁻¹ = ℓ.</p>`,
  r: `<p><b>a)</b> (x − 2)³ = x³ − 3·x²·2 + 3·x·4 − 8 = x³ − 6x² + 12x − 8, logo (x − 2)³ + 8 = x³ − 6x² + 12x = f(x). ✓</p>
<p>Injetora: f(x₁) = f(x₂) ⇒ (x₁ − 2)³ = (x₂ − 2)³ ⇒ x₁ − 2 = x₂ − 2 (a função cúbica u ↦ u³ é injetora em ℝ, pois é estritamente crescente) ⇒ x₁ = x₂.</p>
<p>Sobrejetora: dado y ∈ ℝ, tome x = 2 + ∛(y − 8) ∈ ℝ (a raiz cúbica existe para todo real). Então f(x) = (∛(y − 8))³ + 8 = y − 8 + 8 = y.</p>
<p>Inversa: y = (x − 2)³ + 8 ⇒ (x − 2)³ = y − 8 ⇒ x = 2 + ∛(y − 8). Trocando x ↔ y:</p>
<div class="eq">f⁻¹: ℝ → ℝ, &nbsp;f⁻¹(x) = 2 + ∛(x − 8)</div>
<p><b>b)</b> f⁻¹(35) = 2 + ∛27 = 2 + 3 = <b>5</b>. Conferência: f(5) = 125 − 150 + 60 = 35 ✓.</p>
<p><b>c)</b> ℓ é bijetora (a ≠ 0). y = ax + b ⇒ x = (y − b)/a. Logo <b>ℓ⁻¹(x) = (x − b)/a = x/a − b/a</b>.</p>
<p>ℓ⁻¹ = ℓ para todo x ⇔ x/a − b/a = ax + b para todo x real. Igualando coeficientes:</p>
<div class="eq">coeficiente de x: 1/a = a ⇒ a² = 1 ⇒ a = 1 ou a = −1<br>termo constante: −b/a = b<br>&nbsp;&nbsp;• a = 1: −b = b ⇒ b = 0<br>&nbsp;&nbsp;• a = −1: b = b, verdadeiro para qualquer b</div>
<p>Resposta: ℓ⁻¹ = ℓ ⇔ <b>ℓ(x) = x</b> (a = 1, b = 0) <b>ou ℓ(x) = −x + b</b> com b real qualquer. Conferência: ℓ(x) = −x + b ⇒ ℓ(ℓ(x)) = −(−x + b) + b = x ✓.</p>
<div class="ans">f⁻¹(x) = 2 + ∛(x − 8) · f⁻¹(35) = 5 · ℓ⁻¹ = ℓ ⇔ ℓ = id ou ℓ(x) = −x + b</div>`,
  k: ['a) 0,6: identidade do cubo (0,1); injetora (0,15); sobrejetora com y genérico (0,15); f⁻¹ com isolamento e troca x ↔ y (0,2).',
      'b) 0,2: valor 5 (0,1) e conferência f(5) = 35 (0,1).',
      'c) 0,45: ℓ⁻¹ (0,15); igualdade de coeficientes (0,15); as duas famílias de solução (0,15). Esquecer o caso a = 1, b = 0 (identidade): −0,05.'] },

{ n: 7, bimestre: 2, pts: 1.25, topico: 'Contagem · PFC · combinação',
  q: `<p>Usando os algarismos 0, 1, 2, 3, 4, 5 e 6:</p>
<p class="it"><b>a)</b> (0,3) Quantos números de 4 algarismos distintos podem ser formados?</p>
<p class="it"><b>b)</b> (0,35) Quantos desses números são pares?</p>
<p class="it"><b>c)</b> (0,35) Quantos são múltiplos de 5?</p>
<p class="it"><b>d)</b> (0,25) Quantos subconjuntos de 3 algarismos de {0, 1, …, 6} contêm o 0?</p>`,
  r: `<p><b>a)</b> PFC começando pela posição restrita (o milhar não pode ser 0):</p>
<div class="eq">milhar: 6 opções (1 a 6) · centena: 6 (sobram 6, agora incluindo o 0) · dezena: 5 · unidade: 4<br>6 · 6 · 5 · 4 = 720</div>
<p><b>b)</b> Par ⇔ unidade ∈ {0, 2, 4, 6}. Separando os casos (o 0 é especial, pois afeta o milhar):</p>
<div class="eq">Unidade 0: milhar 6 · centena 5 · dezena 4 = 120<br>Unidade 2, 4 ou 6 (3 opções): milhar 5 (não pode ser 0 nem a unidade) · centena 5 · dezena 4 = 100 cada ⇒ 300<br>Total: 120 + 300 = 420</div>
<p><b>c)</b> Múltiplo de 5 ⇔ unidade 0 ou 5:</p>
<div class="eq">Unidade 0: 6 · 5 · 4 = 120 · Unidade 5: milhar 5 · centena 5 · dezena 4 = 100<br>Total: 120 + 100 = 220</div>
<p><b>d)</b> Num subconjunto a ordem não importa: fixado o 0, escolhem-se os outros 2 entre os 6 restantes:</p>
<div class="eq">C(6, 2) = 6!/(2! · 4!) = 15</div>
<div class="ans">720 · 420 · 220 · 15</div>`,
  k: ['a) 0,3: tratar o milhar ≠ 0 primeiro (0,2) e 720 (0,1). Responder A(7,4) = 840: 0,05.',
      'b) 0,35: separar unidade 0 das demais (0,2) e 420 (0,15). Fazer 4 · (…) sem separar o caso do zero: máx. 0,1.',
      'c) 0,35: os dois casos (0,25) e 220 (0,1).',
      'd) 0,25: combinação justificada (0,15) e 15 (0,1).'] },

{ n: 8, bimestre: 2, pts: 1.25, topico: 'Sequências (PA) · indução (soma e desigualdade)',
  q: `<p>A sequência (aₙ) é dada por a₁ = 5 e aₙ = aₙ₋₁ + 4 para n ≥ 2.</p>
<p class="it"><b>a)</b> (0,25) Justifique que é uma PA, escreva o termo geral e calcule a₂₀ e S₂₀.</p>
<p class="it"><b>b)</b> (0,5) Prove por indução que Sₙ = a₁ + a₂ + … + aₙ = 2n² + 3n, para todo n ≥ 1.</p>
<p class="it"><b>c)</b> (0,5) Prove por indução que 2ⁿ ≥ n² para todo n ≥ 4. Por que a base não pode ser n = 3?</p>`,
  r: `<p><b>a)</b> aₙ − aₙ₋₁ = 4 (constante) para todo n ≥ 2 ⇒ PA de razão r = 4.</p>
<div class="eq">aₙ = a₁ + (n − 1)r = 5 + 4(n − 1) = 4n + 1<br>a₂₀ = 81 · S₂₀ = (a₁ + a₂₀) · 20/2 = (5 + 81) · 10 = 860</div>
<p><b>b)</b> <b>Afirmação.</b> P(n): 5 + 9 + … + (4n + 1) = 2n² + 3n.</p>
<p><b>Base (n = 1).</b> Lado esquerdo: a₁ = 5. Lado direito: 2 + 3 = 5. P(1) verdadeira.</p>
<p><b>Hipótese de indução.</b> Para algum k ≥ 1: 5 + 9 + … + (4k + 1) = 2k² + 3k.</p>
<p><b>Passo.</b> Queremos: 5 + … + (4k + 1) + (4(k + 1) + 1) = 2(k + 1)² + 3(k + 1).</p>
<div class="eq">5 + … + (4k + 1) + (4k + 5) = 2k² + 3k + 4k + 5 &nbsp;&nbsp;(pela HI)<br>= 2k² + 7k + 5<br>2(k + 1)² + 3(k + 1) = 2k² + 4k + 2 + 3k + 3 = 2k² + 7k + 5 ✓</div>
<p><b>Conclusão.</b> Pelo Princípio da Indução, Sₙ = 2n² + 3n para todo n ≥ 1. (Confere: S₂₀ = 800 + 60 = 860.)</p>
<p><b>c)</b> <b>Afirmação.</b> P(n): 2ⁿ ≥ n², para n ≥ 4.</p>
<p><b>Base (n = 4).</b> 2⁴ = 16 ≥ 16 = 4². P(4) verdadeira. (Para n = 3: 2³ = 8 &lt; 9 = 3², então a afirmação é <i>falsa</i> em n = 3 e a base não pode ser 3.)</p>
<p><b>Hipótese de indução.</b> Para algum k ≥ 4: 2<sup>k</sup> ≥ k².</p>
<p><b>Passo.</b> Queremos 2<sup>k+1</sup> ≥ (k + 1)².</p>
<div class="eq">2<sup>k+1</sup> = 2 · 2<sup>k</sup> ≥ 2k² &nbsp;&nbsp;(pela HI)<br>2k² − (k + 1)² = k² − 2k − 1 = k(k − 2) − 1 ≥ 4 · 2 − 1 = 7 &gt; 0 &nbsp;&nbsp;(pois k ≥ 4)<br>Logo 2<sup>k+1</sup> ≥ 2k² &gt; (k + 1)²</div>
<p><b>Conclusão.</b> Pelo Princípio da Indução, 2ⁿ ≥ n² para todo n ≥ 4.</p>
<div class="ans">aₙ = 4n + 1, a₂₀ = 81, S₂₀ = 860 · Sₙ = 2n² + 3n · 2ⁿ ≥ n² para n ≥ 4</div>`,
  k: ['a) 0,25: razão constante justificada (0,1); termo geral, a₂₀ e S₂₀ (0,15).',
      'b) 0,5: base 0,1; HI 0,1; passo separando o último termo e marcando a HI 0,25; conclusão 0,05.',
      'c) 0,5: base em n = 4 e explicação de n = 3 (0,1); HI (0,1); passo com a desigualdade 2k² ≥ (k + 1)² justificada para k ≥ 4 (0,25); conclusão (0,05).'] }
] }
];
