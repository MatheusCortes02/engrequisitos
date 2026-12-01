/* SIMULADOS DE MARCAR X — gerado por Documents/engrequisitos/simulados-so/simulados.py (não editar à mão).
   Questões objetivas montadas a partir das provas reais (as discursivas viraram múltipla escolha). */
window.SO_SIMX = [
{
"id": "x1",
"t": "Simulado de marcar X · 1º bimestre",
"sub": "História, UNIX/GNU/Linux, distribuições, shell e comandos",
"q": [
{
"id": "SX1-1",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q1",
"q": "<p>Duas organizações sem fins lucrativos tiveram papel importante no desenvolvimento dos sistemas operacionais livres. Assinale a alternativa que as apresenta.</p>",
"o": [
"Microsoft e Apple.",
"IBM e Oracle.",
"AT&amp;T e Bell Labs.",
"FSF (Free Software Foundation) e Linux Foundation.",
"Red Hat e Canonical."
],
"a": 3,
"e": "A FSF (Stallman, 1985) financia o GNU e defende a GPL; a Linux Foundation coordena o kernel e emprega Linus Torvalds. Red Hat e Canonical são empresas."
},
{
"id": "SX1-2",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q2",
"q": "<p>Nos sistemas UNIX, qual conceito designa os processos que rodam em segundo plano, e qual projeto o adotou como símbolo?</p>",
"o": [
"Shell; adotado pelo Projeto GNU.",
"Thread; adotado pelo Debian.",
"Job; adotado pela Red Hat.",
"Daemon; adotado pelo BSD (mascote Beastie).",
"Kernel; adotado pelo Linux (mascote Tux)."
],
"a": 3,
"e": "Daemon é o processo em background sem terminal (sshd, crond). O BSD tem o diabinho Beastie como mascote."
},
{
"id": "SX1-3",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q3",
"q": "<p>Sobre as distribuições da família Red Hat e seus modelos de negócio, assinale a alternativa correta.</p>",
"o": [
"O modelo de negócio da Red Hat é vender licenças do kernel Linux.",
"O RHEL é gratuito e sem suporte, enquanto o Fedora é a versão paga da Red Hat.",
"O Fedora é derivado do Debian e usa pacotes .deb.",
"RHEL e Fedora são sistemas proprietários, com código fechado.",
"O RHEL tem código livre, mas a Red Hat vende assinaturas de suporte, atualizações e certificação; o Fedora é comunitário e gratuito e serve de laboratório para o RHEL."
],
"a": 4,
"e": "Modelo: software livre, venda de serviço (suporte, atualizações, certificação). Fedora = laboratório comunitário."
},
{
"id": "SX1-4",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q4",
"q": "<p>Sobre os editores de texto usados no terminal, assinale a alternativa correta.</p>",
"o": [
"O nano é modal e salva com <code>:wq</code>.",
"O emacs é o único editor que não roda no terminal.",
"O vi só existe no Windows.",
"O vi/vim é modal (modo de comando e de inserção), o nano mostra os atalhos no rodapé e o emacs é extensível e usa atalhos com Ctrl e Alt.",
"O cat é um editor modal com atalhos no rodapé."
],
"a": 3,
"e": "vi/vim: modal (i insere, :wq salva e sai). nano: simples, Ctrl+O salva, Ctrl+X sai. emacs: GNU, extensível, C-x C-s salva."
},
{
"id": "SX1-5",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q5",
"q": "<p>O usuário aluno executa no terminal, em sequência: <code>cd ; cd / ; cd - ; cd .. ; pwd</code>. O que o <code>pwd</code> exibe no final?</p>",
"o": [
"/root",
"/home",
"/home/aluno",
"~",
"/"
],
"a": 1,
"e": "cd → /home/aluno; cd / → raiz; cd - → volta para /home/aluno (e imprime); cd .. → /home; pwd → /home."
},
{
"id": "SX1-6",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q6",
"q": "<p>Qual comando exibe os diretórios em que o shell procura os programas executáveis?</p>",
"o": [
"<code>echo PATH</code>",
"<code>pwd $PATH</code>",
"<code>cat PATH</code>",
"<code>echo $PATH</code>",
"<code>ls $HOME</code>"
],
"a": 3,
"e": "echo mostra o valor de variáveis; $PATH tem os diretórios separados por dois-pontos. Sem o $ ele imprime a palavra PATH."
},
{
"id": "SX1-7",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q7 (formato ENADE)",
"q": "<p>Atribua V ou F sobre o comando cd:<br>( ) <code>cd -</code> muda para o diretório pai.<br>( ) <code>cd</code> sozinho muda para o diretório pessoal do usuário.<br>( ) <code>cd .</code> muda para o diretório invisível &quot;.&quot;.<br>( ) <code>cd /</code> muda para o diretório atual.<br>( ) <code>cd ~</code> muda para o diretório pessoal do usuário.<br>A sequência correta, de cima para baixo, é:</p>",
"o": [
"F, V, F, F, V",
"F, F, F, V, V",
"V, V, F, F, V",
"V, F, V, V, F",
"V, V, V, F, F"
],
"a": 0,
"e": "cd - volta ao diretório anterior (o pai é cd ..); cd e cd ~ vão para a home; . é o próprio diretório atual; / é a raiz."
},
{
"id": "SX1-8",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q8",
"q": "<p>Associe: 1-/etc  2-/var  3-/tmp  4-/opt<br>( ) logs, spools e caches que mudam durante o uso<br>( ) arquivos de configuração do sistema<br>( ) aplicativos de terceiros, fora da distribuição<br>( ) arquivos temporários, limpos na inicialização<br>A sequência correta é:</p>",
"o": [
"2 – 1 – 3 – 4",
"2 – 1 – 4 – 3",
"1 – 2 – 4 – 3",
"4 – 1 – 2 – 3",
"3 – 2 – 4 – 1"
],
"a": 1,
"e": "/var = variáveis (logs); /etc = configuração; /opt = terceiros; /tmp = temporários. Lembre também: /bin comandos essenciais, /sbin administração, /home usuários, /mnt montagem temporária."
},
{
"id": "SX1-9",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q9",
"q": "<p>Considere: <code>~$ find /home/usuario/ -name &#x27;*obj&#x27; -type d -exec mv -v {} ./dir_dest/ \\;</code><br>O comando procura e:</p>",
"o": [
"exibe os arquivos terminados em &quot;obj&quot; sem movê-los.",
"move todos os arquivos terminados em &quot;obj&quot; para /dir_dest.",
"move todos os diretórios terminados em &quot;obj&quot; para /dir_dest.",
"move diretórios e arquivos terminados em &quot;obj&quot; da raiz do sistema.",
"move todos os diretórios terminados em &quot;obj&quot; para ~/dir_dest."
],
"a": 4,
"e": "-type d = diretórios; ./dir_dest é relativo ao diretório atual, que o prompt ~$ mostra ser a home: ~/dir_dest."
},
{
"id": "SX1-10",
"html": true,
"src": "Prova antiga",
"prova": "CC 1º bim · Q10",
"q": "<p>Executados em sequência: <code>mkdir -p /pasta1/pasta2</code> ; <code>mkdir /pasta1/pasta2/pasta3</code> ; <code>cat &gt; /arquivo.txt</code>. O que acontece?</p>",
"o": [
"Cria /pasta1, /pasta2 e /pasta3 e depois imprime o conteúdo do arquivo.txt.",
"Dá erro no primeiro comando, pois /pasta1 não existe.",
"Cria /pasta1, /pasta2 e /pasta3 e depois grava no arquivo.txt o que o usuário digitar.",
"Cria /pasta1 e /pasta2, não cria /pasta3 e depois grava no arquivo o que for digitado.",
"Cria apenas /pasta3 e depois imprime o conteúdo do arquivo.txt."
],
"a": 2,
"e": "mkdir -p cria os intermediários; o 2º mkdir funciona porque o pai já existe. cat &gt; redireciona o teclado para o arquivo (fim com Ctrl+D)."
},
{
"id": "SX1-11",
"html": true,
"src": "Prova antiga",
"prova": "1º bim versão B · Q1",
"q": "<p>Sobre a relação entre UNIX, GNU e Linux, assinale a alternativa correta.</p>",
"o": [
"O UNIX foi criado pelo Projeto GNU no MIT.",
"O GNU (Stallman, 1983) fez as ferramentas de um sistema livre compatível com o UNIX; o Linux (Torvalds, 1991) é o kernel; juntos formam o GNU/Linux, um sistema Unix-like.",
"O Linux contém o código original do UNIX da Bell Labs.",
"O GNU é o kernel e o Linux é o conjunto de utilitários.",
"O Linux é uma versão do UNIX da AT&amp;T com o código liberado em 1991."
],
"a": 1,
"e": "UNIX: Thompson e Ritchie, Bell Labs, 1969, virou proprietário. GNU: ferramentas (gcc, bash), kernel Hurd não ficou pronto. Linux: só o kernel, GPL."
},
{
"id": "SX1-12",
"html": true,
"src": "Prova antiga",
"prova": "1º bim versão B · Q2",
"q": "<p>Qual é o programa que lê o comando digitado, interpreta e pede ao kernel para executá-lo?</p>",
"o": [
"O gerenciador de pacotes.",
"O terminal.",
"O shell (ex.: bash, zsh).",
"O prompt de comando.",
"O kernel."
],
"a": 2,
"e": "Terminal = janela/ambiente de texto; prompt = indicador de que o shell está pronto (aluno@uvv:~$); shell = interpretador."
},
{
"id": "SX1-13",
"html": true,
"src": "Prova antiga",
"prova": "1º bim versão B · Q3",
"q": "<p>Qual método de instalação usa um pacote já baixado e NÃO resolve as dependências sozinho?</p>",
"o": [
"<code>dnf install pacote</code>",
"<code>pacman -S pacote</code>",
"<code>dpkg -i pacote.deb</code> ou <code>rpm -i pacote.rpm</code> (gerenciador de baixo nível).",
"<code>snap install pacote</code>",
"<code>apt install pacote</code>"
],
"a": 2,
"e": "Alto nível (apt, dnf, pacman) baixa do repositório e resolve dependências. Snap/flatpak trazem as dependências junto. Também há a compilação: ./configure; make; make install."
},
{
"id": "SX1-14",
"html": true,
"src": "Prova antiga",
"prova": "1º bim versão B · Q4",
"q": "<p>Qual é o interpretador de comandos desenvolvido pelo Projeto GNU e usado como padrão na maioria das distribuições Linux?</p>",
"o": [
"PowerShell",
"csh",
"zsh",
"sh (Bourne shell)",
"bash (Bourne-Again SHell)"
],
"a": 4,
"e": "O bash foi escrito por Brian Fox para o GNU em 1989, sucessor livre do sh."
},
{
"id": "SX1-15",
"html": true,
"src": "Prova antiga",
"prova": "1º bim versão B · Q5",
"q": "<p>Quando o Linux inicializa e o usuário &quot;aluno&quot; faz login, em qual diretório ele se encontra?</p>",
"o": [
"/home/aluno",
"/",
"/home",
"/root",
"/usr/aluno"
],
"a": 0,
"e": "O login cai na home do usuário, representada por ~. /root é a home do superusuário."
},
{
"id": "SX1-16",
"html": true,
"src": "Prova antiga",
"prova": "1º bim versão B · Q6",
"q": "<p>Qual comando lista os arquivos de um diretório mostrando permissões, dono, tamanho e data de modificação?</p>",
"o": [
"<code>ls -l</code>",
"<code>pwd -l</code>",
"<code>cat -l</code>",
"<code>ls -a</code>",
"<code>dir -p</code>"
],
"a": 0,
"e": "ls -l = formato longo. ls -a mostra também os ocultos (começados por ponto)."
},
{
"id": "SX1-17",
"html": true,
"src": "Prova antiga",
"prova": "SI3N · Q1",
"q": "<p>O que é time sharing (tempo compartilhado)?</p>",
"o": [
"O SO divide o tempo da CPU em pequenas fatias (quantum) e alterna entre vários usuários/processos, dando a impressão de que cada um usa a máquina sozinho.",
"Vários usuários compartilham a mesma senha de acesso.",
"O SO executa um programa por vez, do início ao fim, sem interrupção.",
"Vários processadores dividem a mesma memória ao mesmo tempo.",
"O disco é dividido em partições para vários sistemas operacionais."
],
"a": 0,
"e": "Base da multitarefa e do multiusuário (CTSS, MIT, 1961). Execução sem interrupção é o lote (batch)."
},
{
"id": "SX1-18",
"html": true,
"src": "Prova antiga",
"prova": "SI3N · Q2",
"q": "<p>As três camadas que caracterizam um sistema operacional, como concebidas no UNIX, são:</p>",
"o": [
"processos, memória e arquivos.",
"kernel, shell e aplicativos/utilitários.",
"BIOS, kernel e GRUB.",
"hardware, firmware e drivers.",
"terminal, prompt e shell."
],
"a": 1,
"e": "Kernel: núcleo, fala com o hardware. Shell: interface usuário–kernel. Aplicativos: ls, cp, editores."
},
{
"id": "SX1-19",
"html": true,
"src": "Prova antiga",
"prova": "SI3N · Q3",
"q": "<p>Assinale a alternativa que NÃO é uma semelhança entre as distribuições GNU/Linux.</p>",
"o": [
"Todas usam as ferramentas GNU.",
"Todas usam o mesmo gerenciador e formato de pacotes.",
"Todas usam os mesmos comandos básicos (cd, ls, cp).",
"Todas usam o kernel Linux.",
"Todas seguem a mesma árvore de diretórios (FHS)."
],
"a": 1,
"e": "Pacotes são diferença: .deb/apt (Debian/Ubuntu) × .rpm/dnf (Red Hat/Fedora) × pacman (Arch). Outra diferença: ciclo fixo × rolling release."
},
{
"id": "SX1-20",
"html": true,
"src": "Prova antiga",
"prova": "SI3N · Q5",
"q": "<p>Usando o bash, logado como &quot;aluno&quot; numa máquina chamada &quot;uvv&quot;, o prompt aparecerá como:</p>",
"o": [
"aluno@uvv:~$",
"aluno:uvv/home$",
"uvv@aluno:~$",
"root@uvv:~#",
"aluno@uvv:/#"
],
"a": 0,
"e": "usuário@máquina:diretório e $ para usuário comum (# é o root). ~ = home."
},
{
"id": "SX1-21",
"html": true,
"src": "Prova antiga",
"prova": "SI3N · Q6",
"q": "<p>&quot;Este comando permite mudar de usuário no shell. Se o nome do usuário não for fornecido, assume-se que o objetivo é se tornar root.&quot; Trata-se do comando:</p>",
"o": [
"<code>passwd</code>",
"<code>chown</code>",
"<code>su</code>",
"<code>useradd</code>",
"<code>sudo</code>"
],
"a": 2,
"e": "su (substitute user) pede a senha do usuário de destino. O sudo pede a sua própria senha e executa um comando como root."
},
{
"id": "SX1-22",
"html": true,
"src": "Prova antiga",
"prova": "SI3N · Q7 (formato ENADE)",
"q": "<p>Num diretório existem apenas file1, file2, file3 e file04. Atribua V ou F:<br>( ) <code>ls -l file1 file2 file3 file04</code> e <code>ls -l file*</code> mostram o mesmo resultado.<br>( ) <code>ls -l file?</code> mostra os quatro arquivos.<br>( ) <code>ls -l file[2-3]</code> mostra apenas file2 e file3.<br>( ) <code>ls -l file0* file[1-3]</code> mostra os quatro arquivos.<br>( ) <code>ls ~</code> mostra os arquivos excluídos do diretório.<br>A sequência correta é:</p>",
"o": [
"V, V, F, F, V",
"F, V, V, F, F",
"V, F, V, V, F",
"V, V, V, F, F",
"F, F, F, V, V"
],
"a": 2,
"e": "* = zero ou mais caracteres; ? = exatamente um (file04 tem dois); [2-3] = um caractere de 2 a 3; ~ é a home, não lixeira."
},
{
"id": "SX1-23",
"html": true,
"src": "Prova antiga",
"prova": "SI3N · Q10",
"q": "<p>Sabendo que <code>-i</code> ignora maiúsculas/minúsculas e <code>-v</code> inverte a seleção, o comando <code>grep -v -i sh /etc/passwd</code> exibe:</p>",
"o": [
"as linhas que não contêm apenas &quot;sh&quot; minúsculo.",
"as linhas que contêm sh, SH, Sh ou sH.",
"a contagem das linhas que contêm sh.",
"a contagem das linhas que não contêm sh.",
"as linhas do /etc/passwd que não contêm sh, SH, Sh ou sH."
],
"a": 4,
"e": "Contagem seria -c. -i + -v = linhas que não casam, sem diferenciar maiúsculas."
}
]
},
{
"id": "x2",
"t": "Simulado de marcar X · 2º bimestre",
"sub": "Dispositivos, sistemas de arquivos, montagem, alocação, processos, memória, boot e permissões",
"q": [
{
"id": "SX2-1",
"html": true,
"src": "Prova antiga",
"prova": "CC4Mb · Q1 (formato ENADE)",
"q": "<p>Complete: I. Arquivos com dados do usuário, como textos, são arquivos ______. II. Os arquivos ______ modelam discos. III. Os arquivos ______ representam dispositivos de E/S como terminais e impressoras.</p>",
"o": [
"regulares / especiais de blocos / especiais de caracteres",
"especiais de blocos / especiais de caracteres / regulares",
"especiais de blocos / regulares / especiais de caracteres",
"regulares / especiais de caracteres / regulares",
"especiais de caracteres / especiais de blocos / regulares"
],
"a": 0,
"e": "Regular (-): dados. Bloco (b): discos e partições (/dev/sda1). Caractere (c): terminais, impressora, mouse (/dev/tty1)."
},
{
"id": "SX2-2",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q1 (formato ENADE)",
"q": "<p>Com base no funcionamento dos arquivos de dispositivos, assinale a alternativa correta.</p>",
"o": [
"Arquivos de caractere são usados para operações que exigem acesso aleatório.",
"Arquivos de caractere são usados para operações de E/S em terminais.",
"Arquivos de bloco são usados para operações que exigem acesso sequencial.",
"Arquivos de bloco são usados para dispositivos como o mouse.",
"Arquivos regulares ficam em /dev e representam impressoras."
],
"a": 1,
"e": "Bloco = acesso aleatório a blocos endereçáveis (discos). Caractere = fluxo sequencial (terminal, mouse, impressora)."
},
{
"id": "SX2-3",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q2",
"q": "<p>Por que não se deve retirar um pendrive sem antes desmontá-lo com <code>umount</code>?</p>",
"o": [
"Porque o umount muda o UUID do pendrive.",
"Porque o sistema guarda alterações no cache de escrita; o umount grava tudo no dispositivo antes de liberá-lo, evitando perda de dados e corrupção.",
"Porque o umount formata o pendrive para o próximo uso.",
"Porque o umount apaga o ponto de montagem /mnt.",
"Porque sem o umount o pendrive passa a ser um dispositivo de caractere."
],
"a": 1,
"e": "Montar = associar a partição a um diretório (ponto de montagem): mount /dev/sdb1 /mnt. Desmontar desfaz isso depois de esvaziar o cache."
},
{
"id": "SX2-4",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q2",
"q": "<p>Qual arquivo define as partições montadas automaticamente durante o boot (e pelo comando <code>mount -a</code>)?</p>",
"o": [
"/etc/sudoers",
"/boot/grub/grub.cfg",
"/etc/passwd",
"/dev/sda",
"/etc/fstab"
],
"a": 4,
"e": "fstab = file systems table. Campos: dispositivo (UUID=...), ponto de montagem, tipo, opções, dump, ordem do fsck."
},
{
"id": "SX2-5",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q2",
"q": "<p>Por que é preferível identificar uma partição pelo UUID em vez do nome /dev/sdb1?</p>",
"o": [
"Porque o UUID é o tamanho da partição em bytes.",
"Porque o UUID muda a cada boot, garantindo segurança.",
"Porque /dev/sdb1 só funciona no Windows.",
"Porque o UUID é um identificador estável de 128 bits gravado no sistema de arquivos, enquanto sda/sdb podem mudar conforme a ordem de detecção dos discos.",
"Porque o UUID é mais curto e mais fácil de digitar."
],
"a": 3,
"e": "Ver o UUID: lsblk -f ou blkid. Exemplo no fstab: UUID=7a1c-44f2 /home ext4 defaults 0 2."
},
{
"id": "SX2-6",
"html": true,
"src": "Prova antiga",
"prova": "CC4Mb · Q3",
"q": "<p>Assinale a alternativa que identifica o sistema de arquivos NÃO jornalado.</p>",
"o": [
"NTFS",
"Ext3",
"ReiserFS",
"Ext4",
"FAT"
],
"a": 4,
"e": "FAT (12/16/32) e Ext2 não têm journal. NTFS, Ext3, Ext4, ReiserFS e XFS são jornalados."
},
{
"id": "SX2-7",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q3",
"q": "<p>Assinale a alternativa que contém SOMENTE sistemas de arquivos jornalados.</p>",
"o": [
"FAT32 e Ext3",
"FAT16 e Ext2",
"Ext2 e NTFS",
"NTFS e Ext4",
"FAT12 e Ext4"
],
"a": 3,
"e": "O Ext3 acrescentou o journal ao Ext2; o Ext4 manteve. A família FAT não tem journal nem permissões."
},
{
"id": "SX2-8",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q4",
"q": "<p>Como um sistema de arquivos jornalado reduz os danos de um desligamento abrupto?</p>",
"o": [
"Faz uma cópia completa do disco a cada gravação.",
"Registra num log (jornal) a operação antes de aplicá-la; ao religar, lê só o jornal, refaz as operações completas e descarta as incompletas, sem varrer o disco inteiro.",
"Grava os arquivos duas vezes em partições diferentes.",
"Impede que o computador desligue enquanto há arquivos abertos.",
"Roda o fsck no disco inteiro a cada inicialização."
],
"a": 1,
"e": "Sem journal, a queda deixa área de controle (inode/FAT) e área de dados inconsistentes, e o fsck precisa varrer tudo (lento). O journal funciona como o log de transações de um banco."
},
{
"id": "SX2-9",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q4",
"q": "<p>Num sistema de arquivos SEM journal (FAT, Ext2), o que pode acontecer se a energia cair no meio da gravação de um arquivo?</p>",
"o": [
"O sistema refaz a operação lendo o jornal em segundos.",
"Nada, pois a gravação é sempre atômica.",
"A área de controle e a área de dados ficam inconsistentes, e é preciso rodar o fsck/chkdsk no disco inteiro.",
"O disco é convertido automaticamente para Ext4.",
"Apenas o cache da CPU é perdido."
],
"a": 2,
"e": "Exemplos de inconsistência: blocos gravados sem inode apontando para eles, ou inode apontando para blocos não gravados."
},
{
"id": "SX2-10",
"html": true,
"src": "Prova antiga",
"prova": "CC4Mb · Q5",
"q": "<p>Assinale a afirmação que NÃO é verdadeira sobre alocação de espaço em disco.</p>",
"o": [
"Na alocação encadeada, cada bloco tem um ponteiro para o bloco seguinte, independente da posição física.",
"Na alocação contígua, a criação e a eliminação de arquivos fragmentam os espaços livres.",
"Na alocação contígua, o arquivo é localizado pelo endereço do primeiro bloco e pela sua extensão em blocos.",
"A alocação indexada resolve o acesso direto mantendo os ponteiros de todos os blocos num bloco de índice.",
"A alocação encadeada permite acesso direto a qualquer bloco e não gasta espaço com ponteiros."
],
"a": 4,
"e": "A encadeada só permite acesso sequencial (percorre a cadeia) e gasta espaço com ponteiros em cada bloco."
},
{
"id": "SX2-11",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q5",
"q": "<p>Em qual método de alocação ocorre fragmentação dos ARQUIVOS e não dos espaços livres?</p>",
"o": [
"Alocação estática.",
"Alocação dinâmica.",
"Alocação encadeada.",
"Alocação contígua.",
"Alocação jornalada."
],
"a": 2,
"e": "Encadeada: blocos espalhados, sem fragmentação externa. Contígua: arquivo inteiro em sequência, mas os espaços livres fragmentam. Estática/dinâmica/jornalada não são métodos de alocação de arquivos."
},
{
"id": "SX2-12",
"html": true,
"src": "Prova prevista",
"prova": "Prova prevista · alocação",
"q": "<p>Qual método mantém os ponteiros de todos os blocos do arquivo numa única estrutura, permitindo acesso direto a qualquer bloco?</p>",
"o": [
"Alocação estática.",
"Alocação indexada.",
"Alocação contígua.",
"Alocação encadeada.",
"Alocação jornalada."
],
"a": 1,
"e": "Indexada = bloco de índice (no Ext, os ponteiros ficam no inode)."
},
{
"id": "SX2-13",
"html": true,
"src": "Prova antiga",
"prova": "CC4Mb · Q6",
"q": "<p>Qual registrador do processador armazena o endereço da próxima instrução a ser lida?</p>",
"o": [
"Registrador de Buffer de Memória (MBR).",
"Registrador de Instrução (RI).",
"Registrador de Endereço de Memória (MAR).",
"Acumulador (AC).",
"Contador de Programa (PC)."
],
"a": 4,
"e": "PC = próxima instrução (incrementado a cada busca). RI = instrução atual. MAR = endereço. MBR = dado. AC = resultado da ULA."
},
{
"id": "SX2-14",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q6",
"q": "<p>Qual elemento do processador armazena ONDE um dado será lido ou para onde será escrito?</p>",
"o": [
"Registrador de Endereço de Memória (MAR).",
"Acumulador (AC).",
"Registrador de Instrução (RI).",
"Registrador de Buffer de Memória (MBR).",
"Contador de Programa (PC)."
],
"a": 0,
"e": "Pegadinha: MAR = onde (endereço); MBR = o quê (o dado)."
},
{
"id": "SX2-15",
"html": true,
"src": "Prova prevista",
"prova": "Prova prevista · registradores",
"q": "<p>Qual registrador contém o DADO que acabou de ser lido da memória ou que será escrito nela?</p>",
"o": [
"Contador de Programa (PC).",
"Registrador de Buffer de Memória (MBR).",
"Registrador de Instrução (RI).",
"Registrador de Endereço de Memória (MAR).",
"Acumulador (AC)."
],
"a": 1,
"e": "MBR = conteúdo. O mesmo conjunto de 5 alternativas cai mudando só a pergunta."
},
{
"id": "SX2-16",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q7",
"q": "<p>Um processo em execução perde a CPU sem ter terminado porque acabou sua fatia de tempo. Qual transição ocorre?</p>",
"o": [
"Espera → Pronto (event completion).",
"Pronto → Execução (despacho).",
"Execução → Espera (event wait).",
"Execução → Pronto (preempção / fim do quantum).",
"Espera → Execução."
],
"a": 3,
"e": "Execução → Pronto também ocorre quando chega um processo de maior prioridade."
},
{
"id": "SX2-17",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q7",
"q": "<p>Um processo em execução pede a leitura de um arquivo no disco e não pode continuar até ela terminar. Qual transição ocorre?</p>",
"o": [
"Pronto → Execução.",
"Pronto → Espera.",
"Execução → Espera (bloqueado).",
"Espera → Pronto.",
"Execução → Pronto."
],
"a": 2,
"e": "Pedir E/S ou aguardar evento = event wait. Só quem está executando pode pedir E/S, por isso Pronto → Espera não existe."
},
{
"id": "SX2-18",
"html": true,
"src": "Prova antiga",
"prova": "Relatada · Estados de Processos",
"q": "<p>Assinale a transição de estado que NÃO existe no modelo pronto / execução / espera.</p>",
"o": [
"Espera → Execução.",
"Espera → Pronto.",
"Execução → Pronto.",
"Pronto → Execução.",
"Execução → Espera."
],
"a": 0,
"e": "Quando o evento termina, o processo vai para a fila de prontos; quem entrega a CPU é o escalonador, só a processos prontos."
},
{
"id": "SX2-19",
"html": true,
"src": "Prova antiga",
"prova": "Relatada · Estados de Processos",
"q": "<p>A transição de &quot;finalização da espera por evento&quot; (event completion) leva o processo:</p>",
"o": [
"da execução para a espera.",
"da espera para o estado pronto, entrando na fila de prontos.",
"da espera direto para a execução.",
"da espera para o estado terminado.",
"do pronto para a execução."
],
"a": 1,
"e": "As 4 transições: Pronto→Execução (despacho), Execução→Pronto (quantum/prioridade), Execução→Espera (E/S), Espera→Pronto (fim do evento, interrupção)."
},
{
"id": "SX2-20",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q8",
"q": "<p>Qual das informações abaixo NÃO faz parte do PCB (bloco de controle de processo)?</p>",
"o": [
"O estado do processo (pronto, execução, espera).",
"O contador de programa e os registradores.",
"A tabela de partições do disco.",
"O PID do processo.",
"Informações de memória e arquivos abertos."
],
"a": 2,
"e": "PCB = estrutura do kernel por processo: PID, estado, PC e registradores, prioridade, memória, arquivos abertos. É salvo e restaurado na troca de contexto."
},
{
"id": "SX2-21",
"html": true,
"src": "Prova antiga",
"prova": "CC4Mb · Q8",
"q": "<p>Sobre paginação e segmentação, assinale a alternativa correta.</p>",
"o": [
"Nenhuma das duas é técnica de memória virtual.",
"A paginação usa blocos de tamanho variável e gera fragmentação externa.",
"A paginação usa blocos de tamanho fixo e gera fragmentação interna; a segmentação usa blocos de tamanho variável e gera fragmentação externa.",
"A segmentação usa páginas de tamanho fixo, invisíveis ao programador.",
"As duas eliminam totalmente a fragmentação."
],
"a": 2,
"e": "Em comum: dividem o processo em partes não contíguas e a MMU traduz endereço lógico em físico por uma tabela. Segmentos são lógicos: código, dados, pilha."
},
{
"id": "SX2-22",
"html": true,
"src": "Prova antiga",
"prova": "Relatada · Gerenciamento de um SO",
"q": "<p>Assinale a alternativa que NÃO é uma das categorias de gerenciamento do sistema operacional.</p>",
"o": [
"Gerenciamento de memória.",
"Gerenciamento de arquivos.",
"Gerenciamento de compiladores.",
"Gerenciamento de dispositivos de E/S.",
"Gerenciamento de processos."
],
"a": 2,
"e": "As 5: processos, memória, arquivos, dispositivos de E/S e proteção/segurança."
},
{
"id": "SX2-23",
"html": true,
"src": "Prova antiga",
"prova": "CC4Mb · Q2",
"q": "<p>Sobre os padrões de particionamento MBR e GPT, assinale a alternativa correta.</p>",
"o": [
"O MBR permite 128 partições primárias.",
"O MBR usa endereços de 32 bits (até 2 TB) e no máximo 4 partições primárias; a GPT usa 64 bits e não tem esse limite.",
"A GPT é usada com o BIOS e o MBR com o UEFI.",
"A GPT é limitada a 2 TB e o MBR a 9,4 ZB.",
"MBR e GPT têm os mesmos limites; só muda o nome."
],
"a": 1,
"e": "MBR: BIOS, 32 bits, 4 primárias (ou 3 + 1 estendida). GPT: UEFI, 64 bits, ~9,4 ZB, normalmente 128 entradas, cópia da tabela no fim do disco."
},
{
"id": "SX2-24",
"html": true,
"src": "Prova prevista",
"prova": "Prova prevista · MBR",
"q": "<p>O MBR ocupa o primeiro setor do disco, de 512 bytes. Sua estrutura é:</p>",
"o": [
"446 bytes de código de boot, 64 bytes de tabela de partições (4 × 16) e 2 bytes de assinatura 55AA.",
"256 bytes de código e 256 bytes com 128 entradas GUID.",
"446 bytes de tabela, 64 de código e 2 de UUID.",
"512 bytes de tabela com 32 entradas.",
"510 bytes do kernel e 2 bytes de assinatura EFI."
],
"a": 0,
"e": "446 + 64 + 2 = 512. As 4 entradas de 16 bytes explicam o limite de 4 primárias."
},
{
"id": "SX2-25",
"html": true,
"src": "Prova prevista",
"prova": "Prova prevista · boot",
"q": "<p>Num computador com BIOS e disco MBR, a ordem do processo de boot é:</p>",
"o": [
"kernel → BIOS → GRUB → MBR → login.",
"GRUB → BIOS → kernel → MBR → systemd.",
"MBR → BIOS → systemd → kernel → GRUB.",
"BIOS (POST) → MBR → bootloader (GRUB) → kernel + initramfs → systemd.",
"BIOS → systemd → GRUB → MBR → kernel."
],
"a": 3,
"e": "O bootloader mostra o menu, carrega kernel e initramfs na RAM e passa o controle. No UEFI, o firmware executa um .efi da partição EFI."
},
{
"id": "SX2-26",
"html": true,
"src": "Prova antiga",
"prova": "CC4Mb · Q4",
"q": "<p>Foram criados <code>ln relatorio.txt copia.txt</code> e <code>ln -s relatorio.txt atalho.txt</code>. Depois, relatorio.txt foi apagado com rm. O que acontece?</p>",
"o": [
"Os dois links continuam funcionando normalmente.",
"Os dois links ficam quebrados.",
"O rm é bloqueado enquanto existirem links.",
"copia.txt (hard link) continua acessível; atalho.txt (soft link) fica quebrado.",
"copia.txt fica quebrado e atalho.txt continua funcionando."
],
"a": 3,
"e": "Hard link = outro nome para o mesmo inode (mesma partição, não vale para diretórios). Soft link = inode próprio que guarda o caminho do alvo."
},
{
"id": "SX2-27",
"html": true,
"src": "Prova antiga",
"prova": "CC4Mb · Q9",
"q": "<p>Um arquivo comum tem permissão total para o dono, leitura e execução para o grupo e só execução para os demais. Como aparece no <code>ls -l</code>?</p>",
"o": [
"---xr-xrwx",
"-rwx-wx--x",
"-rwxr-x--x",
"-x--rwxr-x",
"drwxr-x--x"
],
"a": 2,
"e": "Tipo - (arquivo comum) + dono rwx (7) + grupo r-x (5) + outros --x (1) = 751."
},
{
"id": "SX2-28",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q9",
"q": "<p>Um arquivo comum tem execução para o dono, escrita para o grupo e leitura para os demais. Como aparece no <code>ls -l</code>?</p>",
"o": [
"---x-w-r--",
"x--w--r---",
"-x--w--r--",
"----xwr---",
"--x-w-r--"
],
"a": 0,
"e": "Dentro de cada trio a ordem é sempre r, w, x: dono --x, grupo -w-, outros r--. São 10 caracteres (o 1º é o tipo). Octal 124."
},
{
"id": "SX2-29",
"html": true,
"src": "Prova prevista",
"prova": "Prova prevista · chmod",
"q": "<p>Após <code>chmod 754 backup.sh</code> (arquivo comum), o <code>ls -l</code> mostra:</p>",
"o": [
"-rw-r-xr--",
"-rwxrw-r--",
"drwxr-xr--",
"-rwxr-xr-x",
"-rwxr-xr--"
],
"a": 4,
"e": "r = 4, w = 2, x = 1. 7 = rwx, 5 = r-x, 4 = r--."
},
{
"id": "SX2-30",
"html": true,
"src": "Prova antiga",
"prova": "CC4Mb · Q10",
"q": "<p>O administrador define em qual arquivo quais usuários podem executar o sudo, em quais máquinas e quais comandos?</p>",
"o": [
"/bin/sudoers",
"/var/sudoers",
"/log/sudoers",
"/dev/sudoers",
"/etc/sudoers"
],
"a": 4,
"e": "Configurações ficam em /etc. Edita-se com visudo. Linha: %sudo ALL=(ALL:ALL) ALL (% = grupo)."
},
{
"id": "SX2-31",
"html": true,
"src": "Prova antiga",
"prova": "2º bim versão B · Q10",
"q": "<p>Onde é armazenado o UID do superusuário (root)?</p>",
"o": [
"/etc/passwd",
"/etc/shadow",
"/etc/admin",
"/etc/sudoers",
"/dev/superuser"
],
"a": 0,
"e": "Linha root:x:0:0:root:/root:/bin/bash. UID é o 3º campo; root = 0, usuários comuns a partir de 1000."
},
{
"id": "SX2-32",
"html": true,
"src": "Prova prevista",
"prova": "Prova prevista · senhas",
"q": "<p>Em qual arquivo ficam os hashes das senhas dos usuários?</p>",
"o": [
"/etc/shadow",
"/etc/passwd",
"/etc/sudoers",
"/etc/group",
"/etc/fstab"
],
"a": 0,
"e": "No /etc/passwd o 2º campo é só um x. Formato no shadow: $id$salt$hash ($6$ = SHA-512)."
},
{
"id": "SX2-33",
"html": true,
"src": "Prova antiga",
"prova": "Relatada · sudo",
"q": "<p>Assinale a alternativa que descreve corretamente o sudo.</p>",
"o": [
"É o mesmo que o su: pede a senha do usuário de destino.",
"Executa qualquer comando como root sem pedir senha.",
"Pede a senha do root e abre um shell de root permanente.",
"Pede a senha do próprio usuário, confere no /etc/sudoers se ele (ou seu grupo) pode usar o comando e executa o comando como root.",
"Muda o UID do usuário para 0 no /etc/passwd."
],
"a": 3,
"e": "sudo = sua senha; su = senha do destino. O sudo fica em /usr/bin/sudo, com o bit setuid (-rwsr-xr-x)."
}
]
}
];
window.SO_RESUMO_DIRETO = "<p><b>FORMATO DA PROVA: 10 questões, 10 pontos. 6 objetivas (0,5 cada) + 4 discursivas (três de 2 pts e uma de 1 pt).</b></p><h3>1. ESTADOS DE PROCESSOS (caiu em TODAS as provas, vale até 2 pts)</h3><ul><li>Estados: novo → pronto ⇄ execução → terminado; execução → espera → pronto.</li><li>As 4 mudanças:</li><li>Pronto → Execução: o escalonador escolhe o processo e dá a CPU (despacho).</li><li>Execução → Pronto: acabou o quantum (interrupção do relógio) ou chegou processo de maior prioridade (preempção).</li><li>Execução → Espera: o processo pede E/S (ex.: ler o disco) ou espera um evento (event wait).</li><li>Espera → Pronto: o evento termina (interrupção da E/S) e ele volta para a FILA DE PRONTOS (event completion).</li><li>NÃO existe Espera → Execução (quem dá a CPU é o escalonador, só para quem está pronto). NÃO existe Pronto → Espera (só quem executa pede E/S).</li></ul><h3>2. PCB (bloco de controle de processo)</h3><ul><li>Estrutura do kernel com as informações de cada processo. Na troca de contexto o SO salva o estado da CPU no PCB de quem sai e carrega o PCB de quem entra.</li><li>Contém: PID, estado, contador de programa (PC) e registradores, prioridade/escalonamento, informações de memória (tabela de páginas/segmentos), arquivos abertos e dispositivos.</li></ul><h3>3. REGISTRADORES (objetiva, muda só a pergunta)</h3><ul><li>PC = endereço da PRÓXIMA instrução (incrementado a cada busca).</li><li>RI = instrução ATUAL.</li><li>MAR = ONDE ler/escrever (endereço).</li><li>MBR = O QUÊ (o dado lido/escrito).</li><li>AC = acumulador, resultado da ULA.</li></ul><h3>4. GERENCIAMENTOS DO SO (liste 4 dos 5)</h3><ul><li>Processos (criar, encerrar, escalonar a CPU) · Memória (alocar, proteger, memória virtual) · Arquivos (sistema de arquivos, diretórios, permissões) · Dispositivos de E/S (drivers, interrupções) · Proteção/segurança (usuários, permissões).</li></ul><h3>5. MEMÓRIA VIRTUAL</h3><ul><li>Em comum: dividem o processo em partes não contíguas; a MMU traduz endereço lógico → físico por uma tabela.</li><li>Paginação: tamanho FIXO (páginas/molduras) → fragmentação INTERNA (sobra na última página). Invisível ao programador.</li><li>Segmentação: tamanho VARIÁVEL (código, dados, pilha) → fragmentação EXTERNA (buracos entre segmentos).</li></ul><h3>6. ARQUIVOS DE DISPOSITIVOS (sempre a Q1, formato ENADE)</h3><ul><li>Regular (-): dados do usuário (textos).</li><li>Bloco (b): discos e partições (/dev/sda, /dev/sda1, pendrive). Acesso ALEATÓRIO a blocos endereçáveis.</li><li>Caractere (c): terminais (/dev/tty1), impressora, mouse, teclado. Fluxo SEQUENCIAL de caracteres.</li><li>Outros: d = diretório, l = link simbólico.</li></ul><h3>7. TIPOS DE SISTEMAS DE ARQUIVOS</h3><ul><li>NÃO jornalados: FAT12, FAT16, FAT32, Ext2.</li><li>Jornalados: NTFS, Ext3 (pôs journal no Ext2), Ext4, ReiserFS, XFS.</li></ul><h3>8. JOURNALING (discursiva de 2 pts)</h3><ul><li>Sem journal: gravar um arquivo exige vários passos; se a energia cai no meio, a área de controle (inode/FAT) e a área de dados ficam inconsistentes → precisa do fsck varrendo o disco inteiro (lento).</li><li>Com journal: antes de alterar, o sistema REGISTRA a operação num log (jornal), como o log de transações de um banco; depois aplica e marca como concluída.</li><li>Na volta: lê SÓ o jornal, REFAZ as operações completas e DESCARTA as incompletas → consistente em segundos, sem fsck no disco todo. Pode perder a última alteração, mas não corrompe a estrutura.</li></ul><h3>9. ALOCAÇÃO DE ARQUIVOS</h3><ul><li>Contígua: blocos em sequência; localizada por 1º bloco + tamanho; fragmenta os ESPAÇOS LIVRES (externa).</li><li>Encadeada: cada bloco aponta para o próximo; fragmenta o ARQUIVO (não o espaço); só acesso SEQUENCIAL; gasta espaço com ponteiros.</li><li>Indexada: ponteiros de todos os blocos num BLOCO DE ÍNDICE (inode); dá ACESSO DIRETO.</li><li>&quot;Estática&quot;, &quot;dinâmica&quot; e &quot;jornalada&quot; NÃO são métodos de alocação (pegadinha).</li></ul><h3>10. MONTAGEM / FSTAB / UUID (discursiva de 2 pts)</h3><ul><li>Montar = associar a partição (ex.: /dev/sdb1) a um diretório existente, o ponto de montagem: mount /dev/sdb1 /mnt.</li><li>Desmontar: umount /mnt. Não tirar o pendrive antes: os dados ficam no cache de escrita; o umount grava tudo antes de liberar (evita perda/corrupção).</li><li>Boot: /etc/fstab lista o que montar automaticamente (mount -a monta tudo). Linha: UUID=7a1c-44f2 /home ext4 defaults 0 2 (dispositivo, ponto, tipo, opções, dump, ordem do fsck).</li><li>UUID: identificador estável de 128 bits do sistema de arquivos; sda/sdb podem trocar conforme a ordem de detecção. Ver com lsblk -f ou blkid.</li></ul><h3>11. PARTICIONAMENTO MBR × GPT</h3><ul><li>MBR (com BIOS): 32 bits → máx. 2 TB; máx. 4 primárias (ou 3 + 1 estendida). Setor de 512 bytes = 446 código de boot + 64 tabela (4 × 16) + 2 assinatura 55AA.</li><li>GPT (com UEFI): 64 bits → ~9,4 ZB; normalmente 128 partições; GUID por partição; cópia da tabela no fim do disco; bootloader é um .efi na partição EFI (FAT32, /boot/efi).</li></ul><h3>12. BOOT</h3><ul><li>BIOS (ROM) faz o POST e lê o CMOS → lê o MBR → bootloader (GRUB) mostra o menu e carrega kernel + initramfs na RAM → kernel monta a raiz → systemd (PID 1) sobe os serviços e o login.</li></ul><h3>13. HARD LINK × SOFT LINK</h3><ul><li>Hard link (ln a b): outro NOME para o MESMO inode; só na mesma partição; não vale para diretório; apagar o original NÃO afeta (o arquivo continua).</li><li>Soft link (ln -s a b): inode próprio que guarda o CAMINHO (atalho); aparece com l e seta no ls -l; pode apontar para diretório e outra partição; apagado o original, fica QUEBRADO.</li></ul><h3>14. PERMISSÕES (ls -l)</h3><ul><li>10 caracteres: tipo + dono + grupo + outros. Ordem em cada trio: r w x. r = 4, w = 2, x = 1.</li><li>Ex.: dono total, grupo leitura e execução, outros execução → -rwxr-x--x (751).</li><li>Ex.: dono execução, grupo escrita, outros leitura → ---x-w-r-- (124).</li><li>chmod 754 → -rwxr-xr--. chmod 640 → -rw-r-----.</li></ul><h3>15. USUÁRIOS, SENHAS, SUDO</h3><ul><li>/etc/passwd: um usuário por linha (login:x:UID:GID:info:home:shell). UID do root = 0. Usuário comum começa em 1000.</li><li>/etc/shadow: hash das senhas ($id$salt$hash; $6$ = SHA-512).</li><li>/etc/group: grupos. /etc/sudoers: quem pode usar sudo (editar com visudo).</li><li>Linha do sudoers: %sudo ALL=(ALL:ALL) ALL → % = grupo; em qualquer máquina; como qualquer usuário:grupo; qualquer comando.</li><li>sudo: pede a SUA senha → confere o /etc/sudoers → executa como root. su: pede a senha do usuário de destino.</li><li>Executável: /usr/bin/sudo (bit setuid: -rwsr-xr-x).</li></ul>";
