"""Gera os 2 simulados de múltipla escolha de Sistemas Operacionais (1º e 2º bimestre) em PDF.
Cada questão: (base na prova real, enunciado, alternativa correta, [4 erradas], comentário do gabarito).
Uso: python simulados.py  -> grava os PDFs em ~/Downloads
"""
import html, random, re, os
from pathlib import Path
from playwright.sync_api import sync_playwright

def fmt(s):
    s = html.escape(s)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    return s.replace('\n', '<br>')

S1 = [
('CC 1º bim · Q1',
 'Duas organizações sem fins lucrativos tiveram papel importante no desenvolvimento dos sistemas operacionais livres. Assinale a alternativa que as apresenta.',
 'FSF (Free Software Foundation) e Linux Foundation.',
 ['Red Hat e Canonical.', 'Microsoft e Apple.', 'AT&T e Bell Labs.', 'IBM e Oracle.'],
 'A FSF (Stallman, 1985) financia o GNU e defende a GPL; a Linux Foundation coordena o kernel e emprega Linus Torvalds. Red Hat e Canonical são empresas.'),
('CC 1º bim · Q2',
 'Nos sistemas UNIX, qual conceito designa os processos que rodam em segundo plano, e qual projeto o adotou como símbolo?',
 'Daemon; adotado pelo BSD (mascote Beastie).',
 ['Kernel; adotado pelo Linux (mascote Tux).', 'Shell; adotado pelo Projeto GNU.', 'Thread; adotado pelo Debian.', 'Job; adotado pela Red Hat.'],
 'Daemon é o processo em background sem terminal (sshd, crond). O BSD tem o diabinho Beastie como mascote.'),
('CC 1º bim · Q3',
 'Sobre as distribuições da família Red Hat e seus modelos de negócio, assinale a alternativa correta.',
 'O RHEL tem código livre, mas a Red Hat vende assinaturas de suporte, atualizações e certificação; o Fedora é comunitário e gratuito e serve de laboratório para o RHEL.',
 ['O RHEL é gratuito e sem suporte, enquanto o Fedora é a versão paga da Red Hat.',
  'RHEL e Fedora são sistemas proprietários, com código fechado.',
  'O Fedora é derivado do Debian e usa pacotes .deb.',
  'O modelo de negócio da Red Hat é vender licenças do kernel Linux.'],
 'Modelo: software livre, venda de serviço (suporte, atualizações, certificação). Fedora = laboratório comunitário.'),
('CC 1º bim · Q4',
 'Sobre os editores de texto usados no terminal, assinale a alternativa correta.',
 'O vi/vim é modal (modo de comando e de inserção), o nano mostra os atalhos no rodapé e o emacs é extensível e usa atalhos com Ctrl e Alt.',
 ['O nano é modal e salva com `:wq`.',
  'O vi só existe no Windows.',
  'O emacs é o único editor que não roda no terminal.',
  'O cat é um editor modal com atalhos no rodapé.'],
 'vi/vim: modal (i insere, :wq salva e sai). nano: simples, Ctrl+O salva, Ctrl+X sai. emacs: GNU, extensível, C-x C-s salva.'),
('CC 1º bim · Q5',
 'O usuário aluno executa no terminal, em sequência: `cd ; cd / ; cd - ; cd .. ; pwd`. O que o `pwd` exibe no final?',
 '/home',
 ['/home/aluno', '/', '~', '/root'],
 'cd → /home/aluno; cd / → raiz; cd - → volta para /home/aluno (e imprime); cd .. → /home; pwd → /home.'),
('CC 1º bim · Q6',
 'Qual comando exibe os diretórios em que o shell procura os programas executáveis?',
 '`echo $PATH`',
 ['`pwd $PATH`', '`cat PATH`', '`ls $HOME`', '`echo PATH`'],
 'echo mostra o valor de variáveis; $PATH tem os diretórios separados por dois-pontos. Sem o $ ele imprime a palavra PATH.'),
('CC 1º bim · Q7 (formato ENADE)',
 'Atribua V ou F sobre o comando cd:\n( ) `cd -` muda para o diretório pai.\n( ) `cd` sozinho muda para o diretório pessoal do usuário.\n( ) `cd .` muda para o diretório invisível ".".\n( ) `cd /` muda para o diretório atual.\n( ) `cd ~` muda para o diretório pessoal do usuário.\nA sequência correta, de cima para baixo, é:',
 'F, V, F, F, V',
 ['V, V, V, F, F', 'V, F, V, V, F', 'V, V, F, F, V', 'F, F, F, V, V'],
 'cd - volta ao diretório anterior (o pai é cd ..); cd e cd ~ vão para a home; . é o próprio diretório atual; / é a raiz.'),
('CC 1º bim · Q8',
 'Associe: 1-/etc  2-/var  3-/tmp  4-/opt\n( ) logs, spools e caches que mudam durante o uso\n( ) arquivos de configuração do sistema\n( ) aplicativos de terceiros, fora da distribuição\n( ) arquivos temporários, limpos na inicialização\nA sequência correta é:',
 '2 – 1 – 4 – 3',
 ['1 – 2 – 4 – 3', '2 – 1 – 3 – 4', '4 – 1 – 2 – 3', '3 – 2 – 4 – 1'],
 '/var = variáveis (logs); /etc = configuração; /opt = terceiros; /tmp = temporários. Lembre também: /bin comandos essenciais, /sbin administração, /home usuários, /mnt montagem temporária.'),
('CC 1º bim · Q9',
 'Considere: `~$ find /home/usuario/ -name \'*obj\' -type d -exec mv -v {} ./dir_dest/ \\;`\nO comando procura e:',
 'move todos os diretórios terminados em "obj" para ~/dir_dest.',
 ['move todos os arquivos terminados em "obj" para /dir_dest.',
  'move todos os diretórios terminados em "obj" para /dir_dest.',
  'move diretórios e arquivos terminados em "obj" da raiz do sistema.',
  'exibe os arquivos terminados em "obj" sem movê-los.'],
 '-type d = diretórios; ./dir_dest é relativo ao diretório atual, que o prompt ~$ mostra ser a home: ~/dir_dest.'),
('CC 1º bim · Q10',
 'Executados em sequência: `mkdir -p /pasta1/pasta2` ; `mkdir /pasta1/pasta2/pasta3` ; `cat > /arquivo.txt`. O que acontece?',
 'Cria /pasta1, /pasta2 e /pasta3 e depois grava no arquivo.txt o que o usuário digitar.',
 ['Cria /pasta1 e /pasta2, não cria /pasta3 e depois grava no arquivo o que for digitado.',
  'Cria /pasta1, /pasta2 e /pasta3 e depois imprime o conteúdo do arquivo.txt.',
  'Cria apenas /pasta3 e depois imprime o conteúdo do arquivo.txt.',
  'Dá erro no primeiro comando, pois /pasta1 não existe.'],
 'mkdir -p cria os intermediários; o 2º mkdir funciona porque o pai já existe. cat > redireciona o teclado para o arquivo (fim com Ctrl+D).'),
('1º bim versão B · Q1',
 'Sobre a relação entre UNIX, GNU e Linux, assinale a alternativa correta.',
 'O GNU (Stallman, 1983) fez as ferramentas de um sistema livre compatível com o UNIX; o Linux (Torvalds, 1991) é o kernel; juntos formam o GNU/Linux, um sistema Unix-like.',
 ['O Linux é uma versão do UNIX da AT&T com o código liberado em 1991.',
  'O GNU é o kernel e o Linux é o conjunto de utilitários.',
  'O UNIX foi criado pelo Projeto GNU no MIT.',
  'O Linux contém o código original do UNIX da Bell Labs.'],
 'UNIX: Thompson e Ritchie, Bell Labs, 1969, virou proprietário. GNU: ferramentas (gcc, bash), kernel Hurd não ficou pronto. Linux: só o kernel, GPL.'),
('1º bim versão B · Q2',
 'Qual é o programa que lê o comando digitado, interpreta e pede ao kernel para executá-lo?',
 'O shell (ex.: bash, zsh).',
 ['O terminal.', 'O prompt de comando.', 'O kernel.', 'O gerenciador de pacotes.'],
 'Terminal = janela/ambiente de texto; prompt = indicador de que o shell está pronto (aluno@uvv:~$); shell = interpretador.'),
('1º bim versão B · Q3',
 'Qual método de instalação usa um pacote já baixado e NÃO resolve as dependências sozinho?',
 '`dpkg -i pacote.deb` ou `rpm -i pacote.rpm` (gerenciador de baixo nível).',
 ['`apt install pacote`', '`dnf install pacote`', '`snap install pacote`', '`pacman -S pacote`'],
 'Alto nível (apt, dnf, pacman) baixa do repositório e resolve dependências. Snap/flatpak trazem as dependências junto. Também há a compilação: ./configure; make; make install.'),
('1º bim versão B · Q4',
 'Qual é o interpretador de comandos desenvolvido pelo Projeto GNU e usado como padrão na maioria das distribuições Linux?',
 'bash (Bourne-Again SHell)',
 ['zsh', 'sh (Bourne shell)', 'csh', 'PowerShell'],
 'O bash foi escrito por Brian Fox para o GNU em 1989, sucessor livre do sh.'),
('1º bim versão B · Q5',
 'Quando o Linux inicializa e o usuário "aluno" faz login, em qual diretório ele se encontra?',
 '/home/aluno',
 ['/', '/root', '/home', '/usr/aluno'],
 'O login cai na home do usuário, representada por ~. /root é a home do superusuário.'),
('1º bim versão B · Q6',
 'Qual comando lista os arquivos de um diretório mostrando permissões, dono, tamanho e data de modificação?',
 '`ls -l`',
 ['`ls -a`', '`pwd -l`', '`cat -l`', '`dir -p`'],
 'ls -l = formato longo. ls -a mostra também os ocultos (começados por ponto).'),
('SI3N · Q1',
 'O que é time sharing (tempo compartilhado)?',
 'O SO divide o tempo da CPU em pequenas fatias (quantum) e alterna entre vários usuários/processos, dando a impressão de que cada um usa a máquina sozinho.',
 ['O SO executa um programa por vez, do início ao fim, sem interrupção.',
  'Vários processadores dividem a mesma memória ao mesmo tempo.',
  'O disco é dividido em partições para vários sistemas operacionais.',
  'Vários usuários compartilham a mesma senha de acesso.'],
 'Base da multitarefa e do multiusuário (CTSS, MIT, 1961). Execução sem interrupção é o lote (batch).'),
('SI3N · Q2',
 'As três camadas que caracterizam um sistema operacional, como concebidas no UNIX, são:',
 'kernel, shell e aplicativos/utilitários.',
 ['BIOS, kernel e GRUB.', 'hardware, firmware e drivers.', 'terminal, prompt e shell.', 'processos, memória e arquivos.'],
 'Kernel: núcleo, fala com o hardware. Shell: interface usuário–kernel. Aplicativos: ls, cp, editores.'),
('SI3N · Q3',
 'Assinale a alternativa que NÃO é uma semelhança entre as distribuições GNU/Linux.',
 'Todas usam o mesmo gerenciador e formato de pacotes.',
 ['Todas usam o kernel Linux.', 'Todas usam as ferramentas GNU.', 'Todas usam os mesmos comandos básicos (cd, ls, cp).', 'Todas seguem a mesma árvore de diretórios (FHS).'],
 'Pacotes são diferença: .deb/apt (Debian/Ubuntu) × .rpm/dnf (Red Hat/Fedora) × pacman (Arch). Outra diferença: ciclo fixo × rolling release.'),
('SI3N · Q5',
 'Usando o bash, logado como "aluno" numa máquina chamada "uvv", o prompt aparecerá como:',
 'aluno@uvv:~$',
 ['uvv@aluno:~$', 'aluno@uvv:/#', 'root@uvv:~#', 'aluno:uvv/home$'],
 'usuário@máquina:diretório e $ para usuário comum (# é o root). ~ = home.'),
('SI3N · Q6',
 '"Este comando permite mudar de usuário no shell. Se o nome do usuário não for fornecido, assume-se que o objetivo é se tornar root." Trata-se do comando:',
 '`su`',
 ['`sudo`', '`chown`', '`passwd`', '`useradd`'],
 'su (substitute user) pede a senha do usuário de destino. O sudo pede a sua própria senha e executa um comando como root.'),
('SI3N · Q7 (formato ENADE)',
 'Num diretório existem apenas file1, file2, file3 e file04. Atribua V ou F:\n( ) `ls -l file1 file2 file3 file04` e `ls -l file*` mostram o mesmo resultado.\n( ) `ls -l file?` mostra os quatro arquivos.\n( ) `ls -l file[2-3]` mostra apenas file2 e file3.\n( ) `ls -l file0* file[1-3]` mostra os quatro arquivos.\n( ) `ls ~` mostra os arquivos excluídos do diretório.\nA sequência correta é:',
 'V, F, V, V, F',
 ['V, V, V, F, F', 'V, V, F, F, V', 'F, V, V, F, F', 'F, F, F, V, V'],
 '* = zero ou mais caracteres; ? = exatamente um (file04 tem dois); [2-3] = um caractere de 2 a 3; ~ é a home, não lixeira.'),
('SI3N · Q10',
 'Sabendo que `-i` ignora maiúsculas/minúsculas e `-v` inverte a seleção, o comando `grep -v -i sh /etc/passwd` exibe:',
 'as linhas do /etc/passwd que não contêm sh, SH, Sh ou sH.',
 ['as linhas que contêm sh, SH, Sh ou sH.', 'as linhas que não contêm apenas "sh" minúsculo.', 'a contagem das linhas que contêm sh.', 'a contagem das linhas que não contêm sh.'],
 'Contagem seria -c. -i + -v = linhas que não casam, sem diferenciar maiúsculas.'),
]

