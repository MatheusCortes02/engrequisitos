/* PROVAS PREVISTAS — Sistemas Operacionais (2º bimestre)
   UVV · Prof. Jean-Rémi Bourguet · prova de quarta, 02/12/2026
   Montadas a partir das provas reais (CC4Mb 29/11/22, 2º bim versão B, questões relatadas)
   e do conteúdo das aulas (Compacta: aulas 7, 8 e 9; processos e memória das aulas anteriores).
   Campos por questão: n, titulo, pts, tipo ('objetiva' | 'discursiva'), q (enunciado HTML),
   o (5 alternativas, só objetivas), a (índice da correta), r (resposta-modelo / justificativa), k (critérios). */
window.SO_PROVAS_PREVISTAS = {

analise: `
<h3>Análise de recorrência — provas do 2º bimestre</h3>
<p>Base: prova <b>CC4Mb 29/11/22</b> (10 questões × 1 pt), prova <b>2º bim versão B</b> (6 objetivas de 0,5 + discursivas de 2 e 1 pt) e questões <b>relatadas por alunos</b>. Padrão estável: <b>10 questões, 10 pontos</b>, título temático + pontuação à direita, <b>6 objetivas (5 alternativas A–E) e 4 discursivas</b>. Na versão mais recente as objetivas valem 0,5 (3 pts no total) e as discursivas concentram 7 pts (três de 2 pts e uma de 1 pt).</p>
<table>
<thead><tr><th>Tema</th><th>Vezes que caiu</th><th>Formato</th><th>Pontos típicos</th></tr></thead>
<tbody>
<tr><td><b>Estados de processos / mudanças de estado</b></td><td>3 (CC4Mb Q7, versão B Q7, relatada)</td><td>Discursiva</td><td>1 – 2</td></tr>
<tr><td>Arquivos de dispositivos (bloco × caractere) — "formato ENADE"</td><td>2 (sempre a Q1)</td><td>Objetiva (lacunas em sequência / assinale a correta)</td><td>0,5 – 1</td></tr>
<tr><td>Tipos de sistemas de arquivos (jornalado × não jornalado)</td><td>2</td><td>Objetiva</td><td>0,5 – 1</td></tr>
<tr><td>Alocação de arquivos (contígua, encadeada, indexada)</td><td>2</td><td>Objetiva ("assinale a NÃO verdadeira" / "fragmentação de arquivos e não de espaços")</td><td>0,5 – 1</td></tr>
<tr><td>Registradores da CPU (PC, MAR, MBR, RI, AC)</td><td>2 (PC e MAR)</td><td>Objetiva (mesmas 5 alternativas, muda a pergunta)</td><td>0,5 – 1</td></tr>
<tr><td>Permissões no <code>ls -l</code></td><td>2</td><td>Objetiva (montar a string a partir da descrição)</td><td>0,5 – 1</td></tr>
<tr><td>sudo / sudoers / passwd / superusuário</td><td>2 (/etc/sudoers, UID em /etc/passwd)</td><td>Objetiva (caminhos de arquivo)</td><td>0,5 – 1</td></tr>
<tr><td><b>Sistemas de arquivos jornalados (explicar o journal)</b></td><td>1</td><td>Discursiva</td><td>2</td></tr>
<tr><td><b>Montagem / desmontagem / fstab / UUID</b></td><td>1</td><td>Discursiva</td><td>2</td></tr>
<tr><td><b>Gerenciamentos do SO (processos, memória, arquivos, E/S, proteção)</b></td><td>1 (relatada)</td><td>Discursiva</td><td>2</td></tr>
<tr><td>PCB (bloco de controle de processo)</td><td>1</td><td>Discursiva</td><td>1</td></tr>
<tr><td>Particionamento MBR × GPT</td><td>1</td><td>Discursiva</td><td>1</td></tr>
<tr><td>Soft link × hard link</td><td>1</td><td>Discursiva</td><td>1</td></tr>
<tr><td>Memória virtual (paginação × segmentação)</td><td>1</td><td>Discursiva</td><td>1</td></tr>
<tr><td>Boot / bootloader (BIOS, UEFI, GRUB)</td><td>0 nas provas antigas, mas é a aula 8 inteira</td><td>Provável discursiva ou objetiva nova</td><td>0,5 – 1,5</td></tr>
</tbody>
</table>
<h4>Onde concentrar a revisão</h4>
<ol>
<li><b>Estados de processos é a questão mais certa da prova</b> (caiu em todas): saiba as <b>4 transições</b> com nome e causa — Pronto→Execução (despacho), Execução→Pronto (fim do quantum/preempção), Execução→Espera (event wait, pediu E/S), Espera→Pronto (event completion) — e que não existe Espera→Execução direto. Vale até 2 pts.</li>
<li><b>Os 2 pts de sistemas de arquivos</b>: treine escrever o texto do <b>journaling</b> (sincronização crítica, inconsistência controle × dados, log antes de alterar, replay, sem fsck no disco inteiro) e o da <b>montagem</b> (mount/umount, ponto de montagem, cache de escrita, /etc/fstab, mount -a, UUID de 128 bits estável × sda/sdb que mudam).</li>
<li><b>Objetivas "garantidas" de 0,5</b>: dispositivo de <b>bloco</b> = discos/partições (acesso aleatório), de <b>caractere</b> = terminais, impressoras, mouse; <b>PC</b> = próxima instrução, <b>MAR</b> = endereço onde ler/escrever, <b>MBR</b> = o dado, <b>RI</b> = instrução atual; FAT/Ext2 sem journal × NTFS/Ext3/Ext4 jornalados; encadeada fragmenta o <i>arquivo</i>, contígua fragmenta o <i>espaço livre</i>, indexada dá acesso direto.</li>
<li><b>Permissões e arquivos de /etc</b>: converter descrição → string do <code>ls -l</code> (1º caractere <code>-</code>, depois dono/grupo/outros, rwx = 4-2-1); /etc/passwd (UID, root = 0), /etc/shadow (hashes), /etc/sudoers (quem usa sudo, editado com visudo), /etc/group, /etc/fstab.</li>
<li><b>Rotativos de 1 pt</b> (um ou dois aparecem por prova): PCB (PID, estado, PC, registradores, prioridade, memória, arquivos abertos), gerenciamentos do SO (liste 4 dos 5), MBR × GPT (2 TB/32 bits × 9,4 ZB/64 bits, 4 primárias, 446+64+2), hard × soft link (mesmo inode × caminho), paginação × segmentação, e boot (BIOS/POST → MBR → GRUB → kernel + initramfs → systemd).</li>
</ol>`,

provas: [

/* =====================================================================
   PROVA PREVISTA A — espelha a versão B mais recente (0,5 / 2 / 1)
   ===================================================================== */
{ id: 'A', titulo: 'Prova prevista A', questoes: [

{ n: 1, titulo: 'Arquivos de dispositivos (formato ENADE)', pts: 0.5, tipo: 'objetiva',
  q: `<p>Nos sistemas Unix e Linux, o diretório <code>/dev</code> reúne arquivos especiais que representam o hardware, permitindo que os programas o acessem como se fossem arquivos comuns. Ao executar <code>ls -l /dev</code>, o primeiro caractere de cada linha identifica o tipo do arquivo. <b>Com base no funcionamento dos arquivos de dispositivos, assinale a alternativa correta.</b></p>`,
  o: [
    'O arquivo /dev/sda1 aparece com a letra c, pois uma partição é lida caractere a caractere.',
    'O arquivo /dev/tty1 é um arquivo especial de bloco, pois o terminal armazena blocos endereçáveis.',
    'Arquivos especiais de bloco modelam discos e partições, permitindo acesso aleatório a blocos endereçáveis.',
    'Arquivos especiais de caractere são usados para modelar pendrives e SSDs.',
    'Arquivos regulares ficam em /dev e representam impressoras e terminais.'
  ],
  a: 2,
  r: `<p><b>C.</b> Arquivos especiais de <b>bloco</b> (<code>b</code> no <code>ls -l</code>) modelam discos e partições (<code>/dev/sda</code>, <code>/dev/sda1</code>, pendrives, SSDs): os dados ficam em blocos endereçáveis, com acesso aleatório e uso de buffer. Arquivos especiais de <b>caractere</b> (<code>c</code>) representam dispositivos de E/S que trabalham com um fluxo de caracteres, sem endereçamento: terminais (<code>/dev/tty1</code>), impressoras, mouse, rede. Arquivos regulares (<code>-</code>) guardam dados do usuário e não ficam em /dev.</p>`,
  k: ['Marca a alternativa C'] },

{ n: 2, titulo: 'Montagem de partições', pts: 2, tipo: 'discursiva',
  q: `<p>Um usuário conecta um pendrive que o Linux reconhece como <code>/dev/sdb1</code>. <b>Explique o que é montar e desmontar um sistema de arquivos, indicando os comandos usados, por que não se deve retirar o pendrive sem desmontá-lo, como tornar uma partição montada automaticamente no boot e por que é preferível identificá-la pelo UUID em vez do nome <code>/dev/sdb1</code>.</b></p>`,
  r: `<p><b>Montar</b> é associar o sistema de arquivos de uma partição (um arquivo de dispositivo de bloco, como <code>/dev/sdb1</code>) a um diretório já existente da árvore única do Linux, o <b>ponto de montagem</b>. Depois disso o conteúdo do pendrive aparece dentro desse diretório: <code>mount /dev/sdb1 /mnt</code> (com <code>-r</code> monta só leitura; <code>-w</code>, leitura e escrita, é o padrão).</p>
<p><b>Desmontar</b> (<code>umount /mnt</code> ou <code>umount /dev/sdb1</code>) desfaz a associação. Não se deve arrancar o pendrive porque o sistema guarda as alterações por um tempo no <b>cache de escrita</b> para ganhar desempenho; o <code>umount</code> grava tudo no dispositivo antes de liberá-lo. Retirar antes pode causar perda de dados e corrupção do sistema de arquivos.</p>
<p><b>Montagem no boot:</b> o arquivo <b><code>/etc/fstab</code></b> (file systems table) lista quais partições montar, onde, com qual sistema de arquivos e quais opções, ex.: <code>UUID=103B-E5B5 /mnt/dados vfat defaults 0 2</code>. Na inicialização elas são montadas automaticamente; <code>mount -a</code> monta tudo o que está no fstab. Assim /, /home, /boot/efi e o swap ficam disponíveis sem intervenção.</p>
<p><b>Identificador estável:</b> os nomes <code>sda</code>, <code>sdb</code>... dependem da ordem em que os discos são detectados e podem trocar (outro pendrive, outro disco plugado). O <b>UUID</b> é um identificador universal de <b>128 bits</b> que pertence ao sistema de arquivos e não muda; montar por ele (<code>mount UUID="103B-E5B5" /mnt</code>, ou no fstab) garante que a partição certa vá para o lugar certo. <code>lsblk -f</code> ou <code>blkid</code> mostram o UUID. (GUID é o equivalente usado sobretudo pela Microsoft.)</p>`,
  k: ['Define montagem: associar a partição (dispositivo de bloco) a um diretório/ponto de montagem (0,5)', 'Comandos mount e umount e risco de retirar sem desmontar: cache de escrita, perda/corrupção (0,5)', 'Montagem automática no boot pelo /etc/fstab (mount -a) (0,5)', 'UUID: identificador estável de 128 bits, enquanto sdX pode mudar com a ordem de detecção (0,5)'] },

{ n: 3, titulo: 'Tipos de sistemas de arquivos', pts: 0.5, tipo: 'objetiva',
  q: `<p>Assinale a alternativa que contém <b>somente</b> sistemas de arquivos jornalados.</p>`,
  o: ['FAT16 e Ext2', 'FAT32 e Ext3', 'Ext2 e ReiserFS', 'FAT12 e NTFS', 'NTFS e Ext4'],
  a: 4,
  r: `<p><b>E.</b> O NTFS (Windows NT em diante) e o Ext4 (assim como o Ext3, que acrescentou o journal ao Ext2) são jornalados. A família FAT (FAT12, FAT16, FAT32) não tem journal nem permissões, e o Ext2 também não tem journal: após uma queda precisam de varredura completa (fsck/chkdsk).</p>`,
  k: ['Marca a alternativa E'] },

{ n: 4, titulo: 'Sistemas de arquivos jornalados', pts: 2, tipo: 'discursiva',
  q: `<p>Durante a gravação de um arquivo grande, ocorre uma queda de energia. <b>Descreva o que pode acontecer com um sistema de arquivos sem journal (como FAT ou Ext2) e explique como um sistema de arquivos jornalado (como Ext3, Ext4 ou NTFS) recupera a consistência após o religamento.</b></p>`,
  r: `<p><b>Sem journal.</b> Gravar um arquivo exige vários passos em ordem (a <b>sincronização crítica</b>): liberar/atualizar a indexação antiga, escrever o conteúdo na <b>área de dados</b> e registrar nome, tamanho e localização na <b>área de controle</b> (inode, tabela FAT, diretório). Se a energia cai no meio, as duas áreas ficam <b>inconsistentes</b>: blocos gravados sem nenhum inode apontando para eles (dados órfãos, espaço perdido) ou inode/entrada apontando para blocos que não foram gravados (arquivo corrompido). Para descobrir o estrago, o sistema precisa rodar o <b>fsck</b> (ou chkdsk), que varre o disco inteiro: lento (minutos ou horas em discos grandes) e nem sempre recupera os dados.</p>
<p><b>Com journal.</b> O sistema mantém um <b>jornal (log)</b>, como o log de transações de um banco de dados: antes de alterar as estruturas, ele <b>registra no jornal a operação que vai fazer</b>; em seguida aplica as mudanças no disco e marca a operação como concluída (commit). O jornal é uma área de tamanho fixo usada como buffer circular.</p>
<p><b>Na recuperação</b>, o sistema não varre o disco: lê apenas o jornal. As operações registradas por completo são <b>refeitas (replay)</b> e as incompletas são <b>descartadas</b>, voltando a um estado consistente em segundos. Pode-se perder a última alteração em andamento, mas a estrutura do sistema de arquivos não fica corrompida. Modos: journal de metadados (mais comum e rápido, ex.: ordered do Ext4) ou de dados e metadados (mais seguro e mais lento).</p>`,
  k: ['Explica a inconsistência entre área de controle e área de dados numa queda (sincronização crítica) (0,5)', 'Cita a necessidade do fsck/varredura completa sem journal (0,5)', 'Explica o jornal: registrar a operação antes de aplicá-la, como log de transações (0,5)', 'Explica a recuperação: lê só o jornal, refaz as completas e descarta as incompletas, rapidamente (0,5)'] },

{ n: 5, titulo: 'Alocação de arquivos', pts: 0.5, tipo: 'objetiva',
  q: `<p>O sistema de arquivos precisa decidir em quais blocos do disco cada arquivo será gravado. <b>Escolha a opção que descreve o método que mantém os ponteiros de todos os blocos do arquivo em uma única estrutura, permitindo acesso direto a qualquer bloco.</b></p>`,
  o: ['Alocação Contígua.', 'Alocação Encadeada.', 'Alocação Indexada.', 'Alocação Estática.', 'Alocação Jornalada.'],
  a: 2,
  r: `<p><b>C (indexada).</b> A alocação indexada guarda os endereços de todos os blocos do arquivo num <b>bloco de índice</b> (no Ext, os ponteiros do inode), resolvendo o problema da encadeada, que só permite acesso sequencial. A contígua grava o arquivo em blocos seguidos (localizado pelo primeiro bloco + tamanho) e sofre fragmentação externa. "Estática" e "jornalada" não são métodos de alocação de arquivos.</p>`,
  k: ['Marca a alternativa C'] },

{ n: 6, titulo: 'Processos', pts: 0.5, tipo: 'objetiva',
  q: `<p>Durante o ciclo de busca e execução, a CPU troca informações com a memória principal por meio de registradores. <b>Assinale a alternativa que apresenta o registrador que contém o dado que acabou de ser lido da memória ou que será escrito nela.</b></p>`,
  o: ['Registrador de Instrução (RI).', 'Contador de Programa (PC).', 'Registrador de Endereço de Memória (MAR).', 'Registrador de Buffer de Memória (MBR).', 'Acumulador (AC).'],
  a: 3,
  r: `<p><b>D (MBR – Memory Buffer Register).</b> O MBR guarda o <b>conteúdo</b> (o dado) lido ou a ser escrito. O MAR guarda o <b>endereço</b> da posição de memória ("onde"), o PC guarda o endereço da próxima instrução, o RI a instrução atual e o AC o resultado temporário da ULA. Pegadinha: MAR = onde, MBR = o quê.</p>`,
  k: ['Marca a alternativa D'] },

{ n: 7, titulo: 'Mudanças de Estados de Processos', pts: 2, tipo: 'discursiva',
  q: `<p>Em um sistema multitarefa com uma única CPU, um processo de edição de texto é criado, executa por um tempo, pede a leitura de um arquivo no disco e, mais tarde, volta a ser executado. <b>Descreva os estados pelos quais esse processo passa e explique as 4 mudanças de estado possíveis entre pronto, execução e espera, indicando o motivo de cada uma.</b></p>`,
  r: `<p>Ao ser criado (estado <b>novo</b>), o processo é admitido na <b>fila de prontos</b>. Daí em diante ele circula entre três estados: <b>pronto</b> (tem tudo para rodar, só espera a CPU), <b>execução</b> (está na CPU) e <b>espera/bloqueado</b> (aguarda um evento). Ao final, vai para <b>terminado</b>.</p>
<ol>
<li><b>Pronto → Execução (despacho/dispatch):</b> o escalonador escolhe o processo na fila de prontos e entrega a CPU a ele (troca de contexto, restaurando o PCB).</li>
<li><b>Execução → Pronto (preempção/timer runout):</b> o processo perde a CPU sem ter terminado, porque acabou sua fatia de tempo (quantum, sinalizada pela interrupção do relógio) ou chegou um processo de maior prioridade. Volta para a fila de prontos.</li>
<li><b>Execução → Espera (event wait/block):</b> o próprio processo pede uma operação de E/S — no exemplo, a leitura do arquivo no disco — e não pode continuar até ela terminar; libera a CPU para outro processo.</li>
<li><b>Espera → Pronto (event completion/wakeup):</b> a leitura termina (a controladora gera uma interrupção) e o processo é desbloqueado. Ele não volta direto para a CPU: entra na fila de prontos e aguarda novo despacho.</li>
</ol>
<p>Não existe Espera → Execução direto, e um processo pronto não vai para espera (só quem está executando pode pedir E/S).</p>`,
  k: ['Pronto → Execução: despacho pelo escalonador (0,5)', 'Execução → Pronto: fim do quantum / preempção por prioridade (0,5)', 'Execução → Espera: pedido de E/S ou espera de evento (0,5)', 'Espera → Pronto: fim do evento/E-S, volta à fila de prontos e não direto à CPU (0,5)'] },

{ n: 8, titulo: 'Gerenciamento de Processo e da Memória', pts: 1, tipo: 'discursiva',
  q: `<p>A cada troca de contexto, o sistema operacional precisa salvar a situação do processo que sai da CPU e restaurar a do processo que entra. <b>Defina o PCB (bloco de controle de processo), explique seu papel na troca de contexto e cite três informações que ele armazena.</b></p>`,
  r: `<p>O <b>PCB (Process Control Block)</b> é a estrutura de dados que o SO mantém, no kernel, para <b>cada processo</b>, com tudo o que é necessário para gerenciá-lo. Na <b>troca de contexto</b>, o SO salva no PCB do processo que sai o estado da CPU (registradores, PC) e carrega do PCB do processo que entra esses valores, de modo que ele continue exatamente de onde parou.</p>
<p>Informações (três ou mais): <b>PID</b> (identificador, e PID do pai); <b>estado</b> (pronto, execução, espera); <b>contador de programa (PC)</b> e demais <b>registradores</b>; <b>informações de escalonamento</b> (prioridade, tempo de CPU usado); <b>gerência de memória</b> (tabela de páginas/segmentos, limites); <b>arquivos abertos e dispositivos de E/S</b>; dono (UID) e informações de contabilização.</p>`,
  k: ['Define o PCB como estrutura do SO com as informações de cada processo (0,25)', 'Explica que salva/restaura o contexto na troca de contexto (0,25)', 'Cita e define corretamente três informações do PCB (0,5)'] },

{ n: 9, titulo: 'Permissões', pts: 0.5, tipo: 'objetiva',
  q: `<p>Suponha que um dado arquivo comum tem permissão de leitura e escrita para o dono, permissão de leitura para o grupo e nenhuma permissão para os demais usuários. <b>O modo de permissões do arquivo, como apresentado pelo comando 'ls -l', é:</b></p>`,
  o: ['-rw-r--r--', '-rw-r-----', 'drw-r-----', '-r--rw----', '-rwxr-----'],
  a: 1,
  r: `<p><b>B (-rw-r-----).</b> O 1º caractere <code>-</code> indica arquivo comum (<code>d</code> seria diretório). Dono leitura e escrita = <code>rw-</code> (6), grupo leitura = <code>r--</code> (4), outros nada = <code>---</code> (0). Octal 640: <code>chmod 640 arquivo</code>. A alternativa A daria leitura aos outros (644) e a E daria execução ao dono (740).</p>`,
  k: ['Marca a alternativa B'] },

{ n: 10, titulo: 'Superusuário', pts: 0.5, tipo: 'objetiva',
  q: `<p>No Linux, o arquivo <code>/etc/passwd</code> é legível por todos os usuários, e por isso a senha não aparece nele: no segundo campo há apenas um <code>x</code>. <b>Em qual arquivo ficam armazenados os hashes das senhas dos usuários?</b></p>`,
  o: ['/etc/sudoers', '/etc/shadow', '/dev/passwd', '/etc/group', '/etc/fstab'],
  a: 1,
  r: `<p><b>B (/etc/shadow).</b> Guarda as senhas em hash no formato <code>$id$salt$hashed</code> (<code>$6$</code> = SHA-512) e só é legível pelo root e pelo grupo shadow. O /etc/sudoers define quem pode usar o sudo, o /etc/group os grupos, o /etc/fstab as montagens; /dev contém arquivos de dispositivos.</p>`,
  k: ['Marca a alternativa B'] }
] },

/* =====================================================================
   PROVA PREVISTA B — espelha a CC4Mb (10 questões de 1 ponto)
   ===================================================================== */
{ id: 'B', titulo: 'Prova prevista B', questoes: [

{ n: 1, titulo: 'Arquivos de dispositivos (formato ENADE)', pts: 1, tipo: 'objetiva',
  q: `<p>Sobre os tipos de arquivos no Linux, analise as frases:</p>
<p>I. "O arquivo <code>/dev/tty1</code>, que representa um terminal, é um arquivo ______."<br>
II. "O arquivo <code>/home/tux/notas.txt</code>, com o texto digitado pelo usuário, é um arquivo ______."<br>
III. "O arquivo <code>/dev/sdb</code>, que representa um pendrive, é um arquivo ______."</p>
<p><b>Assinale a alternativa que completa correta e sequencialmente as lacunas.</b></p>`,
  o: [
    'especial de blocos / regular / especial de caracteres',
    'especial de caracteres / regular / especial de blocos',
    'regular / especial de caracteres / especial de blocos',
    'especial de caracteres / especial de blocos / regular',
    'especial de blocos / especial de caracteres / regular'
  ],
  a: 1,
  r: `<p><b>B.</b> Terminais são dispositivos de E/S de fluxo de caracteres, sem endereçamento: <b>especial de caracteres</b> (<code>c</code> no ls -l). Dados do usuário ficam em <b>arquivo regular</b> (<code>-</code>). Pendrives, discos e partições são <b>especiais de blocos</b> (<code>b</code>): blocos endereçáveis, acesso aleatório.</p>`,
  k: ['Marca a alternativa B'] },

{ n: 2, titulo: 'Particionamento', pts: 1, tipo: 'discursiva',
  q: `<p>Um técnico precisa instalar um sistema operacional em um disco de 4 TB e deseja criar seis partições primárias. <b>Explique por que o padrão MBR não atende a essa situação e qual padrão deve ser usado, apresentando duas diferenças entre eles.</b></p>`,
  r: `<p>O <b>MBR</b> (Master Boot Record, usado com o BIOS) endereça setores com <b>32 bits</b>: 2³² × 512 B = <b>2 TB</b> no máximo, então metade do disco ficaria inutilizável. Além disso, sua tabela de partições tem apenas <b>4 entradas de 16 bytes</b> (64 bytes): no máximo 4 primárias, ou 3 primárias + 1 estendida com lógicas.</p>
<p>Deve-se usar a <b>GPT</b> (GUID Partition Table), que veio com o <b>UEFI</b>. Diferenças: (1) a GPT usa endereços de <b>64 bits</b> e chega a cerca de 9,4 ZB; (2) não tem o limite de 4 primárias (normalmente 128 entradas); (3) cada partição tem um identificador GUID e há cópia de segurança da tabela no fim do disco; (4) no MBR o carregador fica nos 446 bytes do primeiro setor (446 + 64 + 2 de assinatura 55AA = 512), enquanto no UEFI/GPT o bootloader é um arquivo <code>.efi</code> na partição EFI (FAT32, <code>/boot/efi</code>).</p>`,
  k: ['Identifica o limite de 2 TB (32 bits) e de 4 primárias do MBR (0,5)', 'Indica a GPT/UEFI e apresenta duas diferenças corretas (0,5)'] },

{ n: 3, titulo: 'Tipos de Filesystems', pts: 1, tipo: 'objetiva',
  q: `<p>Julgue as afirmações a seguir como Verdadeiras (V) ou Falsas (F):</p>
<p>( ) A FAT32 não possui journaling nem controle de permissões.<br>
( ) O Ext2 é jornalado, por isso dispensa o fsck após uma queda de energia.<br>
( ) O NTFS é um sistema de arquivos jornalado.<br>
( ) O Ext3 acrescentou o journal ao Ext2.</p>
<p><b>Assinale a alternativa que apresenta a sequência correta.</b></p>`,
  o: ['V – V – V – F', 'V – F – V – V', 'F – F – V – V', 'V – F – F – V', 'F – V – V – F'],
  a: 1,
  r: `<p><b>B (V – F – V – V).</b> A FAT não tem journal nem permissões (verdadeira). O Ext2 <b>não</b> é jornalado: após queda precisa de fsck no disco inteiro (falsa). O NTFS é jornalado (verdadeira). O Ext3 (2001) é o Ext2 com journal (verdadeira); o Ext4 manteve o journal.</p>`,
  k: ['Marca a alternativa B'] },

{ n: 4, titulo: 'Soft Link e Hard Link', pts: 1, tipo: 'discursiva',
  q: `<p>Considere os comandos <code>ln relatorio.txt copia.txt</code> e <code>ln -s relatorio.txt atalho.txt</code>, executados no mesmo diretório. Em seguida, o arquivo <code>relatorio.txt</code> é apagado com <code>rm</code>. <b>Explique a diferença entre os dois links criados e o que acontece com cada um após a remoção do original.</b></p>`,
  r: `<p><b>copia.txt é um hard link</b> (<code>ln</code> sem opção): é outro <b>nome para o mesmo inode</b>, sem copiar dados (<code>ls -i</code> mostra o mesmo número e o contador de links, 2ª coluna do <code>ls -l</code>, sobe para 2). Só funciona na mesma partição e não pode ser aplicado a diretórios. Após o <code>rm relatorio.txt</code>, o contador cai para 1 e o arquivo <b>continua acessível</b> por copia.txt: os dados só são liberados quando o último nome é removido.</p>
<p><b>atalho.txt é um soft link / link simbólico</b> (<code>ln -s</code>): é um arquivo com <b>inode próprio</b> que guarda o <b>caminho (nome) do alvo</b>, como um atalho; aparece com <code>l</code> e seta no <code>ls -l</code> (<code>atalho.txt -&gt; relatorio.txt</code>). Pode apontar para diretórios e outras partições, mas, removido o original, <b>fica quebrado</b>, pois o nome para o qual aponta não existe mais.</p>`,
  k: ['Hard link: mesmo inode/outro nome; continua acessível após apagar o original (0,5)', 'Soft link: inode próprio que guarda o caminho; quebra quando o original é removido (0,5)'] },

{ n: 5, titulo: 'Alocação de arquivos', pts: 1, tipo: 'objetiva',
  q: `<p>O SO possui uma estrutura de dados que armazena informações que possibilitam ao sistema de arquivos gerenciar as áreas ou blocos livres. <b>Assinale a afirmação verdadeira no que diz respeito à alocação de espaço em disco:</b></p>`,
  o: [
    'Na alocação contígua, o arquivo é localizado por uma lista de ponteiros espalhados em cada bloco.',
    'A alocação encadeada permite acesso direto a qualquer bloco do arquivo sem percorrer os anteriores.',
    'Na alocação encadeada não ocorre fragmentação dos espaços livres, mas o arquivo pode ficar com seus blocos espalhados pelo disco.',
    'A alocação indexada sofre o mesmo problema da contígua, pois exige que todos os blocos sejam vizinhos.',
    'A alocação contígua elimina a fragmentação externa, pois qualquer espaço livre pode receber qualquer arquivo.'
  ],
  a: 2,
  r: `<p><b>C.</b> Na encadeada cada bloco aponta para o próximo e pode estar em qualquer posição: não há fragmentação externa (dos espaços livres), mas há fragmentação do <i>arquivo</i>. As demais são falsas: a contígua é localizada pelo primeiro bloco + tamanho e <b>sofre</b> fragmentação externa; a encadeada só permite acesso sequencial; a indexada não exige blocos vizinhos — guarda os ponteiros num bloco de índice e dá acesso direto.</p>`,
  k: ['Marca a alternativa C'] },

{ n: 6, titulo: 'Processos', pts: 1, tipo: 'objetiva',
  q: `<p>No ciclo de busca de instruções, um registrador do processador é incrementado logo após cada busca, para que a CPU saiba de qual endereço buscar a instrução seguinte. <b>Assinale a alternativa que apresenta esse registrador.</b></p>`,
  o: ['Acumulador (AC).', 'Registrador de Buffer de Memória (MBR).', 'Contador de Programa (PC).', 'Registrador de Instrução (RI).', 'Registrador de Endereço de Memória (MAR).'],
  a: 2,
  r: `<p><b>C (PC – Program Counter).</b> Guarda o endereço da <b>próxima instrução</b> e é incrementado a cada busca (ou alterado por desvios). O RI guarda a instrução atual, o MAR o endereço de memória a acessar, o MBR o dado lido/escrito e o AC o resultado temporário da ULA.</p>`,
  k: ['Marca a alternativa C'] },

{ n: 7, titulo: 'Estados de Processos', pts: 1, tipo: 'discursiva',
  q: `<p>Cite três estados de um processo e as razões pelas quais ele pode entrar em cada um. <b>Explique também por que um processo em espera não passa diretamente para o estado de execução.</b></p>`,
  r: `<p><b>Pronto:</b> o processo tem tudo para executar e só aguarda a CPU, na fila de prontos. Entra nele ao ser criado/admitido, ao sofrer preempção (fim do quantum ou chegada de processo de maior prioridade) ou quando termina o evento que esperava.</p>
<p><b>Execução:</b> suas instruções estão sendo executadas na CPU. Entra quando o escalonador o seleciona da fila de prontos (despacho).</p>
<p><b>Espera/bloqueado:</b> não pode continuar até um evento ocorrer. Entra quando, em execução, pede E/S (disco, teclado, rede) ou aguarda um recurso/sinal.</p>
<p>Um processo em espera não vai direto para execução porque <b>quem decide o uso da CPU é o escalonador</b>, que só escolhe processos da fila de prontos; quando o evento termina, a CPU pode estar ocupada por outro processo, então o processo desbloqueado entra na fila de prontos e aguarda sua vez.</p>`,
  k: ['Três estados corretos com as razões de entrada (0,75)', 'Justifica a passagem obrigatória por pronto (escalonador escolhe da fila de prontos) (0,25)'] },

{ n: 8, titulo: 'Memória Virtual', pts: 1, tipo: 'discursiva',
  q: `<p>Paginação e segmentação são técnicas de memória virtual. <b>Explique qual tipo de fragmentação (interna ou externa) cada uma produz e por quê.</b></p>`,
  r: `<p>Ambas dividem o processo em partes que podem ficar em posições não contíguas da RAM, com a tradução de endereço lógico para físico feita pela MMU por meio de uma tabela (de páginas ou de segmentos).</p>
<p><b>Paginação → fragmentação interna.</b> A memória é dividida em blocos de <b>tamanho fixo</b> (páginas, que cabem em molduras/frames). Qualquer moldura livre serve para qualquer página, então não sobram buracos entre áreas (sem fragmentação externa); porém a <b>última página</b> do processo raramente fica cheia, e o espaço que sobra dentro dela é desperdiçado.</p>
<p><b>Segmentação → fragmentação externa.</b> Os segmentos têm <b>tamanho variável</b>, de acordo com a lógica do programa (código, dados, pilha), e são visíveis ao programador. Cada segmento ocupa exatamente o que precisa (sem fragmentação interna), mas, com alocações e liberações, a memória fica cheia de <b>buracos livres pequenos entre segmentos</b>, que podem não comportar um novo segmento.</p>`,
  k: ['Paginação: tamanho fixo → fragmentação interna (última página) (0,5)', 'Segmentação: tamanho variável → fragmentação externa (buracos entre segmentos) (0,5)'] },

{ n: 9, titulo: 'Permissões', pts: 1, tipo: 'objetiva',
  q: `<p>Considere no Linux padrão a questão das permissões de acesso. Um administrador executa <code>chmod 754 backup.sh</code> sobre um arquivo comum. <b>O modo de permissões do arquivo, como apresentado pelo comando 'ls -l', passa a ser:</b></p>`,
  o: ['-rwxr-xr-x', '-rw-r-xr--', '-rwxr-xr--', '-rwxrw-r--', 'drwxr-xr--'],
  a: 2,
  r: `<p><b>C (-rwxr-xr--).</b> Cada dígito octal soma r = 4, w = 2, x = 1: 7 = <code>rwx</code> (dono), 5 = <code>r-x</code> (grupo), 4 = <code>r--</code> (outros). O primeiro caractere <code>-</code> indica arquivo comum (<code>d</code> seria diretório). A seria 755 e D seria 764.</p>`,
  k: ['Marca a alternativa C'] },

{ n: 10, titulo: 'sudo', pts: 1, tipo: 'objetiva',
  q: `<p>O comando sudo permite que usuários comuns executem comandos com privilégios de superusuário. <b>Assinale a alternativa que descreve corretamente o que o sudo faz ao ser executado.</b></p>`,
  o: [
    'Pede a senha do próprio usuário e compara-a com o /etc/shadow; verifica no /etc/sudoers se o usuário ou seu grupo tem permissão; executa o comando como root.',
    'Pede a senha do root, compara-a com o /etc/passwd e abre um shell de root permanente.',
    'Verifica o /etc/fstab, transforma o usuário em root e apaga o /etc/shadow.',
    'Executa o comando como root sem verificação, pois todo usuário com UID acima de 1000 pertence ao grupo sudo.',
    'Altera o UID do usuário para 0 no /etc/passwd até a próxima reinicialização.'
  ],
  a: 0,
  r: `<p><b>A.</b> São os três passos da aula: (1) pede a senha <b>do próprio usuário</b> e compara com o hash do /etc/shadow; (2) consulta o <b>/etc/sudoers</b> (editado com <code>visudo</code>) para ver se ele ou um grupo dele (<code>%sudo ALL=(ALL:ALL) ALL</code>) pode executar aquele comando; (3) executa o comando como root. O usuário não vira root nem tem seu UID alterado; o sudo consegue isso porque pertence ao root e tem o bit setuid.</p>`,
  k: ['Marca a alternativa A'] }
] },

/* =====================================================================
   PROVA PREVISTA C — mista, com os temas "rotativos" (gerenciamentos, boot)
   ===================================================================== */
{ id: 'C', titulo: 'Prova prevista C', questoes: [

{ n: 1, titulo: 'Arquivos de dispositivos (formato ENADE)', pts: 0.5, tipo: 'objetiva',
  q: `<p>Associe o primeiro caractere exibido pelo comando <code>ls -l</code> ao arquivo correspondente:</p>
<p><b>Coluna 1:</b> (1) <code>b</code> &nbsp; (2) <code>c</code> &nbsp; (3) <code>l</code> &nbsp; (4) <code>d</code></p>
<p><b>Coluna 2:</b><br>
( ) <code>/dev/tty0</code><br>
( ) <code>/home</code><br>
( ) <code>/dev/sda2</code><br>
( ) <code>/bin -&gt; usr/bin</code></p>
<p><b>Assinale a alternativa que apresenta a sequência correta, de cima para baixo.</b></p>`,
  o: ['1 – 4 – 2 – 3', '2 – 4 – 1 – 3', '2 – 3 – 1 – 4', '1 – 3 – 2 – 4', '3 – 4 – 1 – 2'],
  a: 1,
  r: `<p><b>B (2 – 4 – 1 – 3).</b> <code>/dev/tty0</code> é um terminal: especial de <b>caractere</b> (<code>c</code>). <code>/home</code> é <b>diretório</b> (<code>d</code>). <code>/dev/sda2</code> é uma partição: especial de <b>bloco</b> (<code>b</code>). <code>/bin -&gt; usr/bin</code> é um <b>link simbólico</b> (<code>l</code>).</p>`,
  k: ['Marca a alternativa B'] },

{ n: 2, titulo: 'Gerenciamento de um SO', pts: 2, tipo: 'discursiva',
  q: `<p>O sistema operacional atua como gerente dos recursos do computador, e suas funções costumam ser agrupadas em cinco categorias fundamentais de gerenciamento. <b>Liste e defina quatro delas, dando um exemplo de ação do SO em cada uma.</b></p>`,
  r: `<p><b>1. Gerenciamento de processos:</b> cria e encerra processos, mantém o PCB de cada um, decide pelo escalonador quem usa a CPU e por quanto tempo (time-sharing, quantum, preempção), controla os estados (pronto, execução, espera) e oferece comunicação e sincronização. <i>Ex.: tirar um processo da CPU ao fim do quantum.</i></p>
<p><b>2. Gerenciamento de memória:</b> controla quais áreas da RAM estão livres ou ocupadas, aloca e libera memória, protege um processo do outro e implementa a memória virtual (paginação/segmentação, MMU, swap). <i>Ex.: tratar uma falta de página trazendo a página do disco.</i></p>
<p><b>3. Gerenciamento de arquivos/armazenamento:</b> organiza os dados em arquivos e diretórios por meio do sistema de arquivos (Ext4, NTFS, FAT), cuida da alocação de blocos, dos inodes, da montagem de partições e das permissões. <i>Ex.: montar uma partição listada no /etc/fstab.</i></p>
<p><b>4. Gerenciamento de dispositivos de E/S:</b> controla os periféricos (discos, teclado, rede, impressora) por meio de drivers, interrupções, buffers e caches, oferecendo uma interface uniforme (no Linux, arquivos de dispositivo em /dev). <i>Ex.: atender a interrupção do disco ao fim de uma leitura.</i></p>
<p><b>5. Proteção e segurança (usuários):</b> identifica e autentica usuários (UID, GID, /etc/passwd, /etc/shadow), controla permissões e privilégios (rwx, root, sudo) e isola os recursos de cada um. <i>Ex.: negar escrita num arquivo sem permissão w.</i></p>
<p>(Bastam quatro, bem definidas.)</p>`,
  k: ['Quatro categorias corretas nomeadas (0,5)', 'Definição adequada de cada uma (1,0 — 0,25 cada)', 'Exemplos/elementos concretos (PCB, escalonador, MMU, inode, driver, permissões) (0,5)'] },

{ n: 3, titulo: 'Boot e gerenciadores de boot', pts: 1.5, tipo: 'discursiva',
  q: `<p>Em um computador com BIOS e disco particionado em MBR, <b>descreva as etapas do processo de inicialização desde o momento em que o computador é ligado até o kernel do Linux assumir o controle, explicando o papel do gerenciador de boot (bootloader).</b></p>`,
  r: `<p><b>1. Firmware/BIOS:</b> ao ligar, o processador executa o BIOS, gravado em ROM (flash) na placa-mãe. Ele faz o <b>POST</b> (Power-On Self Test: memória, vídeo, teclado) e lê no <b>CMOS</b> (memória mantida por bateria) as configurações, entre elas a sequência de boot.</p>
<p><b>2. MBR:</b> o BIOS lê o <b>primeiro setor</b> (512 bytes) do dispositivo de boot — 446 bytes de código de boot, 64 da tabela de partições e 2 da assinatura 55AA — e executa esse código.</p>
<p><b>3. Bootloader (GRUB ou LILO):</b> o código do MBR é o 1º estágio do gerenciador de boot, que carrega o restante (no GRUB, core.img e depois /boot/grub com o grub.cfg). O bootloader mostra o <b>menu</b> para escolher o sistema (dual boot) e <b>carrega o kernel e o initramfs na RAM</b>, passando parâmetros como o UUID da partição raiz. Esse é o seu papel: localizar o SO, carregá-lo na memória e transferir-lhe o controle.</p>
<p><b>4. Kernel:</b> inicializa o hardware e os drivers, usa o initramfs para montar a partição raiz verdadeira e executa o primeiro processo (PID 1, o <b>systemd</b>), que monta o /etc/fstab e sobe os serviços até a tela de login.</p>
<p>(No UEFI/GPT, o firmware lê a NVRAM e executa um arquivo <code>.efi</code> da partição EFI em vez do código do MBR.)</p>`,
  k: ['BIOS em ROM, POST e configuração no CMOS (0,25)', 'Leitura do MBR: 512 bytes, 446 + 64 + 2 (0,25)', 'Papel do bootloader: menu, carrega kernel + initramfs e passa o controle (0,5)', 'Kernel monta a raiz e inicia o init/systemd (0,5)'] },

{ n: 4, titulo: 'Particionamento', pts: 0.5, tipo: 'objetiva',
  q: `<p>O MBR (Master Boot Record) ocupa o primeiro setor do disco, de 512 bytes. <b>Assinale a alternativa que descreve corretamente a sua estrutura.</b></p>`,
  o: [
    '512 bytes de tabela de partições, com 32 entradas de 16 bytes.',
    '446 bytes de código de boot, 64 bytes de tabela de partições (4 entradas de 16 bytes) e 2 bytes de assinatura 55AA.',
    '256 bytes de código de boot e 256 bytes de tabela com 128 entradas GUID.',
    '446 bytes de tabela de partições, 64 bytes de código de boot e 2 bytes de UUID.',
    '510 bytes de código do kernel e 2 bytes de assinatura EFI.'
  ],
  a: 1,
  r: `<p><b>B.</b> 446 + 64 + 2 = 512. Os 446 bytes guardam o 1º estágio do gerenciador de boot, os 64 bytes a tabela com 4 entradas de 16 bytes (por isso o limite de 4 primárias) e os 2 bytes finais a assinatura <b>55AA</b>, que marca o setor como inicializável. Entradas GUID (128) são da GPT, não do MBR.</p>`,
  k: ['Marca a alternativa B'] },

{ n: 5, titulo: 'Sistemas de arquivos (formato ENADE)', pts: 1, tipo: 'objetiva',
  q: `<p>Julgue as afirmações como Verdadeiras (V) ou Falsas (F):</p>
<p>( ) Em um sistema de arquivos jornalado, as operações são registradas em um log antes de serem aplicadas às estruturas do disco.<br>
( ) Após um desligamento abrupto, um sistema de arquivos jornalado precisa varrer o disco inteiro para recuperar a consistência.<br>
( ) No Ext, os metadados de um arquivo (dono, permissões, tamanho, ponteiros para os blocos) ficam no inode, e não o seu nome.<br>
( ) Apagar um arquivo com rm sobrescreve imediatamente os dados com zeros.</p>
<p><b>Assinale a alternativa com a sequência correta.</b></p>`,
  o: ['V – V – V – F', 'F – F – V – V', 'V – F – F – F', 'V – F – V – F', 'V – V – F – V'],
  a: 3,
  r: `<p><b>D (V – F – V – F).</b> (1) Verdadeira: é o princípio do journal, como o log de transações de um banco. (2) Falsa: o jornalado lê só o jornal (refaz as operações completas, descarta as incompletas); varredura completa é coisa do fsck em FS sem journal. (3) Verdadeira: o nome fica na entrada de diretório, que liga nome → número do inode. (4) Falsa: o rm só remove a referência e marca inode e blocos como livres; os dados permanecem até serem sobrescritos.</p>`,
  k: ['Marca a alternativa D'] },

{ n: 6, titulo: 'Processos', pts: 0.5, tipo: 'objetiva',
  q: `<p>Após a busca na memória, a instrução que será decodificada e executada pela CPU precisa ficar armazenada em um registrador. <b>Assinale a alternativa que apresenta o registrador que contém a instrução atualmente em execução.</b></p>`,
  o: ['Contador de Programa (PC).', 'Registrador de Endereço de Memória (MAR).', 'Registrador de Instrução (RI).', 'Registrador de Buffer de Memória (MBR).', 'Acumulador (AC).'],
  a: 2,
  r: `<p><b>C (RI/IR – Registrador de Instrução).</b> Guarda a instrução que acabou de ser buscada e está sendo decodificada/executada. O PC aponta para a <i>próxima</i> instrução, o MAR guarda o endereço a ser acessado, o MBR o dado lido/escrito e o AC resultados temporários da ULA.</p>`,
  k: ['Marca a alternativa C'] },

{ n: 7, titulo: 'Estados de Processos', pts: 2, tipo: 'discursiva',
  q: `<p>Em um servidor com uma única CPU, vários processos disputam o processador. <b>Descreva as transições de estado envolvendo (1) a intervenção do escalonador, (2) a entrada em espera por evento (event wait) e (3) a finalização da espera por evento (event completion), indicando os estados envolvidos e uma situação concreta em que cada uma ocorre.</b></p>`,
  r: `<p><b>(1) Intervenção do escalonador — Pronto ⇄ Execução.</b> No <b>despacho</b>, o escalonador escolhe um processo da fila de prontos e lhe entrega a CPU (troca de contexto via PCB). Na <b>preempção</b>, retira o processo da CPU e o devolve a pronto quando termina seu quantum (interrupção do relógio, no time-sharing) ou chega um processo de maior prioridade. <i>Situação:</i> dois processos de cálculo alternando a CPU a cada quantum.</p>
<p><b>(2) Event wait — Execução → Espera (bloqueado).</b> O processo em execução precisa de algo ainda indisponível e se bloqueia, liberando a CPU para outro. <i>Situação:</i> o servidor pede a leitura de um arquivo no disco ou aguarda um pacote da rede; também ao esperar o teclado, um semáforo ou o fim de um processo filho.</p>
<p><b>(3) Event completion — Espera → Pronto.</b> O evento aguardado ocorre: a controladora termina a E/S e gera uma <b>interrupção</b>, ou o recurso é liberado. O processo é desbloqueado e vai para a <b>fila de prontos</b> — não direto para a CPU —, aguardando novo despacho. <i>Situação:</i> chegam os dados do disco pedidos em (2).</p>
<p>Os estados envolvidos são pronto, execução e espera; um processo só entra em espera a partir da execução e só volta à execução passando por pronto.</p>`,
  k: ['(1) Pronto ⇄ Execução: despacho e preempção (quantum/prioridade) com situação (0,75)', '(2) Execução → Espera: pedido de E/S ou evento, libera a CPU, com situação (0,5)', '(3) Espera → Pronto: fim do evento/interrupção, volta à fila de prontos e não à CPU, com situação (0,75)'] },

{ n: 8, titulo: 'Montagem e identificadores estáveis', pts: 1, tipo: 'discursiva',
  q: `<p>Considere a linha do arquivo <code>/etc/fstab</code>:<br><code>UUID=7a1c-44f2 /home ext4 defaults 0 2</code><br><b>Explique o significado de cada campo e por que a partição é identificada pelo UUID e não por <code>/dev/sda3</code>.</b></p>`,
  r: `<p>O <b>/etc/fstab</b> (file systems table) define as partições montadas automaticamente no boot (ou com <code>mount -a</code>). Campos:</p>
<ul>
<li><code>UUID=7a1c-44f2</code>: qual sistema de arquivos montar, identificado pelo UUID;</li>
<li><code>/home</code>: ponto de montagem (diretório já existente);</li>
<li><code>ext4</code>: tipo do sistema de arquivos;</li>
<li><code>defaults</code>: opções de montagem (leitura e escrita etc.; outras: ro, noauto, umask);</li>
<li><code>0</code>: dump (backup; 0 = não);</li>
<li><code>2</code>: ordem do fsck no boot (1 = raiz, 2 = demais, 0 = não verifica).</li>
</ul>
<p>O <b>UUID</b> é um identificador de <b>128 bits</b> gravado no próprio sistema de arquivos e não muda; já os nomes <code>sda</code>, <code>sdb</code> dependem da ordem em que os discos são detectados e podem trocar ao se adicionar um disco ou pendrive, o que faria montar a partição errada ou falhar o boot. O UUID pode ser consultado com <code>lsblk -f</code> ou <code>blkid</code>.</p>`,
  k: ['Explica os seis campos do fstab (0,5)', 'Justifica o UUID: identificador estável de 128 bits × nomes sdX que mudam com a ordem de detecção (0,5)'] },

{ n: 9, titulo: 'Permissões', pts: 0.5, tipo: 'objetiva',
  q: `<p>Suponha que um dado arquivo comum tem permissão de leitura e execução para o dono, permissão de leitura para o grupo e nenhuma permissão para os demais usuários. <b>O modo de permissões do arquivo, como apresentado pelo comando 'ls -l', é:</b></p>`,
  o: ['-r-xr-----', '-rx-r-----', '-r-x--r---', '-r--r-x---', 'dr-xr-----'],
  a: 0,
  r: `<p><b>A (-r-xr-----).</b> Arquivo comum = <code>-</code>; dono leitura e execução = <code>r-x</code> (5); grupo leitura = <code>r--</code> (4); outros nada = <code>---</code> (0). Octal 540. A ordem dentro de cada trio é sempre r, w, x, com <code>-</code> na posição ausente (por isso B está errada).</p>`,
  k: ['Marca a alternativa A'] },

{ n: 10, titulo: 'Superusuário', pts: 0.5, tipo: 'objetiva',
  q: `<p>Por questões de segurança, o administrador incluiu no arquivo <code>/etc/sudoers</code> a linha <code>%admin ALL=(ALL:ALL) ALL</code>. <b>Assinale a alternativa que interpreta corretamente essa linha.</b></p>`,
  o: [
    'Apenas o usuário chamado admin pode executar sudo, e somente no computador local.',
    'Os membros do grupo admin podem executar, em qualquer máquina, qualquer comando como qualquer usuário e grupo.',
    'Os membros do grupo admin podem executar sudo sem digitar senha.',
    'O usuário admin passa a ter UID 0 no /etc/passwd.',
    'Todos os usuários do sistema, exceto os do grupo admin, podem executar sudo.'
  ],
  a: 1,
  r: `<p><b>B.</b> Sintaxe: <code>quem hosts=(como_usuário:como_grupo) comandos</code>. O <code>%</code> indica <b>grupo</b>; o primeiro ALL são os hosts; <code>(ALL:ALL)</code> permite agir como qualquer usuário e grupo; o último ALL são todos os comandos. A senha pedida é a do próprio usuário (sem senha exigiria <code>NOPASSWD:</code>). O UID do root (0) fica no /etc/passwd e não é alterado pelo sudoers.</p>`,
  k: ['Marca a alternativa B'] }
] }

]
};
