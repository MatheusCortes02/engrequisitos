/* Banco de questões DISCURSIVAS (e objetivas das provas antigas) — Sistemas Operacionais
   UVV · Prof. Jean-Rémi Bourguet · prova de 02/12/2026
   Campos: id, mod, pts, fonte ('Prova antiga 1º bim' | 'Prova antiga 2º bim' | 'Inédita (estilo do professor)'),
   prova (detalhe da prova antiga, quando houver), tipo ('discursiva' | 'objetiva'),
   q (enunciado HTML), r (resposta-modelo HTML), k (critérios de correção),
   o (alternativas, só objetivas), a (índice da correta, só objetivas). */
window.SO_DISC = [

/* =====================================================================
   PROVAS ANTIGAS — 1º BIMESTRE · versão CC (Ciência da Computação)
   ===================================================================== */
{ id: 'hist-01', mod: 'História e software livre', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q1 Fundações',
  q: `<p><b>Fundações.</b> Cite e defina duas organizações/fundações sem fins lucrativos que tiveram papel relevante no desenvolvimento e consolidação dos sistemas operacionais.</p>`,
  c: "<p><b>FSF</b> (Free Software Foundation, Stallman, 1985): fundação sem fins lucrativos que financia o Projeto GNU e defende o software livre (licença GPL). <b>Linux Foundation</b>: consórcio sem fins lucrativos que coordena o desenvolvimento do kernel Linux (emprega Linus Torvalds) e o promove junto às empresas.</p>",
  r: `<p><b>1. FSF – Free Software Foundation</b> (1985, Richard Stallman): fundação sem fins lucrativos criada para <b>financiar o Projeto GNU</b> e defender o software livre. Mantém a licença <b>GPL</b> (copyleft) e as quatro liberdades (executar, estudar/modificar, redistribuir e distribuir versões modificadas).</p>
<p><b>2. Linux Foundation</b> (2000, segundo a aula): consórcio sem fins lucrativos que <b>mantém o desenvolvimento do kernel Linux</b> (emprega o Linus Torvalds), padroniza e promove o Linux junto às empresas.</p>
<p>Também valem: <b>Linux International</b> (1995, presidida por Jon "maddog" Hall, promove o uso do Linux); <b>OSI – Open Source Initiative</b> (1998, Eric Raymond e Bruce Perens: define o termo "open source" e aprova licenças); Apache Software Foundation; Mozilla Foundation.</p>
<p><i>Complemento:</i> o nome "Linux Foundation" vem de 2007, quando a OSDL (criada em 2000) se fundiu ao Free Standards Group.</p>`,
  k: ['Nomeia duas organizações reais sem fins lucrativos', 'Define corretamente o papel de cada uma (ex.: FSF financia o GNU / GPL; Linux Foundation mantém o kernel)', 'Dados de apoio coerentes (fundador, ano)'] },

{ id: 'hist-02', mod: 'História e software livre', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q2 UNIX',
  q: `<p><b>UNIX.</b> Nos sistemas operacionais UNIX, qual conceito designa processos em execução em segundo plano, e qual projeto o adotou como símbolo de sua identidade?</p>`,
  c: "<p>É o <b>daemon</b>: processo que roda em segundo plano, sem terminal, prestando um serviço (ex.: <code>sshd</code>, <code>crond</code>). O projeto que o adotou como símbolo é o <b>BSD</b> (UNIX de Berkeley), cujo mascote é o diabinho Beastie, o “BSD Daemon”.</p>",
  r: `<p>O conceito é o <b>daemon</b>: um processo que roda em <b>segundo plano (background)</b>, sem terminal associado, prestando serviços continuamente (ex.: <code>sshd</code>, <code>crond</code>, <code>cupsd</code>; por isso os nomes costumam terminar em "d"). O termo nasceu no <b>CTSS</b> (time-sharing do MIT, equipe de Fernando Corbató), inspirado no "demônio de Maxwell", que trabalha invisível.</p>
<p>O projeto que adotou o daemon como símbolo é o <b>BSD</b> (Berkeley Software Distribution, o UNIX acadêmico de Berkeley, 1975): seu mascote é o <b>Beastie, o "BSD Daemon"</b>, um diabinho com tridente, usado pelo FreeBSD e derivados.</p>`,
  k: ['Identifica o conceito: daemon', 'Define como processo em segundo plano/sem terminal', 'Identifica o BSD (mascote Beastie / BSD Daemon)'] },

{ id: 'dist-01', mod: 'Distribuições e pacotes', pts: 2, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q3 Distribuições Linux',
  q: `<p><b>Distribuições Linux.</b> Cite duas distribuições da família Red Hat e aborde seus modelos de negócios.</p>`,
  c: "<p><b>RHEL</b> (Red Hat Enterprise Linux): versão empresarial. O código é livre (GPL), então a Red Hat vende a <b>assinatura</b>: suporte técnico, atualizações de segurança por longo prazo, certificação e treinamento. <b>Fedora</b>: versão comunitária e gratuita, patrocinada pela Red Hat, que serve de laboratório: as novidades testadas nele entram depois no RHEL. (CentOS: clone gratuito do RHEL, sem suporte.) Modelo: software livre, venda de serviço.</p>",
  r: `<p>A família Red Hat (Red Hat, 1994, Marc Ewing) usa pacotes <b>.rpm</b>, com <code>rpm</code> (baixo nível) e <code>yum</code>/<code>dnf</code> (alto nível).</p>
<ul><li><b>RHEL – Red Hat Enterprise Linux</b> (2002): versão <b>empresarial paga</b>. Como o código é GPL, a Red Hat não vende o software em si, e sim a <b>assinatura</b> (subscription): suporte técnico, atualizações de segurança por longo prazo, certificação de hardware e software e treinamento. É o modelo "software livre + serviço".</li>
<li><b>Fedora</b> (2003): distribuição <b>comunitária e gratuita, patrocinada pela Red Hat</b>. Funciona como laboratório: as novidades são testadas no Fedora e depois entram no RHEL. A Red Hat ganha com a comunidade testando e desenvolvendo.</li>
<li><b>CentOS</b> (2004, Community ENTerprise OS): recompilação <b>gratuita</b> do código do RHEL, sem o suporte pago; atende quem quer a estabilidade do RHEL sem pagar.</li></ul>
<p><i>Complemento:</i> desde 2021 o CentOS virou CentOS Stream (antecede o RHEL); Rocky Linux e AlmaLinux ocuparam o espaço de clone gratuito. A IBM comprou a Red Hat em 2019.</p>`,
  k: ['Cita duas distros corretas da família Red Hat (RHEL, Fedora, CentOS, Rocky, Alma...)', 'Explica o modelo do RHEL: assinatura paga de suporte/atualizações, não venda de licença', 'Explica o modelo da outra: comunitária gratuita patrocinada (Fedora) ou clone gratuito (CentOS)', 'Menciona .rpm / dnf como traço da família (bônus)'] },

{ id: 'term-01', mod: 'Terminal e shell', pts: 1.5, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q4 Editores',
  q: `<p><b>Editores.</b> Cite três editores de texto embutidos no terminal e indique a principal característica de cada um.</p>`,
  c: "<p><b>vi/vim</b>: modal (modo de comando e de inserção: <code>i</code> insere, <code>:wq</code> salva e sai); vem em todo UNIX. <b>nano</b>: simples, sem modos, atalhos no rodapé (<code>Ctrl+O</code> salva, <code>Ctrl+X</code> sai). <b>emacs</b>: extensível (Lisp), atalhos com Ctrl/Alt (<code>C-x C-s</code> salva).</p>",
  r: `<ul><li><b>vi / vim</b>: editor <b>modal</b> (modo de comando e modo de inserção: <code>i</code> insere, <code>Esc</code> volta, <code>:wq</code> salva e sai, <code>:q!</code> sai sem salvar). Vem instalado em praticamente todo UNIX/Linux.</li>
<li><b>nano</b>: editor <b>simples, para iniciantes</b>, sem modos; os atalhos ficam listados no rodapé (<code>Ctrl+O</code> salva, <code>Ctrl+X</code> sai).</li>
<li><b>emacs</b> (Richard Stallman, 1976 / GNU Emacs 1984): editor <b>extensível</b> (Lisp), baseado em combinações de teclas com Ctrl e Alt (<code>C-x C-s</code> salva, <code>C-x C-c</code> sai). No terminal abre com <code>emacs -nw arquivo</code>.</li></ul>`,
  k: ['Cita três editores de terminal válidos (vi/vim, nano, emacs, ed, joe...)', 'Dá uma característica correta de cada um (modal; simples com atalhos no rodapé; extensível/atalhos C-x)', 'Exemplo de comando/atalho (bônus)'] },

{ id: 'term-02', mod: 'Terminal e shell', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q5 Terminal',
  q: `<p><b>Terminal.</b> No terminal de comandos, quando o usuário <code>aluno</code> executa os comandos:</p><p><code>cd ; cd / ; cd - ; cd .. ; pwd</code></p><p>Qual é o retorno recebido do sistema?</p>`,
  c: "<p><code>cd</code> vai para /home/aluno; <code>cd /</code> vai para a raiz; <code>cd -</code> volta ao anterior e <b>imprime /home/aluno</b>; <code>cd ..</code> sobe para /home; <code>pwd</code> <b>imprime /home</b>. Retorno: <code>/home/aluno</code> e depois <code>/home</code>.</p>",
  r: `<p>O <code>;</code> executa os comandos em sequência:</p>
<ol><li><code>cd</code> → vai para a home: <code>/home/aluno</code> (nada é impresso).</li>
<li><code>cd /</code> → vai para a raiz <code>/</code>.</li>
<li><code>cd -</code> → volta ao diretório anterior (<code>$OLDPWD</code>) <b>e imprime o caminho</b>: <code>/home/aluno</code>.</li>
<li><code>cd ..</code> → sobe um nível: <code>/home</code>.</li>
<li><code>pwd</code> → imprime <code>/home</code>.</li></ol>
<p>Retorno na tela:</p><pre>/home/aluno
/home</pre>`,
  k: ['Resultado final do pwd: /home', 'Reconhece que cd - imprime /home/aluno', 'Explica o efeito de cada cd (home, raiz, anterior, pai)'] },

{ id: 'cmd-01', mod: 'Comandos', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q6 Comandos básicos',
  q: `<p><b>Comandos básicos.</b> Este comando permite exibir valores de variáveis de ambiente ou do shell, imprimindo informações no terminal. <b>De que comando se trata? Como ele pode ser usado para exibir os caminhos dos executáveis disponíveis no sistema?</b></p>`,
  c: "<p>É o <b><code>echo</code></b>. Os caminhos dos executáveis estão na variável PATH: <code>echo $PATH</code> mostra a lista de diretórios, separados por <code>:</code>, onde o shell procura os programas (ex.: <code>/usr/local/bin:/usr/bin:/bin</code>).</p>",
  r: `<p>É o <b><code>echo</code></b>, que imprime texto e, com <code>$</code>, o valor de variáveis (ex.: <code>echo $HOME</code> → <code>/home/linus</code>).</p>
<p>Os caminhos onde o shell procura os executáveis estão na variável <b><code>PATH</code></b>:</p>
<pre>$ echo $PATH
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin</pre>
<p>Os diretórios são separados por <code>:</code>. Aspas simples ou <code>\\$</code> impediriam a expansão (<code>echo '$PATH'</code> imprime o texto literal).</p>`,
  k: ['Identifica o comando echo', 'Usa echo $PATH', 'Explica que PATH lista os diretórios de executáveis separados por :'] },

{ id: 'cmd-02', mod: 'Comandos', pts: 0.5, tipo: 'objetiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q7 Comando cd (formato ENADE)',
  q: `<p><b>Comando cd (formato ENADE).</b> Considerando o comando <code>cd</code> no Linux, atribua V ou F:</p>
<ol class="vf-list"><li>( ) O comando <code># cd -</code> irá mudar para o diretório pai se existir.</li><li>( ) O comando <code>$ cd</code> irá mudar para o diretório pessoal do usuário.</li><li>( ) O comando <code>$ cd .</code> irá mudar para o diretório invisível ".".</li><li>( ) O comando <code>$ cd /</code> irá mudar para o diretório atual.</li><li>( ) O comando <code>$ cd ~</code> irá mudar para o diretório pessoal do usuário.</li></ol>
<p>Assinale a sequência correta, de cima para baixo.</p>`,
  o: ['V, V, V, F, F', 'F, V, F, F, V', 'V, F, V, V, F', 'V, V, F, F, V', 'F, F, F, V, V'], a: 1,
  r: `<p><b>B (F, V, F, F, V).</b> <code>cd -</code> volta ao diretório <b>anterior</b> (OLDPWD), não ao pai (pai é <code>cd ..</code>) → F. <code>cd</code> sozinho vai para a home → V. <code>.</code> é o próprio diretório atual: <code>cd .</code> não muda nada, não existe "diretório invisível" → F. <code>cd /</code> vai para a <b>raiz</b>, não para o atual → F. <code>~</code> é a home → V.</p>`,
  k: ['Alternativa B', 'cd - = diretório anterior', 'cd / = raiz; cd . = permanece'] },

{ id: 'fhs-01', mod: 'Diretórios e caminhos', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q8 Diretórios',
  q: `<p><b>Diretórios.</b> Associe um diretório do Linux à sua funcionalidade.</p>
<p>Diretórios: 1-/sbin 2-/etc 3-/mnt 4-/var 5-/tmp 6-/bin 7-/opt 8-/home</p>
<ol class="vf-list"><li>( ) Contém os programas executáveis essenciais do sistema necessários para executar comandos básicos durante o uso normal do sistema.</li><li>( ) Armazena arquivos de configuração do sistema; configurações globais e de aplicativos instalados.</li><li>( ) Todos os diretórios dos usuários são encontrados aqui; cada usuário tem um subdiretório que é sua área de trabalho pessoal.</li><li>( ) Armazena arquivos propensos a mudanças durante a operação normal: logs, spools de impressão, caches de pacotes e outros dados variáveis.</li><li>( ) Programas essenciais para tarefas de administração do sistema, como configuração de rede, inicialização e manutenção.</li><li>( ) Frequentemente usado como ponto de montagem temporário para sistemas de arquivos externos (HD, USB, compartilhamentos de rede).</li><li>( ) Usado para armazenar arquivos temporários; geralmente limpo automaticamente na inicialização.</li><li>( ) Usado para instalar aplicativos de terceiros ou pacotes que não fazem parte da distribuição principal.</li></ol>
<p>Defina a sequência correta.</p>`,
  c: "<p>Sequência: <b>6 – 2 – 8 – 4 – 1 – 3 – 5 – 7</b> (/bin, /etc, /home, /var, /sbin, /mnt, /tmp, /opt).</p>",
  r: `<p>Sequência: <b>6 – 2 – 8 – 4 – 1 – 3 – 5 – 7</b></p>
<ul><li>/bin (6): comandos essenciais (hoje link para /usr/bin);</li><li>/etc (2): configuração;</li><li>/home (8): pastas dos usuários (/home/aluno);</li><li>/var (4): conteúdo variável, ex.: /var/log;</li><li>/sbin (1): comandos de administração (link para /usr/sbin);</li><li>/mnt (3): montagem manual pelo administrador;</li><li>/tmp (5): temporários, apagados no boot;</li><li>/opt (7): programas de fora da distro (ex.: Chrome).</li></ul>`,
  k: ['Sequência 6-2-8-4-1-3-5-7', 'Distingue /bin (comuns) de /sbin (administração)', 'Distingue /var (variável/logs) de /tmp (temporário)'] },

{ id: 'cmd-03', mod: 'Comandos', pts: 0.5, tipo: 'objetiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q9 Comando find',
  q: `<p><b>Comando find.</b> Na administração de sistemas Linux é comum combinar vários comandos em uma única linha:</p>
<pre>~$ find /home/usuario/ -name '*obj' -type d -exec mv -v {} ./dir_dest/ \\;</pre>
<p>O comando procura e</p>`,
  o: ['move todos os diretórios e arquivos terminando com "obj" na raiz do sistema.', 'move todos os diretórios terminando com "obj" dentro do diretório /dir_dest.', 'move todos os arquivos terminando com "obj" dentro do diretório ~/dir_dest.', 'move todos os arquivos terminando com "obj" dentro do diretório /dir_dest.', 'move todos os diretórios terminando com "obj" dentro do diretório ~/dir_dest.'], a: 4,
  r: `<p><b>E.</b> <code>-type d</code> restringe a <b>diretórios</b> (elimina A, C, D). <code>-name '*obj'</code> casa nomes terminando em "obj". <code>-exec mv -v {} ./dir_dest/ \\;</code> roda o <code>mv</code> para cada resultado (<code>{}</code>), e <code>./dir_dest</code> é <b>relativo ao diretório atual</b>, que o prompt <code>~$</code> mostra ser a home: <code>~/dir_dest</code>, não <code>/dir_dest</code> (elimina B).</p>`,
  k: ['Alternativa E', '-type d = diretórios', './ é relativo ao diretório atual (~)'] },

{ id: 'cmd-04', mod: 'Comandos', pts: 0.5, tipo: 'objetiva',
  fonte: 'Prova antiga 1º bim', prova: 'CC · 1º bim · Q10 Comando mkdir e cat',
  q: `<p><b>Comando mkdir e cat.</b> Considere os comandos executados em sequência:</p>
<pre># mkdir -p /pasta1/pasta2
# mkdir /pasta1/pasta2/pasta3
# cat > /arquivo.txt</pre><p>O que esses comandos fazem?</p>`,
  o: ['Cria os diretórios /pasta1, /pasta2 e /pasta3 e, em seguida, imprime o conteúdo do arquivo arquivo.txt.', 'Cria os diretórios /pasta1, /pasta2, não cria /pasta3 e, em seguida, imprime o conteúdo do arquivo arquivo.txt.', 'Não cria os diretórios /pasta1, /pasta2, cria /pasta3 e, em seguida, imprime o conteúdo do arquivo arquivo.txt.', 'Cria os diretórios /pasta1, /pasta2 e /pasta3 e, em seguida, insere o conteúdo digitado pelo usuário no arquivo arquivo.txt.', 'Cria os diretórios /pasta1, /pasta2, não cria /pasta3 e, em seguida, insere o conteúdo digitado pelo usuário no arquivo arquivo.txt.'], a: 3,
  r: `<p><b>D.</b> <code>mkdir -p</code> cria pasta1 e pasta2 (intermediários). O segundo <code>mkdir</code>, mesmo sem <code>-p</code>, funciona porque o pai <code>/pasta1/pasta2</code> já existe: pasta3 é criada. <code>cat &gt; /arquivo.txt</code> redireciona a <b>entrada do teclado</b> para o arquivo (o <code>&gt;</code> grava): o usuário digita e encerra com <code>Ctrl+D</code>. Para imprimir seria <code>cat /arquivo.txt</code> sem <code>&gt;</code>.</p>`,
  k: ['Alternativa D', 'pasta3 é criada porque o pai existe', 'cat > grava o que é digitado (não imprime)'] },

/* =====================================================================
   PROVAS ANTIGAS — 1º BIMESTRE · versão B
   ===================================================================== */
{ id: 'hist-03', mod: 'História e software livre', pts: 1.5, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: '1º bim (versão B) · Q1 UNIX, GNU e Linux',
  q: `<p><b>UNIX, GNU e Linux.</b> Explique a relação entre UNIX, GNU e Linux.</p>`,
  c: "<p>O <b>UNIX</b> foi criado por Thompson e Ritchie no Bell Labs (1969–70) e virou proprietário (AT&amp;T). Em reação, Stallman criou o <b>GNU</b> (1983): um sistema livre compatível com o UNIX, que fez as ferramentas (gcc, bash, emacs), mas cujo kernel (Hurd) não ficou pronto. Em 1991 Linus Torvalds escreveu o <b>Linux</b>, que é só o kernel, sob a GPL. Juntos formam o <b>GNU/Linux</b>, um sistema UNIX-like sem código da AT&amp;T.</p>",
  r: `<p>O <b>UNIX</b> foi criado em 1969–70 por Ken Thompson e Dennis Ritchie no Bell Labs (AT&amp;T) e reescrito em C em 1973, o que o tornou portável, multiusuário e multitarefa. Em 1978 a AT&amp;T fechou o código (v7).</p>
<p>Em reação, Richard Stallman lançou em 1983 o <b>Projeto GNU</b> ("GNU's Not Unix", acrônimo recursivo): um sistema <b>compatível com o UNIX, mas livre</b> e sem código da AT&amp;T. O GNU produziu as ferramentas (gcc, bash, emacs, coreutils), mas o seu kernel, o <b>Hurd</b>, não ficou pronto.</p>
<p>Em 1991 Linus Torvalds criou o <b>Linux</b>, que é apenas o <b>kernel</b> (núcleo), inspirado no Minix, e o licenciou pela GPL. O GNU tinha os aplicativos sem kernel e o Linux tinha o kernel sem os aplicativos: juntos formam o sistema completo <b>GNU/Linux</b>, um "UNIX-like" (segue a norma POSIX) que não descende do código da AT&amp;T.</p>`,
  k: ['UNIX como origem (Bell Labs, Thompson/Ritchie, proprietário da AT&T)', 'GNU como projeto livre compatível com UNIX, sem kernel pronto (Hurd)', 'Linux = apenas o kernel (Torvalds, 1991)', 'Conclusão: GNU + Linux = sistema completo GNU/Linux, UNIX-like'] },

{ id: 'term-03', mod: 'Terminal e shell', pts: 1.5, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: '1º bim (versão B) · Q2 Conceitos de SO (valor 1,5 parcialmente legível na foto)',
  q: `<p><b>Conceitos de Sistemas Operacionais.</b> Qual é a diferença entre terminal, prompt de comando e shell?</p>`,
  c: "<p><b>Terminal</b>: o ambiente/janela de texto onde se digita e se lê a saída. <b>Prompt</b>: o indicador mostrado pelo shell de que está pronto para um comando (ex.: <code>aluno@uvv:~$</code>). <b>Shell</b>: o interpretador de comandos (ex.: bash), que lê o comando, interpreta e pede ao kernel para executar.</p>",
  r: `<ul><li><b>Terminal</b>: o <b>ambiente de texto</b> de entrada e saída onde se digita e se lê (originalmente um equipamento físico, o console/teletipo; hoje um programa que emula isso, o pseudo-terminal <code>/dev/pts/0</code>, ou os consoles virtuais <code>tty</code> com Ctrl+Alt+F3).</li>
<li><b>Prompt</b>: o <b>indicador</b> exibido pelo shell mostrando que o sistema está <b>pronto para receber um comando</b>, ex.: <code>aluno@uvv:~$</code> (usuário, máquina, diretório atual; <code>$</code> usuário comum, <code>#</code> root).</li>
<li><b>Shell</b>: o <b>interpretador de comandos</b>, a "casca" em volta do kernel: lê o que foi digitado, interpreta e pede ao sistema para executar (sh, bash, zsh).</li></ul>
<p>Resumo: o terminal é a janela, o prompt é o aviso de "pode digitar" e o shell é o programa que entende e executa os comandos.</p>`,
  k: ['Terminal = ambiente/interface de texto de entrada e saída', 'Prompt = indicador de pronto para comando (com exemplo)', 'Shell = interpretador de comandos (bash, zsh)', 'Deixa clara a diferença entre os três'] },

{ id: 'pac-01', mod: 'Distribuições e pacotes', pts: 1.5, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: '1º bim (versão B) · Q3 Pacotes/Programas',
  q: `<p><b>Pacotes/Programas.</b> Descreva três métodos de instalação de pacotes em distribuições GNU/Linux.</p>`,
  c: "<p>(1) <b>Gerenciador de alto nível com repositórios</b>: baixa e resolve dependências (<code>apt install x</code>, <code>dnf install x</code>). (2) <b>Pacote local com baixo nível</b>: instala o arquivo já baixado, sem resolver dependências (<code>dpkg -i x.deb</code>, <code>rpm -i x.rpm</code>). (3) <b>Pacotes universais</b> ou <b>código-fonte</b>: <code>snap/flatpak install x</code>, isolados e com as dependências; ou <code>./configure ; make ; make install</code>.</p>",
  r: `<ol><li><b>Gerenciador de alto nível a partir de repositórios</b>: baixa da internet e <b>resolve as dependências</b> automaticamente. Ex.: <code>apt install figlet</code> (Debian/Ubuntu; repositórios em <code>/etc/apt/sources.list</code>, sempre <code>apt update</code> antes), <code>dnf install x</code> (Fedora/Red Hat), <code>pacman -S x</code> (Arch).</li>
<li><b>Pacote local com gerenciador de baixo nível</b>: instala um arquivo já baixado, <b>sem resolver dependências</b> (se faltar alguma, falha). Ex.: <code>dpkg -i pacote.deb</code> ou <code>rpm -iv pacote.rpm</code>.</li>
<li><b>Pacotes universais</b>: funcionam em qualquer distro e trazem as dependências junto, isolados em contêiner. Ex.: <code>snap install x</code> (Canonical, 2016) e <code>flatpak install flathub x</code> (2015, Flathub).</li></ol>
<p>Outro método aceito: <b>compilar o código-fonte</b> (<code>./configure</code>, <code>make</code>, <code>make install</code>), como faz o Gentoo com o Portage.</p>`,
  k: ['Três métodos distintos (repositório/apt-dnf; pacote local dpkg-rpm; snap/flatpak; código-fonte)', 'Explica dependências: alto nível resolve, baixo nível não', 'Dá comando de exemplo para cada método'] },

{ id: 'term-04', mod: 'Terminal e shell', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: '1º bim (versão B) · Q4 Interpretador de comandos',
  q: `<p><b>Interpretador de comandos.</b> Qual é o nome do interpretador de comandos amplamente utilizado nos sistemas Unix e Linux, desenvolvido como parte do projeto GNU?</p>`,
  c: "<p>O <b>bash</b> (Bourne-Again SHell), escrito por Brian Fox para o Projeto GNU em 1989, sucessor livre do Bourne shell (sh). É o shell padrão da maioria das distros.</p>",
  r: `<p>É o <b>Bash – Bourne-Again SHell</b>, escrito por <b>Brian Fox</b> para a FSF/Projeto GNU em <b>1989</b>, sob licença GPL. É o sucessor livre do Bourne shell (<code>sh</code>, Stephen Bourne, AT&amp;T, 1977), daí o trocadilho "born again". É o shell padrão do Debian e da maioria das distribuições (o macOS usa zsh desde 2019). Fica em <code>/bin/bash</code>, que aparece no último campo do <code>/etc/passwd</code>.</p>`,
  k: ['Bash (Bourne-Again SHell)', 'Contexto: Brian Fox / GNU / 1989 / sucessor do sh', 'Padrão na maioria das distros'] },

{ id: 'fhs-02', mod: 'Diretórios e caminhos', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: '1º bim (versão B) · Q5 Diretórios',
  q: `<p><b>Diretórios.</b> Quando um sistema Linux é inicializado e o usuário chamado 'aluno' é logado, qual é o caminho do diretório onde o usuário se encontra?</p>`,
  c: "<p>Na home do usuário: <b><code>/home/aluno</code></b>, que o prompt mostra como <code>~</code> (confere com <code>pwd</code>).</p>",
  r: `<p>No diretório pessoal (home) do usuário: <b><code>/home/aluno</code></b>, abreviado no prompt como <code>~</code> (<code>aluno@maquina:~$</code>). O caminho vem do 6º campo da linha do aluno no <code>/etc/passwd</code> (<code>aluno:x:1000:1000::/home/aluno:/bin/bash</code>) e pode ser confirmado com <code>pwd</code> ou <code>echo $HOME</code>.</p>
<p>Atenção: se fosse o root, a home seria <code>/root</code>, e não <code>/home/root</code>.</p>`,
  k: ['Resposta /home/aluno', 'Relaciona com ~ / $HOME / pwd', 'Origem no /etc/passwd ou exceção do /root (bônus)'] },

{ id: 'cmd-05', mod: 'Comandos', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: '1º bim (versão B) · Q6 Comandos básicos',
  q: `<p><b>Comandos básicos.</b> Este comando no ambiente de shell do Linux é usado para verificar a presença de arquivos em um determinado local. Uma opção pode ser usada para exibir detalhes sobre os arquivos, incluindo permissões, proprietário, tamanho e data de modificação. De que comando se trata (junto com a opção)?</p>`,
  c: "<p><b><code>ls -l</code></b>: lista em formato longo, com tipo e permissões, número de links, dono, grupo, tamanho, data de modificação e nome.</p>",
  r: `<p><b><code>ls -l</code></b> (list, formato longo). Exemplo:</p>
<pre>-rw-r--r-- 1 linus linus 195 Oct 6 08:40 backup.sh</pre>
<p>Colunas: tipo e permissões (<code>-rw-r--r--</code>), número de hard links, dono, grupo, tamanho em bytes, data da última modificação e nome. Pode combinar com <code>-h</code> (tamanhos legíveis), <code>-a</code> (ocultos), <code>-t</code> (por data).</p>`,
  k: ['Comando ls', 'Opção -l', 'Descreve as colunas exibidas'] },

/* =====================================================================
   PROVAS ANTIGAS — 1º BIMESTRE · SI3N 06/10/22
   ===================================================================== */
{ id: 'so-01', mod: 'Conceitos de SO', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q1 Time Sharing',
  q: `<p><b>Time Sharing.</b> Defina o conceito de time sharing (tempo compartilhado) em sistemas operacionais.</p>`,
  c: "<p>Técnica em que o SO divide o tempo da CPU em <b>fatias (quantum)</b> e alterna rapidamente entre vários usuários/processos, dando a cada um a impressão de usar a máquina sozinho, de forma interativa. Base do multiusuário e da multitarefa (CTSS, Corbató, 1961).</p>",
  r: `<p>Time sharing é a técnica em que o <b>tempo do processador é dividido em pequenas fatias (quantum)</b> distribuídas entre vários usuários/programas, alternando entre eles tão rapidamente que <b>cada usuário, em seu terminal, tem a impressão de ter o computador só para si</b>, de forma interativa.</p>
<p>Foi proposto por John McCarthy (MIT, 1959) e implementado no <b>CTSS</b> de Fernando Corbató (1961), onde surgiram as senhas e o termo daemon; depois inspirou o MULTICS e o UNIX. É a base dos sistemas <b>multiusuário e multitarefa</b>: diferente do processamento em lote, o usuário interage e recebe resposta rápida.</p>`,
  k: ['CPU dividida em fatias de tempo entre vários usuários/processos', 'Ilusão de uso simultâneo/exclusivo e interatividade', 'Contexto histórico (McCarthy/CTSS) ou relação com multitarefa/multiusuário'] },

{ id: 'so-02', mod: 'Conceitos de SO', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q2 Camadas',
  q: `<p><b>Camadas.</b> Cite e defina as três camadas que caracterizam um sistema operacional, tal como foram conceitualizadas na criação do sistema UNIX.</p>`,
  c: "<p><b>Kernel</b>: núcleo, em contato com o hardware; gerencia processos, memória, arquivos e dispositivos. <b>Shell</b>: interpretador de comandos, interface entre o usuário e o kernel. <b>Aplicativos/utilitários</b>: os programas do usuário (ls, cp, editores), que usam o kernel por chamadas de sistema.</p>",
  r: `<ol><li><b>Kernel (núcleo)</b>: camada mais interna, em contato com o hardware. Gerencia processos (escalonamento), memória, sistema de arquivos e dispositivos de E/S, e oferece as chamadas de sistema.</li>
<li><b>Shell</b>: o <b>interpretador de comandos</b>, a "casca" em volta do kernel. É a interface entre o usuário e o núcleo: lê os comandos, interpreta e pede ao kernel que os execute (sh, depois bash).</li>
<li><b>Utilitários / aplicações</b>: os programas usados pelo usuário (ls, cp, grep, sort, editores, compiladores). Seguindo a filosofia UNIX, são pequenos, fazem uma coisa bem feita e se combinam por pipes.</li></ol>
<p>Hardware ← kernel ← shell ← utilitários/usuário.</p>`,
  k: ['Kernel: núcleo que gerencia hardware/recursos', 'Shell: interpretador, interface usuário–kernel', 'Utilitários/aplicações: programas do usuário', 'Ordem/relação entre as camadas'] },

{ id: 'dist-02', mod: 'Distribuições e pacotes', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q3 Distribuições',
  q: `<p><b>Distribuições.</b> Cite duas diferenças e duas semelhanças entre as distribuições GNU/Linux.</p>`,
  c: "<p><b>Diferenças</b>: (1) gerenciador e formato de pacotes (.deb/apt no Debian × .rpm/dnf no Red Hat); (2) ciclo de lançamento e público (versão fixa × rolling release; servidor, desktop, segurança). <b>Semelhanças</b>: (1) todas usam o kernel Linux com as ferramentas GNU; (2) mesmos comandos (cd, ls) e mesma árvore de diretórios (FHS).</p>",
  r: `<p><b>Diferenças:</b></p><ul><li><b>Gerenciador e formato de pacotes</b>: Debian/Ubuntu usam .deb com dpkg/apt; Red Hat/Fedora usam .rpm com rpm/yum/dnf; Arch usa pacman. O apt não funciona no Red Hat.</li>
<li><b>Modelo de lançamento e público</b>: versões fixas e estáveis (Debian, RHEL) × rolling release (Arch); finalidade (Kali para segurança, Mint/Zorin para iniciantes); modelo comercial (RHEL pago × Debian comunitário).</li></ul>
<p><b>Semelhanças:</b></p><ul><li>Todas usam o <b>mesmo kernel Linux</b> com as <b>ferramentas GNU</b> (bash, coreutils): distro = kernel + GNU + aplicativos.</li>
<li>Os <b>comandos UNIX são iguais</b> (cd, ls, cp...) e a árvore de diretórios segue o mesmo padrão (FHS); são software livre (GPL), multiusuário e multitarefa.</li></ul>`,
  k: ['Duas diferenças corretas (pacotes, ciclo de lançamento, público, modelo de negócio, interface)', 'Duas semelhanças corretas (kernel Linux, ferramentas GNU, comandos, FHS, licença livre)', 'Exemplos de distros'] },

{ id: 'term-05', mod: 'Terminal e shell', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q4 Interpretador de comandos',
  q: `<p><b>Interpretador de comandos.</b> No sistema operacional, como se chama o tipo de interface (e.g. zsh ou bash) que aceita, interpreta e executa comandos ou programas do usuário?</p>`,
  c: "<p>É o <b>shell</b> (interpretador de comandos): a interface de linha de comando que lê o que o usuário digita, interpreta e pede ao kernel para executar.</p>",
  r: `<p>É o <b>shell</b> (interpretador de comandos), uma interface de linha de comando (<b>CLI</b>). Ele é a "casca" entre o usuário e o kernel: lê a linha digitada, expande curingas e variáveis, e executa o programa pedido. Exemplos: <code>sh</code> (Bourne, 1977), <code>bash</code> (GNU, 1989, padrão no Linux), <code>zsh</code> (padrão no macOS). Troca-se com <code>chsh -s /bin/zsh</code>.</p>`,
  k: ['Resposta: shell (interpretador de comandos / CLI)', 'Define a função (interpreta e executa, entre usuário e kernel)', 'Exemplos'] },

{ id: 'term-06', mod: 'Terminal e shell', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q5 Prompt do Bash',
  q: `<p><b>Prompt do Bash.</b> Utilizando o bash e logando-se como usuário chamado "aluno", numa máquina chamada "uvv", como aparecerá o prompt do terminal?</p>`,
  c: "<p><b><code>aluno@uvv:~$</code></b>: usuário @ máquina : diretório atual (<code>~</code> = home) e <code>$</code> de usuário comum (<code>#</code> seria root).</p>",
  r: `<pre>aluno@uvv:~$</pre>
<p><code>aluno</code> = usuário logado · <code>@uvv</code> = nome da máquina (hostname) · <code>:~</code> = diretório atual (<code>~</code> = home, <code>/home/aluno</code>) · <code>$</code> = usuário comum (seria <code>#</code> para o root: <code>root@uvv:~#</code>).</p>`,
  k: ['Formato aluno@uvv:~$', 'Explica ~ como home', 'Explica $ (comum) × # (root)'] },

{ id: 'term-07', mod: 'Terminal e shell', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q6 Comandos básicos',
  q: `<p><b>Comandos básicos.</b> "Este comando permite mudar de usuário em um ambiente shell. Caso o nome do usuário não seja fornecido, assume-se que o objetivo é se tornar o usuário root." De que comando se trata?</p>`,
  c: "<p>É o <b><code>su</code></b> (substitute user). Sem nome, vira root e pede a senha do root.</p>",
  r: `<p>É o <b><code>su</code></b> (substitute/switch user). <code>su</code> sem nome vira root; <code>su linus</code> troca para linus mantendo o ambiente atual; <code>su - linus</code> (com hífen) carrega o ambiente dele e vai para a home; <code>su -c "cmd" user</code> roda um só comando. O <code>su</code> pede a <b>senha do usuário de destino</b> (diferente do <code>sudo</code>, que pede a senha do próprio usuário).</p>`,
  k: ['Identifica su', 'Sem argumento = root', 'Diferença su × su - ou su × sudo (bônus)'] },

{ id: 'cmd-06', mod: 'Comandos', pts: 1, tipo: 'objetiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q7 Comando ls (formato ENADE)',
  q: `<p><b>Comando ls (formato ENADE).</b> Em um diretório existem apenas os arquivos <code>file1</code>, <code>file2</code>, <code>file3</code> e <code>file04</code>. Atribua V ou F:</p>
<ol class="vf-list"><li>( ) Os comandos <code>#ls -l file1 file2 file3 file04</code> e <code>#ls -l file*</code> exibirão o mesmo resultado.</li><li>( ) O comando <code>#ls -l file?</code> exibirá como resultado os quatro arquivos contidos no diretório.</li><li>( ) O comando <code>#ls -l file[2-3]</code> exibirá como resultado apenas os arquivos file2 e file3.</li><li>( ) O comando <code>#ls -l file0* file[1-3]</code> exibirá como resultado os quatro arquivos do diretório.</li><li>( ) O comando <code>#ls ~</code> exibirá uma lista de todos os arquivos excluídos do diretório.</li></ol>`,
  o: ['V, V, V, F, F', 'V, V, F, F, V', 'V, F, V, V, F', 'F, V, V, F, F', 'F, F, F, V, V'], a: 2,
  r: `<p><b>C (V, F, V, V, F).</b> <code>file*</code> (zero ou mais caracteres) casa os quatro → V. <code>?</code> casa <b>exatamente um</b> caractere: file04 tem dois depois de "file" → só 3 arquivos → F. <code>[2-3]</code> = um caractere entre 2 e 3 → file2 e file3 → V. <code>file0*</code> pega file04 e <code>file[1-3]</code> pega os outros três → V. <code>~</code> é a home do usuário, não uma lixeira → F.</p>`,
  k: ['Alternativa C', '? = exatamente 1 caractere', '~ = home, não arquivos excluídos'] },

{ id: 'cmd-07', mod: 'Comandos', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q8 Comandos básicos',
  q: `<p><b>Comandos básicos.</b> Associe o comando à sua funcionalidade.</p>
<p>Comandos: 1-cat 2-cd 3-cp 4-ls 5-mkdir 6-mv 7-pwd 8-rmdir</p>
<ol class="vf-list"><li>( ) Exibe o caminho completo do diretório atual.</li><li>( ) Navega até um determinado diretório.</li><li>( ) Mostra o conteúdo de um arquivo de texto.</li><li>( ) Deleta um diretório vazio.</li><li>( ) Move ou renomeia um arquivo.</li><li>( ) Visualiza conteúdos em um diretório.</li><li>( ) Copia arquivos ou diretórios para outro local.</li><li>( ) Cria novos diretórios em um sistema de arquivos.</li></ol><p>Defina a sequência correta.</p>`,
  c: "<p>Sequência: <b>7 – 2 – 1 – 8 – 6 – 4 – 3 – 5</b> (pwd, cd, cat, rmdir, mv, ls, cp, mkdir).</p>",
  r: `<p>Sequência: <b>7 – 2 – 1 – 8 – 6 – 4 – 3 – 5</b></p>
<p>pwd (caminho atual) · cd (navega) · cat (mostra arquivo) · rmdir (apaga diretório vazio; com conteúdo seria <code>rm -r</code>) · mv (move/renomeia) · ls (lista diretório) · cp (copia; diretório exige <code>-r</code>) · mkdir (cria; <code>-p</code> cria os intermediários).</p>`,
  k: ['Sequência 7-2-1-8-6-4-3-5', 'rmdir só para diretório vazio', 'mv move e renomeia'] },

{ id: 'cmd-08', mod: 'Comandos', pts: 1, tipo: 'objetiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q9 Comando find',
  q: `<p><b>Comando find.</b> Alguns comandos podem ser combinados em uma única linha:</p>
<pre>$ find /home/usuario/ -name '*.txt' -type f -exec rm -vf {} \\;</pre><p>O comando procura e</p>`,
  o: ['apaga todos os arquivos do usuário com extensão "txt" no sistema.', 'apaga todos os arquivos com extensão "txt", dentro do diretório "~" e subpastas.', 'move todos os arquivos com extensão "txt" do sistema para o diretório "~".', 'exibe todos os arquivos com extensão "txt", dentro do diretório "~" e subpastas.', 'exibe todos os arquivos do usuário com extensão "txt" no sistema.'], a: 1,
  r: `<p><b>B.</b> A busca começa em <code>/home/usuario/</code> (a home do usuário, <code>~</code>) e o find é <b>recursivo</b> (entra nas subpastas), não varre o sistema todo. <code>-type f</code> = arquivos comuns; <code>-exec rm -vf {} \\;</code> <b>apaga</b> cada um (v mostra, f força). Não é move nem exibe.</p>`,
  k: ['Alternativa B', 'find é recursivo a partir do caminho dado', '-exec rm apaga cada resultado'] },

{ id: 'cmd-09', mod: 'Comandos', pts: 1, tipo: 'objetiva',
  fonte: 'Prova antiga 1º bim', prova: 'SI3N · 06/10/22 · Q10 Comando grep',
  q: `<p><b>Comando grep.</b> Trecho do <code>grep --help</code>: <code>-i, --ignore-case</code> ignore case distinctions; <code>-v, --invert-match</code> select non-matching lines; <code>-w</code> whole words; <code>-x</code> whole lines; <code>-s</code> suppress error messages.</p><p>No Linux, o comando <code>grep -v -i sh /etc/passwd</code> irá exibir:</p>`,
  o: ['Todas as linhas do /etc/passwd que tenham as strings sh, SH, Sh, sH.', 'Todas as linhas do /etc/passwd que não tenham as strings sh apenas.', 'Todas as linhas do /etc/passwd que não tenham as strings sh, SH, Sh, sH.', 'Apenas a contagem das linhas que tenham a string sh.', 'Apenas a contagem das linhas que não tenham a string sh.'], a: 2,
  r: `<p><b>C.</b> <code>-i</code> ignora maiúsculas/minúsculas (sh, SH, Sh, sH são iguais) e <code>-v</code> inverte a seleção (mostra as linhas que <b>não</b> casam). Contagem seria <code>-c</code>.</p>`,
  k: ['Alternativa C', '-v inverte', '-i ignora caixa'] },

/* =====================================================================
   PROVAS ANTIGAS — 2º BIMESTRE · CC4Mb 29/11/22
   ===================================================================== */
{ id: 'disk-01', mod: 'Discos e partições', pts: 1, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q1 Arquivos de dispositivos (formato ENADE)',
  q: `<p><b>Arquivos de dispositivos (formato ENADE).</b> Sobre sistemas de arquivos, analise:</p>
<p>I. "Arquivos que contêm dados do usuário como textos são arquivos ______."<br>II. "Os arquivos ______ são usados para modelar discos."<br>III. "Os arquivos ______ são relacionados a dispositivos de E/S como terminais, impressoras e redes."</p><p>Assinale a alternativa que completa correta e sequencialmente.</p>`,
  o: ['regulares / especiais de caracteres / regulares', 'especiais de blocos / regulares / especiais de blocos', 'especiais de blocos / regulares / especiais de caracteres', 'regulares / especiais de blocos / especiais de caracteres', 'especiais de caracteres / especiais de blocos / especiais de caracteres'], a: 3,
  r: `<p><b>D.</b> Dados do usuário ficam em arquivos <b>regulares</b> (<code>-</code> no ls -l). Discos (<code>/dev/sda</code>, <code>sda1</code>) são <b>especiais de blocos</b> (<code>b</code>): blocos endereçáveis. Terminais e impressoras são <b>especiais de caracteres</b> (<code>c</code>, ex.: <code>tty0</code>, <code>/dev/pts</code>): fluxo de caracteres, não endereçável, sem buffer.</p>`,
  k: ['Alternativa D', 'Disco = bloco (b)', 'Terminal = caractere (c)'] },

{ id: 'part-01', mod: 'Discos e partições', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q2 Particionamento',
  q: `<p><b>Particionamento.</b> Cite dois padrões de particionamento de unidades de armazenamento utilizados pelos gerenciadores de boot para iniciar o processo de carregamento de sistemas operacionais em um computador. Explique uma diferença entre os dois.</p>`,
  c: "<p><b>MBR</b> (Master Boot Record, com BIOS) e <b>GPT</b> (GUID Partition Table, com UEFI). Diferença: o MBR endereça setores com <b>32 bits</b> (limite de 2 TB) e tem só 4 partições primárias; a GPT usa <b>64 bits</b> (até 9,4 ZB) e não tem o limite de 4.</p>",
  r: `<p>Os padrões são o <b>MBR (Master Boot Record)</b>, usado com o BIOS, e a <b>GPT (GUID Partition Table)</b>, que veio com o UEFI.</p>
<p><b>Diferença (qualquer uma):</b></p><ul><li><b>Endereçamento/limite</b>: o MBR usa <b>32 bits</b> para endereçar setores: 2³² × 512 B = <b>2 TB</b> no máximo. A GPT usa <b>64 bits</b> e chega a <b>9,4 ZB</b>.</li>
<li><b>Número de partições</b>: a tabela do MBR tem só <b>4 entradas de 16 bytes</b> (4 primárias, ou 3 + 1 estendida com lógicas encadeadas por EBRs). A GPT não tem o limite de 4.</li>
<li><b>Onde fica o carregador</b>: no MBR, nos 446 bytes do primeiro setor (446 + 64 + 2 = 512); na GPT/UEFI, num arquivo <code>.efi</code> na partição EFI (FAT32, <code>/boot/efi</code>), com entradas na NVRAM.</li></ul>`,
  k: ['Cita MBR e GPT', 'Uma diferença correta e explicada (32×64 bits / 2 TB×9,4 ZB; 4 partições; local do bootloader)', 'Números corretos conforme a aula'] },

{ id: 'fs-01', mod: 'Sistemas de arquivos', pts: 1, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q3 Tipos de Filesystems',
  q: `<p><b>Tipos de Filesystems.</b> Assinale a alternativa que identifica o sistema de arquivos <b>não</b> jornalado.</p>`,
  o: ['FAT', 'ZFS', 'NTFS', 'EXT3', 'ReiserFS'], a: 0,
  r: `<p><b>A (FAT).</b> A FAT não tem journaling nem permissões: uma queda de energia deixa área de controle e de dados inconsistentes. NTFS, Ext3 e ReiserFS são jornalados; o ZFS (Sun, 128 bits) é copy-on-write e transacional, também protegido contra falhas.</p>`,
  k: ['Alternativa A', 'FAT sem journal'] },

{ id: 'link-01', mod: 'Links', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q4 Soft Link e Hard Link',
  q: `<p><b>Soft Link e Hard Link.</b> Explique a diferença entre Soft Link e Hard Link.</p>`,
  c: "<p><b>Hard link</b>: outro nome para o <b>mesmo inode</b>; só na mesma partição, não vale para diretórios, e o arquivo continua existindo se o original for apagado. <b>Soft link</b>: arquivo com <b>inode próprio</b> que guarda o caminho do alvo (atalho); pode apontar para diretórios e outras partições, mas <b>quebra</b> se o alvo for apagado ou renomeado.</p>",
  r: `<p><b>Hard link</b> (<code>ln origem nome</code>): é <b>outro nome para o mesmo inode</b>, controlado pelo diretório; não copia dados. Por usar o mesmo inode (<code>ls -i</code> mostra o mesmo número), <b>só funciona na mesma partição</b> e <b>não pode ser aplicado a diretórios</b>. Se o original for apagado, o arquivo continua acessível pelo outro nome: só é liberado quando o último nome some (contador na 2ª coluna do <code>ls -l</code>).</p>
<p><b>Soft link / link simbólico</b> (<code>ln -s origem nome</code>): é um arquivo com <b>inode próprio</b> que guarda o <b>caminho (nome)</b> do alvo, como um atalho. Aparece como <code>l</code> e seta no ls -l (<code>bin -&gt; usr/bin</code>). <b>Pode apontar para diretórios e para outras partições</b>, mas <b>quebra</b> se o original for renomeado ou removido.</p>`,
  k: ['Hard link = mesmo inode / outro nome', 'Soft link = inode próprio que aponta para o caminho', 'Restrições do hard (mesma partição, sem diretórios) × soft (atravessa)', 'Comportamento ao apagar o original'] },

{ id: 'fs-02', mod: 'Sistemas de arquivos', pts: 1, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q5 Alocação de arquivos',
  q: `<p><b>Alocação de arquivos.</b> O SO possui uma estrutura de dados que armazena informações que possibilitam ao sistema de arquivos gerenciar as áreas ou blocos livres. Assinale a afirmação que <b>não</b> é verdadeira no que diz respeito à alocação de espaço em disco:</p>`,
  o: ['Na alocação encadeada um arquivo pode ser organizado como um conjunto de blocos ligados logicamente no disco, independente da sua localização física, sendo que cada bloco possui um ponteiro para o bloco seguinte e assim sucessivamente.', 'Um problema na alocação contígua é a fragmentação dos espaços livres causado pela criação e eliminação constante de arquivos: com o tempo surgem espaços vagos sem o tamanho suficiente para se alocar novos arquivos.', 'Uma vantagem na alocação encadeada é que ela não permite só o acesso sequencial aos blocos dos arquivos, mas possui acesso direto aos blocos e não desperdiça espaço nos blocos com o armazenamento de ponteiros.', 'A alocação indexada soluciona o problema da alocação encadeada referente ao acesso direto aos blocos dos arquivos pois mantém os ponteiros de todos os blocos do arquivo em uma única estrutura denominada bloco de índice.', 'A alocação contígua consiste em armazenar um arquivo em blocos sequencialmente dispostos, permitindo ao sistema localizar um arquivo através do endereço do primeiro bloco e da sua extensão em blocos.'], a: 2,
  r: `<p><b>C é a falsa.</b> A alocação encadeada <b>só permite acesso sequencial</b> (para chegar ao bloco n é preciso percorrer a cadeia) e os <b>ponteiros gastam espaço</b> dentro dos blocos. As demais estão corretas: encadeada = blocos ligados por ponteiros; contígua sofre fragmentação externa e é localizada por primeiro bloco + tamanho; indexada resolve o acesso direto com o bloco de índice.</p>`,
  k: ['Alternativa C', 'Encadeada sem acesso direto e com gasto de ponteiros'] },

{ id: 'proc-01', mod: 'Processos', pts: 1, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q6 Processos',
  q: `<p><b>Processos.</b> Assinale a alternativa que apresenta o registrador do processador que armazena o endereço da instrução que deve ser lida em seguida.</p>`,
  o: ['Registrador de Instrução (RI).', 'Registrador de Endereço de Memória (MAR).', 'Registrador de Buffer de Memória (MBR).', 'Contador de Programa (PC).', 'Acumulador (AC).'], a: 3,
  r: `<p><b>D (PC – Program Counter).</b> O PC guarda o endereço da <b>próxima</b> instrução e é incrementado a cada busca. O RI/IR guarda a instrução que acabou de ser buscada (a atual), o MAR guarda o endereço de memória a ser lido/escrito, o MBR o dado lido/escrito e o AC é o acumulador de resultados temporários da ULA.</p>`,
  k: ['Alternativa D', 'Distingue PC (próxima instrução) de RI (instrução atual)'] },

{ id: 'proc-02', mod: 'Processos', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q7 Estados de Processos',
  q: `<p><b>Estados de Processos.</b> Cite três estados de processos e as razões pelas quais eles podem entrar em tais estados.</p>`,
  c: "<p><b>Pronto</b>: espera a CPU; entra ao ser criado, ao perder a CPU por fim do quantum ou quando o evento esperado ocorre. <b>Em execução</b>: está na CPU; entra quando o escalonador o seleciona. <b>Bloqueado (espera)</b>: não pode continuar; entra ao pedir E/S ou esperar um evento.</p>",
  r: `<ul><li><b>Pronto (ready)</b>: o processo tem tudo para rodar e só espera a CPU, na fila de prontos. Entra nele quando é <b>criado/admitido</b>, quando <b>sofre preempção</b> (acabou seu quantum ou chegou processo de maior prioridade) ou quando o <b>evento que esperava ocorreu</b>.</li>
<li><b>Em execução (running)</b>: suas instruções estão sendo executadas na CPU. Entra nele quando o <b>escalonador o seleciona</b> da fila de prontos (despacho).</li>
<li><b>Bloqueado / em espera (waiting)</b>: não pode continuar até que algo aconteça. Entra nele quando, em execução, <b>pede uma E/S ou espera um evento</b> (leitura de disco, teclado, rede, um sinal, um recurso).</li></ul>
<p>Também existem <b>Novo</b> (sendo criado) e <b>Terminado</b> (encerrou ou foi morto).</p>`,
  k: ['Três estados corretos (pronto, execução, bloqueado/espera; ou novo/terminado)', 'Razão correta de entrada em cada um', 'Menciona escalonador/preempção/E-S'] },

{ id: 'mem-01', mod: 'Memória', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q8 Memória Virtual',
  q: `<p><b>Memória Virtual.</b> Cite um ponto em comum e uma diferença entre paginação e segmentação.</p>`,
  c: "<p><b>Em comum</b>: as duas são técnicas de memória virtual que dividem o processo em partes não contíguas e traduzem endereço lógico em físico por uma tabela (MMU). <b>Diferença</b>: a paginação usa blocos de <b>tamanho fixo</b> (páginas), invisíveis ao programador, com fragmentação interna; a segmentação usa blocos de <b>tamanho variável</b> (segmentos lógicos: código, dados, pilha), com fragmentação externa.</p>",
  r: `<p><b>Em comum:</b> as duas são técnicas de <b>memória virtual</b> que dividem o processo em partes, <b>traduzem endereços lógicos em físicos</b> por meio de uma tabela (tabela de páginas/segmentos, consultada pela MMU) e permitem que o processo fique <b>em pedaços não contíguos</b> na RAM, carregando só o necessário (o resto vai para o disco/swap) e dando proteção entre processos.</p>
<p><b>Diferença:</b> a <b>paginação</b> divide a memória em blocos de <b>tamanho fixo</b> (páginas, que cabem em molduras/frames da RAM), divisão física e invisível ao programador, sem fragmentação externa, mas com <b>fragmentação interna</b> na última página. A <b>segmentação</b> divide em blocos de <b>tamanho variável</b> conforme a <b>lógica do programa</b> (código, dados, pilha), visíveis ao programador, sem fragmentação interna, mas com <b>fragmentação externa</b>.</p>`,
  k: ['Ponto em comum correto (memória virtual, tradução lógico→físico por tabela/MMU, alocação não contígua)', 'Diferença: tamanho fixo (página) × variável (segmento lógico)', 'Consequência na fragmentação (interna × externa) ou visibilidade ao programador'] },

{ id: 'perm-01', mod: 'Permissões', pts: 1, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q9 Permissões (foto com baixa resolução; alternativas A, B, C e E reconstituídas)',
  q: `<p><b>Permissões.</b> Considere no Linux padrão a questão das permissões de acesso aos arquivos. Suponha que um dado arquivo comum tem permissão total para o dono, permissão de leitura e execução para o grupo e permissão de execução para os demais usuários. O modo de permissões do arquivo, como apresentado pelo comando <code>ls -l</code>, é:</p>`,
  o: ['-rwx-wx--x', '-x-r--xrwx', '---xr-xrwx', '-rwxr-x--x', '-x--rwxr-x'], a: 3,
  r: `<p><b>D (-rwxr-x--x).</b> Primeiro caractere <code>-</code> = arquivo comum. Dono total = <code>rwx</code> (7), grupo leitura e execução = <code>r-x</code> (5), outros só execução = <code>--x</code> (1). Em octal: <b>751</b> (<code>chmod 751 arquivo</code>).</p>`,
  k: ['Alternativa D', 'Ordem dono-grupo-outros', 'Octal 751 (bônus)'] },

{ id: 'usr-01', mod: 'Usuários e sudo', pts: 1, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: 'CC4Mb · 29/11/22 · Q10 sudo',
  q: `<p><b>sudo.</b> O comando sudo é muito poderoso, permitindo que usuários comuns obtenham privilégios de superusuário. Por questões de segurança, o administrador precisa definir no arquivo ______ quais usuários podem executar sudo, em quais computadores podem fazê-lo e quais comandos podem executar através dele.</p>`,
  o: ['/etc/sudoers', '/var/sudoers', '/log/sudoers', '/bin/sudoers', '/dev/sudoers'], a: 0,
  r: `<p><b>A (/etc/sudoers)</b>: configurações ficam em <code>/etc</code>. Sintaxe: <code>quem hosts=(como_usuário:como_grupo) comandos</code>, ex.: <code>%sudo ALL=(ALL:ALL) ALL</code> (o <code>%</code> indica grupo). Edita-se com <code>visudo</code>.</p>`,
  k: ['Alternativa A', 'Explica a sintaxe quem/hosts/comandos (bônus)'] },

/* =====================================================================
   PROVAS ANTIGAS — 2º BIMESTRE · versão B (Q1 a Q10, fotos completas)
   ===================================================================== */
{ id: 'disk-08', mod: 'Discos e partições', pts: 0.5, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q1 Arquivos de dispositivos (formato ENADE)',
  q: `<p><b>Arquivos de dispositivos (formato ENADE).</b> Os arquivos de dispositivos são elementos fundamentais nos sistemas operacionais Unix e Linux, facilitando a interação uniforme dos programas com o hardware, como se fossem arquivos comuns. Com base no funcionamento dos arquivos de dispositivos, assinale a alternativa correta.</p>`,
  o: ['Arquivos de bloco são utilizados para operações que exigem acesso sequencial.', 'Arquivos de bloco são utilizados para manipulação de dispositivos como mouse.', 'Arquivos de caractere são utilizados para operações exigindo acesso aleatório.', 'Arquivos de caractere são usados para operações de E/S em terminais.', 'Arquivos de caractere são usados para operações de E/S de dados binários.'], a: 3,
  r: `<p><b>D.</b> Em <code>/dev</code> há dois tipos de arquivo de dispositivo (primeiro caractere do <code>ls -l</code>):</p>
<ul><li><b>De bloco (<code>b</code>)</b>: discos e partições (<code>/dev/sda</code>, <code>sda1</code>). Os dados ficam em <b>blocos endereçáveis</b>, então dá para ir direto a qualquer bloco (<b>acesso aleatório</b>), com buffer/cache.</li>
<li><b>De caractere (<code>c</code>)</b>: terminais (<code>tty0</code>, <code>/dev/pts/*</code>), teclado, mouse, porta serial, impressora. Os dados chegam como um <b>fluxo de caracteres</b>, em sequência, não endereçável e sem buffer: é a E/S dos <b>terminais</b>.</li></ul>
<p>Por que as outras estão erradas: <b>A</b> inverte, bloco é justamente o que permite acesso aleatório; <b>B</b> o mouse é dispositivo de <b>caractere</b> (fluxo de eventos); <b>C</b> caractere é fluxo <b>sequencial</b>, não aleatório; <b>E</b> "dados binários" não é o que define o tipo: qualquer dispositivo transporta bytes, o que distingue é bloco endereçável × fluxo de caracteres.</p>`,
  k: ['Alternativa D', 'Bloco (b) = discos, acesso aleatório por blocos', 'Caractere (c) = fluxo sequencial: terminais, teclado, mouse'] },

{ id: 'disk-02', mod: 'Discos e partições', pts: 2, tipo: 'discursiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q2 Montagem de partições',
  q: `<p><b>Montagem de partições.</b> Explique o processo de montagem e desmontagem de sistemas de arquivos em sistemas operacionais, abordando a importância da montagem de partições (montagem durante o boot, automática) e dos identificadores estáveis de sistemas de arquivos.</p>`,
  c: "<p><b>Montar</b> é associar o sistema de arquivos de uma partição (ex.: <code>/dev/sdb1</code>) a um diretório existente, o ponto de montagem: <code>mount /dev/sdb1 /mnt</code>. <b>Desmontar</b> (<code>umount</code>) grava no disco o que estava no cache e libera o dispositivo, evitando perda de dados. A <b>montagem no boot</b> é automática pelo <code>/etc/fstab</code>, garantindo que /, /home e swap estejam disponíveis sem intervenção. Os nomes sda/sdb podem trocar conforme a ordem de detecção; por isso usa-se o <b>UUID</b>, identificador estável do filesystem, no fstab.</p>",
  r: `<p><b>Montagem</b> é associar o sistema de arquivos de uma partição (um arquivo de dispositivo de bloco, ex.: <code>/dev/sdb1</code>) a um <b>diretório já existente</b> da árvore única do Linux, o <b>ponto de montagem</b>. A partir daí o conteúdo aparece dentro desse diretório: <code>mount /dev/sdb1 /mnt</code> (<code>-r</code> somente leitura, <code>-w</code> leitura e escrita, padrão).</p>
<p><b>Desmontagem</b> (<code>umount /mnt</code>) libera o dispositivo. É importante porque o sistema mantém as alterações um tempo no <b>cache de escrita (write-back)</b> para ganhar desempenho; o umount <b>grava tudo no disco</b> antes de liberar, evitando perda e corrupção de dados (por isso não se arranca o pendrive).</p>
<p><b>Montagem no boot</b>: o arquivo <b><code>/etc/fstab</code></b> (file systems table) diz quais partições montar, onde, com qual filesystem e opções. Na inicialização elas são montadas automaticamente (<code>mount -a</code> monta tudo o que está no fstab), garantindo que <code>/</code>, <code>/home</code>, <code>/boot/efi</code> e swap estejam disponíveis sem intervenção.</p>
<p><b>Identificadores estáveis</b>: os nomes <code>sda</code>, <code>sdb</code> dependem da ordem em que os discos são detectados e podem trocar (ex.: ao plugar outro disco). Por isso usa-se o <b>UUID</b>, identificador universal de <b>128 bits</b> do filesystem, que não muda: <code>mount UUID="103B-E5B5" /mnt</code> (em FAT o “UUID” é um número de série curto, de 32 bits; em ext4 é o UUID de 128 bits) e, no fstab, <code>UUID=... / ext4 defaults 0 1</code>. <code>lsblk -f</code> ou <code>blkid</code> mostram os UUIDs.</p>`,
  k: ['Define montagem: associar FS do dispositivo a um diretório (ponto de montagem) com mount', 'Desmontagem com umount e o motivo (cache write-back / integridade)', 'Montagem automática no boot via /etc/fstab (mount -a)', 'UUID como identificador estável (128 bits) e por que sdX não é estável'] },

{ id: 'fs-03', mod: 'Sistemas de arquivos', pts: 0.5, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q3 Tipos de sistemas de arquivos',
  q: `<p><b>Tipos de sistemas de arquivos.</b> Assinale a alternativa que identifica o sistema de arquivos jornalado.</p>`,
  o: ['FAT32', 'Apple DOS', 'FAT16', 'EXT2', 'NTFS'], a: 4,
  r: `<p><b>E (NTFS)</b>: New Technology File System, jornalado desde o Windows NT, com ACL e MFT. FAT16/FAT32 não têm journal; o <b>Ext2 não tem journal</b> (quem acrescenta é o Ext3, 2001); o Apple DOS é um sistema de disco antigo do Apple II.</p>`,
  k: ['Alternativa E', 'Ext2 sem journal (pegadinha)'] },

{ id: 'fs-04', mod: 'Sistemas de arquivos', pts: 2, tipo: 'discursiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q4 Sistemas de arquivos jornalados',
  q: `<p><b>Sistemas de arquivos jornalados.</b> Explique como os sistemas de arquivos jornalados (journaling filesystems) ajudam a mitigar perdas e danos causados por desligamentos abruptos do sistema.</p>`,
  c: "<p>Gravar um arquivo exige vários passos; um desligamento no meio deixa a área de controle e a de dados <b>inconsistentes</b>. O FS jornalado registra antes, num <b>log (jornal)</b>, as alterações que vai fazer, como as transações de um banco de dados; só depois as aplica e marca como concluídas. Após a queda, o sistema lê o jornal: <b>refaz</b> as operações confirmadas e <b>descarta</b> as incompletas, voltando a um estado consistente em segundos, sem o <code>fsck</code> varrer o disco. Ele não recupera o que não foi gravado: evita a corrupção. Ex.: Ext3/4, NTFS, XFS.</p>",
  r: `<p><b>O problema:</b> gravar um arquivo exige vários passos em ordem (a "sincronização crítica"): (1) liberar a indexação antiga, (2) escrever o conteúdo na área de dados, (3) registrar nome e localização na área de controle. Um desligamento no meio deixa <b>área de controle e área de dados inconsistentes</b>: dados órfãos sem inode, ou inode apontando para dados que não foram gravados. Sem journal (FAT, Ext2) é preciso rodar o <code>fsck</code>, que varre o disco inteiro e leva minutos.</p>
<p><b>A solução:</b> o filesystem jornalado mantém um <b>log (jornal)</b> das alterações, como o <b>log de transações de um banco de dados</b>: antes de alterar as estruturas, ele registra no jornal o que vai fazer; depois aplica as mudanças e marca a operação como concluída. O jornal é um <b>buffer circular</b> de tamanho fixo.</p>
<p><b>Após uma queda</b>, o sistema só lê o jornal: operações registradas e completas são refeitas (replay), as incompletas são descartadas, e o FS volta a um estado consistente. Isso <b>protege contra falhas durante a gravação</b> e <b>reduz a recuperação a alguns segundos</b>, em vez dos minutos do fsck.</p>
<p><b>O que o journal não faz:</b> ele não recupera o conteúdo que ainda não tinha sido gravado; garante que o sistema de arquivos não fique corrompido (metadados coerentes). No modo padrão do ext3/ext4 (<i>ordered</i>) só os metadados vão para o jornal; no modo <i>journal</i> os dados também, com mais segurança e menos desempenho.</p>
<p>Exemplos: <b>Ext3</b> (Ext2 + journal, 2001), <b>Ext4</b>, <b>NTFS</b>, <b>XFS</b>, <b>JFS</b>, ReiserFS.</p>`,
  k: ['Explica o problema: escrita em vários passos e inconsistência controle × dados em queda', 'Define o journal: log das alterações antes de aplicá-las (como transações de BD), buffer circular', 'Recuperação: replay/descarte após a queda, segundos × minutos do fsck', 'Exemplos de FS jornalados'] },

{ id: 'fs-05', mod: 'Sistemas de arquivos', pts: 0.5, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q5 Alocação de arquivos',
  q: `<p><b>Alocação de arquivos.</b> O Sistema Operacional possui uma estrutura que possibilita ao sistema de arquivos gerenciar as áreas ou blocos livres. Escolha a opção que descreve um método no qual ocorre uma <b>fragmentação de arquivos e não de espaços</b>.</p>`,
  o: ['Alocação Contígua.', 'Alocação Estática.', 'Alocação Encadeada.', 'Alocação Dinâmica.', 'Alocação Jornalada.'], a: 2,
  r: `<p><b>C (encadeada).</b> Na encadeada cada bloco aponta para o próximo e pode estar em qualquer lugar: <b>não há fragmentação externa (dos espaços livres)</b>, mas o <b>arquivo fica fragmentado</b>, com blocos espalhados pelo disco, o que aumenta o tempo de acesso em HDD. Na contígua é o contrário: o arquivo fica inteiro em sequência, mas os <b>espaços livres</b> se fragmentam. "Estática", "dinâmica" e "jornalada" não são métodos de alocação de arquivos.</p>`,
  k: ['Alternativa C', 'Contígua fragmenta espaços; encadeada fragmenta o arquivo'] },

{ id: 'proc-03', mod: 'Processos', pts: 0.5, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q6 Processos',
  q: `<p><b>Processos.</b> No funcionamento de um processador, é crucial armazenar temporariamente dados antes de serem processados pela CPU. Assinale a alternativa que apresenta o elemento do processador que armazena <b>onde</b> um dado será lido ou para onde será escrito.</p>`,
  o: ['Registrador de Instrução (RI).', 'Contador de Programa (PC).', 'Registrador de Buffer de Memória (MBR).', 'Registrador de Endereço de Memória (MAR).', 'Acumulador (AC).'], a: 3,
  r: `<p><b>D (MAR – Memory Address Register).</b> O MAR guarda o <b>endereço</b> da posição de memória a ser lida ou escrita. O <b>MBR</b> guarda o <b>dado</b> (o conteúdo) que foi lido ou será escrito: pegadinha clássica "onde" × "o quê".</p>`,
  k: ['Alternativa D', 'MAR = endereço; MBR = dado'] },

{ id: 'proc-04', mod: 'Processos', pts: 2, tipo: 'discursiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q7 Mudanças de Estados de Processos',
  q: `<p><b>Mudanças de Estados de Processos.</b> Imagine um sistema operacional que gerencia processos em um ambiente multitarefa. Esses processos podem passar por diferentes estados (em execução, espera, pronto). Liste as 4 mudanças de estados e as razões pelas quais ocorrem tais mudanças.</p>`,
  c: "<p>(1) <b>Pronto → Execução</b>: o escalonador escolhe o processo e lhe dá a CPU. (2) <b>Execução → Pronto</b>: acabou o quantum (interrupção do relógio) ou chegou processo de maior prioridade (preempção). (3) <b>Execução → Espera</b>: o processo pede E/S ou espera um evento. (4) <b>Espera → Pronto</b>: o evento ocorre (fim da E/S, interrupção); volta à fila de prontos, não direto à CPU.</p>",
  r: `<ol><li><b>Pronto → Execução</b> (despacho / dispatch): o <b>escalonador</b> escolhe o processo na fila de prontos e entrega a CPU a ele (troca de contexto).</li>
<li><b>Execução → Pronto</b> (preempção / timer runout): o processo perde a CPU sem ter terminado porque <b>acabou sua fatia de tempo (quantum)</b>, sinalizada pela interrupção do relógio, ou porque chegou um processo de <b>maior prioridade</b>. Volta para a fila de prontos.</li>
<li><b>Execução → Espera/Bloqueado</b> (event wait / block): o próprio processo <b>pede uma operação de E/S</b> ou passa a <b>esperar um evento</b> (dado do disco, tecla, pacote de rede, semáforo). Libera a CPU para outro.</li>
<li><b>Espera → Pronto</b> (event completion / wakeup): o <b>evento esperado ocorre</b> (a E/S termina e gera uma interrupção). O processo não volta direto para a CPU: vai para a fila de prontos esperar o escalonador.</li></ol>
<p>Não existe Espera → Execução direto: sempre passa por Pronto.</p>`,
  k: ['Pronto→Execução pelo escalonador', 'Execução→Pronto por fim de quantum/preempção', 'Execução→Espera por E/S ou evento', 'Espera→Pronto quando o evento termina (não vai direto à execução)'] },

{ id: 'proc-14', mod: 'Processos', pts: 1, tipo: 'discursiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q8 Gerenciamento de Processo e da Memória',
  q: `<p><b>Gerenciamento de Processo e da Memória.</b> O bloco de controle de processo (PCB) é uma estrutura fundamental em um sistema operacional, contendo todas as informações necessárias para gerenciar um processo na memória. Liste e defina quatro componentes de um PCB.</p>`,
  c: "<p>O PCB é a estrutura do kernel que representa cada processo. (1) <b>PID</b>: identifica o processo. (2) <b>Estado</b>: pronto, execução, espera…, usado pelo escalonador. (3) <b>Contador de programa e registradores</b>: salvos na troca de contexto para o processo retomar de onde parou. (4) <b>Informações de memória</b>: tabela de páginas/segmentos e limites do processo. (Também: prioridade, arquivos abertos.)</p>",
  r: `<p>O <b>PCB (Process Control Block)</b> é a estrutura de dados que o kernel mantém para <b>cada processo</b>; é por ele que o SO conhece e controla o processo. Quatro componentes (qualquer quatro valem):</p>
<ol><li><b>Identificador (PID)</b>: número único do processo, junto com o PID do pai (PPID) e o dono (UID/GID). É por ele que se faz <code>ps</code> ou <code>kill</code>.</li>
<li><b>Estado do processo</b>: novo, pronto, em execução, em espera (bloqueado) ou terminado. O escalonador usa esse campo para saber quem pode receber a CPU.</li>
<li><b>Contador de programa (PC)</b>: endereço da <b>próxima instrução</b> a ser executada. É salvo quando o processo sai da CPU, para que ele retome exatamente de onde parou.</li>
<li><b>Registradores da CPU</b>: cópia do acumulador, ponteiro de pilha, registradores de uso geral e de status, salvos e restaurados na <b>troca de contexto</b>.</li>
<li><b>Informações de escalonamento</b>: prioridade, ponteiros para as filas (prontos, espera), tempo de CPU restante do quantum.</li>
<li><b>Informações de gerência de memória</b>: registradores base/limite ou as <b>tabelas de páginas/segmentos</b> que traduzem os endereços lógicos do processo em físicos.</li>
<li><b>Informações de E/S e arquivos</b>: lista de <b>arquivos abertos</b> (descritores) e dispositivos alocados ao processo.</li>
<li><b>Contabilização</b>: tempo de CPU usado, tempo real decorrido, limites e cotas.</li></ol>
<p>Importância: na <b>troca de contexto</b> o SO salva PC e registradores no PCB do processo que sai e carrega os do PCB do processo que entra.</p>`,
  k: ['Define o PCB como a estrutura do SO que representa cada processo', 'Lista quatro componentes corretos (PID, estado, PC, registradores, escalonamento/prioridade, memória, arquivos/E-S, contabilização)', 'Define cada um com a sua função (não basta só nomear)', 'Relaciona com a troca de contexto (bônus)'] },

{ id: 'perm-07', mod: 'Permissões', pts: 0.5, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q9 Permissões',
  q: `<p><b>Permissões.</b> Suponha que um dado arquivo comum tem permissão de execução para o dono, permissão de escrita para o grupo e permissão de leitura para os demais usuários. O modo de permissões do arquivo, como apresentado pelo comando <code>ls -l</code>, é:</p>`,
  o: ['<code>----xwr---</code>', '<code>x--w--r---</code>', '<code>---x-w-r--</code>', '<code>-x--w--r--</code>', '<code>--x-w-r--</code>'], a: 2,
  r: `<p><b>C (<code>---x-w-r--</code>).</b> O modo tem <b>10 caracteres</b>: 1 de tipo + três trios (dono, grupo, outros), e dentro de cada trio a ordem é sempre <b>r, w, x</b> (a letra só pode aparecer na sua posição; o que falta vira <code>-</code>).</p>
<ul><li>Tipo: <code>-</code> (arquivo comum)</li><li>Dono só execução: <code>--x</code> (1)</li><li>Grupo só escrita: <code>-w-</code> (2)</li><li>Outros só leitura: <code>r--</code> (4)</li></ul>
<p>Juntando: <code>-</code> + <code>--x</code> + <code>-w-</code> + <code>r--</code> = <code>---x-w-r--</code>; em octal <b>124</b> (<code>chmod 124 arquivo</code>).</p>
<p>Pegadinhas: <b>E</b> (<code>--x-w-r--</code>) tem só <b>9 caracteres</b>: falta o caractere de tipo. <b>D</b> (<code>-x--w--r--</code>) tem o tamanho certo, mas põe o x e o w <b>na primeira posição do trio</b> (<code>x--</code>, <code>w--</code>), deslocando as letras: x é sempre a 3ª posição e w a 2ª. <b>A</b> e <b>B</b> embaralham a ordem rwx e o tipo.</p>`,
  k: ['Alternativa C', '10 caracteres: tipo + dono + grupo + outros', 'Ordem fixa r-w-x dentro do trio; octal 124 (bônus)'] },

{ id: 'usr-08', mod: 'Usuários e sudo', pts: 0.5, tipo: 'objetiva',
  fonte: 'Prova antiga 2º bim', prova: '2º bim (versão B) · Q10 Superusuário',
  q: `<p><b>Superusuário.</b> Por questões de segurança, o administrador precisa definir, no arquivo sudoers, quais usuários podem executar comandos com sudo. Sabendo que o superusuário é nada mais do que um usuário clássico dotado de poderes especiais, onde é armazenado o UID do superusuário?</p>`,
  o: ['/etc/sudoers', '/etc/shadow', '/dev/superuser', '/etc/admin', '/etc/passwd'], a: 4,
  r: `<p><b>E (/etc/passwd).</b> Como o root é um usuário "clássico", ele tem uma linha no <code>/etc/passwd</code> como todos os outros, com sete campos <code>login:x:UID:GID:info:home:shell</code>. O UID é o <b>3º campo</b>, e o do superusuário é <b>0</b>: <code>root:x:0:0:root:/root:/bin/bash</code> (faixas da aula: 0 a 99 kernel/sistema, com o 0 sendo o root; 100 a 999 administrativos; 1000 a 59999 usuários comuns).</p>
<p>Distratores: <b>/etc/sudoers</b> diz <b>quem pode usar o sudo</b> (sintaxe <code>quem hosts=(usuário:grupo) comandos</code>), não guarda UIDs; <b>/etc/shadow</b> guarda o <b>hash da senha</b> (o <code>x</code> do passwd aponta para ele); <b>/dev/superuser</b> e <b>/etc/admin</b> não existem (<code>/dev</code> só tem arquivos de dispositivo).</p>`,
  k: ['Alternativa E', 'UID é o 3º campo do /etc/passwd; root = UID 0', 'Distingue passwd (contas/UID) × shadow (hash) × sudoers (quem usa sudo)'] },

/* Relatadas pelo aluno (prova recente) */
{ id: 'usr-09', mod: 'Usuários e sudo', pts: 0.5, tipo: 'objetiva',
  fonte: 'Relatada pelo aluno (prova recente)', prova: 'Relatadas pelo aluno · Onde fica o sudo',
  q: `<p><b>Onde fica?</b> Em um Debian/Ubuntu atual, qual é o caminho do <b>executável</b> do comando <code>sudo</code>?</p>`,
  o: ['<code>/usr/bin/sudo</code>', '<code>/etc/sudoers</code>', '<code>/sbin/sudo.conf</code>', '<code>/var/lib/sudo</code>', '<code>/dev/sudo</code>'], a: 0,
  r: `<p><b>A (<code>/usr/bin/sudo</code>).</b> O <code>which sudo</code> mostra o caminho; como no Debian 12 <code>/bin</code> é link para <code>usr/bin</code>, <code>/bin/sudo</code> chega ao mesmo arquivo. O <code>ls -l /usr/bin/sudo</code> mostra <code>-rwsr-xr-x root</code>: o <b>s</b> é o setuid, que faz o programa rodar como o dono (root). Pegadinha: <code>/etc/sudoers</code> é a <b>configuração</b> (quem pode usar), não o executável.</p>`,
  k: ['Alternativa A', 'Executável em /usr/bin; configuração em /etc/sudoers', 'Bit setuid (bônus)'] },

{ id: 'proc-05', mod: 'Processos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Relatada pelo aluno (prova recente)', prova: 'Relatadas pelo aluno · Estados de Processos',
  q: `<p><b>Estados de Processos.</b> Descreva as três principais transições de estado envolvendo (1) a intervenção do escalonador, (2) a entrada em espera por evento (<i>event wait</i>) e (3) a finalização da espera por evento (<i>event completion</i>). Indique os estados envolvidos e situações em que cada uma ocorre.</p>`,
  c: "<p>(1) <b>Escalonador</b>: Pronto → Execução (despacho); e Execução → Pronto no fim do quantum (preempção). (2) <b>Event wait</b>: Execução → Espera, quando o processo pede E/S ou aguarda um recurso. (3) <b>Event completion</b>: Espera → Pronto, quando a E/S termina (interrupção); o processo volta à fila de prontos, não direto à CPU.</p>",
  r: `<p><b>(1) Intervenção do escalonador — Pronto ⇄ Execução.</b> O escalonador escolhe um processo da fila de <b>prontos</b> e o coloca <b>em execução</b> (despacho). Na outra direção, ele <b>retira</b> o processo da CPU e o devolve a <b>pronto</b> (preempção) quando termina o quantum (interrupção do relógio, no time-sharing) ou chega um processo de maior prioridade. Situação: vários processos disputando uma CPU num sistema multitarefa.</p>
<p><b>(2) Event wait — Execução → Espera (bloqueado).</b> O processo em execução precisa de algo que ainda não está disponível e se bloqueia voluntariamente, liberando a CPU. Situações: pediu leitura de disco ou de rede, aguarda o usuário digitar no teclado, espera um semáforo/recurso ou o fim de um processo filho.</p>
<p><b>(3) Event completion — Espera → Pronto.</b> O evento aguardado acontece (a controladora termina a E/S e gera uma interrupção, chega o dado, o recurso é liberado). O processo é desbloqueado e vai para a fila de <b>prontos</b>, e não direto para a execução: precisa esperar novamente o escalonador.</p>`,
  k: ['(1) Pronto→Execução (despacho) e/ou Execução→Pronto (preempção/quantum) pelo escalonador', '(2) Execução→Espera ao pedir E/S ou esperar evento, com exemplo', '(3) Espera→Pronto quando o evento ocorre (interrupção), não direto para execução', 'Estados nomeados corretamente em cada transição'] },

{ id: 'so-03', mod: 'Conceitos de SO', pts: 2, tipo: 'discursiva',
  fonte: 'Relatada pelo aluno (prova recente)', prova: 'Relatadas pelo aluno · Gerenciamento de um SO',
  q: `<p><b>Gerenciamento de um SO.</b> Nas funções de um sistema operacional destacam-se cinco categorias fundamentais de gerenciamento. Liste e defina quatro delas.</p>`,
  c: "<p><b>Processos</b>: cria e encerra processos e escalona a CPU. <b>Memória</b>: aloca e protege a memória e implementa a memória virtual. <b>Arquivos</b>: organiza os dados em arquivos e diretórios (filesystem), com permissões. <b>Dispositivos de E/S</b>: controla os periféricos por drivers e interrupções. (5ª: segurança/proteção, com usuários e permissões.)</p>",
  r: `<ol><li><b>Gerenciamento de processos</b>: cria e encerra processos, mantém o PCB de cada um, decide pelo <b>escalonador</b> quem usa a CPU e por quanto tempo (time-sharing, preempção), controla os estados (pronto, execução, espera) e oferece comunicação e sincronização entre processos.</li>
<li><b>Gerenciamento de memória</b>: controla quais partes da RAM estão livres ou ocupadas, aloca e libera memória para os processos, protege um processo do outro e implementa a <b>memória virtual</b> (paginação/segmentação, MMU, swap).</li>
<li><b>Gerenciamento de arquivos / armazenamento</b>: organiza os dados em arquivos e diretórios por meio do <b>sistema de arquivos</b> (Ext4, NTFS, FAT), cuida da alocação de blocos, dos inodes, da montagem de partições e das permissões de acesso.</li>
<li><b>Gerenciamento de dispositivos de E/S</b>: controla o hardware periférico (discos, teclado, rede, impressora) por meio de <b>drivers</b> e interrupções, com buffers e caches, e oferece uma interface uniforme (no Linux, os arquivos de dispositivo em <code>/dev</code>, de bloco e de caractere).</li>
<li><b>Proteção e segurança / gerenciamento de usuários</b>: identifica e autentica usuários (UID, GID, <code>/etc/passwd</code>, <code>/etc/shadow</code>), controla permissões (rwx, sudo) e isola os recursos de cada usuário e processo.</li></ol>
<p>(A questão pede quatro; citar as cinco garante a nota.)</p>`,
  k: ['Lista quatro (ou cinco) gerências corretas: processos, memória, arquivos, E/S, proteção/usuários', 'Define cada uma com a função principal', 'Exemplos/termos técnicos (escalonador, memória virtual, sistema de arquivos, drivers, UID/permissões)'] },

/* =====================================================================
   INÉDITAS (estilo do professor) — 1º BIMESTRE
   ===================================================================== */
{ id: 'hist-04', mod: 'História e software livre', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique a origem do UNIX a partir do MULTICS e por que a reescrita do UNIX em linguagem C (1973) foi decisiva para o seu sucesso.</p>`,
  r: `<p>O <b>MULTICS</b> (1969) era um projeto de time-sharing do MIT (Projeto MAC) com o Bell Labs e a General Electric. O Bell Labs saiu do projeto e <b>Ken Thompson</b> e <b>Dennis Ritchie</b> criaram uma versão mais simples, o <b>UNICS</b> (trocadilho com MULTICS), que virou <b>UNIX</b> em 1970, escrito em <b>Assembly</b>.</p>
<p>Em 1973 o UNIX foi <b>reescrito em C</b>, linguagem criada por Ritchie (evolução de B → NB → C). Como Assembly é específico de cada processador, o sistema estava preso a uma máquina; em C bastava <b>recompilar</b> para levá-lo a outro hardware. Essa <b>portabilidade</b> espalhou o UNIX por universidades e empresas, gerou o BSD (Berkeley, 1975) e fez dele a base de mais de 90% dos sistemas atuais (multiusuário, multitarefa, time-sharing).</p>`,
  k: ['MULTICS (MIT + Bell Labs + GE) → UNICS/UNIX de Thompson e Ritchie', 'Primeira versão em Assembly', 'Reescrita em C → portabilidade (recompilar para outro hardware)'] },

{ id: 'hist-05', mod: 'História e software livre', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é software livre? Cite as quatro liberdades definidas por Richard Stallman e explique a diferença entre software livre e freeware.</p>`,
  r: `<p>Software livre é aquele distribuído <b>com o código-fonte</b>, que o usuário pode usar, estudar, alterar e redistribuir. "Free" significa <b>livre, não grátis</b> ("free as in freedom").</p>
<p><b>As 4 liberdades:</b> (1) <b>executar</b> o programa para qualquer propósito; (2) <b>estudar e modificar</b> o programa (exige acesso ao código-fonte); (3) <b>redistribuir cópias</b>, grátis ou cobrando; (4) <b>distribuir versões modificadas</b> para a comunidade.</p>
<p><b>Freeware</b> é obrigatoriamente <b>grátis</b>, mas <b>sem acesso ao código</b> e sem direito de modificar. Um software livre pode ser vendido; um freeware pode ser proprietário.</p>`,
  k: ['Define software livre (código-fonte, liberdade, não necessariamente grátis)', 'As 4 liberdades corretas', 'Diferença para freeware (grátis, sem código)'] },

{ id: 'hist-06', mod: 'História e software livre', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é a GPL e o que significa <i>copyleft</i>? Compare com uma licença EULA.</p>`,
  r: `<p>A <b>GPL (GNU General Public License)</b>, de Stallman/FSF (1989), é a licença do GNU e do kernel Linux. Ela garante as quatro liberdades e impõe o <b>copyleft</b>: quem distribuir o programa ou uma versão modificada <b>deve manter a mesma licença</b> e entregar o código-fonte. O software nunca pode ser "fechado" de novo; usa o direito autoral (copyright) ao contrário.</p>
<p>A <b>EULA</b> (End User License Agreement) é o contrato de usuário final do <b>software proprietário</b>: o usuário só recebe o direito de uso, sem código, sem poder modificar ou redistribuir. Outras licenças citadas na aula: BSD (permissiva, nasceu nos sistemas BSD) e CDDL (baseada na Mozilla).</p>`,
  k: ['GPL: licença do GNU/Linux, garante as liberdades', 'Copyleft: derivados devem continuar GPL e com código aberto', 'EULA: contrato proprietário, só direito de uso'] },

{ id: 'hist-07', mod: 'História e software livre', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é a filosofia UNIX? Explique como o pipe a materializa, com um exemplo.</p>`,
  r: `<p>A filosofia UNIX (Douglas McIlroy, Ken Thompson) diz que os programas devem ser <b>pequenos, simples e modulares</b>, cada um <b>fazendo uma coisa bem feita</b>, e que devem <b>se combinar</b> para resolver problemas maiores: composição em vez de um programa monolítico (a mesma ideia dos microsserviços).</p>
<p>O <b>pipe</b> (<code>|</code>), ideia de McIlroy implementada por Thompson, liga a <b>saída padrão de um comando à entrada padrão do próximo</b>. Ex.: <code>sort frutas.txt | uniq -c | sort -nr</code>: o sort ordena, o uniq conta as repetidas e o segundo sort ordena pela contagem, cada um com uma única função.</p>`,
  k: ['Programas pequenos que fazem uma coisa bem', 'Combinação/composição', 'Pipe: stdout de um → stdin do outro, com exemplo'] },

{ id: 'hist-08', mod: 'História e software livre', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Qual a relação entre o Minix e o Linux? Comente o papel de Andrew Tanenbaum e de Linus Torvalds.</p>`,
  r: `<p>O <b>Minix</b> (1986) foi criado por <b>Andrew Tanenbaum</b> como um UNIX <b>didático</b>, escrito em C, para ensinar sistemas operacionais. Em <b>1991</b>, <b>Linus Torvalds</b>, estudante de 21 anos em Helsinque, usava o Minix e anunciou no grupo <b>comp.os.minix</b> o kernel que escrevera, o <b>Linux</b> (aniversário em 05/10). O Linux nasceu, portanto, inspirado no Minix, mas sem copiar seu código, e foi licenciado pela GPL.</p>
<p><i>Complemento:</i> em 1992 os dois debateram publicamente: o Minix tem arquitetura de <b>microkernel</b>, e Tanenbaum considerava o kernel <b>monolítico</b> do Linux "obsoleto". Tanenbaum também negou seu compilador ao GNU, o que levou Stallman a escrever o gcc.</p>`,
  k: ['Minix: UNIX didático de Tanenbaum', 'Linux 1991: Torvalds, anunciado em comp.os.minix, inspirado no Minix', 'Kernel livre (GPL) / monolítico × microkernel (bônus)'] },

{ id: 'hist-09', mod: 'História e software livre', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Qual a influência do UNIX sobre os sistemas da Apple, da Microsoft e sobre o Android?</p>`,
  r: `<ul><li><b>Apple</b>: Jobs, demitido em 1985, fundou a NeXT, cujo <b>NEXTSTEP</b> (1989) era <b>derivado do BSD</b>. A Apple comprou a NeXT em 1996 e o <b>Mac OS X</b> (2000) foi refeito com <b>base UNIX</b>; o iOS (2007) é Unix-like.</li>
<li><b>Microsoft</b>: o MS-DOS era monousuário. O <b>Windows NT</b> foi <b>inspirado no UNIX</b>: multiusuário, multitarefa e NTFS com permissões; o XP (2001) já usa o kernel NT, sem MS-DOS. Em 2019 o <b>WSL</b> passou a rodar um kernel Linux dentro do Windows.</li>
<li><b>Android</b> (Google / Open Handset Alliance, 2008): baseado num <b>fork do kernel Linux</b>.</li></ul>
<p>Mais de 90% dos sistemas atuais foram influenciados pelo UNIX (portabilidade, multiusuário, multitarefa, time-sharing).</p>`,
  k: ['Apple: NeXT/BSD → Mac OS X com base UNIX', 'Microsoft: Windows NT inspirado no UNIX (multiusuário, NTFS) / WSL', 'Android: kernel Linux'] },

{ id: 'dist-03', mod: 'Distribuições e pacotes', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Cite três distribuições da família Debian, com uma característica de cada, e explique o que é uma distribuição.</p>`,
  r: `<p><b>Distribuição</b> = kernel Linux + ferramentas GNU + aplicativos + gerenciador de pacotes, empacotados e mantidos por uma comunidade ou empresa.</p>
<ul><li><b>Debian</b> (1993, Ian Murdock; nome = Debra + Ian): comunitária, foco em estabilidade ("fica pronto quando estiver pronto"), versões com nomes do Toy Story, seções main/contrib/non-free; pacotes .deb com dpkg/apt.</li>
<li><b>Ubuntu</b> (2004, Mark Shuttleworth, empresa <b>Canonical</b>): baseada no Debian, foco em facilidade de uso; a Canonical vende suporte e criou o Snap.</li>
<li><b>Linux Mint</b> (2006, Irlanda): baseada no Ubuntu, já traz codecs e drivers proprietários, voltada ao desktop. Também: Kali (pentest), Zorin (quem vem do Windows).</li></ul>`,
  k: ['Define distribuição', 'Três distros da família Debian corretas', 'Característica correta de cada (fundador, foco, .deb/apt)'] },

{ id: 'pac-02', mod: 'Distribuições e pacotes', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Qual a diferença entre <code>dpkg</code> e <code>apt</code>? Quais são os equivalentes na família Red Hat?</p>`,
  r: `<p><b>dpkg</b> (Ian Jackson, 1994) é o gerenciador de <b>baixo nível</b> do Debian: instala um arquivo <code>.deb</code> que <b>já está no disco</b> (<code>dpkg -i pac.deb</code>), mas <b>não resolve dependências</b>: se faltar uma, falha. Outras chaves: <code>-r</code> remove, <code>-P</code> purge, <code>-L</code> lista arquivos do pacote, <code>-l</code> lista instalados.</p>
<p><b>apt</b> (1998) é de <b>alto nível</b>: baixa dos <b>repositórios</b> e <b>resolve as dependências</b>, usando o dpkg por baixo (<code>apt install figlet</code>, como root).</p>
<p>Na família Red Hat (.rpm): <b>rpm</b> é o baixo nível (<code>rpm -iv x.rpm</code>, <code>rpm -qa</code>, <code>rpm -e x</code>) e <b>yum → dnf</b> (Fedora 18+) é o alto nível (<code>dnf install x</code>).</p>`,
  k: ['dpkg: baixo nível, .deb local, não resolve dependências', 'apt: alto nível, repositórios, resolve dependências (usa dpkg)', 'Equivalentes: rpm e yum/dnf'] },

{ id: 'pac-03', mod: 'Distribuições e pacotes', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique a diferença entre <code>apt update</code> e <code>apt upgrade</code>, e entre <code>apt remove</code> e <code>apt purge</code>.</p>`,
  r: `<p><code>apt update</code> <b>atualiza a lista (o catálogo) de pacotes</b> dos repositórios; não instala nada. <code>apt upgrade</code> <b>atualiza os programas instalados</b> para as versões novas da lista (sem instalar nem remover pacotes; para isso, <code>dist-upgrade</code>). Ordem certa: primeiro <code>update</code>, depois <code>upgrade</code>.</p>
<p><code>apt remove</code> desinstala o pacote <b>mantendo os arquivos de configuração</b>; <code>apt purge</code> desinstala e <b>apaga também a configuração</b> do sistema (a do /home do usuário continua).</p>`,
  k: ['update = lista; upgrade = programas', 'Ordem update → upgrade', 'remove mantém config; purge apaga config'] },

{ id: 'pac-04', mod: 'Distribuições e pacotes', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Onde ficam os repositórios do APT? Explique cada parte da linha <code>deb http://deb.debian.org/debian/ bookworm main contrib</code> e o que é um PPA.</p>`,
  r: `<p>Os repositórios ficam em <b><code>/etc/apt/sources.list</code></b> (e em <code>/etc/apt/sources.list.d/</code>); configurações globais em <code>/etc/apt/apt.conf</code>.</p>
<p><code>deb</code> = tipo (pacotes binários; <code>deb-src</code> seria código-fonte) · <code>http://deb.debian.org/debian/</code> = endereço do repositório (espelho) · <code>bookworm</code> = distribuição/versão (Debian 12) · <code>main contrib</code> = seções (main livre; contrib livre que depende de não livre; non-free).</p>
<p><b>PPA</b> (Personal Package Archive, no Launchpad da Canonical) é um repositório pessoal de terceiros para Ubuntu: <code>add-apt-repository ppa:gnome-terminator</code> → <code>apt update</code> → <code>apt install terminator</code>.</p>`,
  k: ['/etc/apt/sources.list', 'Explica tipo, URL, versão e seções', 'PPA = repositório pessoal de terceiros (Launchpad)'] },

{ id: 'pac-05', mod: 'Distribuições e pacotes', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que são pacotes universais? Compare Snap e Flatpak.</p>`,
  r: `<p>Pacotes universais funcionam em <b>qualquer distribuição</b>, porque trazem as dependências junto e rodam <b>isolados</b> do resto do sistema; resolvem o problema de o apt não funcionar no Red Hat e o dnf não funcionar no Debian.</p>
<ul><li><b>Snap</b>: da <b>Canonical</b> (2016), aplicativo isolado em contêiner, loja centralizada (Snap Store). Ex.: <code>snap install cool-retro-term --classic</code>.</li>
<li><b>Flatpak</b>: 2015, Alexander Larsson (Red Hat), licença LGPL, <b>descentralizado</b>; a principal loja é o <b>Flathub</b>.</li></ul>`,
  k: ['Define pacote universal (independente de distro, isolado, com dependências)', 'Snap: Canonical, contêiner', 'Flatpak: Red Hat/Larsson, descentralizado, Flathub'] },

{ id: 'term-08', mod: 'Terminal e shell', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Diferencie console, tty e pts. Onde esses dispositivos aparecem no Linux?</p>`,
  r: `<p><b>Console</b> é o terminal físico (teclado e tela). <b>tty</b> (teletypewriter) são os <b>consoles virtuais</b> em modo texto, fora do modo gráfico, acessados com <code>Ctrl+Alt+F3</code> etc.: <code>/dev/tty1</code>, <code>/dev/tty3</code>. <b>pts</b> (pseudo-terminal) é cada <b>janela de terminal</b> aberta no ambiente gráfico: <code>/dev/pts/0</code>, <code>/dev/pts/1</code>.</p>
<p>Todos são arquivos de <b>dispositivo de caracteres</b> em <code>/dev</code>; o comando <code>tty</code> mostra qual está em uso, e dá para escrever em outro: <code>echo Hello &gt; /dev/pts/1</code>.</p>`,
  k: ['Console = físico', 'tty = consoles virtuais (Ctrl+Alt+Fn)', 'pts = pseudo-terminais das janelas, em /dev/pts'] },

{ id: 'term-09', mod: 'Terminal e shell', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Qual a diferença entre <code>su</code>, <code>su -</code> e <code>sudo</code>? Qual senha cada um pede?</p>`,
  r: `<ul><li><code>su usuario</code>: troca de usuário <b>mantendo o ambiente atual</b> (continua no mesmo diretório). Sem nome, vira root. Pede a <b>senha do usuário de destino</b> (root → senha do root).</li>
<li><code>su - usuario</code>: troca e <b>carrega o ambiente de login</b> do destino (variáveis, vai para a home dele). <code>su -</code> = login como root.</li>
<li><code>sudo comando</code>: executa <b>um comando com privilégios de root</b> sem trocar de conta. Pede a <b>senha do próprio usuário</b> e só funciona se ele estiver autorizado no <code>/etc/sudoers</code> (ex.: grupo sudo). Mais seguro: ninguém precisa saber a senha do root. <code>sudo -i</code> abre um shell de login de root (≈ <code>sudo su -</code>); <code>sudo -s</code> ≈ <code>sudo su</code>.</li></ul>`,
  k: ['su troca de usuário (mantém ambiente); su - carrega o ambiente/home', 'sudo executa comando como root sem trocar de conta', 'Senhas: su = do destino; sudo = do próprio usuário', 'Papel do /etc/sudoers'] },

{ id: 'term-10', mod: 'Terminal e shell', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Diferencie variável de ambiente e variável de shell. Explique o efeito de aspas simples, aspas duplas e <code>\\$</code> no comando <code>echo</code>.</p>`,
  r: `<p><b>Variável de shell</b>: <code>VAR=valor</code>, sem export; vale <b>só no shell atual</b>, os processos filhos não a enxergam (listar: <code>set</code>). <b>Variável de ambiente</b>: criada com <code>export VAR=valor</code>; vale no shell <b>e é herdada pelos processos filhos</b> (listar: <code>printenv</code>). <code>unset VAR</code> apaga; criada no terminal, some ao fechar a sessão (permanente: <code>~/.bashrc</code>).</p>
<pre>$ VARSHELL=ola ; bash -c 'echo [$VARSHELL]'   → []
$ export VARENV=ola ; bash -c 'echo [$VARENV]' → [ola]</pre>
<p><b>Aspas duplas</b> expandem variáveis: <code>echo "Eu sou $USER"</code> → Eu sou linus. <b>Aspas simples</b> e <code>\\$</code> desligam a expansão: <code>echo 'Eu sou $USER'</code> → Eu sou $USER; <code>echo \\$HOME</code> → $HOME.</p>`,
  k: ['Shell: só no shell atual (set)', 'Ambiente: export, herdada pelos filhos (printenv)', 'Aspas duplas expandem; simples e \\$ imprimem literal'] },

{ id: 'cmd-10', mod: 'Comandos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique os descritores 0, 1 e 2 e os redirecionamentos <code>&gt;</code>, <code>&gt;&gt;</code> e <code>2&gt;</code>. Por que <code>ls /fantasma &gt; saida.txt</code> mostra o erro na tela e deixa o arquivo vazio?</p>`,
  r: `<p><b>0 = stdin</b> (entrada, teclado), <b>1 = stdout</b> (saída normal, tela), <b>2 = stderr</b> (saída de erros, tela).</p>
<ul><li><code>&gt;</code> (= <code>1&gt;</code>) grava a saída padrão no arquivo, <b>apagando</b> o conteúdo anterior;</li><li><code>&gt;&gt;</code> <b>acrescenta</b> no final sem apagar;</li><li><code>2&gt;</code> redireciona <b>só os erros</b>; <code>2&gt; /dev/null</code> descarta os erros (o "lixo").</li></ul>
<p>No exemplo, o <code>ls</code> não produziu saída normal, só erro. O <code>&gt;</code> desvia apenas o stdout (vazio) para o arquivo, e o erro, que vai pelo stderr, continua na tela. Para capturar o erro: <code>ls /fantasma 2&gt; erros.txt</code>.</p>`,
  k: ['0 stdin, 1 stdout, 2 stderr', '> sobrescreve, >> acrescenta, 2> erros', 'Explica o exemplo: erro vai pelo stderr, não é capturado por >'] },

{ id: 'cmd-11', mod: 'Comandos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique a diferença entre <code>|</code> e <code>;</code>, e para que servem <code>tee</code> e <code>xargs</code>.</p>`,
  r: `<p><code>cmd1 | cmd2</code> (<b>pipe</b>): a <b>saída</b> do primeiro vira a <b>entrada</b> do segundo (ex.: <code>ls -l | grep "^d"</code> mostra só os diretórios). <code>cmd1 ; cmd2</code>: roda <b>um depois do outro</b>, sem ligação entre eles (<code>cd /etc ; pwd</code>).</p>
<p><b>tee</b> é o "T" do encanamento: <b>mostra na tela e grava no arquivo</b> ao mesmo tempo (<code>ls *.sh | tee arquivos.txt</code>; <code>-a</code> acrescenta). <b>xargs</b> transforma a entrada em <b>argumentos</b> de outro comando: <code>ls | cat</code> só imprime os nomes, enquanto <code>ls *.md | xargs cat</code> imprime o conteúdo de cada arquivo.</p>`,
  k: ['Pipe liga stdout → stdin', '; executa em sequência sem ligação', 'tee = tela + arquivo', 'xargs = entrada vira argumentos'] },

{ id: 'cmd-12', mod: 'Comandos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Qual a diferença entre empacotar e compactar? Explique <code>tar czvf col.tar.gz t*</code>, <code>tar tvf col.tar</code> e <code>tar xvf col.tar -C /dir</code>.</p>`,
  r: `<p><b>Empacotar</b> é juntar vários arquivos em um só (o .tar), sem reduzir o tamanho. <b>Compactar</b> é <b>reduzir o tamanho</b> (gzip, chave <code>z</code>). Ex.: 10K empacotado → 270 bytes compactado.</p>
<ul><li><code>tar czvf col.tar.gz t*</code>: <b>c</b>ria, compacta com g<b>z</b>ip, <b>v</b> mostra os nomes, <b>f</b> nome do arquivo; inclui tudo que começa com t.</li>
<li><code>tar tvf col.tar</code>: lis<b>t</b>a o conteúdo <b>sem extrair</b>.</li>
<li><code>tar xvf col.tar -C /dir</code>: e<b>x</b>trai em outro diretório (<code>-C</code>).</li></ul>`,
  k: ['Empacotar ≠ compactar', 'Significado de c, x, t, z, v, f', 'Interpreta os três comandos'] },

{ id: 'cmd-13', mod: 'Comandos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique os curingas <code>?</code>, <code>*</code> e <code>[ ]</code>. Quem os expande? Por que <code>find . -name test*</code> pode dar erro?</p>`,
  r: `<p><code>?</code> = <b>exatamente 1</b> caractere qualquer; <code>*</code> = <b>de 0 a infinitos</b> caracteres; <code>[abc]</code>/<code>[0-9]</code> = <b>1 caractere da lista</b>; <code>[^t]</code> ou <code>[!t]</code> = qualquer um exceto t. Ex.: <code>ls t[0-9].txt</code> → t1.txt t5.txt. O <code>*</code> não pega ocultos e tudo é case sensitive.</p>
<p>Quem expande é o <b>shell</b>, antes de executar o comando. No <code>find . -name test*</code>, o shell troca <code>test*</code> pelos nomes que existem (test.txt test1.txt...) e o find recebe vários argumentos → erro "paths must precede expression". Correto: <b>pôr o padrão entre aspas</b>: <code>find . -name 'test*'</code>.</p>`,
  k: ['? = 1, * = 0+, [ ] = 1 da lista', 'O shell expande antes do comando', 'Aspas no padrão do find'] },

{ id: 'cmd-14', mod: 'Comandos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Compare <code>find</code> e <code>locate</code>. Por que o locate pode não achar um arquivo recém-criado?</p>`,
  r: `<p>O <b>find</b> percorre o disco <b>em tempo real</b>, recursivamente, a partir de um caminho, com critérios (<code>-name</code>, <code>-type</code>, <code>-size +1G</code>, <code>-mtime -10</code>, <code>-user</code>) e ações (<code>-exec</code>). É lento, mas sempre atual.</p>
<p>O <b>locate</b> busca num <b>índice (banco de dados)</b> gerado pelo <code>updatedb</code>, em <code>/var/lib/mlocate/mlocate.db</code>: é <b>muito mais rápido</b>, mas <b>só enxerga o que existia no último updatedb</b>. Arquivo criado depois não aparece até rodar <code>updatedb</code> de novo (como root).</p>`,
  k: ['find varre o disco na hora, com critérios e ações', 'locate usa índice do updatedb (/var/lib/mlocate)', 'Índice desatualizado explica a falha'] },

{ id: 'cmd-15', mod: 'Comandos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Por que <code>uniq frutas.txt</code> não remove as repetições, mas <code>sort frutas.txt | uniq -c | sort -nr</code> funciona? E por que <code>sort nums.txt</code> coloca 10 antes de 2?</p>`,
  r: `<p>O <b>uniq só junta linhas repetidas que estão lado a lado</b>; num arquivo desordenado as repetições estão separadas. Por isso vem <b>depois de um sort</b>, que as deixa vizinhas. <code>uniq -c</code> conta (número à esquerda) e <code>sort -nr</code> ordena pela contagem, numérica e decrescente: 3 banana, 2 maca, 1 uva, 1 kiwi.</p>
<p>Sem <code>-n</code>, o sort compara <b>texto</b>, caractere a caractere: "1" &lt; "2", então "10" e "100" vêm antes de "2". Correto: <code>sort -n nums.txt</code>.</p>`,
  k: ['uniq só junta repetidas adjacentes → precisa de sort antes', 'Interpreta -c e -nr', 'sort sem -n é alfabético; correção sort -n'] },

{ id: 'cmd-16', mod: 'Comandos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique o resultado de <code>cut -d : -f 1,6 /etc/passwd | head -3</code> e de <code>wc frutas.txt</code> (saída <code>7 7 40 frutas.txt</code>).</p>`,
  r: `<p><code>cut -d : -f 1,6</code> usa <code>:</code> como delimitador e seleciona os campos 1 (login) e 6 (home) de cada linha do /etc/passwd; <code>head -3</code> mostra só as 3 primeiras linhas:</p><pre>root:/root
daemon:/usr/sbin
bin:/bin</pre>
<p><code>wc</code> conta <b>linhas, palavras e bytes</b>, nessa ordem: 7 linhas, 7 palavras, 40 bytes (<code>-l</code>, <code>-w</code>, <code>-c</code> isolam cada um). Analogia da aula: cut = SELECT, sort = ORDER BY, uniq = DISTINCT, head = LIMIT, wc = COUNT.</p>`,
  k: ['cut: -d delimitador, -f campos (login e home)', 'head limita às 3 primeiras', 'wc = linhas, palavras, bytes'] },

{ id: 'cmd-17', mod: 'Comandos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique o que exibem <code>grep '^#' backup.sh</code>, <code>grep -v '^#' backup.sh</code>, <code>grep -n '^$' backup.sh</code> e <code>grep -c 'ftp' backup.sh</code>.</p>`,
  r: `<ul><li><code>'^#'</code>: <code>^</code> = início da linha → linhas que <b>começam com #</b> (comentários e o shebang).</li>
<li><code>-v '^#'</code>: inverte → linhas que <b>não</b> começam com # (o código).</li>
<li><code>-n '^$'</code>: <code>^$</code> = linha vazia; <code>-n</code> mostra o número da linha (ex.: 4: e 7:).</li>
<li><code>-c 'ftp'</code>: só a <b>contagem de linhas</b> que contêm "ftp" (não de ocorrências).</li></ul>
<p>Outras chaves: <code>-i</code> ignora maiúsculas, <code>-o</code> só o trecho casado, <code>-r</code> recursivo, <code>-l</code> só o nome do arquivo.</p>`,
  k: ['^ início, $ fim, ^$ linha vazia', '-v inverte, -n numera', '-c conta linhas'] },

{ id: 'fhs-03', mod: 'Diretórios e caminhos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p><b>Onde fica?</b> Em que caminho fica o executável do <code>sudo</code>? Como descobrir isso no terminal e o que a saída de <code>ls -l</code> desse arquivo revela?</p>`,
  r: `<p>O executável fica em <b><code>/usr/bin/sudo</code></b> (no Debian 12 <code>/bin</code> é um link para <code>usr/bin</code>, então <code>/bin/sudo</code> chega ao mesmo arquivo). Descobre-se com <code>which sudo</code> → <code>/usr/bin/sudo</code>.</p>
<pre>$ ls -l /usr/bin/sudo
-rwsr-xr-x 1 root root ... /usr/bin/sudo</pre>
<p>O <b><code>s</code></b> no lugar do x do dono é o bit <b>setuid</b> (4000): o programa roda com as permissões do <b>dono, que é o root</b>, seja quem for que o execute. É isso que permite ao sudo agir como root. A política de quem pode usá-lo fica em <b><code>/etc/sudoers</code></b> (e <code>/etc/sudoers.d/</code>), editada com <code>visudo</code>.</p>`,
  k: ['/usr/bin/sudo', 'which sudo', 'Bit setuid (s) com dono root', 'Configuração em /etc/sudoers'] },

{ id: 'fhs-04', mod: 'Diretórios e caminhos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p><b>Onde fica?</b> Indique os arquivos que guardam: (a) as contas de usuário; (b) os hashes das senhas; (c) os grupos; (d) as senhas de grupo; (e) os privilégios do sudo. Por que as senhas não ficam no primeiro?</p>`,
  r: `<p>(a) <b><code>/etc/passwd</code></b>: uma linha por usuário, 7 campos (login:x:UID:GID:info:home:shell).<br>
(b) <b><code>/etc/shadow</code></b>: hash no formato <code>$id$salt$hashed</code>.<br>
(c) <b><code>/etc/group</code></b>: <code>nome:x:GID:membros</code>.<br>
(d) <b><code>/etc/gshadow</code></b>.<br>
(e) <b><code>/etc/sudoers</code></b>.</p>
<p>O <code>/etc/passwd</code> precisa ser <b>legível por todos</b> (<code>-rw-r--r--</code>), porque vários programas convertem UID em nome (o <code>ls -l</code>, por exemplo). Por isso no campo da senha há só um <code>x</code>, e o hash fica no <code>/etc/shadow</code>, com <code>-rw-r----- root shadow</code>: os demais usuários não o leem, o que impede ataques de dicionário ao hash.</p>`,
  k: ['Os cinco caminhos corretos', 'O x do passwd remete ao shadow', 'Justificativa: passwd é público, shadow restrito'] },

{ id: 'fhs-05', mod: 'Diretórios e caminhos', pts: 2, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p><b>Onde fica?</b> Indique o caminho e o conteúdo de: (a) logs do sistema; (b) kernel e arquivos do GRUB; (c) partição EFI; (d) tabela de montagem do boot; (e) lista de repositórios do APT; (f) índice do locate.</p>`,
  r: `<ul><li>(a) <b><code>/var/log</code></b>: logs, ex.: <code>/var/log/syslog</code> (acompanhar com <code>tail -f</code>), <code>/var/log/auth.log</code> (autenticação e sudo).</li>
<li>(b) <b><code>/boot</code></b>: imagem do kernel (<code>vmlinuz-versão</code>), initramfs (<code>initrd.img-versão</code>) e o GRUB (<code>/boot/grub/grub.cfg</code>).</li>
<li>(c) <b><code>/boot/efi</code></b>: ponto de montagem da partição EFI (FAT32) com os bootloaders <code>.efi</code> de cada sistema (ex.: <code>/boot/efi/EFI/debian/grubx64.efi</code>).</li>
<li>(d) <b><code>/etc/fstab</code></b>: partições montadas na inicialização (preferencialmente por UUID).</li>
<li>(e) <b><code>/etc/apt/sources.list</code></b> (e <code>sources.list.d/</code>).</li>
<li>(f) <b><code>/var/lib/mlocate/mlocate.db</code></b>, gerado pelo <code>updatedb</code>.</li></ul>`,
  k: ['/var/log', '/boot (vmlinuz, initrd, grub)', '/boot/efi', '/etc/fstab e /etc/apt/sources.list', '/var/lib/mlocate'] },

{ id: 'fhs-06', mod: 'Diretórios e caminhos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p><b>Onde fica?</b> O que representam <code>/dev/sda1</code>, <code>/dev/sdb5</code>, <code>/dev/hda</code>, <code>/dev/pts/0</code> e <code>/dev/null</code>?</p>`,
  r: `<p>O <code>/dev</code> guarda os <b>arquivos de dispositivo</b>, interfaces para os drivers.</p>
<ul><li><code>/dev/sda1</code>: <b>1ª partição</b> do <b>1º disco</b> SATA/SCSI/SAS/USB (sd = sCSI dISK). Arquivo de <b>bloco</b> (b), que é montado para virar sistema de arquivos.</li>
<li><code>/dev/sdb5</code>: <b>1ª partição lógica</b> do 2º disco (primárias e estendida usam 1 a 4; lógicas começam no 5).</li>
<li><code>/dev/hda</code>: 1º dispositivo <b>IDE/ATA</b> (nomenclatura antiga hda–hdd).</li>
<li><code>/dev/pts/0</code>: <b>pseudo-terminal</b> (janela de terminal), dispositivo de <b>caracteres</b> (c).</li>
<li><code>/dev/null</code>: o "lixo": tudo que é escrito nele é descartado (<code>2&gt; /dev/null</code>).</li></ul>`,
  k: ['sda1 = disco 1, partição 1, bloco', 'sdb5 = lógica (5+)', 'hda = IDE', 'pts = pseudo-terminal (caractere); /dev/null descarta'] },

{ id: 'fhs-07', mod: 'Diretórios e caminhos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p><b>Onde fica?</b> Diferencie <code>/home/aluno</code>, <code>~</code>, <code>/root</code> e <code>/tmp</code>. Por que a home do root não fica em <code>/home</code>?</p>`,
  r: `<p><code>/home/aluno</code> é a <b>home</b> (pasta pessoal) do usuário aluno; <code>~</code> é o <b>atalho para a home do usuário atual</b> (para o aluno, ~ = /home/aluno; para o root, ~ = /root). <code>/root</code> é a <b>home do root</b>. <code>/tmp</code> guarda <b>arquivos temporários</b>, apagados a cada boot, e é gravável por todos (com sticky bit: <code>drwxrwxrwt</code>, cada um só apaga o que é seu).</p>
<p>O <code>/root</code> fica fora do <code>/home</code> para estar <b>disponível mesmo quando só a partição raiz é montada</b>: se o <code>/home</code> estiver em outra partição com problema, o administrador ainda consegue entrar e consertar.</p>`,
  k: ['/home/aluno = home do aluno; ~ = home do usuário atual', '/root = home do root, fora do /home pelo motivo da partição raiz', '/tmp = temporários, limpos no boot'] },

{ id: 'fhs-08', mod: 'Diretórios e caminhos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Diferencie caminho absoluto e relativo. Estando em <code>/usr/bin</code>, para onde levam <code>cd ../../etc</code>, <code>cd bin</code> e <code>cd /bin</code>?</p>`,
  r: `<p><b>Absoluto</b> começa com <code>/</code> e parte da raiz (<code>/usr/bin</code>); vale de qualquer lugar. <b>Relativo</b> parte do <b>diretório atual</b> (<code>bin</code>, <code>../etc</code>), onde <code>.</code> é o atual e <code>..</code> o pai.</p>
<ul><li><code>cd ../../etc</code>: /usr/bin → .. = /usr → ../.. = / → <b>/etc</b>.</li>
<li><code>cd bin</code>: procura <code>/usr/bin/bin</code>, que não existe → <b>erro</b> "No such file or directory".</li>
<li><code>cd /bin</code>: absoluto → <b>/bin</b> (que é link para /usr/bin). Por isso <code>cd /bin ≠ cd bin</code>.</li></ul>`,
  k: ['Absoluto começa com /; relativo parte do atual', '../../etc → /etc', 'cd bin dá erro; cd /bin vai à raiz/bin'] },

{ id: 'fhs-09', mod: 'Diretórios e caminhos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p><b>Onde fica?</b> Explique o que são <code>/proc</code> e <code>/sys</code>, e a diferença entre <code>/mnt</code> e <code>/media</code> e entre <code>/usr</code> e <code>/opt</code>.</p>`,
  r: `<ul><li><b>/proc</b>: sistema de arquivos <b>virtual gerado pelo kernel</b> em memória (não ocupa disco): informações dos processos (<code>/proc/1234/</code> para o PID 1234) e do sistema (<code>/proc/cpuinfo</code>, <code>/proc/meminfo</code>, <code>/proc/mounts</code>).</li>
<li><b>/sys</b>: também virtual, <b>interface com o kernel e o hardware</b> (dispositivos, drivers).</li>
<li><b>/mnt</b>: montagem <b>manual</b> pelo administrador. <b>/media</b>: montagem <b>automática</b> de mídias removíveis (pendrive, CD).</li>
<li><b>/usr</b> (originalmente <i>user</i>; retroacrônimo Unix System Resources): programas e bibliotecas <b>da distribuição</b> (<code>/usr/bin</code>, <code>/usr/lib</code>). <b>/opt</b>: programas <b>de fora da distro</b> (ex.: Chrome).</li></ul>`,
  k: ['/proc virtual: processos e info do kernel', '/sys: kernel/hardware', '/mnt manual × /media automático', '/usr distro × /opt terceiros'] },

/* =====================================================================
   INÉDITAS — CONCEITOS, PROCESSOS E MEMÓRIA
   ===================================================================== */
{ id: 'so-04', mod: 'Conceitos de SO', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Defina sistema operacional, destacando os seus dois papéis principais.</p>`,
  r: `<p>O sistema operacional é o software que fica entre o <b>hardware</b> e os <b>programas/usuários</b>.</p>
<ol><li><b>Máquina estendida (abstração)</b>: esconde a complexidade do hardware e oferece uma interface simples e uniforme. O programa pede "abrir arquivo" sem saber de setores, trilhas ou controladoras.</li>
<li><b>Gerenciador de recursos</b>: reparte CPU, memória, disco e dispositivos de E/S entre vários processos e usuários de forma <b>organizada, justa e protegida</b> (escalonamento, alocação de memória, permissões).</li></ol>
<p>Em camadas, como no UNIX: hardware ← kernel ← shell ← aplicações.</p>`,
  k: ['Intermediário entre hardware e usuário/programas', 'Papel de abstração (máquina estendida)', 'Papel de gerenciador de recursos'] },

{ id: 'so-05', mod: 'Conceitos de SO', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique a diferença entre modo kernel e modo usuário e o que é uma chamada de sistema (system call).</p>`,
  r: `<p>O processador tem dois modos de execução. No <b>modo kernel (supervisor)</b> roda o núcleo do SO, com acesso <b>total</b> ao hardware, à memória e às instruções privilegiadas (E/S, configurar a MMU, desabilitar interrupções). No <b>modo usuário</b> rodam os programas comuns, com acesso <b>restrito</b>: não podem mexer diretamente no hardware nem na memória de outro processo. Essa separação protege o sistema de programas com erro ou maliciosos.</p>
<p>A <b>chamada de sistema</b> é o jeito controlado de um programa pedir um serviço ao kernel: ele faz a chamada (ex.: <code>open</code>, <code>read</code>, <code>write</code>, <code>fork</code>, <code>exec</code>), o processador <b>passa para modo kernel</b> (trap), o kernel executa o serviço e <b>devolve o controle em modo usuário</b>.</p>`,
  k: ['Modo kernel: acesso total/instruções privilegiadas', 'Modo usuário: acesso restrito, proteção', 'System call: pedido de serviço ao kernel com troca de modo, com exemplo'] },

{ id: 'so-06', mod: 'Conceitos de SO', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Diferencie sistemas em lote (batch), multiprogramação, tempo compartilhado (time-sharing) e multiprocessamento.</p>`,
  r: `<ul><li><b>Lote (batch)</b>: os trabalhos são agrupados e executados <b>um após o outro, sem interação</b> com o usuário; a CPU fica ociosa durante a E/S.</li>
<li><b>Multiprogramação</b>: vários programas ficam na memória; quando um <b>espera E/S</b>, a CPU passa para outro, aumentando o aproveitamento da CPU.</li>
<li><b>Time-sharing</b>: multiprogramação com <b>fatias de tempo (quantum)</b> e troca forçada pelo relógio, permitindo <b>vários usuários interativos</b> ao mesmo tempo, cada um com a ilusão de exclusividade (CTSS, MULTICS, UNIX).</li>
<li><b>Multiprocessamento</b>: há <b>mais de uma CPU/núcleo</b>, e processos rodam <b>de fato em paralelo</b>, não só alternados.</li></ul>`,
  k: ['Batch sem interação', 'Multiprogramação: troca na espera por E/S', 'Time-sharing: quantum, interativo, multiusuário', 'Multiprocessamento: várias CPUs, paralelismo real'] },

{ id: 'so-07', mod: 'Conceitos de SO', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é uma interrupção e qual a sua importância para o sistema operacional? Dê dois exemplos.</p>`,
  r: `<p>Interrupção é um <b>sinal que faz o processador suspender o que está fazendo</b>, salvar o contexto e desviar para uma <b>rotina de tratamento</b> do SO; depois retoma o que estava sendo executado. Permite que a CPU <b>não fique esperando</b> os dispositivos (lentos) e reaja a eventos.</p>
<p>Exemplos: (1) <b>interrupção do relógio (timer)</b>: marca o fim do quantum e permite a <b>preempção</b> no time-sharing; (2) <b>fim de E/S</b>: o disco avisa que terminou a leitura, e o processo bloqueado passa para pronto; (3) teclado/rede; (4) interrupções de software/traps (chamada de sistema, divisão por zero, page fault).</p>`,
  k: ['Define: sinal que desvia a CPU para rotina de tratamento e depois retoma', 'Importância: evita espera ociosa / permite preempção', 'Dois exemplos corretos'] },

{ id: 'so-08', mod: 'Conceitos de SO', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Diferencie kernel monolítico e microkernel, com um exemplo de cada.</p>`,
  r: `<p>No <b>kernel monolítico</b> todos os serviços do SO (escalonador, memória, sistemas de arquivos, drivers, rede) rodam <b>juntos em modo kernel</b>, num único programa. É <b>rápido</b> (chamadas diretas), mas um erro num driver pode derrubar o sistema. Ex.: <b>Linux</b> (modular: carrega módulos com <code>modprobe</code>, em <code>/lib/modules</code>).</p>
<p>No <b>microkernel</b> o núcleo fica <b>mínimo</b> (comunicação entre processos, escalonamento básico, memória), e os demais serviços rodam como <b>processos em modo usuário</b>, conversando por mensagens. É mais <b>robusto e modular</b>, mas paga o custo da troca de mensagens. Ex.: <b>Minix</b> (Tanenbaum), GNU Hurd.</p>`,
  k: ['Monolítico: tudo em modo kernel, rápido, menos isolado (Linux)', 'Microkernel: núcleo mínimo e serviços em modo usuário (Minix/Hurd)', 'Vantagem/desvantagem de cada'] },

{ id: 'proc-06', mod: 'Processos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Qual a diferença entre programa e processo?</p>`,
  r: `<p><b>Programa</b> é uma entidade <b>passiva</b>: o arquivo executável guardado no disco (ex.: <code>/usr/bin/ls</code>). <b>Processo</b> é um <b>programa em execução</b>, entidade <b>ativa</b>: tem código carregado na memória, dados, pilha, valores dos registradores (inclusive o PC), estado, arquivos abertos e um identificador, o <b>PID</b>, tudo descrito no seu <b>PCB</b>. Um mesmo programa pode gerar vários processos ao mesmo tempo (dois terminais rodando bash = dois processos).</p>`,
  k: ['Programa = passivo, arquivo no disco', 'Processo = programa em execução com contexto (memória, registradores, estado, PID)', 'Um programa → vários processos'] },

{ id: 'proc-07', mod: 'Processos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é o PCB (Process Control Block)? Cite informações que ele armazena e explique sua importância na troca de contexto.</p>`,
  r: `<p>O <b>PCB</b> (bloco de controle de processo) é a estrutura de dados do kernel que <b>descreve cada processo</b>; o SO conhece o processo pelo PCB.</p>
<p>Guarda: <b>PID</b> (e PID do pai), <b>estado</b> (pronto, execução, espera...), <b>contador de programa (PC)</b> e demais <b>registradores</b>, informações de <b>escalonamento</b> (prioridade, tempo de CPU), informações de <b>memória</b> (tabela de páginas/segmentos, limites), <b>arquivos abertos</b> e dispositivos de E/S, dono (UID) e contabilização.</p>
<p>Na <b>troca de contexto</b>, o SO <b>salva no PCB</b> os registradores e o PC do processo que sai da CPU e <b>carrega do PCB</b> os do processo que entra. Assim o processo interrompido retoma exatamente de onde parou.</p>`,
  k: ['Define PCB como estrutura do SO que representa o processo', 'Cita pelo menos 4 campos (PID, estado, PC/registradores, memória, arquivos, prioridade)', 'Papel na troca de contexto (salvar/restaurar)'] },

{ id: 'proc-08', mod: 'Processos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é o escalonador? Diferencie escalonamento preemptivo e não preemptivo e cite dois algoritmos.</p>`,
  r: `<p>O <b>escalonador</b> é a parte do SO que <b>decide qual processo da fila de prontos recebe a CPU</b> e por quanto tempo; o despachante faz a troca de contexto e entrega a CPU.</p>
<p><b>Não preemptivo</b>: o processo fica com a CPU até <b>terminar ou se bloquear</b> sozinho (pedir E/S). <b>Preemptivo</b>: o SO pode <b>tirar a CPU</b> do processo à força, no fim do quantum (interrupção do relógio) ou quando chega um de maior prioridade; é o que permite o time-sharing.</p>
<p>Algoritmos: <b>FIFO/FCFS</b> (ordem de chegada, não preemptivo); <b>SJF</b> (menor job primeiro); <b>Round Robin</b> (fila circular com quantum fixo, preemptivo, base do time-sharing); <b>por prioridade</b> (pode causar starvation, resolvida com envelhecimento/aging).</p>`,
  k: ['Define escalonador (escolhe quem usa a CPU)', 'Não preemptivo: só sai ao terminar/bloquear', 'Preemptivo: retirada forçada (quantum/prioridade)', 'Dois algoritmos corretos'] },

{ id: 'proc-09', mod: 'Processos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é troca de contexto (context switch) e por que ela tem um custo?</p>`,
  r: `<p>É a operação em que o SO <b>tira um processo da CPU e coloca outro</b>: salva o contexto do processo atual (PC, registradores, estado) no seu <b>PCB</b>, escolhe o próximo (escalonador) e restaura o contexto dele a partir do PCB. Ocorre na preempção (fim do quantum), no bloqueio por E/S ou no término.</p>
<p>O custo vem de que, <b>durante a troca, nenhum trabalho útil do usuário é feito</b>: é tempo gasto pelo próprio SO, além de perder o aproveitamento de caches e TLB. Por isso o quantum não pode ser pequeno demais (o sistema passaria mais tempo trocando do que executando) nem grande demais (perde-se a interatividade).</p>`,
  k: ['Salvar contexto do atual no PCB e restaurar o do próximo', 'Quando ocorre', 'Custo: overhead sem trabalho útil / relação com o quantum'] },

{ id: 'proc-10', mod: 'Processos', pts: 2, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Descreva o ciclo de instrução (busca e execução), indicando o papel dos registradores PC, MAR, MBR, IR (RI) e AC.</p>`,
  r: `<p><b>Busca (fetch):</b></p><ol><li>O endereço da próxima instrução, que está no <b>PC</b>, é copiado para o <b>MAR</b>.</li>
<li>A memória lê esse endereço e coloca o conteúdo (a instrução) no <b>MBR</b>.</li>
<li>A instrução passa do MBR para o <b>IR/RI</b>, e o <b>PC é incrementado</b> para apontar a instrução seguinte.</li></ol>
<p><b>Decodificação:</b> a unidade de controle interpreta a instrução que está no IR.</p>
<p><b>Execução:</b> se precisar de um dado da memória, o endereço do operando vai para o <b>MAR</b> e o dado chega pelo <b>MBR</b>; a ULA opera e guarda o resultado no <b>AC</b> (acumulador). Numa escrita, o endereço vai no MAR e o valor no MBR. Em seguida o ciclo recomeça; ao final de cada ciclo a CPU verifica se há interrupções pendentes.</p>`,
  k: ['PC → MAR → memória → MBR → IR na busca', 'PC incrementado', 'Execução usando MAR/MBR para operandos e AC para resultado', 'Fases busca-decodifica-executa (e checagem de interrupção)'] },

{ id: 'proc-11', mod: 'Processos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Cite e defina os registradores PC, IR (RI), MAR, MBR e AC.</p>`,
  r: `<ul><li><b>PC – Program Counter (Contador de Programa)</b>: endereço da <b>próxima instrução</b> a ser buscada.</li>
<li><b>IR/RI – Instruction Register (Registrador de Instrução)</b>: guarda a <b>instrução atual</b>, que acabou de ser buscada e está sendo decodificada/executada.</li>
<li><b>MAR – Memory Address Register (Registrador de Endereço de Memória)</b>: <b>endereço</b> da posição de memória que será lida ou escrita ("onde").</li>
<li><b>MBR – Memory Buffer Register (Registrador de Buffer de Memória)</b>: o <b>dado</b> lido da memória ou que será escrito nela ("o quê").</li>
<li><b>AC – Acumulador</b>: armazena temporariamente operandos e <b>resultados</b> das operações da ULA.</li></ul>`,
  k: ['PC = próxima instrução', 'IR = instrução atual', 'MAR = endereço; MBR = dado', 'AC = resultados temporários'] },

{ id: 'proc-12', mod: 'Processos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Qual a diferença entre processo e thread?</p>`,
  r: `<p>Um <b>processo</b> tem seu <b>próprio espaço de endereçamento</b> (memória), arquivos abertos e recursos, isolado dos outros processos; criá-lo e trocar de processo é caro. Uma <b>thread</b> é uma <b>linha de execução dentro de um processo</b>: as threads do mesmo processo <b>compartilham a memória e os recursos</b>, mas cada uma tem seu PC, registradores e pilha. São mais <b>leves</b> de criar e trocar e permitem paralelismo dentro de um programa (ex.: navegador com uma thread por aba), mas exigem sincronização, pois uma thread pode corromper dados da outra.</p>`,
  k: ['Processo: espaço de memória próprio, isolado', 'Thread: execução dentro do processo, compartilha memória', 'Thread tem PC/pilha próprios e é mais leve'] },

{ id: 'proc-13', mod: 'Processos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique os comandos <code>ps</code>, <code>top</code> e <code>kill</code>, o uso de <code>&amp;</code> no fim de um comando e o que é o processo de PID 1.</p>`,
  r: `<p><code>ps</code> (ex.: <code>ps aux</code>) lista os processos com PID, dono, uso de CPU/memória e estado; <code>top</code> mostra os processos <b>em tempo real</b>, ordenados por uso de CPU; <code>kill PID</code> envia um <b>sinal</b> ao processo (padrão SIGTERM, pede para terminar; <code>kill -9</code> = SIGKILL, mata à força). <code>comando &amp;</code> roda o comando <b>em segundo plano (background)</b>, liberando o terminal (<code>jobs</code>, <code>fg</code>, <code>bg</code> gerenciam). <code>Ctrl+C</code> mata o processo em primeiro plano.</p>
<p>O <b>PID 1</b> é o primeiro processo criado pelo kernel no boot, o <b>init</b> (hoje o <b>systemd</b>): pai de todos os outros, ele inicia os serviços (daemons).</p>`,
  k: ['ps lista, top em tempo real, kill envia sinal', '& = segundo plano', 'PID 1 = init/systemd'] },

{ id: 'mem-02', mod: 'Memória', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Descreva a hierarquia de memória e diferencie memória principal e memória secundária.</p>`,
  r: `<p>Do topo para a base: <b>registradores</b> (dentro da CPU) → <b>cache</b> (L1, L2, L3) → <b>memória principal (RAM)</b> → <b>memória secundária</b> (SSD, HD, pendrive). Subindo na pirâmide a memória fica <b>mais rápida, menor e mais cara por byte</b>; descendo, mais lenta, maior e mais barata.</p>
<p>A <b>memória principal (RAM)</b> é <b>volátil</b> (perde os dados sem energia) e é onde os programas precisam estar para a CPU executá-los. A <b>memória secundária</b> fica <b>fora do processador</b>, é <b>não volátil</b> e guarda grandes quantidades de dados mesmo sem energia, porém é mais lenta.</p>`,
  k: ['Ordem da hierarquia (registradores, cache, RAM, secundária)', 'Trade-off velocidade × capacidade × custo', 'Principal volátil × secundária não volátil/externa'] },

{ id: 'mem-03', mod: 'Memória', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é a MMU? Diferencie endereço lógico e endereço físico.</p>`,
  r: `<p>A <b>MMU (Memory Management Unit)</b> é o hardware que <b>traduz, em tempo de execução, os endereços lógicos gerados pelo programa em endereços físicos</b> da RAM, consultando a tabela de páginas (ou de segmentos) do processo, com ajuda de um cache de traduções, a TLB. Ela também <b>verifica a proteção</b>: acesso fora da área permitida gera uma exceção.</p>
<p><b>Endereço lógico (virtual)</b>: o que o processo enxerga, como se tivesse a memória toda só para ele, começando em 0. <b>Endereço físico</b>: a posição real na RAM. Graças à tradução, dois processos podem usar o mesmo endereço lógico apontando para lugares físicos diferentes.</p>`,
  k: ['MMU = hardware de tradução lógico→físico', 'Usa tabela de páginas/segmentos (TLB bônus)', 'Lógico = visão do processo; físico = posição real', 'Proteção entre processos'] },

{ id: 'mem-04', mod: 'Memória', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é uma falta de página (page fault) e como o sistema operacional a trata?</p>`,
  r: `<p>Page fault ocorre quando o processo acessa uma página que <b>está na sua memória virtual, mas não está carregada na RAM</b> (bit de presença/válido = 0 na tabela de páginas). A MMU gera uma <b>interrupção (trap)</b> para o SO, que:</p>
<ol><li>confere se o acesso é válido (senão, encerra o processo: segmentation fault);</li>
<li>procura uma <b>moldura (frame) livre</b>; se não houver, escolhe uma página <b>vítima</b> por um algoritmo de substituição (FIFO, LRU, relógio) e, se ela foi modificada, grava-a no disco (swap);</li>
<li>carrega a página do disco para a moldura (o processo fica bloqueado durante essa E/S);</li>
<li>atualiza a tabela de páginas e <b>reexecuta a instrução</b> que falhou.</li></ol>`,
  k: ['Define: página não presente na RAM', 'Trap para o SO', 'Busca moldura livre ou substitui vítima', 'Carrega do disco, atualiza a tabela, reexecuta a instrução'] },

{ id: 'mem-05', mod: 'Memória', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é swap e o que é thrashing?</p>`,
  r: `<p><b>Swap</b> é uma área do disco (partição ou arquivo de swap) usada como <b>extensão da RAM</b>: o SO move para lá páginas (ou processos inteiros) pouco usadas e as traz de volta quando são acessadas. Permite rodar mais programas do que caberia na RAM, ao custo de desempenho, pois o disco é muito mais lento.</p>
<p><b>Thrashing</b> é quando a RAM é tão insuficiente que o sistema passa <b>mais tempo trocando páginas entre a RAM e o swap do que executando</b>: page faults em sequência, disco sempre ativo e CPU ociosa. Resolve-se com mais RAM ou com menos processos ao mesmo tempo.</p>`,
  k: ['Swap = área do disco como extensão da RAM', 'Custo: disco é lento', 'Thrashing = excesso de paginação, sistema só troca páginas'] },

{ id: 'mem-06', mod: 'Memória', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Defina memória virtual e cite duas vantagens.</p>`,
  r: `<p>Memória virtual é a técnica que dá a cada processo um <b>espaço de endereçamento lógico próprio</b>, possivelmente <b>maior que a RAM física</b>: só as partes em uso ficam na RAM e o resto fica no disco (swap). A MMU traduz os endereços e o SO carrega as partes sob demanda (paginação ou segmentação).</p>
<p>Vantagens: (1) executar programas <b>maiores que a memória física</b> e manter mais programas ao mesmo tempo (mais multiprogramação); (2) <b>isolamento e proteção</b>: um processo não acessa a memória do outro; (3) o programador não precisa se preocupar com a posição física (realocação transparente).</p>`,
  k: ['Define: espaço lógico por processo, maior que a RAM, partes no disco', 'Tradução pela MMU / carga sob demanda', 'Duas vantagens corretas'] },

/* =====================================================================
   INÉDITAS — USUÁRIOS, SUDO E PERMISSÕES
   ===================================================================== */
{ id: 'usr-02', mod: 'Usuários e sudo', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que são UID e GID? Quais as faixas de UID segundo a aula?</p>`,
  r: `<p><b>UID</b> (User IDentifier) é o número que identifica um <b>usuário</b>; <b>GID</b> (Group IDentifier) identifica um <b>grupo</b>. O sistema trabalha com os números; o mapeamento para os nomes está em <code>/etc/passwd</code> e <code>/etc/group</code>.</p>
<p>Faixas de UID (slides): <b>0 (root) a 99 → kernel</b>; <b>100 a 999 → administradores</b> (contas de sistema e serviços); <b>1000 a 59999 → usuários comuns</b>. O primeiro usuário criado na instalação recebe normalmente o UID 1000 e entra no grupo sudo.</p>`,
  k: ['UID = usuário; GID = grupo', 'Faixas 0–99, 100–999, 1000–59999', 'UID 0 = root'] },

{ id: 'usr-03', mod: 'Usuários e sudo', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique cada campo da linha do <code>/etc/passwd</code>: <code>linus:x:1000:1000::/home/linus:/bin/bash</code></p>`,
  r: `<ol><li><code>linus</code>: <b>login</b> (nome do usuário);</li>
<li><code>x</code>: <b>senha</b>; o x indica que o hash está no <code>/etc/shadow</code>;</li>
<li><code>1000</code>: <b>UID</b> (usuário comum, faixa 1000–59999);</li>
<li><code>1000</code>: <b>GID</b> do grupo primário;</li>
<li>(vazio): <b>informações</b> do usuário (nome completo, telefone — campo GECOS);</li>
<li><code>/home/linus</code>: diretório <b>home</b>;</li>
<li><code>/bin/bash</code>: <b>shell</b> padrão (<code>/usr/sbin/nologin</code> em contas de serviço impede login).</li></ol>`,
  k: ['Sete campos na ordem correta', 'x remete ao /etc/shadow', 'UID/GID interpretados'] },

{ id: 'usr-04', mod: 'Usuários e sudo', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique o formato <code>$id$salt$hashed</code> do <code>/etc/shadow</code>. Qual a função do salt e por que o hash é seguro?</p>`,
  r: `<p><b>$id</b> indica o algoritmo: <code>$1$</code> MD5, <code>$2a$</code> Blowfish, <code>$5$</code> SHA-256, <code>$6$</code> SHA-512 (complemento: o Debian 12 usa <code>$y$</code>, yescrypt). <b>$salt</b> é um valor aleatório <b>combinado à senha</b> antes de calcular o hash. <b>$hashed</b> é o resultado do hash.</p>
<p>O <b>salt</b> faz com que <b>duas senhas iguais gerem hashes diferentes</b> e inutiliza as <b>rainbow tables</b> (tabelas de hashes pré-calculados). O hash é uma função <b>unidirecional</b>: obtém-se a partir da senha, mas não se volta dela para a senha; mudar um bit da entrada muda totalmente a saída. No login, o sistema calcula o hash da senha digitada com o mesmo salt e compara.</p>`,
  k: ['id = algoritmo (exemplos)', 'salt: senhas iguais → hashes diferentes / contra rainbow tables', 'hash irreversível e comparação no login'] },

{ id: 'usr-05', mod: 'Usuários e sudo', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Interprete as linhas do <code>/etc/sudoers</code>: <code>%sudo ALL=(ALL:ALL) ALL</code> e <code>john ALL=(ALL:ALL) NOPASSWD:ALL</code>.</p>`,
  r: `<p>Sintaxe: <code>quem hosts=(como_usuário:como_grupo) comandos</code>.</p>
<p><code>%sudo ALL=(ALL:ALL) ALL</code>: o <code>%</code> indica <b>grupo</b>: os membros do grupo <b>sudo</b>, em <b>qualquer host</b>, podem executar como <b>qualquer usuário e qualquer grupo</b> (<code>sudo -u</code>, <code>sudo -g</code>) <b>todos os comandos</b>, digitando a própria senha.</p>
<p><code>john ALL=(ALL:ALL) NOPASSWD:ALL</code>: o <b>usuário john</b>, em qualquer host, como qualquer usuário e grupo, executa todos os comandos <b>sem digitar senha</b>. Comandos podem ser restringidos por caminho (<code>/bin/ls</code>) e excluídos com <code>!</code> (<code>!/usr/bin/passwd</code>).</p>`,
  k: ['% = grupo', 'ALL hosts / (usuário:grupo) / comandos', 'NOPASSWD = sem senha'] },

{ id: 'usr-06', mod: 'Usuários e sudo', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Descreva as três ações do sudo ao ser executado e explique por que ele consegue agir como root.</p>`,
  r: `<ol><li><b>Pede a senha do próprio usuário</b> e compara com o hash do <code>/etc/shadow</code>;</li>
<li><b>Verifica no <code>/etc/sudoers</code></b> se o usuário ou um grupo dele tem permissão para aquele comando;</li>
<li><b>Executa (exec) o comando como root</b>.</li></ol>
<p>Ele consegue porque <code>/usr/bin/sudo</code> pertence ao root e tem o bit <b>setuid</b> ligado (<code>-rwsr-xr-x</code>): o programa roda com as permissões do <b>dono</b> (root), não de quem o chamou. O usuário <b>não vira o root</b>: apenas ganha privilégios iguais temporariamente; a conta root continua separada e ninguém precisa saber a senha dela.</p>`,
  k: ['Senha do usuário comparada ao shadow', 'Consulta ao /etc/sudoers', 'Execução como root', 'Explica o setuid (s) com dono root'] },

{ id: 'usr-07', mod: 'Usuários e sudo', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Escreva os comandos para: criar o grupo <code>penguins</code>; criar o usuário <code>tux</code>; colocar tux no grupo; bloquear tux sem apagá-lo; desbloquear; remover tux do grupo; remover o usuário.</p>`,
  r: `<pre>addgroup penguins        # cria o grupo (linha penguins:x:1001: no /etc/group)
adduser tux              # cria o usuário e um grupo primário tux
adduser tux penguins     # adiciona tux ao grupo penguins
passwd -l tux            # bloqueia (lock)
passwd -u tux            # desbloqueia (unlock)
deluser tux penguins     # tira tux do grupo
deluser tux              # remove o usuário (--remove-home apaga a home)</pre>
<p>Conferir com <code>groups tux</code>. Não confundir <code>passwd -l</code> (bloqueia) com <code>deluser</code> (remove).</p>`,
  k: ['addgroup / adduser', 'adduser usuário grupo', 'passwd -l e -u', 'deluser (do grupo e do sistema)'] },

{ id: 'perm-02', mod: 'Permissões', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Interprete <code>drwxr-x--- 2 ana turma 4096 Nov 18 09:00 projetos</code>. O que r, w e x significam em um diretório, diferentemente de um arquivo?</p>`,
  r: `<p><code>d</code> = diretório; dono <b>ana</b> com <code>rwx</code>; grupo <b>turma</b> com <code>r-x</code>; outros <code>---</code> (750). Depois: 2 hard links, dono, grupo, 4096 (tamanho da entrada do diretório, não do conteúdo), data de modificação e nome.</p>
<table><tr><th></th><th>Arquivo</th><th>Diretório</th></tr>
<tr><td>r</td><td>ler o conteúdo</td><td>listar os nomes (ls)</td></tr>
<tr><td>w</td><td>alterar o conteúdo</td><td>criar, apagar e renomear itens dentro</td></tr>
<tr><td>x</td><td>executar</td><td>entrar/acessar (cd, atravessar)</td></tr></table>
<p>Assim, membros de turma entram e listam, mas não criam nem apagam arquivos; outros usuários nem entram.</p>`,
  k: ['Lê tipo e os três trios (dono, grupo, outros)', 'Octal 750 (bônus)', 'r/w/x em diretório: listar / criar-apagar-renomear / entrar', 'Conclusão sobre o que cada classe pode fazer'] },

{ id: 'perm-03', mod: 'Permissões', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Converta para octal: <code>rwxr-xr--</code> e <code>r-x-wx--x</code>. O que fazem <code>chmod 640 a.txt</code>, <code>chmod u+x,g-w a</code> e <code>chmod g=r a</code>?</p>`,
  r: `<p>r = 4, w = 2, x = 1, somados por trio: <code>rwxr-xr--</code> = 7 5 4 = <b>754</b>; <code>r-x-wx--x</code> = 5 3 1 = <b>531</b>.</p>
<ul><li><code>chmod 640 a.txt</code> → <code>rw-r-----</code>: dono lê e escreve, grupo só lê, outros nada.</li>
<li><code>chmod u+x,g-w a</code> (simbólico): <b>adiciona</b> x ao dono e <b>remove</b> w do grupo, sem mexer no resto.</li>
<li><code>chmod g=r a</code>: <b>define exatamente</b> r-- para o grupo (tira w e x se existiam).</li></ul>`,
  k: ['754 e 531', '640 = rw-r-----', 'Operadores + - = no modo simbólico'] },

{ id: 'perm-04', mod: 'Permissões', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique os comandos <code>chown linus:fsf /etc/xwz</code>, <code>chown linus /etc/xwz</code>, <code>chown .games /etc/xwz</code> e <code>chown -R linus ./dir</code>.</p>`,
  r: `<p>O <code>chown</code> troca o <b>dono</b> e/ou o <b>grupo</b> de um arquivo (separados por <code>:</code> ou <code>.</code>; só o root troca o dono).</p>
<ul><li><code>chown linus:fsf</code> (ou <code>linus.fsf</code>): dono vira linus e grupo vira fsf.</li>
<li><code>chown linus</code>: muda <b>só o dono</b>.</li>
<li><code>chown .games</code>: sem nome antes do ponto, muda <b>só o grupo</b>.</li>
<li><code>chown -R linus ./dir</code>: <b>recursivo</b>, aplica ao diretório e a todo o conteúdo.</li></ul>
<p><code>chown nobody.nogroup /dir</code> torna o item "público".</p>`,
  k: ['dono:grupo ou dono.grupo', 'só dono × só grupo', '-R recursivo'] },

{ id: 'perm-05', mod: 'Permissões', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que são as permissões especiais setuid, setgid e sticky bit? Dê um exemplo real de cada uso.</p>`,
  r: `<ul><li><b>setuid (4000)</b>: o executável roda com as permissões do <b>dono</b> do arquivo. Aparece como <code>s</code> no x do dono: <code>/usr/bin/sudo</code> e <code>/usr/bin/passwd</code> (<code>-rwsr-xr-x root</code>), que precisam agir como root.</li>
<li><b>setgid (2000)</b>: roda com as permissões do <b>grupo</b> do arquivo; num diretório, os arquivos criados dentro herdam o grupo do diretório (pastas compartilhadas). Aparece como <code>s</code> no x do grupo.</li>
<li><b>sticky bit (1000)</b>: em diretório, cada usuário <b>só apaga ou renomeia os próprios arquivos</b>, mesmo com w no diretório. Aparece como <code>t</code>: <code>/tmp</code> é <code>drwxrwxrwt</code> (1777).</li></ul>`,
  k: ['setuid 4000: executa como o dono (sudo/passwd)', 'setgid 2000: grupo / herança em diretório', 'sticky 1000: só o dono apaga (/tmp, t)'] },

{ id: 'perm-06', mod: 'Permissões', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Um usuário comum é dono de <code>nota.txt</code> (<code>-rw-r--r--</code>), que está num diretório <code>dr-xr-xr-x</code>. Ele consegue apagar o arquivo? E um usuário comum, fora do grupo shadow, consegue ler <code>/etc/shadow</code> (<code>-rw-r----- root shadow</code>)? Justifique.</p>`,
  r: `<p><b>Não consegue apagar.</b> Apagar, criar e renomear alteram o <b>conteúdo do diretório</b>, e isso depende do <b>w no diretório</b>, que não existe (<code>r-x</code>). Ser dono do arquivo e ter w nele só permite alterar o conteúdo do arquivo. (O root pode tudo.)</p>
<p><b>Não consegue ler o shadow.</b> Ele não é o dono (root) nem do grupo shadow, então cai na classe <b>outros</b>, que tem <code>---</code>: Permission denied. Só o root (rw-) e o grupo shadow (r--) acessam. Vale a primeira classe que se aplica: dono, senão grupo, senão outros.</p>`,
  k: ['Apagar depende do w do diretório → não apaga', 'shadow: usuário cai em outros (---) → negado', 'Regra da primeira classe aplicável'] },

/* =====================================================================
   INÉDITAS — BOOT (do botão de ligar até o desktop)
   ===================================================================== */
{ id: 'boot-01', mod: 'Boot', pts: 2, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Descreva todo o processo de inicialização de um computador com <b>BIOS e disco MBR</b>, desde o momento em que se aperta o botão de ligar até o aparecimento da área de trabalho (desktop) de um Linux.</p>`,
  r: `<ol><li><b>Firmware/BIOS</b>: o processador começa a executar o BIOS, gravado em <b>ROM (flash)</b> na placa-mãe, que faz o <b>POST</b> (Power-On Self Test: testa memória, vídeo, teclado) e lê no <b>CMOS</b> (RAM com bateria) as configurações, entre elas a <b>sequência de boot</b>.</li>
<li><b>MBR</b>: o BIOS lê o <b>primeiro setor (512 bytes)</b> do dispositivo de boot: <b>446</b> bytes de código, <b>64</b> da tabela de partições e <b>2</b> da assinatura <b>55AA</b>, e executa o código.</li>
<li><b>Bootloader (GRUB)</b>: esse código é o <b>estágio 1</b> do GRUB, que carrega o restante (estágio 1.5/core.img, logo após o MBR, e estágio 2 em <code>/boot/grub</code>). O GRUB mostra o <b>menu</b> (dual boot) e carrega na RAM o <b>kernel</b> (<code>/boot/vmlinuz</code>) e o <b>initramfs</b>.</li>
<li><b>Kernel</b>: recebe o controle e parâmetros (como o UUID da raiz), inicializa CPU, memória e drivers e usa o <b>initramfs</b> (filesystem temporário com módulos e scripts) até <b>montar a partição raiz verdadeira</b>.</li>
<li><b>init / systemd (PID 1)</b>: o kernel executa o primeiro processo, que monta o que está no <code>/etc/fstab</code> e inicia os serviços (daemons: rede, log, ssh) até o alvo gráfico (graphical.target).</li>
<li><b>Display manager</b> (GDM, LightDM, SDDM): mostra a <b>tela de login</b>; a senha é conferida com o <code>/etc/shadow</code>.</li>
<li><b>Sessão gráfica</b>: com o servidor gráfico (Xorg/Wayland), o <b>ambiente de desktop</b> (GNOME, KDE Plasma, XFCE, Cinnamon) é carregado na home do usuário.</li></ol>`,
  k: ['BIOS em ROM + POST + CMOS (sequência de boot)', 'MBR 512 B (446+64+2) com o 1º estágio do bootloader', 'GRUB carrega kernel e initramfs', 'Kernel monta a raiz e executa init/systemd (PID 1)', 'Display manager/login → ambiente de desktop'] },

{ id: 'boot-02', mod: 'Boot', pts: 2, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Descreva o boot de um computador moderno com <b>UEFI e GPT</b>, até o login gráfico. Em que ele difere do boot com BIOS/MBR?</p>`,
  r: `<ol><li>O firmware <b>UEFI</b> inicializa e testa o hardware e consulta na <b>NVRAM</b> as <b>entradas de boot</b>, que dizem onde estão os bootloaders.</li>
<li>Ele lê a tabela <b>GPT</b>, monta a <b>partição EFI</b> (ESP, em <b>FAT32</b>, que no Linux fica em <code>/boot/efi</code>) e executa o bootloader, um arquivo <b>.efi</b> (ex.: <code>EFI/debian/grubx64.efi</code>; com Secure Boot, antes passa pelo <code>shimx64.efi</code> assinado).</li>
<li>O <b>GRUB</b> mostra o menu e carrega o <b>kernel</b> e o <b>initramfs</b> na RAM, passando parâmetros (UUID da raiz).</li>
<li>O kernel usa o initramfs até <b>montar a raiz</b> de verdade e executa o <b>systemd (PID 1)</b>, que monta o fstab e sobe os serviços.</li>
<li>O <b>display manager</b> mostra a tela de login e, autenticado o usuário, carrega o <b>ambiente de desktop</b>.</li></ol>
<p><b>Diferenças:</b> não há código de boot nos 446 bytes do MBR; a configuração fica na <b>NVRAM</b> (não no CMOS); o carregador é um <b>arquivo .efi numa partição FAT32</b>; a GPT usa <b>64 bits</b> (9,4 ZB) sem o limite de 4 partições; há <b>Secure Boot</b>, que exige assinatura digital.</p>`,
  k: ['UEFI consulta a NVRAM', 'Partição EFI FAT32 (/boot/efi) com bootloader .efi', 'GRUB → kernel + initramfs → raiz → systemd → login → desktop', 'Diferenças: NVRAM × CMOS, arquivo .efi × 446 B do MBR, GPT 64 bits, Secure Boot'] },

{ id: 'boot-03', mod: 'Boot', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Compare BIOS e UEFI quanto a: onde fica a configuração, onde fica o carregador, esquema de partição e limite de disco, e segurança.</p>`,
  r: `<table><tr><th></th><th>BIOS + MBR</th><th>UEFI + GPT</th></tr>
<tr><td>Firmware/configuração</td><td>BIOS em ROM, configuração no <b>CMOS</b></td><td>UEFI, configuração na <b>NVRAM</b></td></tr>
<tr><td>Carregador</td><td>nos <b>446 bytes</b> do primeiro setor (MBR)</td><td><b>arquivo .efi</b> na partição EFI (FAT32, /boot/efi)</td></tr>
<tr><td>Partições/limite</td><td>4 primárias ou 3 + estendida; <b>2 TB</b> (32 bits)</td><td>sem o limite de 4; <b>9,4 ZB</b> (64 bits)</td></tr>
<tr><td>Segurança</td><td>código do MBR fácil de trocar por malware</td><td><b>Secure Boot</b>: só carrega SO e drivers com assinatura digital</td></tr></table>
<p>Histórico: nos anos 90 a Intel criou o EFI para substituir o BIOS da IBM; segundo a aula, em 2009, com AMD, Apple, Dell, HP, IBM e Lenovo, virou UEFI.</p>`,
  k: ['CMOS × NVRAM', '446 B do MBR × arquivo .efi na partição EFI FAT32', '2 TB/32 bits × 9,4 ZB/64 bits', 'Secure Boot'] },

{ id: 'boot-04', mod: 'Boot', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Diferencie BIOS e CMOS. O que acontece quando a bateria da placa-mãe acaba?</p>`,
  r: `<p>O <b>BIOS</b> (Basic Input/Output System) é o <b>programa</b> gravado num chip de <b>ROM</b> (hoje flash) da placa-mãe: não depende de bateria e roda antes de qualquer SO. O <b>CMOS</b> é uma <b>memória RAM alimentada por bateria</b> (dura cerca de 10 anos) que guarda as <b>configurações</b> do BIOS: <b>sequência de boot, senha, data e hora</b>.</p>
<p>Se a bateria acaba, o PC <b>continua ligando</b> (o BIOS está na ROM), mas o CMOS perde as configurações: <b>data e hora erradas</b> e boot na configuração <b>padrão</b>.</p>`,
  k: ['BIOS = programa em ROM', 'CMOS = RAM com bateria com as configurações', 'Sem bateria: perde data/hora/configurações, mas liga'] },

{ id: 'boot-05', mod: 'Boot', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Cite e diferencie os tipos de memória ROM (PROM, EPROM, EEPROM e Flash). Por que hoje é possível atualizar o BIOS?</p>`,
  r: `<ul><li><b>PROM</b> (1956): gravada uma vez com dispositivos especiais, <b>não pode ser modificada</b>.</li>
<li><b>EPROM</b> (1971): Erasable PROM, <b>apagada com luz ultravioleta</b> (é preciso retirar e expor o chip).</li>
<li><b>EEPROM</b> (1978): Electrically Erasable PROM, <b>apagada e regravada eletricamente</b>.</li>
<li><b>Flash</b>: derivada da EEPROM, <b>não volátil</b>, regravável em blocos, mais moderna e barata.</li></ul>
<p>O firmware atual fica em <b>memória flash</b>, que pode ser <b>regravada eletricamente</b> sem trocar o chip: é a atualização de BIOS/UEFI.</p>`,
  k: ['PROM não regravável', 'EPROM apagada por UV; EEPROM eletricamente', 'Flash derivada da EEPROM → firmware atualizável'] },

{ id: 'boot-06', mod: 'Boot', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é um bootloader? Explique os estágios do GRUB e a ordem de busca dos gerenciadores de boot (LILO/GRUB) segundo a aula.</p>`,
  r: `<p><b>Bootloader</b> (gerenciador de boot) é o programa que <b>carrega o kernel do SO na memória</b> e passa o controle a ele; o GRUB também permite <b>escolher entre sistemas</b> (dual boot). Ex.: <b>LILO</b> (LInux LOader, antigo) e <b>GRUB</b> (GRand Unified Bootloader).</p>
<p><b>Estágios do GRUB</b> (com MBR; nomes do GRUB Legacy — no GRUB 2 são <code>boot.img</code>, no MBR, e <code>core.img</code>, logo após ele; a ideia de estágios é a mesma): <b>estágio 1</b>, nos 446 bytes do MBR, só sabe localizar e carregar o próximo; <b>estágio 1.5</b> (core.img), no espaço entre o MBR e a 1ª partição, traz o driver do sistema de arquivos; <b>estágio 2</b>, em <code>/boot/grub</code>, lê o <code>grub.cfg</code>, mostra o <b>menu</b> e carrega kernel e initramfs. (O resto do bootloader, com a interface de seleção, fica fora do MBR.)</p>
<p><b>Ordem de busca (aula):</b> (1) procura um boot loader no <b>início do disco</b>; (2) se não houver, a <b>partição primária ativa</b>; (3) se não houver, <b>outro dispositivo</b> da sequência de boot; (4) se nada funcionar, <b>mensagem de erro</b> na tela.</p>`,
  k: ['Define bootloader (carrega o kernel / escolhe o SO)', 'Estágios do GRUB (1 no MBR, 1.5, 2 com menu em /boot/grub)', 'Ordem de busca: início do disco → partição ativa → outro dispositivo → erro'] },

{ id: 'boot-07', mod: 'Boot', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é o initramfs e por que ele é necessário no boot do Linux?</p>`,
  r: `<p>O <b>initramfs</b> (initial RAM filesystem; arquivo <code>/boot/initrd.img-versão</code>) é um <b>sistema de arquivos temporário</b> carregado na RAM pelo bootloader junto com o kernel. Contém o <code>mount</code>, <b>módulos/drivers</b> e <b>scripts de inicialização</b>.</p>
<p>É necessário porque o kernel, para montar a <b>partição raiz verdadeira</b>, pode precisar de drivers (controladora do disco, sistema de arquivos, LVM, criptografia) que estão justamente nessa partição. O initramfs resolve esse "ovo e galinha": o kernel o usa até achar e <b>montar a raiz real</b> (pelo UUID recebido do bootloader) e então passa o controle ao init/systemd.</p>`,
  k: ['FS temporário na RAM com drivers e scripts', 'Carregado pelo bootloader com o kernel', 'Permite montar a raiz real (problema dos drivers)'] },

{ id: 'boot-08', mod: 'Boot', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Depois que o kernel monta a raiz, como o sistema chega à tela de login e à área de trabalho? Explique o papel do init/systemd, do display manager e do ambiente de desktop.</p>`,
  r: `<ul><li><b>init / systemd</b>: o kernel executa o <b>primeiro processo (PID 1)</b>, pai de todos. Hoje é o <b>systemd</b> (antes o SysV init com runlevels). Ele monta os sistemas de arquivos do <code>/etc/fstab</code>, ativa o swap e inicia os <b>serviços (daemons)</b> em paralelo (rede, log, cron, ssh) até atingir o alvo (multi-user.target para texto, <b>graphical.target</b> para interface gráfica).</li>
<li><b>Display manager</b> (GDM, LightDM, SDDM): serviço que inicia o servidor gráfico e mostra a <b>tela de login</b>; autentica o usuário (consulta <code>/etc/passwd</code> e <code>/etc/shadow</code>). Sem modo gráfico, o login é no console (tty) e abre o shell.</li>
<li><b>Ambiente de desktop</b> (GNOME, KDE Plasma, XFCE, Cinnamon): após o login, abre a <b>sessão</b> do usuário com painel, janelas e área de trabalho, sobre o Xorg ou Wayland, usando as configurações da home.</li></ul>`,
  k: ['init/systemd é o PID 1 e inicia serviços/monta fstab', 'Display manager = tela de login/autenticação', 'Ambiente de desktop = sessão gráfica (exemplos)'] },

{ id: 'boot-09', mod: 'Boot', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Que problema de segurança do MBR motivou o Secure Boot e como ele funciona?</p>`,
  r: `<p>O <b>código de boot do MBR pode ser substituído por código malicioso</b> (bootkits), que roda antes do SO e escapa do antivírus. O <b>Secure Boot</b>, recurso do UEFI, só permite carregar <b>sistema operacional e drivers com assinatura digital aprovada por uma entidade confiável</b> (fabricante do hardware ou desenvolvedor). O firmware verifica a assinatura do bootloader (.efi) antes de executá-lo; se ela for inválida, o boot é bloqueado. As distros Linux usam um <b>shim</b> assinado para encadear o GRUB e o kernel.</p>`,
  k: ['Problema: MBR substituível por malware', 'Secure Boot exige assinatura digital confiável', 'Verificação antes de executar o bootloader/drivers'] },

/* =====================================================================
   INÉDITAS — DISCOS, PARTIÇÕES E MONTAGEM
   ===================================================================== */
{ id: 'disk-03', mod: 'Discos e partições', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Defina setor, bloco (cluster), CHS e LBA.</p>`,
  r: `<ul><li><b>Setor</b>: menor unidade física do disco, de tamanho fixo, geralmente <b>512 bytes</b> (pedaço de uma trilha).</li>
<li><b>Bloco/cluster</b>: grupo de setores usado pelo sistema de arquivos; <b>8 setores × 512 B = 4096 bytes (4 KB)</b>.</li>
<li><b>CHS</b> (Cylinder-Heads-Sectors): endereçamento <b>antigo</b> pela geometria física: cilindro (trilha), cabeça de leitura e setor.</li>
<li><b>LBA</b> (Logical Block Addressing): endereçamento <b>moderno, linear e sequencial</b> que numera os setores de forma contínua (0, 1, 2...). Vale para HD e SSD.</li></ul>`,
  k: ['Setor = 512 B', 'Bloco = grupo de setores, 4096 B', 'CHS geométrico × LBA linear'] },

{ id: 'disk-04', mod: 'Discos e partições', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Compare HD e SSD quanto à forma de armazenar dados. Explique NAND, NOR e NVMe.</p>`,
  r: `<p>O <b>HD</b> é <b>magnético e mecânico</b>: discos com camada magnética, divididos em <b>trilhas</b> (círculos concêntricos) e <b>setores</b>, lidos por uma cabeça (eletroímã) que se move. O tempo de acesso depende da posição, por isso a fragmentação pesa e existe desfragmentação.</p>
<p>O <b>SSD</b> usa <b>memória flash</b> (transistores que retêm carga; Masuoka/Toshiba, 1980): <b>não tem trilhas nem setores físicos</b>, só <b>blocos formados por páginas</b>; o setor é uma <b>abstração</b> para compatibilidade. Sem partes móveis, a fragmentação não muda a velocidade.</p>
<p><b>NAND</b>: alta <b>densidade</b> de armazenamento, base dos SSDs. <b>NOR</b>: <b>leitura rápida</b> com acesso aleatório, útil para código executado direto (a Intel lançou o 1º chip NOR em 1988). <b>NVMe</b> (Non-Volatile Memory Express): interface muito rápida (via PCIe), até <b>7 vezes</b> a velocidade dos SSDs SATA.</p>`,
  k: ['HD: magnético, trilhas/setores, cabeça móvel', 'SSD: flash, só blocos de páginas, setor é abstração', 'NAND densidade × NOR leitura rápida', 'NVMe até 7× SATA'] },

{ id: 'disk-05', mod: 'Discos e partições', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Um disco SATA tem 3 partições primárias, 1 estendida e 2 lógicas; um segundo disco IDE está conectado. Quais os nomes dos dispositivos e partições em <code>/dev</code>?</p>`,
  r: `<p>Discos SATA, SCSI, SAS e USB são <code>/dev/sd?</code> (sCSI dISK); IDE é <code>/dev/hd?</code>.</p>
<p>Disco SATA: <code>/dev/sda</code>; primárias <code>sda1</code>, <code>sda2</code>, <code>sda3</code>; estendida <code>sda4</code> (primárias e estendida usam 1 a 4); lógicas <b><code>sda5</code> e <code>sda6</code></b> (sempre a partir do 5).</p>
<p>Disco IDE: <code>/dev/hda</code> (ou hdb, hdc, hdd conforme a posição na interface IDE). Todos são arquivos de dispositivo de <b>bloco</b> (b no ls -l).</p>`,
  k: ['sda para SATA, hda para IDE', 'sda1–sda3 primárias, sda4 estendida', 'Lógicas sda5 e sda6'] },

{ id: 'disk-06', mod: 'Discos e partições', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Para que servem <code>df -hT</code>, <code>lsblk -f</code> e <code>fdisk -l</code>?</p>`,
  r: `<ul><li><code>df -hT</code> (disk free): mostra o <b>uso de espaço</b> (usado/livre) dos filesystems <b>montados</b>; <code>-h</code> em notação humana (K, M, G), <code>-T</code> mostra o tipo (ext4, vfat).</li>
<li><code>lsblk -f</code>: <b>lista os dispositivos de bloco</b> em árvore (discos e partições, pontos de montagem); <code>-f</code> acrescenta o filesystem e o <b>UUID</b>; <code>-p</code> mostra o caminho completo.</li>
<li><code>fdisk -l</code>: <b>lista as tabelas de partição</b> (início, fim, tamanho, tipo); o fdisk também cria e apaga partições.</li></ul>`,
  k: ['df = uso de espaço dos montados', 'lsblk = dispositivos, -f FS e UUID', 'fdisk = tabela de partições'] },

{ id: 'disk-07', mod: 'Discos e partições', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique os campos da linha do <code>/etc/fstab</code>: <code>UUID=103B-E5B5 /boot/efi vfat umask=0077 0 1</code>. Por que usar UUID e não <code>/dev/sda1</code>?</p>`,
  r: `<ol><li><code>UUID=103B-E5B5</code>: <b>qual</b> sistema de arquivos montar, identificado pelo UUID;</li>
<li><code>/boot/efi</code>: <b>ponto de montagem</b> (diretório que já existe);</li>
<li><code>vfat</code>: <b>tipo</b> de filesystem (FAT32 da partição EFI);</li>
<li><code>umask=0077</code>: <b>opções</b> de montagem (aqui, só o root acessa; outras: defaults, ro, rw, noauto);</li>
<li><code>0</code>: <b>dump</b> (backup; 0 = não);</li>
<li><code>1</code>: ordem do <b>fsck</b> no boot (1 = verificado primeiro: a raiz, e o instalador do Debian também põe 1 na partição EFI; 2 = depois; 0 = não verifica).</li></ol>
<p>O UUID (identificador de <b>128 bits</b> do filesystem) é <b>estável</b>; os nomes sda/sdb dependem da ordem de detecção dos discos e podem trocar, fazendo o sistema montar a partição errada ou falhar no boot.</p>`,
  k: ['Seis campos na ordem (dispositivo, ponto, tipo, opções, dump, fsck)', 'UUID estável × sdX variável', 'fstab = montagem automática no boot'] },

{ id: 'part-02', mod: 'Discos e partições', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Descreva a estrutura dos 512 bytes do MBR.</p>`,
  r: `<p>O MBR (Master Boot Record) é o <b>primeiro setor do disco</b>, com 512 bytes:</p>
<ul><li><b>446 bytes</b>: código do gerenciador de boot (1º estágio, que localiza e carrega o segundo estágio, na partição ativa);</li>
<li><b>64 bytes</b>: tabela de partições, com <b>4 entradas de 16 bytes</b>, cada uma uma partição primária (início e fim em LBA e CHS, tipo);</li>
<li><b>2 bytes</b>: assinatura <b>55AA</b>, que marca o setor como válido/inicializável.</li></ul>
<p>446 + 64 + 2 = 512.</p>`,
  k: ['446 código', '64 tabela = 4 × 16', '2 assinatura 55AA', 'Soma 512'] },

{ id: 'part-03', mod: 'Discos e partições', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Mostre o cálculo do limite de 2 TB do MBR. Qual seria o limite se os setores lógicos tivessem 4096 bytes?</p>`,
  r: `<p>O MBR usa <b>32 bits</b> para endereçar setores: 2³² setores. Com setores de 512 B (2⁹): 2³² × 2⁹ = 2⁴¹ bytes = <b>2 TB</b>.</p>
<p>Com setores de 4096 B (2¹²): 2³² × 2¹² = 2⁴⁴ bytes = <b>16 TB</b>.</p>
<p>A GPT usa <b>64 bits</b> e chega a <b>9,4 ZB</b>, por isso substitui o MBR em discos grandes.</p>`,
  k: ['32 bits → 2³² setores', '2³² × 512 = 2 TB', '2³² × 4096 = 16 TB'] },

{ id: 'part-04', mod: 'Discos e partições', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Por que foi criada a partição estendida? O que é o EBR e qual o seu tamanho?</p>`,
  r: `<p>A tabela do MBR só comporta <b>4 partições primárias</b>. Com o crescimento dos discos, criou-se a <b>partição estendida</b> (tipo <b>05h</b>), registrada numa das 4 entradas do MBR, que funciona como um <b>contêiner de partições lógicas</b> (não guarda dados diretamente).</p>
<p>Cada partição lógica é descrita por um <b>EBR (Extended Boot Record)</b> = tabela de partição estendida + assinatura: <b>4 × 16 + 2 = 66 bytes</b>. Cada EBR aponta para o próximo, formando uma <b>corrente</b> de partições lógicas (sda5, sda6...). Limitação: partições lógicas não servem como volume de inicialização.</p>`,
  k: ['Motivo: limite de 4 primárias', 'Estendida (05h) = contêiner de lógicas', 'EBR = 66 bytes (4×16+2), encadeados'] },

/* =====================================================================
   INÉDITAS — SISTEMAS DE ARQUIVOS
   ===================================================================== */
{ id: 'fs-06', mod: 'Sistemas de arquivos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é um sistema de arquivos? Diferencie área de controle e área de dados e explique o que é o VFS.</p>`,
  r: `<p>O <b>sistema de arquivos</b> existe em <b>cada partição</b> para <b>armazenar e organizar o acesso aos dados</b> (arquivos e diretórios). A <b>área de controle</b> guarda os <b>metadados</b> sobre os arquivos (superbloco, bitmaps, inodes, tabela FAT/MFT); a <b>área de dados</b> guarda o <b>conteúdo</b> verdadeiro dos arquivos, em blocos (4096 B por padrão).</p>
<p>O <b>VFS (Virtual Filesystem)</b> é a <b>interface entre o kernel e os vários sistemas de arquivos</b>: os programas usam as mesmas chamadas (open, read) e o VFS repassa para o driver certo (ext4, vfat, ntfs), permitindo que o Linux reconheça muitos tipos.</p>`,
  k: ['FS organiza o acesso aos dados em cada partição', 'Controle = metadados; dados = conteúdo', 'VFS = interface kernel ↔ vários FS'] },

{ id: 'fs-07', mod: 'Sistemas de arquivos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>O que é um inode? O que ele guarda e o que ele não guarda? Onde fica o nome do arquivo?</p>`,
  r: `<p>O <b>inode</b> (index node) é a estrutura que <b>controla cada arquivo ou diretório</b> (um inode por arquivo; 256 bytes no Ext). Guarda <b>todos os metadados, exceto o nome</b>: tipo, permissões, dono (UID) e grupo (GID), tamanho, número de hard links, os tempos <b>MAC</b> e os <b>ponteiros para os blocos de dados</b> (até 12 diretos, ou extents no Ext4).</p>
<p>O <b>nome fica no diretório</b>, que é um arquivo especial com uma lista de pares (<b>nome → número do inode</b>). Por isso um mesmo inode pode ter vários nomes (hard links). <code>ls -i</code> mostra o número do inode; <code>stat</code> mostra seu conteúdo. Sem inodes livres não se cria arquivo, mesmo com blocos livres.</p>`,
  k: ['Inode = estrutura de controle de um arquivo', 'Guarda metadados e ponteiros (exemplos)', 'NÃO guarda o nome; nome fica no diretório (nome→inode)'] },

{ id: 'fs-08', mod: 'Sistemas de arquivos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Descreva a estrutura de um sistema de arquivos Ext: boot block e o que existe em cada block group.</p>`,
  r: `<p>O Ext começa com o <b>boot block</b> (dados críticos para achar o resto e dar boot) e é dividido em <b>block groups</b>, cada um com sua área de controle:</p>
<ul><li><b>Superbloco</b>: número de blocos e de inodes, tamanho do bloco, estado do FS; <b>replicado</b> em vários grupos (backup).</li>
<li><b>Group Descriptor Table</b>: conta e aponta para os bitmaps e para a tabela de inodes de cada grupo.</li>
<li><b>Bitmap de blocos</b> e <b>bitmap de inodes</b>: 1 = ocupado, 0 = livre; consultados ao criar arquivos e diretórios.</li>
<li><b>Tabela de inodes</b>: inodes de 256 bytes em sequência, localizados pelo número.</li>
<li><b>Blocos de dados</b>: conteúdo dos arquivos.</li></ul>
<p>Ferramentas: <code>dumpe2fs</code> (superbloco e grupos: bloco de 4096, 32768 blocos por grupo), <code>debugfs</code> (stat, imap, bmap).</p>`,
  k: ['Boot block + block groups', 'Superbloco replicado', 'GDT, bitmaps (1 ocupado/0 livre), tabela de inodes', 'Área de dados'] },

{ id: 'fs-09', mod: 'Sistemas de arquivos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique o MACtime de um arquivo. Quais tempos mudam com <code>cat arq</code>, <code>chmod 600 arq</code> e <code>echo x &gt;&gt; arq</code>? Para que serve o <code>touch</code>?</p>`,
  r: `<p>O inode guarda três tempos:</p>
<ul><li><b>M – mtime (Modify)</b>: última <b>modificação do conteúdo</b> (<code>ls -l</code>);</li>
<li><b>A – atime (Access)</b>: último <b>acesso/leitura</b> do conteúdo (<code>ls -lu</code>);</li>
<li><b>C – ctime (Change)</b>: última <b>mudança de atributos/metadados</b> do inode (permissões, dono, links) (<code>ls -lc</code>). Não é "criação". Mexer em M ou A atualiza o C automaticamente.</li></ul>
<p><code>cat arq</code> → muda o <b>atime</b>. <code>chmod 600 arq</code> → muda só o <b>ctime</b>. <code>echo x &gt;&gt; arq</code> → muda o <b>mtime</b> (e, por consequência, o ctime).</p>
<p>O <b>touch</b> atualiza os tempos para o horário atual (<code>-a</code> acesso, <code>-m</code> modificação, <code>-t 202611180900</code> data específica, <code>-d "2 weeks ago"</code> formato flexível) e <b>cria um arquivo vazio</b> se ele não existir.</p>`,
  k: ['M conteúdo, A leitura, C metadados (não criação)', 'Classifica corretamente os três comandos', 'touch atualiza tempos e cria arquivo vazio'] },

{ id: 'fs-10', mod: 'Sistemas de arquivos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Diferencie fragmentação interna e externa. Quanto se perde ao gravar um arquivo de 5 KB em blocos de 4 KB? A fragmentação importa num SSD?</p>`,
  r: `<p><b>Interna</b>: espaço <b>desperdiçado dentro do último bloco</b> de um arquivo (slack), porque o bloco é a menor unidade alocada. <b>Externa</b>: os <b>espaços livres ficam espalhados</b> em blocos não contíguos, quebrando a sequência de espaço livre (típica da alocação contígua). Fragmentar um <b>arquivo</b> é quebrar a sequência dos seus dados pelo disco.</p>
<p>5 KB em blocos de 4 KB ocupa <b>2 blocos (8 KB)</b>: perde <b>3 KB</b> de fragmentação interna.</p>
<p>Em HDD, a fragmentação do arquivo aumenta o tempo de acesso (a cabeça precisa se mover), por isso existe desfragmentação. Em <b>memória flash/SSD não faz diferença</b>, porque não há cabeça de leitura que se mova.</p>`,
  k: ['Interna = slack dentro do bloco', 'Externa = espaços livres não contíguos', 'Conta: 2 blocos, 3 KB perdidos', 'Não afeta SSD'] },

{ id: 'fs-11', mod: 'Sistemas de arquivos', pts: 2, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Compare as alocações contígua, encadeada e indexada quanto ao acesso direto, à fragmentação externa e ao crescimento de arquivos, citando onde cada uma é usada.</p>`,
  r: `<ul><li><b>Contígua</b>: o arquivo ocupa blocos em sequência e é localizado pelo <b>1º bloco + tamanho</b>. Leitura excelente e <b>acesso direto</b> simples (bloco k = primeiro + k). Porém sofre <b>fragmentação externa</b> e arquivos que <b>crescem</b> não têm onde caber. Usada em mídia que não muda: <b>CD-ROM (ISO 9660)</b>.</li>
<li><b>Encadeada</b>: cada bloco tem um <b>ponteiro para o próximo</b>. <b>Sem fragmentação externa</b>, o arquivo cresce enquanto houver bloco livre. Mas <b>não há acesso direto</b> (percorre a cadeia), os ponteiros gastam espaço e o arquivo fica espalhado. A <b>FAT</b> guarda a cadeia numa tabela separada.</li>
<li><b>Indexada</b>: os ponteiros de todos os blocos ficam num <b>bloco de índice</b> (no inode do Ext: até 12 diretos). <b>Acesso direto</b>, <b>sem fragmentação externa</b>, índices podem ficar em cache na RAM; o tamanho máximo depende de quantos ponteiros o índice comporta. Usada no <b>Ext (inodes)</b> e no <b>NTFS (MFT)</b>; ambos usam B+Tree em diretórios grandes.</li></ul>`,
  k: ['Contígua: 1º bloco + tamanho, acesso direto, fragmentação externa, CD-ROM', 'Encadeada: ponteiros, sem frag. externa, sem acesso direto, FAT', 'Indexada: bloco de índice, acesso direto, Ext/NTFS', 'Comparação do crescimento de arquivos'] },

{ id: 'fs-12', mod: 'Sistemas de arquivos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Explique as estratégias first-fit, best-fit e worst-fit. Com segmentos livres de 10, 4 e 20 blocos, onde cada uma colocaria um arquivo de 3 blocos?</p>`,
  r: `<ul><li><b>First-fit</b>: usa o <b>primeiro</b> segmento livre grande o bastante → o de <b>10</b>.</li>
<li><b>Best-fit</b>: usa o <b>menor</b> segmento em que o arquivo cabe → o de <b>4</b> (sobra 1).</li>
<li><b>Worst-fit</b>: usa o <b>maior</b> segmento disponível → o de <b>20</b> (sobra um pedaço grande e reaproveitável).</li></ul>
<p>São usadas na alocação contígua (e também servem para alocação não contígua) para escolher o espaço livre; o first-fit é o mais rápido, o best-fit deixa sobras pequenas e inúteis.</p>`,
  k: ['Definição das três', 'Aplicação correta: 10, 4 e 20', 'Contexto: escolha de espaço livre na contígua'] },

{ id: 'fs-13', mod: 'Sistemas de arquivos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Descreva a estrutura da FAT e explique duas desvantagens desse sistema de arquivos.</p>`,
  r: `<p>A FAT (File Allocation Table, desde 1977) tem <b>boot sector</b>, a <b>tabela FAT</b>, o <b>diretório raiz</b> e a <b>área de dados</b>. Cada diretório é uma tabela de <b>entradas de 32 bytes</b> (nome, tamanho, MACtime, endereço do <b>primeiro cluster</b>). A tabela FAT diz, para cada cluster, <b>qual é o próximo</b> do arquivo: é <b>alocação encadeada</b> com a lista numa tabela separada. Não usa inodes.</p>
<p><b>Desvantagens:</b> (1) <b>sem permissões</b>: qualquer usuário lê e escreve qualquer arquivo (diferente do modelo POSIX do Linux e da ACL do NTFS); (2) <b>sem journaling</b>: uma queda de energia no meio da gravação deixa <b>área de controle e área de dados inconsistentes</b> (sincronização crítica): dados órfãos ou entrada apontando para dados não gravados. Também: slack grande com clusters grandes.</p>`,
  k: ['Estrutura: boot sector, tabela FAT, raiz, dados; entradas de 32 B', 'Tabela FAT = cadeia de clusters (encadeada)', 'Sem permissões', 'Sem journaling → inconsistência em falhas'] },

{ id: 'fs-14', mod: 'Sistemas de arquivos', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Qual o tamanho máximo de uma partição FAT16 com clusters de 512 B e de 32 KB? Mostre a conta e diferencie FAT32 e exFAT.</p>`,
  r: `<p>A FAT16 endereça com <b>16 bits</b>: 2¹⁶ = <b>65.536 clusters</b>. Partição máxima = 65.536 × tamanho do cluster:</p>
<ul><li>512 B → 65.536 × 512 B = <b>32 MB</b>;</li><li>32 KB → 65.536 × 32 KB = <b>2 GB</b>.</li></ul>
<p>Para partições maiores o cluster cresce, e o desperdício interno (slack) pode chegar a 25% do disco. A <b>FAT32</b> (1996, Microsoft) usa <b>32 bits</b> (4.294.967.296 endereços). O <b>exFAT</b> (2006) usa <b>64 bits</b>: arquivos teóricos de até <b>16 EB</b>, partições limitadas por padrão a 128 PB. O vFAT acrescentou nomes longos (LFN).</p>`,
  k: ['2¹⁶ = 65.536 clusters', '32 MB e 2 GB', 'FAT32 = 32 bits; exFAT = 64 bits'] },

{ id: 'fs-15', mod: 'Sistemas de arquivos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Descreva o NTFS: características, MFT e limites de volume.</p>`,
  r: `<p>O <b>NTFS</b> (New Technology File System) é <b>jornalado</b>, usado desde o <b>Windows NT</b>, substituiu a FAT no Windows e tem bom suporte no Linux e no BSD. Armazena todas as permissões (compatível com POSIX) e tem <b>ACL</b> (Access Control List) por arquivo e diretório.</p>
<p><b>MFT (Master File Table)</b>: <b>12,5%</b> dos clusters são reservados para ela, que é <b>espelhada</b> no fim do FS. Cada arquivo/diretório tem um <b>registro de 1 KB</b> na MFT (o equivalente ao inode); itens menores que ~512 B cabem inteiros no registro. Atributos: <code>$STANDARD_INFORMATION</code> (tempos, tamanho, estados), <code>$FILE_NAME</code>, <code>$SECURITY_DESCRIPTOR</code> (ACL), <code>$DATA</code> (ponteiros para os clusters), <code>$INDEX_ROOT</code>/<code>$INDEX_ALLOCATION</code>, <code>$BITMAP</code>, <code>$OBJECT_ID</code> (GUID).</p>
<p><b>Limites:</b> cluster padrão de <b>4 KB</b>; volumes de até <b>16 TB</b> com cluster de 4 KB e <b>256 TB</b> com cluster de 64 KB.</p>`,
  k: ['Jornalado, Windows NT, permissões/ACL', 'MFT: 12,5% reservado, registro de 1 KB (≈ inode), espelhada', 'Atributos (pelo menos dois)', '16 TB (4 KB) / 256 TB (64 KB)'] },

{ id: 'fs-16', mod: 'Sistemas de arquivos', pts: 1.5, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Cite e caracterize os sistemas de arquivos Ext2, Ext3, Ext4, XFS, JFS, BtrFS e ZFS. O que é copy-on-write?</p>`,
  r: `<ul><li><b>Ext2</b> (Rémy Card, 1993): primeiro FS do Linux, <b>sem journaling</b>; bom para pendrives (menos escritas).</li>
<li><b>Ext3</b> (Stephen Tweedie, 2001): o <b>Ext2 com journaling</b> (kernel 2.4+).</li>
<li><b>Ext4</b> (2006): arquivos de 2 para <b>16 TB</b> (blocos de 4 KB) e partições de 32 TB para <b>1 EB</b>; extents.</li>
<li><b>XFS</b> (SGI, 1993): jornalado de 64 bits, para <b>arquivos grandes</b>.</li>
<li><b>JFS</b> (IBM, 1990): 64 bits com journaling, para <b>bancos de dados</b> (poucos arquivos grandes).</li>
<li><b>BtrFS</b> (<b>Oracle</b>, 2007, estável em 2014) e <b>ZFS</b> (<b>Sun</b>, 2005; OpenZFS 2010; <b>128 bits</b>): nova geração <b>copy-on-write</b>, com snapshots e versões. ReiserFS (Hans Reiser): árvores balanceadas, bom para arquivos pequenos, em decadência.</li></ul>
<p><b>Copy-on-write</b>: em vez de sobrescrever os dados, a alteração é gravada em <b>outro lugar</b> e os <b>metadados controlam as versões</b>; o original continua íntegro até a nova versão estar completa, o que permite snapshots e protege contra falhas.</p>`,
  k: ['Ext2 sem journal; Ext3 = Ext2 + journal; Ext4 limites', 'XFS (SGI, arquivos grandes) e JFS (IBM, BD)', 'BtrFS = Oracle; ZFS = Sun, 128 bits', 'Copy-on-write: grava em outro lugar e metadados versionam'] },

/* =====================================================================
   INÉDITAS — LINKS E REMOÇÃO
   ===================================================================== */
{ id: 'link-02', mod: 'Links', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Por que apagar um arquivo de 4 GB leva menos de 10 segundos? Os dados são realmente apagados? Relacione com o contador de hard links.</p>`,
  r: `<p>Porque apagar (<code>rm</code>) <b>não limpa os dados</b>: o sistema apenas <b>remove a referência</b> (a entrada nome → inode no diretório) e, quando o arquivo não tem mais nomes, <b>marca o inode e os blocos como livres</b> nos bitmaps. Os dados continuam na área de dados até serem <b>sobrescritos</b> por outro arquivo, por isso é possível recuperá-los com ferramentas forenses.</p>
<p>O <code>rm</code> remove <b>um nome</b>: o inode tem um <b>contador de hard links</b> (2ª coluna do <code>ls -l</code>). O arquivo só é liberado quando <b>o último nome</b> é removido (e nenhum processo o mantém aberto).</p>`,
  k: ['Apagar remove só a referência/marca livre nos bitmaps', 'Dados permanecem até serem sobrescritos', 'Liberação só quando o contador de links chega a 0'] },

{ id: 'link-03', mod: 'Links', pts: 1, tipo: 'discursiva',
  fonte: 'Inédita (estilo do professor)',
  q: `<p>Você quer criar em <code>/mnt/usb</code> (outra partição) um atalho para <code>/home/tux/r.txt</code> e, em <code>/home/tux</code>, um segundo nome <code>copia.txt</code> para o mesmo arquivo. Quais comandos usar e por quê? O que acontece com cada um se <code>r.txt</code> for apagado?</p>`,
  r: `<pre>ln -s /home/tux/r.txt /mnt/usb/r.txt     # soft link
ln /home/tux/r.txt /home/tux/copia.txt   # hard link</pre>
<p>Para <code>/mnt/usb</code> só serve o <b>soft link</b> (<code>ln -s</code>): está em <b>outra partição</b>, e o hard link daria erro, pois usa o mesmo inode, que só existe dentro de uma partição. Para <code>copia.txt</code>, na mesma partição, o <b>hard link</b> (<code>ln</code>) cria outro nome para o mesmo inode (<code>ls -i</code> mostra o mesmo número; o contador de links sobe para 2).</p>
<p>Se <code>r.txt</code> for apagado: o <b>soft link quebra</b> (aponta para um nome que não existe); o <b>hard link continua funcionando</b>, pois o inode e os dados permanecem enquanto houver um nome.</p>`,
  k: ['ln -s para outra partição', 'ln (hard) na mesma partição, mesmo inode', 'Apagar o original: soft quebra, hard continua'] }

];