S2 = [
('CC4Mb · Q1 (formato ENADE)',
 'Complete: I. Arquivos com dados do usuário, como textos, são arquivos ______. II. Os arquivos ______ modelam discos. III. Os arquivos ______ representam dispositivos de E/S como terminais e impressoras.',
 'regulares / especiais de blocos / especiais de caracteres',
 ['especiais de blocos / regulares / especiais de caracteres', 'regulares / especiais de caracteres / regulares',
  'especiais de caracteres / especiais de blocos / regulares', 'especiais de blocos / especiais de caracteres / regulares'],
 'Regular (-): dados. Bloco (b): discos e partições (/dev/sda1). Caractere (c): terminais, impressora, mouse (/dev/tty1).'),
('2º bim versão B · Q1 (formato ENADE)',
 'Com base no funcionamento dos arquivos de dispositivos, assinale a alternativa correta.',
 'Arquivos de caractere são usados para operações de E/S em terminais.',
 ['Arquivos de bloco são usados para operações que exigem acesso sequencial.', 'Arquivos de bloco são usados para dispositivos como o mouse.',
  'Arquivos de caractere são usados para operações que exigem acesso aleatório.', 'Arquivos regulares ficam em /dev e representam impressoras.'],
 'Bloco = acesso aleatório a blocos endereçáveis (discos). Caractere = fluxo sequencial (terminal, mouse, impressora).'),
('2º bim versão B · Q2',
 'Por que não se deve retirar um pendrive sem antes desmontá-lo com `umount`?',
 'Porque o sistema guarda alterações no cache de escrita; o umount grava tudo no dispositivo antes de liberá-lo, evitando perda de dados e corrupção.',
 ['Porque o umount formata o pendrive para o próximo uso.', 'Porque o umount apaga o ponto de montagem /mnt.',
  'Porque sem o umount o pendrive passa a ser um dispositivo de caractere.', 'Porque o umount muda o UUID do pendrive.'],
 'Montar = associar a partição a um diretório (ponto de montagem): mount /dev/sdb1 /mnt. Desmontar desfaz isso depois de esvaziar o cache.'),
('2º bim versão B · Q2',
 'Qual arquivo define as partições montadas automaticamente durante o boot (e pelo comando `mount -a`)?',
 '/etc/fstab',
 ['/etc/passwd', '/boot/grub/grub.cfg', '/etc/sudoers', '/dev/sda'],
 'fstab = file systems table. Campos: dispositivo (UUID=...), ponto de montagem, tipo, opções, dump, ordem do fsck.'),
('2º bim versão B · Q2',
 'Por que é preferível identificar uma partição pelo UUID em vez do nome /dev/sdb1?',
 'Porque o UUID é um identificador estável de 128 bits gravado no sistema de arquivos, enquanto sda/sdb podem mudar conforme a ordem de detecção dos discos.',
 ['Porque o UUID é mais curto e mais fácil de digitar.', 'Porque /dev/sdb1 só funciona no Windows.',
  'Porque o UUID muda a cada boot, garantindo segurança.', 'Porque o UUID é o tamanho da partição em bytes.'],
 'Ver o UUID: lsblk -f ou blkid. Exemplo no fstab: UUID=7a1c-44f2 /home ext4 defaults 0 2.'),
('CC4Mb · Q3',
 'Assinale a alternativa que identifica o sistema de arquivos NÃO jornalado.',
 'FAT',
 ['NTFS', 'Ext3', 'Ext4', 'ReiserFS'],
 'FAT (12/16/32) e Ext2 não têm journal. NTFS, Ext3, Ext4, ReiserFS e XFS são jornalados.'),
('2º bim versão B · Q3',
 'Assinale a alternativa que contém SOMENTE sistemas de arquivos jornalados.',
 'NTFS e Ext4',
 ['FAT16 e Ext2', 'FAT32 e Ext3', 'Ext2 e NTFS', 'FAT12 e Ext4'],
 'O Ext3 acrescentou o journal ao Ext2; o Ext4 manteve. A família FAT não tem journal nem permissões.'),
('2º bim versão B · Q4',
 'Como um sistema de arquivos jornalado reduz os danos de um desligamento abrupto?',
 'Registra num log (jornal) a operação antes de aplicá-la; ao religar, lê só o jornal, refaz as operações completas e descarta as incompletas, sem varrer o disco inteiro.',
 ['Faz uma cópia completa do disco a cada gravação.', 'Grava os arquivos duas vezes em partições diferentes.',
  'Roda o fsck no disco inteiro a cada inicialização.', 'Impede que o computador desligue enquanto há arquivos abertos.'],
 'Sem journal, a queda deixa área de controle (inode/FAT) e área de dados inconsistentes, e o fsck precisa varrer tudo (lento). O journal funciona como o log de transações de um banco.'),
('2º bim versão B · Q4',
 'Num sistema de arquivos SEM journal (FAT, Ext2), o que pode acontecer se a energia cair no meio da gravação de um arquivo?',
 'A área de controle e a área de dados ficam inconsistentes, e é preciso rodar o fsck/chkdsk no disco inteiro.',
 ['Nada, pois a gravação é sempre atômica.', 'O sistema refaz a operação lendo o jornal em segundos.',
  'O disco é convertido automaticamente para Ext4.', 'Apenas o cache da CPU é perdido.'],
 'Exemplos de inconsistência: blocos gravados sem inode apontando para eles, ou inode apontando para blocos não gravados.'),
('CC4Mb · Q5',
 'Assinale a afirmação que NÃO é verdadeira sobre alocação de espaço em disco.',
 'A alocação encadeada permite acesso direto a qualquer bloco e não gasta espaço com ponteiros.',
 ['Na alocação encadeada, cada bloco tem um ponteiro para o bloco seguinte, independente da posição física.',
  'Na alocação contígua, a criação e a eliminação de arquivos fragmentam os espaços livres.',
  'A alocação indexada resolve o acesso direto mantendo os ponteiros de todos os blocos num bloco de índice.',
  'Na alocação contígua, o arquivo é localizado pelo endereço do primeiro bloco e pela sua extensão em blocos.'],
 'A encadeada só permite acesso sequencial (percorre a cadeia) e gasta espaço com ponteiros em cada bloco.'),
('2º bim versão B · Q5',
 'Em qual método de alocação ocorre fragmentação dos ARQUIVOS e não dos espaços livres?',
 'Alocação encadeada.',
 ['Alocação contígua.', 'Alocação estática.', 'Alocação dinâmica.', 'Alocação jornalada.'],
 'Encadeada: blocos espalhados, sem fragmentação externa. Contígua: arquivo inteiro em sequência, mas os espaços livres fragmentam. Estática/dinâmica/jornalada não são métodos de alocação de arquivos.'),
('Prova prevista · alocação',
 'Qual método mantém os ponteiros de todos os blocos do arquivo numa única estrutura, permitindo acesso direto a qualquer bloco?',
 'Alocação indexada.',
 ['Alocação contígua.', 'Alocação encadeada.', 'Alocação estática.', 'Alocação jornalada.'],
 'Indexada = bloco de índice (no Ext, os ponteiros ficam no inode).'),
('CC4Mb · Q6',
 'Qual registrador do processador armazena o endereço da próxima instrução a ser lida?',
 'Contador de Programa (PC).',
 ['Registrador de Instrução (RI).', 'Registrador de Endereço de Memória (MAR).', 'Registrador de Buffer de Memória (MBR).', 'Acumulador (AC).'],
 'PC = próxima instrução (incrementado a cada busca). RI = instrução atual. MAR = endereço. MBR = dado. AC = resultado da ULA.'),
('2º bim versão B · Q6',
 'Qual elemento do processador armazena ONDE um dado será lido ou para onde será escrito?',
 'Registrador de Endereço de Memória (MAR).',
 ['Registrador de Instrução (RI).', 'Contador de Programa (PC).', 'Registrador de Buffer de Memória (MBR).', 'Acumulador (AC).'],
 'Pegadinha: MAR = onde (endereço); MBR = o quê (o dado).'),
('Prova prevista · registradores',
 'Qual registrador contém o DADO que acabou de ser lido da memória ou que será escrito nela?',
 'Registrador de Buffer de Memória (MBR).',
 ['Registrador de Endereço de Memória (MAR).', 'Contador de Programa (PC).', 'Registrador de Instrução (RI).', 'Acumulador (AC).'],
 'MBR = conteúdo. O mesmo conjunto de 5 alternativas cai mudando só a pergunta.'),
('2º bim versão B · Q7',
 'Um processo em execução perde a CPU sem ter terminado porque acabou sua fatia de tempo. Qual transição ocorre?',
 'Execução → Pronto (preempção / fim do quantum).',
 ['Execução → Espera (event wait).', 'Espera → Pronto (event completion).', 'Pronto → Execução (despacho).', 'Espera → Execução.'],
 'Execução → Pronto também ocorre quando chega um processo de maior prioridade.'),
('2º bim versão B · Q7',
 'Um processo em execução pede a leitura de um arquivo no disco e não pode continuar até ela terminar. Qual transição ocorre?',
 'Execução → Espera (bloqueado).',
 ['Execução → Pronto.', 'Pronto → Espera.', 'Espera → Pronto.', 'Pronto → Execução.'],
 'Pedir E/S ou aguardar evento = event wait. Só quem está executando pode pedir E/S, por isso Pronto → Espera não existe.'),
('Relatada · Estados de Processos',
 'Assinale a transição de estado que NÃO existe no modelo pronto / execução / espera.',
 'Espera → Execução.',
 ['Pronto → Execução.', 'Execução → Pronto.', 'Execução → Espera.', 'Espera → Pronto.'],
 'Quando o evento termina, o processo vai para a fila de prontos; quem entrega a CPU é o escalonador, só a processos prontos.'),
('Relatada · Estados de Processos',
 'A transição de "finalização da espera por evento" (event completion) leva o processo:',
 'da espera para o estado pronto, entrando na fila de prontos.',
 ['da espera direto para a execução.', 'da execução para a espera.', 'do pronto para a execução.', 'da espera para o estado terminado.'],
 'As 4 transições: Pronto→Execução (despacho), Execução→Pronto (quantum/prioridade), Execução→Espera (E/S), Espera→Pronto (fim do evento, interrupção).'),
('2º bim versão B · Q8',
 'Qual das informações abaixo NÃO faz parte do PCB (bloco de controle de processo)?',
 'A tabela de partições do disco.',
 ['O PID do processo.', 'O estado do processo (pronto, execução, espera).', 'O contador de programa e os registradores.', 'Informações de memória e arquivos abertos.'],
 'PCB = estrutura do kernel por processo: PID, estado, PC e registradores, prioridade, memória, arquivos abertos. É salvo e restaurado na troca de contexto.'),
('CC4Mb · Q8',
 'Sobre paginação e segmentação, assinale a alternativa correta.',
 'A paginação usa blocos de tamanho fixo e gera fragmentação interna; a segmentação usa blocos de tamanho variável e gera fragmentação externa.',
 ['A paginação usa blocos de tamanho variável e gera fragmentação externa.', 'As duas eliminam totalmente a fragmentação.',
  'A segmentação usa páginas de tamanho fixo, invisíveis ao programador.', 'Nenhuma das duas é técnica de memória virtual.'],
 'Em comum: dividem o processo em partes não contíguas e a MMU traduz endereço lógico em físico por uma tabela. Segmentos são lógicos: código, dados, pilha.'),
('Relatada · Gerenciamento de um SO',
 'Assinale a alternativa que NÃO é uma das categorias de gerenciamento do sistema operacional.',
 'Gerenciamento de compiladores.',
 ['Gerenciamento de processos.', 'Gerenciamento de memória.', 'Gerenciamento de arquivos.', 'Gerenciamento de dispositivos de E/S.'],
 'As 5: processos, memória, arquivos, dispositivos de E/S e proteção/segurança.'),
('CC4Mb · Q2',
 'Sobre os padrões de particionamento MBR e GPT, assinale a alternativa correta.',
 'O MBR usa endereços de 32 bits (até 2 TB) e no máximo 4 partições primárias; a GPT usa 64 bits e não tem esse limite.',
 ['A GPT é limitada a 2 TB e o MBR a 9,4 ZB.', 'O MBR permite 128 partições primárias.',
  'A GPT é usada com o BIOS e o MBR com o UEFI.', 'MBR e GPT têm os mesmos limites; só muda o nome.'],
 'MBR: BIOS, 32 bits, 4 primárias (ou 3 + 1 estendida). GPT: UEFI, 64 bits, ~9,4 ZB, normalmente 128 entradas, cópia da tabela no fim do disco.'),
('Prova prevista · MBR',
 'O MBR ocupa o primeiro setor do disco, de 512 bytes. Sua estrutura é:',
 '446 bytes de código de boot, 64 bytes de tabela de partições (4 × 16) e 2 bytes de assinatura 55AA.',
 ['512 bytes de tabela com 32 entradas.', '256 bytes de código e 256 bytes com 128 entradas GUID.',
  '446 bytes de tabela, 64 de código e 2 de UUID.', '510 bytes do kernel e 2 bytes de assinatura EFI.'],
 '446 + 64 + 2 = 512. As 4 entradas de 16 bytes explicam o limite de 4 primárias.'),
('Prova prevista · boot',
 'Num computador com BIOS e disco MBR, a ordem do processo de boot é:',
 'BIOS (POST) → MBR → bootloader (GRUB) → kernel + initramfs → systemd.',
 ['GRUB → BIOS → kernel → MBR → systemd.', 'kernel → BIOS → GRUB → MBR → login.',
  'MBR → BIOS → systemd → kernel → GRUB.', 'BIOS → systemd → GRUB → MBR → kernel.'],
 'O bootloader mostra o menu, carrega kernel e initramfs na RAM e passa o controle. No UEFI, o firmware executa um .efi da partição EFI.'),
('CC4Mb · Q4',
 'Foram criados `ln relatorio.txt copia.txt` e `ln -s relatorio.txt atalho.txt`. Depois, relatorio.txt foi apagado com rm. O que acontece?',
 'copia.txt (hard link) continua acessível; atalho.txt (soft link) fica quebrado.',
 ['Os dois links continuam funcionando normalmente.', 'Os dois links ficam quebrados.',
  'copia.txt fica quebrado e atalho.txt continua funcionando.', 'O rm é bloqueado enquanto existirem links.'],
 'Hard link = outro nome para o mesmo inode (mesma partição, não vale para diretórios). Soft link = inode próprio que guarda o caminho do alvo.'),
('CC4Mb · Q9',
 'Um arquivo comum tem permissão total para o dono, leitura e execução para o grupo e só execução para os demais. Como aparece no `ls -l`?',
 '-rwxr-x--x',
 ['-rwx-wx--x', '---xr-xrwx', '-x--rwxr-x', 'drwxr-x--x'],
 'Tipo - (arquivo comum) + dono rwx (7) + grupo r-x (5) + outros --x (1) = 751.'),
('2º bim versão B · Q9',
 'Um arquivo comum tem execução para o dono, escrita para o grupo e leitura para os demais. Como aparece no `ls -l`?',
 '---x-w-r--',
 ['----xwr---', '-x--w--r--', '--x-w-r--', 'x--w--r---'],
 'Dentro de cada trio a ordem é sempre r, w, x: dono --x, grupo -w-, outros r--. São 10 caracteres (o 1º é o tipo). Octal 124.'),
('Prova prevista · chmod',
 'Após `chmod 754 backup.sh` (arquivo comum), o `ls -l` mostra:',
 '-rwxr-xr--',
 ['-rwxr-xr-x', '-rw-r-xr--', '-rwxrw-r--', 'drwxr-xr--'],
 'r = 4, w = 2, x = 1. 7 = rwx, 5 = r-x, 4 = r--.'),
('CC4Mb · Q10',
 'O administrador define em qual arquivo quais usuários podem executar o sudo, em quais máquinas e quais comandos?',
 '/etc/sudoers',
 ['/var/sudoers', '/bin/sudoers', '/dev/sudoers', '/log/sudoers'],
 'Configurações ficam em /etc. Edita-se com visudo. Linha: %sudo ALL=(ALL:ALL) ALL (% = grupo).'),
('2º bim versão B · Q10',
 'Onde é armazenado o UID do superusuário (root)?',
 '/etc/passwd',
 ['/etc/sudoers', '/etc/shadow', '/dev/superuser', '/etc/admin'],
 'Linha root:x:0:0:root:/root:/bin/bash. UID é o 3º campo; root = 0, usuários comuns a partir de 1000.'),
('Prova prevista · senhas',
 'Em qual arquivo ficam os hashes das senhas dos usuários?',
 '/etc/shadow',
 ['/etc/passwd', '/etc/sudoers', '/etc/group', '/etc/fstab'],
 'No /etc/passwd o 2º campo é só um x. Formato no shadow: $id$salt$hash ($6$ = SHA-512).'),
('Relatada · sudo',
 'Assinale a alternativa que descreve corretamente o sudo.',
 'Pede a senha do próprio usuário, confere no /etc/sudoers se ele (ou seu grupo) pode usar o comando e executa o comando como root.',
 ['Pede a senha do root e abre um shell de root permanente.', 'Muda o UID do usuário para 0 no /etc/passwd.',
  'Executa qualquer comando como root sem pedir senha.', 'É o mesmo que o su: pede a senha do usuário de destino.'],
 'sudo = sua senha; su = senha do destino. O sudo fica em /usr/bin/sudo, com o bit setuid (-rwsr-xr-x).'),
]

