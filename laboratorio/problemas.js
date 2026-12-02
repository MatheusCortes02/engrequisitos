/* Laboratório de Programação — exercícios de código com correção automática.
   Cada problema:
     id, m (módulo), t (título), dif (Fácil|Médio|Difícil), src (de onde veio),
     desc (HTML do enunciado), dicas [HTML], starter (código inicial), sol (solução comentada),
     kind: 'func' -> tests [{call, in?, pre?, show?, hidden?}]  (resposta esperada = rodar a solução)
           'prog' -> tests [{in: [...], has: [...], not?: [...], hidden?}]  (programa com input/print)
     pkgs: pacotes do Pyodide (numpy, pandas). */
(function () {
'use strict';
const _e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const C = s => '<pre><code>' + _e(s.replace(/^\n/, '').replace(/\s+$/, '')) + '</code></pre>';
const csv = (nome, texto) => `open(${JSON.stringify(nome)}, 'w', encoding='utf-8').write(${JSON.stringify(texto)})`;

/* ---------- dados usados nos testes ---------- */
const FRETES = `[[101, 'VIP', 4200.0, 35, 'SIM'], [102, 'BASICO', 1800.5, 12, 'NÃO'], [103, 'VIP', 3900.0, 30, 'NÃO'], [104, 'PRO', 5100.0, 41, 'SIM'], [105, 'VIP', 5100.0, 44, 'SIM'], [106, 'BASICO', 950.0, 8, 'NÃO']]`;
const FRETES2 = `[[201, 'VIP', 7000.0, 50, 'NÃO'], [202, 'VIP', 4000.0, 22, 'SIM'], [203, 'PRO', 7000.0, 51, 'NÃO']]`;
const BF = `[[1, 'MODA', 120.0, 89.9, 'SIM'], [2, 'BELEZA', 60.0, 45.0, 'NÃO'], [3, 'CASA', 300.0, 249.0, 'SIM'], [4, 'MODA', 80.0, 79.0, 'SIM'], [5, 'ELETRO', 999.0, 899.0, 'NÃO'], [6, 'BELEZA', 150.0, 99.9, 'SIM']]`;
const ENERGIA = `np.array([[1, 0.82, 10, 0, 1], [2, 0.95, 5, 1, 1], [3, 0.70, 0, 0, 0], [4, 0.948, 12, 1, 1], [5, 0.60, 8, 0, 0]])`;
const ENERGIA2 = `np.array([[7, 0.50, 20, 1, 1], [8, 0.505, 0, 0, 1], [9, 0.90, 10, 1, 0]])`;
const NATAL = `np.array([[10, 59.9, 79.9, 0, 1], [11, 45.0, 50.0, 1, 0], [12, 39.9, 49.9, 0, 1], [13, 99.0, 120.0, 1, 1], [14, 25.0, 30.0, 0, 1], [15, 70.0, 75.0, 1, 1], [16, 30.0, 35.0, 0, 1], [17, 10.0, 15.0, 0, 0]])`;
const NATAL2 = `np.array([[30, 5.0, 9.0, 0, 1], [31, 4.0, 6.0, 0, 1], [32, 3.0, 8.0, 1, 1], [33, 2.0, 2.5, 0, 0], [34, 1.0, 3.0, 1, 1], [35, 6.0, 7.0, 0, 1]])`;
const ENTREGAS = `np.array([[1, 12.5, 3, 1], [2, 30.0, 5, 0], [3, 8.9, 2, 1], [4, 15.0, 4, 0]])`;

/* ---------- módulos (cada um com uma mini-aula) ---------- */
window.LAB_MODULOS = [
{id: 'm1', bim: '1º bimestre', t: 'Funções e return', d: 'Criar funções que recebem parâmetros e devolvem um valor. É a base de toda questão de código da prova.',
teoria: `
<h3>Função = receita com nome</h3>
<p>Você define uma vez com <code>def</code> e usa quantas vezes quiser. Os <b>parâmetros</b> são os ingredientes; o <b>return</b> é o prato pronto que volta para quem chamou.</p>
${C(`
def area_retangulo(base, altura):    # protótipo: nome + parâmetros
    area = base * altura             # lógica
    return area                      # devolve o resultado

resultado = area_retangulo(3, 4)     # chamada: resultado vale 12
print(resultado)                     # exibição
`)}
<h3>return × print</h3>
<p><code>print</code> só mostra na tela. <code>return</code> <b>devolve</b> o valor para ser usado depois. Função sem <code>return</code> devolve <code>None</code>. Nos exercícios daqui o corretor usa o valor devolvido, igual ao critério "lógica e retorno" da prova.</p>
<h3>if / elif / else</h3>
${C(`
def classifica(nota):
    if nota >= 7:
        return "Aprovado"
    elif nota >= 4:          # só testa se o if anterior foi falso
        return "Final"
    else:
        return "Reprovado"
`)}
<h3>for com range</h3>
${C(`
range(5)          # 0, 1, 2, 3, 4
range(1, 6)       # 1, 2, 3, 4, 5   (o fim NÃO entra)
range(10, 51, 2)  # 10, 12, ..., 50 (de 2 em 2)

total = 0
for i in range(1, 6):
    total = total + i    # acumulador: 15 no final
`)}
<div class="callout warn"><p class="callout-title">Erros que tiraram ponto na prova</p><ul>
<li><code>6,25</code> com vírgula vira tupla. Número decimal é <code>6.25</code>.</li>
<li>Validação no protótipo (<code>def f(n &gt;= 1):</code>) é erro de sintaxe. Valide dentro da função.</li>
<li><code>print(funcao)</code> sem parênteses não chama a função.</li>
<li>Nome com espaço (<code>ponto extra</code>) não existe. Use <code>ponto_extra</code>.</li></ul></div>`},

{id: 'm2', bim: '1º bimestre', t: 'Entrada e validação', d: 'Ler do teclado com input(), converter, tratar erro com try/except e repetir até o valor ser válido.',
teoria: `
<h3>input() sempre devolve texto</h3>
${C(`
idade = input("Idade: ")     # o usuário digita 20 -> idade vale "20" (str)
idade + 1                    # TypeError: texto + número
idade = int(input("Idade: "))       # agora é 20 (int)
altura = float(input("Altura: "))   # 1.75 (float) — com PONTO, "1,75" dá erro
`)}
<h3>try / except: não deixar o programa quebrar</h3>
<p>Se a conversão falhar (o usuário digitou "abc"), o Python lança <code>ValueError</code>. O <code>except</code> captura e você mostra uma mensagem.</p>
<h3>O padrão "ler até ficar certo"</h3>
${C(`
def ler_inteiro_positivo():
    while True:                          # repete para sempre...
        try:
            n = int(input("Número: "))
            if n > 0:
                return n                 # ...até achar um valor bom (return sai da função)
            print("Digite um número maior que zero.")
        except ValueError:
            print("Valor inválido. Digite um número inteiro.")
`)}
<p>Isso é a <b>leitura modularizada</b> que a correção pede: a leitura fica numa função própria, e o resto do programa só chama <code>ler_inteiro_positivo()</code>.</p>
<h3>Métodos de texto que caem</h3>
${C(`
"  ana  ".strip()      # "ana"   (tira espaços das pontas)
"m".upper()            # "M"
len("NATAL")           # 5
"CUPOM10".isalnum()    # True  (só letras e números)
"BLACK FRIDAY".isalnum()  # False (espaço reprova)
`)}`},

{id: 'm3', bim: '1º bimestre', t: 'Menus com while e match', d: 'O programa completo da prova: menu em laço, opções com match/case ou if, e encerrar no lugar certo.',
teoria: `
<h3>Esqueleto do menu</h3>
${C(`
while True:
    print("1 - Fazer algo")
    print("0 - Sair")
    opcao = input("Opção: ")
    match opcao:
        case "1":
            print("fazendo...")
        case "0":
            print("Programa encerrado.")
            break                 # break sai do while
        case _:                   # _ = qualquer outra coisa
            print("Opção inválida.")
`)}
<div class="callout"><p><b>Atenção ao tipo:</b> se você não converteu, compare com texto: <code>case "1"</code>. Se converteu com <code>int()</code>, compare com número: <code>case 1</code>. Misturar os dois faz nenhuma opção bater.</p></div>
<h3>Menu com opção numérica e try</h3>
${C(`
while True:
    try:
        opcao = int(input("Opção: "))
    except ValueError:
        print("Programa encerrado.")    # na prova do 2º bim: não inteiro encerra
        break
    if opcao == 0:
        ...
    elif opcao == 1:
        ...
    else:
        print("Programa encerrado.")
        break
`)}
<p><code>match</code> e <code>if/elif</code> valem o mesmo na prova. <code>case</code> só existe dentro de <code>match</code>.</p>
<h3>Como o corretor testa aqui</h3>
<p>Ele "digita" as entradas do teste, uma por <code>input()</code>, e confere se as frases pedidas aparecem na saída. Se o seu programa pedir mais entradas do que o teste tem, é porque ele não encerrou quando devia.</p>`},

{id: 'm4', bim: '2º bimestre', t: 'Listas', d: 'append, index, pop, remove, in, max e as regras de posição (começa em 1 para o usuário, em 0 para o Python).',
teoria: `
<h3>Operações que caem</h3>
${C(`
nomes = []                    # lista vazia
nomes.append("Ana")           # ["Ana"]
nomes.append("Bia")           # ["Ana", "Bia"]
len(nomes)                    # 2
"Bia" in nomes                # True
nomes.index("Bia")            # 1   -> índice do Python (começa em 0)
nomes.index("Bia") + 1        # 2   -> posição para o usuário
nomes.pop(0)                  # remove e DEVOLVE "Ana" (pelo índice)
nomes.remove("Bia")           # remove pelo VALOR (erro se não existir)
`)}
<h3>Posição do usuário × índice do Python</h3>
<p>O usuário conta de 1; o Python conta de 0. Para retirar a posição <code>p</code>: <code>lista.pop(p - 1)</code>. Valide antes com <code>1 &lt;= p &lt;= len(lista)</code>: <code>pop(-1)</code> não dá erro, ele remove o <b>último</b> (bug silencioso quando p = 0).</p>
<h3>Maior, menor, média</h3>
${C(`
v = [3, 9, 2, 9]
max(v), min(v)            # 9, 2
v.index(max(v))           # 1 -> a PRIMEIRA ocorrência (regra de empate da prova)
sum(v) / len(v)           # média
max([])                   # ValueError — lista vazia
sum([]) / len([])         # ZeroDivisionError — trate antes com if len(v) == 0
`)}`},

{id: 'm5', bim: '2º bimestre', t: 'Pandas: tabela em lista de listas', d: 'Ler o CSV com Pandas, virar lista de listas e filtrar com list comprehension.',
teoria: `
<h3>Do CSV para lista de listas</h3>
${C(`
import pandas as pd
tabela = pd.read_csv("tabela.csv").values.tolist()
# cada linha vira uma lista: [101, 'VIP', 4200.0, 35, 'SIM']
# tabela[0]     -> primeira linha
# tabela[0][1]  -> coluna 1 da primeira linha ('VIP')
`)}
<p>Dê nome às colunas com constantes. Fica legível e você erra menos índice:</p>
${C(`
PLANO = 1
FRETES = 2
ISENCAO = 4
`)}
<h3>List comprehension = filtrar e extrair numa linha</h3>
${C(`
# filtrar linhas
vip = [linha for linha in tabela if linha[PLANO] == "VIP"]
# extrair uma coluna
fretes = [linha[FRETES] for linha in tabela]
# filtro com duas condições
sel = [l for l in tabela if l[PLANO] == "VIP" and l[FRETES] >= 4000]
# "MODA ou BELEZA" — a prova pede SEM tuplas, então use or:
mb = [l for l in tabela if l[1] == "MODA" or l[1] == "BELEZA"]
`)}
<div class="callout warn"><p class="callout-title">Pegadinhas</p><ul>
<li>O texto tem que ser igual ao do arquivo: <code>"NÃO"</code> com til e maiúsculo.</li>
<li>Posição na tabela = índice + 1.</li>
<li>Filtro sem resultado deixa a lista vazia: média e max quebram.</li></ul></div>`},

{id: 'm6', bim: '2º bimestre', t: 'NumPy', d: 'Colunas com [:, c], máscaras booleanas, soma/média vetorizada e argsort.',
teoria: `
<h3>Array 2D: linhas e colunas</h3>
${C(`
import numpy as np
dataset = np.load("dataset.npy")   # na prova; aqui o teste passa o array pronto
dataset[:, 1]        # coluna 1 inteira (todas as linhas)
dataset[0]           # linha 0 inteira
dataset[:, 1].sum()  # soma da coluna
dataset[:, 1].mean() # média
`)}
<h3>Conta vetorizada (sem for)</h3>
${C(`
descontos = dataset[:, 1] * 1000 * dataset[:, 2] / 100   # uma conta para cada linha
descontos.sum()
`)}
<h3>Máscara booleana</h3>
${C(`
mascara = dataset[:, 4] == 1     # array de True/False, um por linha
dataset[mascara]                 # LINHAS COMPLETAS onde é True
dataset[mascara, 1]              # só a coluna 1 dessas linhas
`)}
<h3>argsort devolve ÍNDICES</h3>
${C(`
v = np.array([30, 10, 20])
ordem = np.argsort(v)     # [1, 2, 0]  -> índices do menor para o maior
v[ordem]                  # [10, 20, 30] crescente
v[ordem[::-1]]            # [30, 20, 10] decrescente
dataset[ordem[:5]]        # as 5 linhas com menores valores
`)}
<div class="callout warn"><p class="callout-title">As afirmações falsas das objetivas</p><ul>
<li><code>dados[ordem, COL]</code> com <code>argsort</code> é <b>crescente</b>, não decrescente.</li>
<li><code>dados[dados[:, C] == 0]</code> devolve <b>linhas completas</b>, não só uma coluna.</li></ul></div>`}
];

/* ---------- problemas ---------- */
const P = [];
const add = o => P.push(o);

/* ===== m1 · Funções e return ===== */
add({id: 'dobro', m: 'm1', t: 'Dobro de um número', dif: 'Fácil', src: 'Aquecimento', kind: 'func',
desc: `<p>Escreva a função <code>dobro(n)</code> que <b>devolve</b> o dobro de <code>n</code>.</p><p>Não use <code>print</code> dentro da função: o corretor usa o valor que ela devolve com <code>return</code>.</p>
<h4>Exemplos</h4>${C(`dobro(3)   -> 6\ndobro(-4)  -> -8`)}`,
dicas: ['A função precisa de <code>return</code> seguido da conta.', 'A conta é <code>n * 2</code>.'],
starter: `def dobro(n):\n    # escreva aqui\n    pass\n`,
sol: `def dobro(n):\n    return n * 2\n`,
tests: [{call: 'dobro(3)'}, {call: 'dobro(0)'}, {call: 'dobro(-4)'}, {call: 'dobro(2.5)', hidden: 1}, {call: 'dobro(100)', hidden: 1}]});

add({id: 'situacao', m: 'm1', t: 'Situação do aluno', dif: 'Fácil', src: 'Aquecimento · if/elif', kind: 'func',
desc: `<p>Escreva <code>situacao(n1, n2)</code>. Calcule a média das duas notas e devolva:</p>
<ul><li><code>"Aprovado"</code> se a média for 7 ou mais;</li><li><code>"Final"</code> se for 4 ou mais (e menor que 7);</li><li><code>"Reprovado"</code> nos outros casos.</li></ul>
<h4>Exemplos</h4>${C(`situacao(8, 9)  -> "Aprovado"\nsituacao(5, 4)  -> "Final"\nsituacao(2, 3)  -> "Reprovado"`)}`,
dicas: ['Média de duas notas: <code>(n1 + n2) / 2</code>. Os parênteses importam.', 'Teste do maior para o menor: primeiro <code>if media &gt;= 7</code>, depois <code>elif media &gt;= 4</code>, depois <code>else</code>.', 'O texto tem que ser exatamente igual, com a primeira letra maiúscula.'],
starter: `def situacao(n1, n2):\n    pass\n`,
sol: `def situacao(n1, n2):\n    media = (n1 + n2) / 2\n    if media >= 7:\n        return "Aprovado"\n    elif media >= 4:\n        return "Final"\n    else:\n        return "Reprovado"\n`,
tests: [{call: 'situacao(8, 9)'}, {call: 'situacao(5, 4)'}, {call: 'situacao(2, 3)'}, {call: 'situacao(7, 7)', hidden: 1}, {call: 'situacao(4, 4)', hidden: 1}, {call: 'situacao(6.9, 7)', hidden: 1}]});

add({id: 'soma_ate', m: 'm1', t: 'Soma de 1 até n', dif: 'Fácil', src: 'Aquecimento · for', kind: 'func',
desc: `<p>Escreva <code>soma_ate(n)</code> que devolve 1 + 2 + ... + n, usando <code>for</code>. Se <code>n</code> for menor que 1, devolva 0.</p>
<h4>Exemplos</h4>${C(`soma_ate(5)  -> 15\nsoma_ate(1)  -> 1\nsoma_ate(0)  -> 0`)}`,
dicas: ['Comece com um acumulador: <code>total = 0</code>.', '<code>range(1, n + 1)</code> vai de 1 até n (o fim não entra, por isso o +1).', 'Quando n &lt; 1, o <code>range</code> fica vazio e o total continua 0: nem precisa de if.'],
starter: `def soma_ate(n):\n    pass\n`,
sol: `def soma_ate(n):\n    total = 0\n    for i in range(1, n + 1):\n        total = total + i\n    return total\n`,
tests: [{call: 'soma_ate(5)'}, {call: 'soma_ate(1)'}, {call: 'soma_ate(0)', hidden: 1}, {call: 'soma_ate(100)', hidden: 1}]});

add({id: 'tmb', m: 'm1', t: 'Taxa Metabólica Basal', dif: 'Médio', src: 'Prova 1º bim · Q2', kind: 'func',
desc: `<p>Escreva <code>tmb(sexo, massa, altura, idade)</code> que devolve a TMB pela fórmula de Mifflin-St Jeor:</p>
<ul><li>Homem (<code>"M"</code>): 10 × massa + 6,25 × altura − 5 × idade + 5</li><li>Mulher (<code>"F"</code>): 10 × massa + 6,25 × altura − 5 × idade − 161</li></ul>
<p>Massa em kg, altura em cm, idade em anos.</p>
<h4>Exemplo</h4>${C(`tmb("M", 70, 175, 25)  -> 1673.75`)}
<div class="callout warn"><p>Na prova, quem escreveu <code>6,25</code> com vírgula perdeu ponto. Em Python é <code>6.25</code>.</p></div>`,
dicas: ['As duas fórmulas têm a mesma base: <code>10 * massa + 6.25 * altura - 5 * idade</code>. Calcule a base uma vez.', 'Depois: <code>if sexo == "M": return base + 5</code>, senão <code>return base - 161</code>.'],
starter: `def tmb(sexo, massa, altura, idade):\n    pass\n`,
sol: `def tmb(sexo, massa, altura, idade):\n    base = 10 * massa + 6.25 * altura - 5 * idade\n    if sexo == "M":\n        return base + 5\n    return base - 161\n`,
tests: [{call: 'tmb("M", 70, 175, 25)'}, {call: 'tmb("F", 60, 165, 30)'}, {call: 'tmb("M", 90, 180, 40)', hidden: 1}, {call: 'tmb("F", 50, 155, 20)', hidden: 1}]});

add({id: 'primo', m: 'm1', t: 'Número primo', dif: 'Médio', src: 'Prova 1º bim · Q3', kind: 'func',
desc: `<p>Escreva <code>numero_primo(numero)</code> que devolve <code>True</code> se o número for primo e <code>False</code> se não for.</p>
<p>Primo: maior que 1 e divisível só por 1 e por ele mesmo. 1 não é primo.</p>
<h4>Exemplos</h4>${C(`numero_primo(7)  -> True\nnumero_primo(9)  -> False\nnumero_primo(1)  -> False`)}`,
dicas: ['Primeiro trate o caso pequeno: <code>if numero &lt; 2: return False</code>.', 'Teste os divisores de 2 até numero − 1: <code>for d in range(2, numero):</code>.', 'Achou um divisor (<code>numero % d == 0</code>)? <code>return False</code> na hora. Se o for terminar sem achar, <code>return True</code> (fora do for).'],
starter: `def numero_primo(numero):\n    pass\n`,
sol: `def numero_primo(numero):\n    if numero < 2:\n        return False\n    for d in range(2, numero):\n        if numero % d == 0:      # achou um divisor\n            return False\n    return True                  # fora do for: nenhum divisor\n`,
tests: [{call: 'numero_primo(7)'}, {call: 'numero_primo(9)'}, {call: 'numero_primo(1)'}, {call: 'numero_primo(2)'}, {call: 'numero_primo(97)', hidden: 1}, {call: 'numero_primo(91)', hidden: 1}, {call: 'numero_primo(49)', hidden: 1}]});

add({id: 'mygame', m: 'm1', t: 'myGame: pontuação', dif: 'Médio', src: 'Prova 1º bim · Q4 (treino)', kind: 'func',
desc: `<p>Escreva <code>myGame(escolha)</code> que calcula e devolve a pontuação <code>PT</code>:</p>
<ul><li>escolha 1: PT = 200 + a soma dos pares de 10 a 50 (10, 12, ..., 50);</li><li>escolha 2: PT = 100 + a soma dos ímpares de 51 a 99 (51, 53, ..., 99);</li><li>qualquer outra: PT = 0.</li></ul>
<h4>Exemplos</h4>${C(`myGame(1)  -> 830\nmyGame(3)  -> 0`)}
<div class="callout"><p>Os valores são de treino. Na prova, use os números do enunciado: o formato (if + for + return PT) é o mesmo.</p></div>`,
dicas: ['<code>range(10, 51, 2)</code> gera 10, 12, ..., 50.', '<code>range(51, 100, 2)</code> gera 51, 53, ..., 99.', 'Comece <code>PT</code> com o ponto fixo e some os extras no for.'],
starter: `def myGame(escolha):\n    pass\n`,
sol: `def myGame(escolha):\n    if escolha == 1:\n        PT = 200\n        for extra in range(10, 51, 2):\n            PT = PT + extra\n    elif escolha == 2:\n        PT = 100\n        for extra in range(51, 100, 2):\n            PT = PT + extra\n    else:\n        PT = 0\n    return PT\n`,
tests: [{call: 'myGame(1)'}, {call: 'myGame(2)'}, {call: 'myGame(3)'}, {call: 'myGame(0)', hidden: 1}]});

/* ===== m2 · Entrada e validação ===== */
add({id: 'ler_numero', m: 'm2', t: 'Ler número positivo', dif: 'Fácil', src: 'Prova 1º bim · Q2 (leitura)', kind: 'func',
desc: `<p>Escreva <code>ler_numero()</code> que pede <code>"Número: "</code> até o usuário digitar um número (decimal) <b>maior que zero</b>, e devolve esse número como <code>float</code>.</p>
<p>Se o valor não for número ou não for positivo, mostre uma mensagem e pergunte de novo.</p>
<h4>Exemplo</h4>${C(`Entradas digitadas: "abc", "-5", "7.5"\nDevolve: 7.5`)}
<p class="muted">O teste "digita" as entradas por você. Não chame a função no fim do código.</p>`,
dicas: ['Use <code>while True:</code> com <code>try</code> dentro.', '<code>float(input("Número: "))</code> lança <code>ValueError</code> se o texto não for número (inclusive "2,5" com vírgula).', 'Quando o número for válido, <code>return</code> sai da função e do laço.'],
starter: `def ler_numero():\n    pass\n`,
sol: `def ler_numero():\n    while True:\n        try:\n            v = float(input("Número: "))\n            if v > 0:\n                return v\n            print("Digite um valor maior que zero.")\n        except ValueError:\n            print("Valor inválido. Digite um número.")\n`,
tests: [{call: 'ler_numero()', in: ['7.5']}, {call: 'ler_numero()', in: ['abc', '3']}, {call: 'ler_numero()', in: ['-5', '0', '10'], hidden: 1}, {call: 'ler_numero()', in: ['', '2,5', '2.5'], hidden: 1}]});

add({id: 'ler_sexo', m: 'm2', t: 'Ler sexo (M/F)', dif: 'Fácil', src: 'Prova 1º bim · Q2 (leitura)', kind: 'func',
desc: `<p>Escreva <code>ler_sexo()</code> que pede <code>"Sexo (M/F): "</code> até a resposta ser M ou F e devolve <code>"M"</code> ou <code>"F"</code> (maiúsculo).</p>
<p>Aceite minúsculas e espaços em volta: <code>" m "</code> vale como <code>"M"</code>.</p>`,
dicas: ['<code>input(...).strip().upper()</code> limpa os espaços e põe em maiúsculo.', 'Condição: <code>s == "M" or s == "F"</code>.'],
starter: `def ler_sexo():\n    pass\n`,
sol: `def ler_sexo():\n    while True:\n        s = input("Sexo (M/F): ").strip().upper()\n        if s == "M" or s == "F":\n            return s\n        print("Digite M ou F.")\n`,
tests: [{call: 'ler_sexo()', in: ['M']}, {call: 'ler_sexo()', in: ['x', 'f']}, {call: 'ler_sexo()', in: [' m '], hidden: 1}, {call: 'ler_sexo()', in: ['masc', 'F'], hidden: 1}]});

add({id: 'ler_codigo', m: 'm2', t: 'Código de cupom', dif: 'Médio', src: 'Prova 2º bim · V2 Q2', kind: 'func',
desc: `<p>Escreva <code>ler_codigo()</code> que pede <code>"Código do cupom: "</code> até o código ter <b>5 ou mais caracteres</b> e ser <b>alfanumérico</b> (só letras e números, sem espaço nem hífen). Devolva o código.</p>
<h4>Exemplo</h4>${C(`Entradas: "abc", "ab cde", "NATAL"\nDevolve: "NATAL"`)}`,
dicas: ['<code>len(codigo) &gt;= 5</code> e <code>codigo.isalnum()</code>, as duas juntas com <code>and</code>.', '<code>"ab cde".isalnum()</code> é False por causa do espaço.'],
starter: `def ler_codigo():\n    pass\n`,
sol: `def ler_codigo():\n    while True:\n        codigo = input("Código do cupom: ").strip()\n        if len(codigo) >= 5 and codigo.isalnum():\n            return codigo\n        print("Código inválido.")\n`,
tests: [{call: 'ler_codigo()', in: ['CUPOM10']}, {call: 'ler_codigo()', in: ['abc', 'ab cde', 'NATAL']}, {call: 'ler_codigo()', in: ['ab-cd', '12345'], hidden: 1}, {call: 'ler_codigo()', in: ['BLACK FRIDAY', 'BF2026'], hidden: 1}]});

add({id: 'ler_nome', m: 'm2', t: 'Nome com raise', dif: 'Médio', src: 'Prova 2º bim · V3 Q2', kind: 'func',
desc: `<p>Escreva <code>ler_nome()</code> que pede <code>"Nome da campanha: "</code>, tira os espaços das pontas e só aceita nomes com <b>5 ou mais caracteres</b>. Devolva o nome já sem os espaços.</p>
<p>A versão 3 da prova pedia o <code>try/except</code> <b>dentro</b> da função: se o nome for curto, lance o erro com <code>raise ValueError</code> e trate no <code>except</code>.</p>`,
dicas: ['<code>nome = input(...).strip()</code>', '<code>if len(nome) &lt; 5: raise ValueError</code> pula direto para o <code>except</code>.', 'No <code>except ValueError:</code> mostre a mensagem; o <code>while True</code> pergunta de novo.'],
starter: `def ler_nome():\n    pass\n`,
sol: `def ler_nome():\n    while True:\n        try:\n            nome = input("Nome da campanha: ").strip()\n            if len(nome) < 5:\n                raise ValueError\n            return nome\n        except ValueError:\n            print("Nome inválido. Digite 5 ou mais caracteres.")\n`,
tests: [{call: 'ler_nome()', in: ['Black Friday']}, {call: 'ler_nome()', in: ['ana', 'Natal']}, {call: 'ler_nome()', in: ['   bob   ', '  Campanha 1  '], hidden: 1}]});

/* ===== m3 · Menus ===== */
add({id: 'calculadora', m: 'm3', t: 'Calculadora com match', dif: 'Fácil', src: 'Aquecimento · match/case', kind: 'prog',
desc: `<p>Faça um programa que repete:</p>
<ol><li>pede <code>"Operação (+ - * / ou s): "</code>;</li>
<li>se for <code>s</code>: mostra <code>Fim.</code> e encerra;</li>
<li>se for <code>+ - * /</code>: pede dois números (<code>float</code>) e mostra <code>Resultado: X</code> com 2 casas (<code>Resultado: 5.00</code>);</li>
<li>divisão por zero: mostra <code>Divisão por zero.</code>;</li>
<li>outra operação: mostra <code>Operação inválida.</code></li></ol>
<h4>Exemplo</h4>${C(`Operação (+ - * / ou s): +\nA: 2\nB: 3\nResultado: 5.00\nOperação (+ - * / ou s): s\nFim.`)}`,
dicas: ['Use <code>match op:</code> com <code>case "+":</code>, <code>case "s":</code> e <code>case _:</code>.', 'Dá para juntar casos: <code>case "+" | "-" | "*" | "/":</code>, e dentro um if para cada conta.', 'Duas casas: <code>print(f"Resultado: {r:.2f}")</code>.'],
starter: `while True:\n    op = input("Operação (+ - * / ou s): ")\n    # use match/case aqui\n    break\n`,
sol: `while True:\n    op = input("Operação (+ - * / ou s): ")\n    match op:\n        case "s":\n            print("Fim.")\n            break\n        case "+" | "-" | "*" | "/":\n            a = float(input("A: "))\n            b = float(input("B: "))\n            if op == "+":\n                print(f"Resultado: {a + b:.2f}")\n            elif op == "-":\n                print(f"Resultado: {a - b:.2f}")\n            elif op == "*":\n                print(f"Resultado: {a * b:.2f}")\n            elif b == 0:\n                print("Divisão por zero.")\n            else:\n                print(f"Resultado: {a / b:.2f}")\n        case _:\n            print("Operação inválida.")\n`,
tests: [{in: ['+', '2', '3', 's'], has: ['Resultado: 5.00', 'Fim.']}, {in: ['/', '1', '0', '*', '2', '4', 's'], has: ['Divisão por zero', 'Resultado: 8.00']}, {in: ['%', '-', '10', '4', 's'], has: ['Operação inválida', 'Resultado: 6.00', 'Fim'], hidden: 1}]});

add({id: 'menu_primo', m: 'm3', t: 'Menu do número primo', dif: 'Médio', src: 'Prova 1º bim · Q3 (completa)', kind: 'prog',
desc: `<p>Programa completo da Q3. Use a sua função <code>numero_primo</code> e faça o menu:</p>
<ol><li>pede <code>"Opção (1 = testar, outra = sair): "</code>;</li>
<li>opção <code>1</code>: pede <code>"Número: "</code>. Se não for inteiro, mostra <code>Valor inválido.</code>; senão mostra <code>N é primo.</code> ou <code>N não é primo.</code>;</li>
<li>qualquer outra opção: mostra <code>Programa encerrado.</code> e termina.</li></ol>
<h4>Exemplo</h4>${C(`Opção (1 = testar, outra = sair): 1\nNúmero: 7\n7 é primo.\nOpção (1 = testar, outra = sair): 2\nPrograma encerrado.`)}
<p class="muted">Critérios da prova: protótipo 0,3 · lógica e retorno 0,7 · menu e leitura 0,3 · try/except 0,2 · uso e exibição 0,5.</p>`,
dicas: ['Cole a função <code>numero_primo</code> do exercício anterior no topo.', '<code>opcao = input(...)</code> é texto: compare com <code>"1"</code>.', 'O <code>try</code> fica em volta do <code>int(input("Número: "))</code>; no <code>except ValueError</code> mostre "Valor inválido."', 'Mensagem com f-string: <code>print(f"{numero} é primo.")</code>.'],
starter: `def numero_primo(numero):\n    pass\n\n\nwhile True:\n    opcao = input("Opção (1 = testar, outra = sair): ")\n    # continue aqui\n    break\n`,
sol: `def numero_primo(numero):\n    if numero < 2:\n        return False\n    for d in range(2, numero):\n        if numero % d == 0:\n            return False\n    return True\n\n\nwhile True:\n    opcao = input("Opção (1 = testar, outra = sair): ")\n    if opcao != "1":\n        print("Programa encerrado.")\n        break\n    try:\n        numero = int(input("Número: "))\n        if numero_primo(numero):\n            print(f"{numero} é primo.")\n        else:\n            print(f"{numero} não é primo.")\n    except ValueError:\n        print("Valor inválido.")\n`,
tests: [{in: ['1', '7', '2'], has: ['7 é primo', 'Programa encerrado'], not: ['7 não é primo']}, {in: ['1', '9', '1', '13', '0'], has: ['9 não é primo', '13 é primo', 'Programa encerrado']}, {in: ['1', 'abc', '1', '2', 's'], has: ['Valor inválido', '2 é primo', 'encerrado'], hidden: 1}, {in: ['x'], has: ['encerrado'], not: ['primo'], hidden: 1}]});

add({id: 'menu_jogadores', m: 'm3', t: 'Cadastro de jogadores (myGame)', dif: 'Difícil', src: 'Prova 1º bim · Q4 (completa)', kind: 'prog',
desc: `<p>Programa completo da Q4, usando a <code>myGame</code> do módulo 1:</p>
<ol><li>crie <code>ler_escolha()</code>: pede <code>"Escolha (1 ou 2): "</code> até ser o inteiro 1 ou 2 (com try/except) e devolve;</li>
<li>menu em laço: pede <code>"1 - Cadastrar | 0 - Sair: "</code>; se não for inteiro ou for outra opção, mostra <code>Opção inválida.</code>;</li>
<li>opção 1: pede <code>"Nome: "</code>, chama <code>ler_escolha()</code> e mostra <code>NOME fez P pontos.</code>;</li>
<li>opção 0: mostra <code>Programa encerrado.</code> e termina.</li></ol>
<h4>Exemplo</h4>${C(`1 - Cadastrar | 0 - Sair: 1\nNome: Ana\nEscolha (1 ou 2): 1\nAna fez 830 pontos.\n1 - Cadastrar | 0 - Sair: 0\nPrograma encerrado.`)}`,
dicas: ['São três partes: <code>myGame</code> (cálculo), <code>ler_escolha</code> (leitura modularizada) e o menu (while + match ou if).', 'No menu, o <code>try</code> em volta do <code>int(input(...))</code>; no except mostre "Opção inválida." e use <code>continue</code> para voltar ao começo do laço.', '<code>print(f"{nome} fez {myGame(escolha)} pontos.")</code>'],
starter: `def myGame(escolha):\n    pass\n\n\ndef ler_escolha():\n    pass\n\n\n# menu aqui\n`,
sol: `def myGame(escolha):\n    if escolha == 1:\n        PT = 200\n        for extra in range(10, 51, 2):\n            PT = PT + extra\n    elif escolha == 2:\n        PT = 100\n        for extra in range(51, 100, 2):\n            PT = PT + extra\n    else:\n        PT = 0\n    return PT\n\n\ndef ler_escolha():\n    while True:\n        try:\n            e = int(input("Escolha (1 ou 2): "))\n            if e == 1 or e == 2:\n                return e\n            print("Escolha 1 ou 2.")\n        except ValueError:\n            print("Digite um número inteiro.")\n\n\nwhile True:\n    try:\n        opcao = int(input("1 - Cadastrar | 0 - Sair: "))\n    except ValueError:\n        print("Opção inválida.")\n        continue\n    match opcao:\n        case 1:\n            nome = input("Nome: ")\n            pontos = myGame(ler_escolha())\n            print(f"{nome} fez {pontos} pontos.")\n        case 0:\n            print("Programa encerrado.")\n            break\n        case _:\n            print("Opção inválida.")\n`,
tests: [{in: ['1', 'Ana', '1', '0'], has: ['Ana fez 830 pontos', 'Programa encerrado']}, {in: ['1', 'Bia', '5', 'x', '2', '0'], has: ['Bia fez 1975 pontos']}, {in: ['abc', '7', '0'], has: ['Opção inválida', 'encerrado'], hidden: 1}, {in: ['1', 'Caio', '1', '1', 'Duda', '2', '0'], has: ['Caio fez 830 pontos', 'Duda fez 1975 pontos'], hidden: 1}]});

/* ===== m4 · Listas ===== */
add({id: 'posicao', m: 'm4', t: 'Posição na lista', dif: 'Fácil', src: 'Prova 2º bim · V1 Q2', kind: 'func',
desc: `<p>Escreva <code>posicao(lista, nome)</code> que devolve a <b>posição</b> (contando de 1) da primeira vez que <code>nome</code> aparece. Se não estiver na lista, devolva <code>0</code>.</p>
<h4>Exemplos</h4>${C(`posicao(["a", "b", "c"], "b")  -> 2\nposicao(["x"], "y")            -> 0`)}`,
dicas: ['Teste antes com <code>if nome in lista:</code>, porque <code>index</code> dá erro se não achar.', '<code>lista.index(nome)</code> é o índice (começa em 0). Some 1.'],
starter: `def posicao(lista, nome):\n    pass\n`,
sol: `def posicao(lista, nome):\n    if nome in lista:\n        return lista.index(nome) + 1\n    return 0\n`,
tests: [{call: 'posicao(["a", "b", "c"], "b")'}, {call: 'posicao(["x"], "y")'}, {call: 'posicao(["a", "b", "a"], "a")', hidden: 1}, {call: 'posicao([], "a")', hidden: 1}]});

add({id: 'retirar', m: 'm4', t: 'Retirar pela posição', dif: 'Médio', src: 'Prova 2º bim · V2 Q2', kind: 'func',
desc: `<p>Escreva <code>retirar(lista, p)</code> que <b>remove da lista</b> o item da posição <code>p</code> (1 = primeiro) e devolve esse item.</p>
<p>Se <code>p</code> for inválida (fora de 1 até o tamanho), não mexa na lista e devolva <code>None</code>.</p>
<p>O corretor confere duas coisas: o valor devolvido e como a lista ficou, no formato <code>(devolvido, lista)</code>.</p>
<h4>Exemplo</h4>${C(`lista = ["A", "B", "C"]\nretirar(lista, 2)  -> "B"      e a lista fica ["A", "C"]`)}`,
dicas: ['<code>lista.pop(p - 1)</code> remove e devolve.', 'Valide antes: <code>if 1 &lt;= p &lt;= len(lista):</code>.', 'Cuidado com p = 0: <code>pop(-1)</code> não dá erro, ele remove o último! Por isso a validação.'],
starter: `def retirar(lista, p):\n    pass\n`,
sol: `def retirar(lista, p):\n    if 1 <= p <= len(lista):\n        return lista.pop(p - 1)\n    return None\n`,
tests: [{call: '(lambda l: (retirar(l, 2), l))(["A", "B", "C"])', show: 'lista = ["A", "B", "C"]; retirar(lista, 2)'}, {call: '(lambda l: (retirar(l, 5), l))(["A"])', show: 'lista = ["A"]; retirar(lista, 5)'}, {call: '(lambda l: (retirar(l, 0), l))(["A", "B"])', show: 'lista = ["A", "B"]; retirar(lista, 0)', hidden: 1}, {call: '(lambda l: (retirar(l, 3), l))(["A", "B", "C"])', show: 'lista = ["A", "B", "C"]; retirar(lista, 3)', hidden: 1}, {call: '(lambda l: (retirar(l, 1), l))([])', show: 'lista = []; retirar(lista, 1)', hidden: 1}]});

add({id: 'remover', m: 'm4', t: 'Remover pelo nome', dif: 'Fácil', src: 'Prova 2º bim · V3 Q2', kind: 'func',
desc: `<p>Escreva <code>remover(lista, nome)</code>: se o nome estiver na lista, remova a primeira ocorrência e devolva <code>True</code>; senão, devolva <code>False</code>.</p>
<p>O corretor confere <code>(devolvido, lista)</code>.</p>`,
dicas: ['<code>lista.remove(nome)</code> remove pelo valor, mas dá erro se não existir.', 'Por isso: <code>if nome in lista:</code> antes.'],
starter: `def remover(lista, nome):\n    pass\n`,
sol: `def remover(lista, nome):\n    if nome in lista:\n        lista.remove(nome)\n        return True\n    return False\n`,
tests: [{call: '(lambda l: (remover(l, "Natal"), l))(["Natal", "BF"])', show: 'lista = ["Natal", "BF"]; remover(lista, "Natal")'}, {call: '(lambda l: (remover(l, "Pascoa"), l))(["Natal"])', show: 'lista = ["Natal"]; remover(lista, "Pascoa")'}, {call: '(lambda l: (remover(l, "BF"), l))(["BF", "X", "BF"])', show: 'lista = ["BF", "X", "BF"]; remover(lista, "BF")', hidden: 1}]});

add({id: 'posicao_maior', m: 'm4', t: 'Posição do maior', dif: 'Médio', src: 'Prova 2º bim · V1 Q3 B', kind: 'func',
desc: `<p>Escreva <code>posicao_maior(valores)</code> que devolve a posição (contando de 1) do maior valor. Em caso de empate, a <b>primeira</b> ocorrência. Lista vazia: devolva <code>0</code>.</p>
<h4>Exemplos</h4>${C(`posicao_maior([3, 9, 2, 9])  -> 2\nposicao_maior([])            -> 0`)}`,
dicas: ['<code>valores.index(max(valores))</code> já pega a primeira ocorrência.', '<code>max([])</code> dá erro: trate a lista vazia antes.'],
starter: `def posicao_maior(valores):\n    pass\n`,
sol: `def posicao_maior(valores):\n    if len(valores) == 0:\n        return 0\n    return valores.index(max(valores)) + 1\n`,
tests: [{call: 'posicao_maior([3, 9, 2, 9])'}, {call: 'posicao_maior([5])'}, {call: 'posicao_maior([])', hidden: 1}, {call: 'posicao_maior([1.5, 0.2, 1.5])', hidden: 1}, {call: 'posicao_maior([-4, -2, -9])', hidden: 1}]});

add({id: 'media', m: 'm4', t: 'Média segura', dif: 'Fácil', src: 'Prova 2º bim · Q3 C', kind: 'func',
desc: `<p>Escreva <code>media(valores)</code> que devolve a média da lista. Lista vazia: devolva <code>0</code> (sem dividir por zero).</p>`,
dicas: ['<code>sum(valores) / len(valores)</code>', 'Antes: <code>if len(valores) == 0: return 0</code>.'],
starter: `def media(valores):\n    pass\n`,
sol: `def media(valores):\n    if len(valores) == 0:\n        return 0\n    return sum(valores) / len(valores)\n`,
tests: [{call: 'media([4, 6, 8])'}, {call: 'media([])'}, {call: 'media([7.5])', hidden: 1}, {call: 'media([1, 2])', hidden: 1}]});

add({id: 'menu_indicadores', m: 'm4', t: 'Catálogo de indicadores', dif: 'Difícil', src: 'Prova 2º bim · V1 Q2 (completa)', kind: 'prog',
desc: `<p>A Q2 da versão 1 inteira. Crie a lista vazia <code>indicadores</code> e a função <code>ler_nome()</code> (pede <code>"Nome do indicador: "</code> até ter 5 ou mais caracteres; se for curto mostra <code>Nome inválido.</code>).</p>
<p>Menu em laço, pedindo <code>"Opção: "</code> (inteiro):</p>
<ul><li><b>0</b>: lê o nome, adiciona e mostra <code>Indicador NOME cadastrado.</code></li>
<li><b>1</b>: lê o nome e mostra <code>O indicador NOME está na posição P.</code> ou <code>O indicador NOME está ausente.</code></li>
<li><b>qualquer outro número ou entrada não inteira</b>: mostra <code>Programa encerrado.</code> e termina.</li></ul>
<h4>Exemplo</h4>${C(`Opção: 0\nNome do indicador: Receita\nIndicador Receita cadastrado.\nOpção: 1\nNome do indicador: Receita\nO indicador Receita está na posição 1.\nOpção: 9\nPrograma encerrado.`)}`,
dicas: ['Junte o que você fez em <code>ler_nome</code> (módulo 2) e <code>posicao</code> (este módulo).', 'Entrada não inteira encerra: no <code>except ValueError</code> mostre a mensagem e dê <code>break</code>.', 'Posição: <code>indicadores.index(nome) + 1</code>, só depois de testar <code>in</code>.'],
starter: `def ler_nome():\n    pass\n\n\nindicadores = []\n# menu aqui\n`,
sol: `def ler_nome():\n    while True:\n        nome = input("Nome do indicador: ").strip()\n        if len(nome) >= 5:\n            return nome\n        print("Nome inválido.")\n\n\nindicadores = []\nwhile True:\n    try:\n        opcao = int(input("Opção: "))\n    except ValueError:\n        print("Programa encerrado.")\n        break\n    if opcao == 0:\n        nome = ler_nome()\n        indicadores.append(nome)\n        print(f"Indicador {nome} cadastrado.")\n    elif opcao == 1:\n        nome = ler_nome()\n        if nome in indicadores:\n            print(f"O indicador {nome} está na posição {indicadores.index(nome) + 1}.")\n        else:\n            print(f"O indicador {nome} está ausente.")\n    else:\n        print("Programa encerrado.")\n        break\n`,
tests: [{in: ['0', 'Receita', '0', 'Lucro Bruto', '1', 'Lucro Bruto', '9'], has: ['Indicador Receita cadastrado', 'na posição 2', 'Programa encerrado']}, {in: ['1', 'Margem', 'x'], has: ['Margem está ausente', 'Programa encerrado']}, {in: ['0', 'ab', 'Custos', '1', 'Custos', '5'], has: ['Nome inválido', 'Custos está na posição 1', 'encerrado'], hidden: 1}]});

add({id: 'menu_cupons', m: 'm4', t: 'Cupons com retirada', dif: 'Difícil', src: 'Prova 2º bim · V2 Q2 (completa)', kind: 'prog',
desc: `<p>A Q2 da versão 2 inteira. Lista <code>cupons</code> e a sua <code>ler_codigo()</code> (5+ caracteres, alfanumérico; inválido mostra <code>Código inválido.</code>).</p>
<p>Menu em laço, pedindo <code>"Opção: "</code> (inteiro):</p>
<ul><li><b>0</b>: lê o código, adiciona e mostra <code>Cupom CODIGO cadastrado.</code></li>
<li><b>1</b>: se a lista estiver vazia mostra <code>A lista está vazia.</code>; senão pede <code>"Posição: "</code> e, se válida, mostra <code>Cupom retirado: CODIGO</code>; se não, <code>Posição inválida.</code></li>
<li><b>outro número ou não inteiro</b>: <code>Programa encerrado.</code></li></ul>`,
dicas: ['A retirada é o exercício <i>Retirar pela posição</i>: <code>1 &lt;= p &lt;= len(cupons)</code> e <code>pop(p - 1)</code>.', 'A posição também pode vir não inteira: outro <code>try</code> em volta do <code>int(input("Posição: "))</code>.'],
starter: `def ler_codigo():\n    pass\n\n\ncupons = []\n# menu aqui\n`,
sol: `def ler_codigo():\n    while True:\n        codigo = input("Código do cupom: ").strip()\n        if len(codigo) >= 5 and codigo.isalnum():\n            return codigo\n        print("Código inválido.")\n\n\ncupons = []\nwhile True:\n    try:\n        opcao = int(input("Opção: "))\n    except ValueError:\n        print("Programa encerrado.")\n        break\n    if opcao == 0:\n        codigo = ler_codigo()\n        cupons.append(codigo)\n        print(f"Cupom {codigo} cadastrado.")\n    elif opcao == 1:\n        if len(cupons) == 0:\n            print("A lista está vazia.")\n        else:\n            try:\n                p = int(input("Posição: "))\n                if 1 <= p <= len(cupons):\n                    print(f"Cupom retirado: {cupons.pop(p - 1)}")\n                else:\n                    print("Posição inválida.")\n            except ValueError:\n                print("Posição inválida.")\n    else:\n        print("Programa encerrado.")\n        break\n`,
tests: [{in: ['0', 'NATAL10', '0', 'BF2026', '1', '1', '9'], has: ['Cupom NATAL10 cadastrado', 'Cupom retirado: NATAL10', 'Programa encerrado']}, {in: ['1', 's'], has: ['A lista está vazia', 'Programa encerrado']}, {in: ['0', 'ab', 'CUPOM5', '1', '0', '1', '3', '1', '1', 'x'], has: ['Código inválido', 'Posição inválida', 'Cupom retirado: CUPOM5'], not: ['Cupom retirado: ab'], hidden: 1}]});

/* ===== m5 · Pandas ===== */
const PD = ['pandas'];
add({id: 'carregar', m: 'm5', t: 'CSV para lista de listas', dif: 'Fácil', src: 'Prova 2º bim · Q3', kind: 'func', pkgs: PD,
desc: `<p>Escreva <code>carregar(caminho)</code> que lê o CSV com Pandas e devolve a tabela como <b>lista de listas</b> (sem o cabeçalho).</p>
<h4>Exemplo</h4>${C(`# tabela.csv\nCODIGO,PLANO,ISENCAO\n101,VIP,SIM\n102,BASICO,NÃO\n\ncarregar("tabela.csv") -> [[101, 'VIP', 'SIM'], [102, 'BASICO', 'NÃO']]`)}`,
dicas: ['<code>import pandas as pd</code> no topo.', '<code>pd.read_csv(caminho)</code> lê; <code>.values.tolist()</code> transforma em lista de listas.'],
starter: `import pandas as pd\n\ndef carregar(caminho):\n    pass\n`,
sol: `import pandas as pd\n\ndef carregar(caminho):\n    return pd.read_csv(caminho).values.tolist()\n`,
tests: [{pre: csv('tabela.csv', 'CODIGO,PLANO,ISENCAO\n101,VIP,SIM\n102,BASICO,NÃO\n'), call: 'carregar("tabela.csv")'}, {pre: csv('fretes.csv', 'CODIGO,FRETES\n1,4200.5\n2,950.0\n3,0.0\n'), call: 'carregar("fretes.csv")', hidden: 1}]});

add({id: 'contar', m: 'm5', t: 'Contar SIM e NÃO', dif: 'Fácil', src: 'Prova 2º bim · V1 Q3 A', kind: 'func',
desc: `<p>Escreva <code>contar(tabela, coluna, valor)</code> que devolve quantas linhas têm <code>linha[coluna] == valor</code>.</p>
<p>Tabela dos testes (fretes): <code>[CODIGO, PLANO, FRETES, REMESSAS, ISENCAO]</code></p>${C(FRETES.replace(/\], \[/g, '],\n ['))}
<h4>Exemplos</h4>${C(`contar(tabela, 4, "SIM")  -> 3\ncontar(tabela, 4, "NÃO")  -> 3`)}`,
dicas: ['Filtre: <code>[linha for linha in tabela if linha[coluna] == valor]</code>.', 'A quantidade é o <code>len</code> da lista filtrada.', '"NÃO" tem til: escreva igual ao arquivo.'],
starter: `def contar(tabela, coluna, valor):\n    pass\n`,
sol: `def contar(tabela, coluna, valor):\n    filtradas = [linha for linha in tabela if linha[coluna] == valor]\n    return len(filtradas)\n`,
tests: [{call: `contar(${FRETES}, 4, "SIM")`, show: 'contar(tabela, 4, "SIM")'}, {call: `contar(${FRETES}, 4, "NÃO")`, show: 'contar(tabela, 4, "NÃO")'}, {call: `contar(${FRETES}, 1, "VIP")`, show: 'contar(tabela, 1, "VIP")', hidden: 1}, {call: `contar(${FRETES}, 1, "GOLD")`, show: 'contar(tabela, 1, "GOLD")', hidden: 1}]});

add({id: 'percentual', m: 'm5', t: 'Percentual com isenção', dif: 'Médio', src: 'Prova 2º bim · V1/V3 Q3 A', kind: 'func',
desc: `<p>Escreva <code>percentual(tabela, coluna, valor)</code> que devolve o percentual (0 a 100) de linhas com <code>linha[coluna] == valor</code>, arredondado com <code>round(x, 2)</code>. Tabela vazia: devolva 0.</p>
<h4>Exemplo</h4>${C(`percentual(tabela, 1, "VIP")  -> 50.0      # 3 de 6`)}`,
dicas: ['quantidade / total * 100', 'Tabela vazia: <code>len(tabela) == 0</code> antes de dividir.'],
starter: `def percentual(tabela, coluna, valor):\n    pass\n`,
sol: `def percentual(tabela, coluna, valor):\n    if len(tabela) == 0:\n        return 0\n    qtd = len([l for l in tabela if l[coluna] == valor])\n    return round(qtd / len(tabela) * 100, 2)\n`,
tests: [{call: `percentual(${FRETES}, 1, "VIP")`, show: 'percentual(tabela, 1, "VIP")'}, {call: `percentual(${FRETES}, 1, "PRO")`, show: 'percentual(tabela, 1, "PRO")'}, {call: 'percentual([], 1, "VIP")', hidden: 1}, {call: `percentual(${FRETES2}, 4, "NÃO")`, show: 'percentual(outra_tabela, 4, "NÃO")', hidden: 1}]});

add({id: 'posicao_maior_tab', m: 'm5', t: 'Linha com o maior valor', dif: 'Médio', src: 'Prova 2º bim · V1 Q3 B', kind: 'func',
desc: `<p>Escreva <code>posicao_maior_col(tabela, coluna)</code> que devolve a posição (contando de 1) da primeira linha com o maior valor naquela coluna.</p>
<h4>Exemplo</h4>${C(`posicao_maior_col(tabela, 2)  -> 4     # 5100.0 aparece na 4ª e na 5ª; vale a 1ª`)}`,
dicas: ['Extraia a coluna: <code>valores = [linha[coluna] for linha in tabela]</code>.', 'Depois é o exercício <i>Posição do maior</i>: <code>valores.index(max(valores)) + 1</code>.'],
starter: `def posicao_maior_col(tabela, coluna):\n    pass\n`,
sol: `def posicao_maior_col(tabela, coluna):\n    valores = [linha[coluna] for linha in tabela]\n    return valores.index(max(valores)) + 1\n`,
tests: [{call: `posicao_maior_col(${FRETES}, 2)`, show: 'posicao_maior_col(tabela, 2)'}, {call: `posicao_maior_col(${FRETES}, 3)`, show: 'posicao_maior_col(tabela, 3)'}, {call: `posicao_maior_col(${FRETES2}, 2)`, show: 'posicao_maior_col(outra_tabela, 2)', hidden: 1}]});

add({id: 'filtrar_dois', m: 'm5', t: 'MODA ou BELEZA', dif: 'Médio', src: 'Prova 2º bim · V2 Q3 A', kind: 'func',
desc: `<p>Escreva <code>filtrar(tabela, coluna, a, b)</code> que devolve as linhas em que o valor da coluna é <code>a</code> <b>ou</b> <code>b</code>, na ordem da tabela. A prova pede sem tuplas: use <code>or</code>.</p>
<p>Tabela dos testes (Black Friday): <code>[CODIGO, CATEGORIA, PRECO_ORIGINAL, PRECO_OFERTA, FRETE_GRATIS]</code></p>${C(BF.replace(/\], \[/g, '],\n ['))}`,
dicas: ['<code>[l for l in tabela if l[coluna] == a or l[coluna] == b]</code>', 'Errado: <code>l[coluna] == a or b</code> (o <code>or b</code> sozinho é sempre verdadeiro).'],
starter: `def filtrar(tabela, coluna, a, b):\n    pass\n`,
sol: `def filtrar(tabela, coluna, a, b):\n    return [l for l in tabela if l[coluna] == a or l[coluna] == b]\n`,
tests: [{call: `filtrar(${BF}, 1, "MODA", "BELEZA")`, show: 'filtrar(tabela, 1, "MODA", "BELEZA")'}, {call: `filtrar(${BF}, 1, "CASA", "ELETRO")`, show: 'filtrar(tabela, 1, "CASA", "ELETRO")'}, {call: `filtrar(${BF}, 1, "TOYS", "PET")`, show: 'filtrar(tabela, 1, "TOYS", "PET")', hidden: 1}]});

add({id: 'media_vip', m: 'm5', t: 'Média dos VIP selecionados', dif: 'Difícil', src: 'Prova 2º bim · V1 Q3 C', kind: 'func',
desc: `<p>Tabela de fretes: <code>[CODIGO, PLANO, FRETES, REMESSAS, ISENCAO]</code>.</p>
<p>Escreva <code>media_vip(tabela)</code> que devolve a média de <code>FRETES</code> dos clientes com plano <code>"VIP"</code> <b>e</b> <code>FRETES &gt;= 4000</code>. Nenhum selecionado: devolva 0.</p>
<h4>Exemplo</h4>${C(`media_vip(tabela)  -> 4650.0     # 4200 e 5100 (o 3900 fica de fora)`)}`,
dicas: ['Filtro com <code>and</code>: <code>l[1] == "VIP" and l[2] &gt;= 4000</code>.', 'Extraia os fretes dos selecionados e faça a média segura (lista vazia = 0).'],
starter: `def media_vip(tabela):\n    PLANO = 1\n    FRETES = 2\n    pass\n`,
sol: `def media_vip(tabela):\n    PLANO = 1\n    FRETES = 2\n    sel = [l for l in tabela if l[PLANO] == "VIP" and l[FRETES] >= 4000]\n    fretes = [l[FRETES] for l in sel]\n    if len(fretes) == 0:\n        return 0\n    return sum(fretes) / len(fretes)\n`,
tests: [{call: `media_vip(${FRETES})`, show: 'media_vip(tabela)'}, {call: `media_vip(${FRETES2})`, show: 'media_vip(outra_tabela)', hidden: 1}, {call: `media_vip([[1, 'VIP', 3999.0, 1, 'SIM']])`, hidden: 1}]});

add({id: 'amplitude', m: 'm5', t: 'Amplitude das mini ofertas', dif: 'Difícil', src: 'Prova 2º bim · V2 Q3 C', kind: 'func',
desc: `<p>Tabela Black Friday: <code>[CODIGO, CATEGORIA, PRECO_ORIGINAL, PRECO_OFERTA, FRETE_GRATIS]</code>.</p>
<p>Mini oferta = desconto (<code>PRECO_ORIGINAL − PRECO_OFERTA</code>) de pelo menos R$ 30. Escreva <code>amplitude_mini(tabela)</code> que devolve a amplitude (maior − menor) do <code>PRECO_OFERTA</code> das mini ofertas. Nenhuma: devolva 0.</p>`,
dicas: ['Filtro: <code>l[2] - l[3] &gt;= 30</code>.', 'Amplitude: <code>max(precos) - min(precos)</code>, depois de garantir que a lista não está vazia.'],
starter: `def amplitude_mini(tabela):\n    pass\n`,
sol: `def amplitude_mini(tabela):\n    mini = [l for l in tabela if l[2] - l[3] >= 30]\n    precos = [l[3] for l in mini]\n    if len(precos) == 0:\n        return 0\n    return max(precos) - min(precos)\n`,
tests: [{call: `amplitude_mini(${BF})`, show: 'amplitude_mini(tabela)'}, {call: `amplitude_mini([[1, 'MODA', 50.0, 40.0, 'SIM']])`, hidden: 1}, {call: `amplitude_mini([[1, 'X', 100.0, 70.0, 'SIM'], [2, 'Y', 90.0, 20.0, 'NÃO']])`, hidden: 1}]});

/* ===== m6 · NumPy ===== */
const NP = ['numpy'];
add({id: 'np_coluna', m: 'm6', t: 'Pegar uma coluna', dif: 'Fácil', src: 'NumPy básico', kind: 'func', pkgs: NP,
desc: `<p>Escreva <code>coluna(dataset, c)</code> que devolve o array com todos os valores da coluna <code>c</code>.</p>
<h4>Exemplo</h4>${C(`dataset = np.array([[1, 10], [2, 20], [3, 30]])\ncoluna(dataset, 1)  -> array([10, 20, 30])`)}`,
dicas: ['<code>dataset[:, c]</code>: os dois-pontos querem dizer "todas as linhas".'],
starter: `import numpy as np\n\ndef coluna(dataset, c):\n    pass\n`,
sol: `import numpy as np\n\ndef coluna(dataset, c):\n    return dataset[:, c]\n`,
tests: [{call: 'coluna(np.array([[1, 10], [2, 20], [3, 30]]), 1)'}, {call: `coluna(${ENERGIA}, 1)`, show: 'coluna(energia, 1)'}, {call: `coluna(${ENERGIA}, 4)`, show: 'coluna(energia, 4)', hidden: 1}]});

add({id: 'np_descontos', m: 'm6', t: 'Total de descontos', dif: 'Médio', src: 'Prova 2º bim · V1 Q4 A', kind: 'func', pkgs: NP,
desc: `<p>Dataset de energia: <code>[CODIGO, TARIFA, DESCONTO_%, ..., TELEMEDICAO]</code>.</p>${C(ENERGIA.replace(/\], \[/g, '],\n           ['))}
<p>Escreva <code>total_descontos(dataset)</code>: para cada contrato, desconto = <code>TARIFA × 1000 × DESCONTO / 100</code>. Devolva a soma de todos os descontos.</p>`,
dicas: ['Conta vetorizada, sem for: <code>dataset[:, 1] * 1000 * dataset[:, 2] / 100</code>.', 'Some com <code>.sum()</code>.'],
starter: `import numpy as np\n\ndef total_descontos(dataset):\n    pass\n`,
sol: `import numpy as np\n\ndef total_descontos(dataset):\n    TARIFA = 1\n    DESCONTO = 2\n    descontos = dataset[:, TARIFA] * 1000 * dataset[:, DESCONTO] / 100\n    return descontos.sum()\n`,
tests: [{call: `total_descontos(${ENERGIA})`, show: 'total_descontos(energia)'}, {call: `total_descontos(${ENERGIA2})`, show: 'total_descontos(outro)', hidden: 1}]});

add({id: 'np_fora_prazo', m: 'm6', t: 'Linhas completas fora do prazo', dif: 'Médio', src: 'Prova 2º bim · V2 Q1 (pegadinha)', kind: 'func', pkgs: NP,
desc: `<p>Dataset de entregas: <code>[CODIGO, FRETE, DIAS, NO_PRAZO]</code> (NO_PRAZO é 1 ou 0).</p>${C(ENTREGAS.replace(/\], \[/g, '],\n          ['))}
<p>Escreva <code>fora_do_prazo(entregas)</code> que devolve as <b>linhas completas</b> com <code>NO_PRAZO == 0</code>.</p>
<p>Depois escreva <code>fretes_fora(entregas)</code> que devolve <b>só a coluna FRETE</b> dessas linhas. Essa diferença foi a afirmação falsa da objetiva.</p>`,
dicas: ['Máscara: <code>entregas[:, 3] == 0</code>.', 'Linhas completas: <code>entregas[mascara]</code>. Só uma coluna: <code>entregas[mascara, 1]</code>.'],
starter: `import numpy as np\n\ndef fora_do_prazo(entregas):\n    pass\n\ndef fretes_fora(entregas):\n    pass\n`,
sol: `import numpy as np\n\ndef fora_do_prazo(entregas):\n    return entregas[entregas[:, 3] == 0]\n\ndef fretes_fora(entregas):\n    return entregas[entregas[:, 3] == 0, 1]\n`,
tests: [{call: `fora_do_prazo(${ENTREGAS})`, show: 'fora_do_prazo(entregas)'}, {call: `fretes_fora(${ENTREGAS})`, show: 'fretes_fora(entregas)'}, {call: 'fora_do_prazo(np.array([[9, 5.0, 1, 1]]))', hidden: 1}]});

add({id: 'np_media_mask', m: 'm6', t: 'Média com telemedição', dif: 'Médio', src: 'Prova 2º bim · V1 Q4 B', kind: 'func', pkgs: NP,
desc: `<p>Escreva <code>media_com(dataset, col_flag, col_valor)</code> que devolve a média de <code>col_valor</code> só nas linhas em que <code>col_flag == 1</code>. Se nenhuma linha tiver flag 1, devolva <code>0.0</code>.</p>
<h4>Exemplo</h4>${C(`media_com(energia, 4, 1)  -> tarifa média dos contratos com telemedição`)}`,
dicas: ['<code>mascara = dataset[:, col_flag] == 1</code>', '<code>dataset[mascara, col_valor].mean()</code>', 'Nenhuma linha: <code>mascara.sum() == 0</code> (ou o tamanho do filtrado é 0).'],
starter: `import numpy as np\n\ndef media_com(dataset, col_flag, col_valor):\n    pass\n`,
sol: `import numpy as np\n\ndef media_com(dataset, col_flag, col_valor):\n    mascara = dataset[:, col_flag] == 1\n    valores = dataset[mascara, col_valor]\n    if len(valores) == 0:\n        return 0.0\n    return valores.mean()\n`,
tests: [{call: `media_com(${ENERGIA}, 4, 1)`, show: 'media_com(energia, 4, 1)'}, {call: `media_com(${NATAL}, 4, 1)`, show: 'media_com(natal, 4, 1)'}, {call: 'media_com(np.array([[1, 5.0, 0]]), 2, 1)', hidden: 1}]});

add({id: 'np_decrescente', m: 'm6', t: 'Ordem decrescente com argsort', dif: 'Médio', src: 'Prova 2º bim · V1 Q1 (pegadinha)', kind: 'func', pkgs: NP,
desc: `<p>Escreva <code>decrescente(v)</code> que devolve o array <code>v</code> em ordem <b>decrescente</b>, usando <code>np.argsort</code>.</p>
<h4>Exemplo</h4>${C(`decrescente(np.array([30, 10, 20]))  -> array([30, 20, 10])`)}`,
dicas: ['<code>np.argsort(v)</code> devolve os índices do menor para o maior.', 'Inverta os índices com <code>[::-1]</code> e use para indexar: <code>v[ordem[::-1]]</code>.'],
starter: `import numpy as np\n\ndef decrescente(v):\n    pass\n`,
sol: `import numpy as np\n\ndef decrescente(v):\n    ordem = np.argsort(v)\n    return v[ordem[::-1]]\n`,
tests: [{call: 'decrescente(np.array([30, 10, 20]))'}, {call: 'decrescente(np.array([0.5, 0.95, 0.7]))'}, {call: 'decrescente(np.array([4]))', hidden: 1}]});

add({id: 'np_cinco_menores', m: 'm6', t: 'Cinco menores preços online', dif: 'Difícil', src: 'Prova 2º bim · V2 Q4 C', kind: 'func', pkgs: NP,
desc: `<p>Dataset de Natal: <code>[CODIGO, PRECO, REFERENCIA, ..., CANAL]</code> (CANAL 1 = online).</p>${C(NATAL.replace(/\], \[/g, '],\n          ['))}
<p>Escreva <code>cinco_menores(dataset)</code> que, entre as cotações <b>online</b>, devolve uma <b>lista de inteiros</b> com os códigos dos 5 menores preços, do menor para o maior.</p>
<h4>Exemplo</h4>${C(`cinco_menores(natal)  -> [14, 16, 12, 10, 15]`)}`,
dicas: ['Filtre primeiro: <code>online = dataset[dataset[:, 4] == 1]</code>.', '<code>ordem = np.argsort(online[:, 1])</code> e pegue <code>online[ordem[:5]]</code>.', 'Códigos como inteiros: <code>[int(l[0]) for l in ...]</code>.'],
starter: `import numpy as np\n\ndef cinco_menores(dataset):\n    pass\n`,
sol: `import numpy as np\n\ndef cinco_menores(dataset):\n    online = dataset[dataset[:, 4] == 1]\n    ordem = np.argsort(online[:, 1])\n    menores = online[ordem[:5]]\n    return [int(linha[0]) for linha in menores]\n`,
tests: [{call: `cinco_menores(${NATAL})`, show: 'cinco_menores(natal)'}, {call: `cinco_menores(${NATAL2})`, show: 'cinco_menores(outro)', hidden: 1}]});

add({id: 'np_perto_max', m: 'm6', t: 'Tarifas perto do máximo', dif: 'Difícil', src: 'Prova 2º bim · V1 Q4 C', kind: 'func', pkgs: NP,
desc: `<p>Dataset de energia: <code>[CODIGO, TARIFA, DESCONTO, ..., TELEMEDICAO]</code>.</p>
<p>Escreva <code>perto_do_maximo(dataset)</code>: entre os contratos com telemedição (coluna 4 == 1), devolva a lista (inteiros, na ordem do dataset) dos códigos com tarifa <b>maior que 99%</b> da maior tarifa desse grupo.</p>
<h4>Exemplo</h4>${C(`perto_do_maximo(energia)  -> [2, 4]     # maior = 0.95; limite = 0.9405`)}`,
dicas: ['Grupo: <code>tele = dataset[dataset[:, 4] == 1]</code>.', 'Limite: <code>0.99 * tele[:, 1].max()</code>.', 'Filtre de novo: <code>tele[tele[:, 1] &gt; limite]</code> e converta os códigos com <code>int</code>.'],
starter: `import numpy as np\n\ndef perto_do_maximo(dataset):\n    pass\n`,
sol: `import numpy as np\n\ndef perto_do_maximo(dataset):\n    tele = dataset[dataset[:, 4] == 1]\n    limite = 0.99 * tele[:, 1].max()\n    sel = tele[tele[:, 1] > limite]\n    return [int(linha[0]) for linha in sel]\n`,
tests: [{call: `perto_do_maximo(${ENERGIA})`, show: 'perto_do_maximo(energia)'}, {call: `perto_do_maximo(${ENERGIA2})`, show: 'perto_do_maximo(outro)', hidden: 1}]});

window.LAB_PROBLEMAS = P;
})();
