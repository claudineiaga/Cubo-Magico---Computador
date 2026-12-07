# Cubo mágico: o computador resolve

Um cubo mágico 3D, em JavaScript e Three.js, resolvido pelo **algoritmo de duas fases de Herbert Kociemba** (biblioteca [cubejs](https://github.com/ldez/cubejs)), com no máximo 20 movimentos.

## Como rodar
Não precisa instalar nada: as bibliotecas vêm por CDN. Abra a pasta com qualquer servidor local (por exemplo, `npx serve .` ou a extensão Live Server do VS Code). Também funciona no GitHub Pages.

Ao clicar em **Resolver** pela primeira vez, o algoritmo monta as tabelas dele, o que leva alguns segundos.

## Arquivos
| Arquivo | O que faz |
|---|---|
| `computador.js` | Monta as tabelas do Kociemba, encontra a solução e anima cada movimento. |
| `index.html` | Cena 3D, animação das camadas e botões. |

## Por que 20?
Em 2010 provaram que **qualquer** posição do cubo pode ser resolvida em 20 movimentos ou menos, contando meia volta (`U2`) como 1. Esse número ficou conhecido como "Número de Deus". Fonte: https://cube20.org