CSS = """
@page { size: A4; margin: 18mm 18mm 16mm 18mm; }
body { font-family: Arial, Helvetica, sans-serif; font-size: 10.5pt; color: #000; line-height: 1.35; }
.cab { border: 1px solid #000; padding: 8px 10px; margin-bottom: 10px; }
.cab h1 { font-size: 13pt; margin: 0 0 4px; }
.cab p { margin: 2px 0; }
.linha { display: flex; gap: 20px; margin-top: 6px; }
.linha span { flex: 1; border-bottom: 1px solid #000; height: 14px; }
.q { break-inside: avoid; margin: 0 0 11px; }
.q .t { font-weight: bold; }
.q .base { font-weight: normal; font-size: 8.5pt; color: #444; }
.q .e { margin: 3px 0 4px; }
.alt { margin: 1px 0 1px 8px; }
.alt b { display: inline-block; width: 38px; }
code { font-family: Consolas, 'Courier New', monospace; font-size: 9.5pt; }
h2 { font-size: 12pt; border-bottom: 1px solid #000; padding-bottom: 3px; break-before: page; }
table { border-collapse: collapse; width: 100%; font-size: 9.5pt; }
td, th { border: 1px solid #000; padding: 3px 5px; vertical-align: top; text-align: left; }
th { background: #eee; }
.grade td { text-align: center; width: 10%; }
"""

