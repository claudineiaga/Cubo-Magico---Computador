// computador.js — resolve o cubo com o algoritmo de duas fases de Herbert Kociemba
// (biblioteca cubejs). No navegador, o index.html carrega a cubejs antes deste arquivo.
const Cube = globalThis.Cube ?? (await import('cubejs')).default

// >>> COMPUTADOR
export async function resolverComputador(embaralhar, girar) {
  Cube.initSolver() // monta as tabelas do Kociemba
  const cubo = new Cube()
  cubo.move(embaralhar)
  const solucao = cubo.solve(20) // no máximo 20 movimentos
  for (const m of solucao.split(' ')) await girar(m)
  return solucao
}
// <<< COMPUTADOR
