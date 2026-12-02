/* Corretor do Laboratório: roda Python (Pyodide) num Web Worker.
   Recebe {id, code, sol, spec, modo} e devolve {id, data}. */
importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');

const HARNESS = String.raw`
import sys, io, json, math, builtins, traceback, os

class _SemEntrada(BaseException):
    pass

def _mk_input(fila, log):
    fila = list(fila)
    def _input(prompt=''):
        log.write(str(prompt))
        if not fila:
            raise _SemEntrada()
        v = fila.pop(0)
        log.write(str(v) + '\n')
        return str(v)
    return _input

_DICAS = [
    ('IndentationError', 'Indentação: depois de uma linha que termina com ":" o bloco precisa de recuo (4 espaços), e tudo do mesmo bloco fica alinhado.'),
    ('TabError', 'Você misturou TAB e espaços na indentação. Use só espaços.'),
    ('SyntaxError', 'Erro de sintaxe. Confira: ":" no fim de def/if/elif/else/for/while/case, parênteses e aspas fechados, = (atribui) × == (compara), e números decimais com ponto (6.25).'),
    ("unsupported operand type(s) for", 'Você misturou tipos numa conta (por exemplo texto + número). Lembre: input() devolve str; converta com int() ou float().'),
    ("not supported between instances of 'str'", 'Comparação entre texto e número. input() devolve str: converta com int()/float() ou compare com "1" entre aspas.'),
    ("can only concatenate str", 'Você juntou texto com número usando +. Use f-string: f"{nome} fez {pontos} pontos".'),
    ('missing', 'A função foi chamada com menos argumentos do que pede. Confira os parâmetros no def.'),
    ('takes', 'A função recebeu argumentos a mais ou a menos. Confira os parâmetros no def.'),
    ('is not callable', 'Você usou parênteses em algo que não é função (por exemplo, uma variável com o mesmo nome da função).'),
    ('NameError', 'Nome não definido: confira se escreveu igual (maiúsculas contam), se criou a variável antes de usar e se fez o import.'),
    ('ZeroDivisionError', 'Divisão por zero: trate a lista vazia antes (if len(lista) == 0).'),
    ('empty', 'max()/min() de uma lista vazia. Trate a lista vazia antes.'),
    ('is not in list', 'index()/remove() de um valor que não está na lista. Teste antes com "if valor in lista".'),
    ('IndexError', 'Índice fora da lista: o primeiro é 0 e o último é len(lista) - 1.'),
    ('ModuleNotFoundError', 'Biblioteca não encontrada. Aqui funcionam numpy e pandas.'),
    ('could not convert string to float', 'float() recebeu um texto que não é número. Coloque a conversão dentro de try/except ValueError.'),
    ('invalid literal for int()', 'int() recebeu um texto que não é inteiro. Coloque a conversão dentro de try/except ValueError.'),
    ('has no attribute', 'Esse tipo não tem esse método. Confira se a variável é mesmo uma lista/str/array.'),
]

def _dica(texto):
    for chave, d in _DICAS:
        if chave in texto:
            return d
    return ''

def _fmt(e, src=''):
    te = traceback.TracebackException.from_exception(e)
    linhas = []
    if isinstance(e, SyntaxError):
        linhas.append('Linha %s: %s' % (e.lineno, e.msg))
        texto = e.text
        if not texto and src and e.lineno and 0 < e.lineno <= len(src.splitlines()):
            texto = src.splitlines()[e.lineno - 1]
        if texto:
            linhas.append('    ' + texto.rstrip())
            if e.offset:
                linhas.append('    ' + ' ' * (max(e.offset, 1) - 1) + '^')
    else:
        for fr in te.stack:
            if fr.filename == 'solucao.py':
                linhas.append('Linha %s, em %s' % (fr.lineno, fr.name if fr.name != '<module>' else 'código principal'))
                linha = fr.line
                if not linha and src and 0 < fr.lineno <= len(src.splitlines()):
                    linha = src.splitlines()[fr.lineno - 1]
                if linha:
                    linhas.append('    ' + linha.strip())
        linhas.append('%s: %s' % (type(e).__name__, e))
    txt = '\n'.join(linhas)
    return txt, _dica(type(e).__name__ + ': ' + str(e))

def _rep(v):
    np = sys.modules.get('numpy')
    if np is not None and isinstance(v, np.ndarray):
        s = 'array(' + np.array2string(v, separator=', ', threshold=60) + ')'
    elif np is not None and isinstance(v, np.generic):
        s = repr(v.item())
    else:
        s = repr(v)
    return s if len(s) <= 700 else s[:700] + ' …'

def _eq(a, b):
    np = sys.modules.get('numpy')
    if np is not None:
        if isinstance(a, np.ndarray) or isinstance(b, np.ndarray):
            if isinstance(b, np.ndarray) and not isinstance(a, np.ndarray):
                return False
            try:
                a2, b2 = np.asarray(a), np.asarray(b)
            except Exception:
                return False
            if a2.shape != b2.shape:
                return False
            if a2.dtype.kind in 'fiub' and b2.dtype.kind in 'fiub':
                return bool(np.allclose(a2, b2, rtol=1e-6, atol=1e-6))
            return bool((a2 == b2).all())
        if isinstance(a, np.generic):
            a = a.item()
        if isinstance(b, np.generic):
            b = b.item()
    if isinstance(b, bool) or isinstance(a, bool):
        return type(a) is bool and type(b) is bool and a == b
    if a is None or b is None:
        return a is b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return math.isclose(a, b, rel_tol=1e-6, abs_tol=1e-6)
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(_eq(x, y) for x, y in zip(a, b))
    return a == b

def _executa(src, ns, fila, label):
    out = io.StringIO()
    velho_out, velho_in = sys.stdout, builtins.input
    sys.stdout = out
    builtins.input = _mk_input(fila, out)
    err = None
    sem = False
    try:
        exec(compile(src, label, 'exec'), ns)
    except _SemEntrada:
        sem = True
    except SystemExit:
        pass
    except BaseException as e:
        err = _fmt(e, src)
    finally:
        sys.stdout, builtins.input = velho_out, velho_in
    return out.getvalue(), err, sem

_FONTE = ['']

def _avalia(expr, ns, fila):
    out = io.StringIO()
    velho_out, velho_in = sys.stdout, builtins.input
    sys.stdout = out
    builtins.input = _mk_input(fila, out)
    try:
        v = eval(compile(expr, '<teste>', 'eval'), ns)
        return v, out.getvalue(), None, False
    except _SemEntrada:
        return None, out.getvalue(), None, True
    except BaseException as e:
        return None, out.getvalue(), _fmt(e, _FONTE[0]), False
    finally:
        sys.stdout, builtins.input = velho_out, velho_in

def _norm(s):
    return ' '.join(str(s).lower().split())

def _limpa_arquivos(antes):
    for f in os.listdir('.'):
        if f not in antes:
            try:
                os.remove(f)
            except Exception:
                pass

def _lab_judge(code, sol, spec_json):
    spec = json.loads(spec_json)
    res = []
    antes = set(os.listdir('.'))
    for t in spec['tests']:
        r = {'hidden': bool(t.get('hidden'))}
        try:
            if t.get('pre'):
                exec(t['pre'], {})
            if spec['kind'] == 'func':
                r['entrada'] = t.get('show') or t['call']
                if t.get('in'):
                    r['digitado'] = t['in']
                # resposta esperada: roda a solução de referência
                nsr = {'__name__': '__main__'}
                _executa(sol, nsr, [], 'referencia.py')
                esperado, _, err_ref, _ = _avalia(t['call'], nsr, t.get('in', []))
                if err_ref:
                    r['ok'] = False; r['erro'] = 'Erro no teste de referência: ' + err_ref[0]; res.append(r); continue
                r['esperado'] = _rep(esperado)
                ns = {'__name__': '__main__'}
                _FONTE[0] = code
                saida, err, sem = _executa(code, ns, [], 'solucao.py')
                if err:
                    r['ok'] = False; r['erro'], r['dica'] = err; r['saida'] = saida; res.append(r); continue
                if sem:
                    r['ok'] = False; r['erro'] = 'Seu código chamou input() fora da função.'; r['dica'] = 'Neste exercício o corretor chama a sua função. Só defina a função: não leia nada nem chame a função no fim do código.'; r['saida'] = saida; res.append(r); continue
                v, saida2, err, sem = _avalia(t['call'], ns, t.get('in', []))
                r['saida'] = saida + saida2
                if err:
                    r['ok'] = False; r['erro'], r['dica'] = err
                elif sem:
                    r['ok'] = False; r['erro'] = 'A função pediu mais entradas do que o teste digitou.'; r['dica'] = 'Ela deveria ter aceitado um dos valores e devolvido com return. Confira a condição de validação.'
                else:
                    r['obtido'] = _rep(v)
                    r['ok'] = _eq(v, esperado)
                    if not r['ok'] and v is None:
                        r['dica'] = 'Sua função devolveu None: faltou o return (print só mostra na tela, não devolve o valor).'
            else:
                r['digitado'] = t['in']
                r['esperado_has'] = t.get('has', [])
                r['esperado_not'] = t.get('not', [])
                ns = {'__name__': '__main__'}
                saida, err, sem = _executa(code, ns, t['in'], 'solucao.py')
                r['saida'] = saida
                n = _norm(saida)
                faltou = [h for h in t.get('has', []) if _norm(h) not in n]
                sobrou = [h for h in t.get('not', []) if _norm(h) in n]
                r['faltou'] = faltou
                r['sobrou'] = sobrou
                r['ok'] = not err and not sem and not faltou and not sobrou
                if err:
                    r['erro'], r['dica'] = err
                elif sem:
                    r['erro'] = 'O programa pediu mais entradas do que o teste digitou.'
                    r['dica'] = 'Provavelmente o menu não encerrou quando devia (faltou break) ou uma leitura não aceitou um valor válido.'
        except BaseException as e:
            r['ok'] = False
            r['erro'] = 'Falha no teste: %s' % e
        finally:
            _limpa_arquivos(antes)
        res.append(r)
    return json.dumps({'ok': all(x['ok'] for x in res), 'results': res}, ensure_ascii=False)
`;

let py = null;
const pronto = (async () => {
  py = await loadPyodide({indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'});
  py.runPython(HARNESS);
  postMessage({type: 'ready'});
})().catch(err => postMessage({type: 'fatal', msg: String(err)}));

onmessage = async (e) => {
  const {id, code, sol, spec} = e.data;
  try {
    await pronto;
    const pk = new Set(spec.pkgs || []);
    if (/^\s*(import|from)\s+numpy|np\./m.test(code)) pk.add('numpy');
    if (/^\s*(import|from)\s+pandas|pd\./m.test(code)) pk.add('pandas');
    if (pk.size) {
      postMessage({type: 'status', msg: 'Carregando ' + [...pk].join(' e ') + '…'});
      await py.loadPackage([...pk]);
    }
    postMessage({type: 'running', id});
    const fn = py.globals.get('_lab_judge');
    const out = fn(code, sol || '', JSON.stringify(spec));
    fn.destroy();
    postMessage({type: 'result', id, data: JSON.parse(out)});
  } catch (err) {
    postMessage({type: 'result', id, data: {ok: false, fatal: String(err && err.message || err)}});
  }
};