def build(titulo, sub, questoes, seed):
    rnd = random.Random(seed)
    letras = 'ABCDE'
    # distribui as corretas de forma equilibrada
    pos = [i % 5 for i in range(len(questoes))]
    rnd.shuffle(pos)
    corpo, gab = [], []
    for n, ((base, enun, ok, erradas, com), p) in enumerate(zip(questoes, pos), 1):
        alts = erradas[:]
        rnd.shuffle(alts)
        alts.insert(p, ok)
        corpo.append(
            f'<div class="q"><div class="t">Questão {n} <span class="base">· base: {fmt(base)}</span></div>'
            f'<div class="e">{fmt(enun)}</div>'
            + ''.join(f'<div class="alt"><b>( ) {letras[i]})</b>{fmt(a)}</div>' for i, a in enumerate(alts))
            + '</div>')
        gab.append((n, letras[p], com))
    grade = '<table class="grade"><tr>' + ''.join(
        f'<td><b>{n}</b> – {l}</td>' + ('</tr><tr>' if n % 10 == 0 and n != len(gab) else '') for n, l, _ in gab) + '</tr></table>'
    coment = '<table><tr><th style="width:8%">Nº</th><th style="width:8%">Resp.</th><th>Por quê</th></tr>' + ''.join(
        f'<tr><td>{n}</td><td><b>{l}</b></td><td>{fmt(c)}</td></tr>' for n, l, c in gab) + '</table>'
    return f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<div class="cab"><h1>{titulo}</h1><p>{sub}</p>
