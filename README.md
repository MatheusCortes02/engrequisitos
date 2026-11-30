# Central de estudos

Plataforma de estudo da reta final do semestre, publicada no GitHub Pages a partir da raiz do repositório.
A página inicial (`index.html`) é o catálogo "Meus cursos": lista das próximas provas (com os dias que faltam,
calculados pela data do navegador) e um cartão por curso, em ordem de prova, com o progresso salvo no navegador.

## Matérias

| Ordem | Matéria | Prova | Pasta |
|---|---|---|---|
| 1 | Sistemas Operacionais | quarta 02/12/2026 | [`sistemas-operacionais/`](sistemas-operacionais/) |
| 2 | Álgebra para Computação | segunda 07/12/2026 (recuperação, discursiva) | [`algebra/`](algebra/) |
| 3 | Arquitetura de Computadores | terça 08/12 ou quarta 09/12 (final, 10 discursivas) | [`arquitetura/`](arquitetura/) |
| 4 | Engenharia de Requisitos | sem data | [`requisitos/`](requisitos/) |

### Arquitetura de Computadores
- Banco de questões discursivas com resposta-modelo para a prova final
- Simulado objetivo com 120 questões comentadas (o modo prova sorteia 60, com cronômetro e nota por assunto)
- GCC → assembly, decodificador de 32 bits (complemento de 2, IEEE-754, RISC-V) e mapa da memória
- Vídeos em português por assunto, resumo de última hora e gabarito comentado em PDF

### Engenharia de Requisitos
Requisitos, casos de uso, UML, classes e estados.

## Estrutura

```
index.html                 página inicial: catálogo "Meus cursos" e próximas provas
assets/                    plataforma.css e plataforma.js (visual e tema compartilhados)
sistemas-operacionais/     Sistemas Operacionais
algebra/                   Álgebra para Computação
arquitetura/               Arquitetura de Computadores
requisitos/                Engenharia de Requisitos
.nojekyll                  publica os arquivos como estão, sem Jekyll
```

Cada matéria é um site estático independente (HTML, CSS e JS num arquivo só), com um link "← Matérias" de volta para a página inicial.

## Rodar localmente

```
python -m http.server 8000
```

E abrir http://localhost:8000/ (servir a partir da raiz para os links relativos funcionarem).