<p>Sistemas Operacionais · UVV · Prof. Jean-Rémi Bourguet · {len(questoes)} questões objetivas · marque um X em uma alternativa por questão.</p>
<p>As questões foram montadas a partir das provas reais (objetivas e discursivas transformadas em múltipla escolha). Gabarito comentado no final.</p>
<div class="linha">Nome:<span></span>Acertos: ____ / {len(questoes)}</div></div>
{''.join(corpo)}
<h2>Gabarito</h2>{grade}<p></p>{coment}
</body></html>"""

def arrange(questoes, seed):
    """Mesma ordem de alternativas do PDF: devolve [(base, enun, alts, idx_correta, com)]."""
    rnd = random.Random(seed)
    pos = [i % 5 for i in range(len(questoes))]
    rnd.shuffle(pos)
    res = []
    for (base, enun, ok, erradas, com), p in zip(questoes, pos):
        alts = erradas[:]
        rnd.shuffle(alts)
        alts.insert(p, ok)
        res.append((base, enun, alts, p, com))
    return res

def resumo_html():
    txt = (Path.home() / 'Downloads' / 'Resumo SO - 2o bimestre (direto).txt').read_text(encoding='utf-8')
    out, lst = [], []
    def flush():
        if lst: out.append('<ul>' + ''.join(f'<li>{fmt(x)}</li>' for x in lst) + '</ul>'); lst.clear()
    for ln in txt.splitlines()[2:]:
        s = ln.strip()
        if not s: flush(); continue
        if re.match(r'^\d+\. ', s): flush(); out.append(f'<h3>{fmt(s)}</h3>')
        elif s.startswith('FORMATO'): out.append(f'<p><b>{fmt(s)}</b></p>')
        else: lst.append(s.lstrip('- '))
    flush()
    return ''.join(out)

def emit_js(path):
    import json
    sims = []
    for sid, t, sub, qs, seed in [('x1', 'Simulado de marcar X · 1º bimestre', 'História, UNIX/GNU/Linux, distribuições, shell e comandos', S1, 11),
                                  ('x2', 'Simulado de marcar X · 2º bimestre', 'Dispositivos, sistemas de arquivos, montagem, alocação, processos, memória, boot e permissões', S2, 22)]:
        items = []
        for n, (base, enun, alts, a, com) in enumerate(arrange(qs, seed), 1):
            items.append({'id': f'SX{sid[1]}-{n}', 'html': True,
                          'src': 'Prova prevista' if base.startswith('Prova prevista') else 'Prova antiga',
                          'prova': base, 'q': f'<p>{fmt(enun)}</p>', 'o': [fmt(x) for x in alts], 'a': a, 'e': fmt(com)})
        sims.append({'id': sid, 't': t, 'sub': sub, 'q': items})
    js = ('/* SIMULADOS DE MARCAR X — gerado por Documents/engrequisitos/simulados-so/simulados.py (não editar à mão).\n'
          '   Questões objetivas montadas a partir das provas reais (as discursivas viraram múltipla escolha). */\n'
          'window.SO_SIMX = ' + json.dumps(sims, ensure_ascii=False, indent=0) + ';\n'
          'window.SO_RESUMO_DIRETO = ' + json.dumps(resumo_html(), ensure_ascii=False) + ';\n')
    Path(path).write_text(js, encoding='utf-8')
    print('ok', path)

def main():
    emit_js(Path(__file__).resolve().parent.parent / 'sistemas-operacionais' / 'simulados-x.js')
    out = Path.home() / 'Downloads'
    docs = [
        ('Simulado 1 - SO - 1o bimestre.pdf', build('Simulado 1 — 1º bimestre', 'História, UNIX/GNU/Linux, distribuições, shell e comandos no terminal', S1, 11)),
        ('Simulado 2 - SO - 2o bimestre.pdf', build('Simulado 2 — 2º bimestre', 'Dispositivos, sistemas de arquivos, montagem, alocação, processos, memória, boot, usuários e permissões', S2, 22)),
    ]
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        for nome, h in docs:
            pg.set_content(h, wait_until='load')
            pg.pdf(path=str(out / nome), format='A4', print_background=True,
                   display_header_footer=True, header_template='<span></span>',
                   footer_template='<div style="font-size:8px;width:100%;text-align:center;font-family:Arial">página <span class="pageNumber"></span> de <span class="totalPages"></span></div>',
                   margin={'top': '16mm', 'bottom': '16mm', 'left': '18mm', 'right': '18mm'})
            print('ok', out / nome)
        b.close()

if __name__ == '__main__':
    main()
