export interface Produto {
  /** Identificador único */
  id: string;
  /** URL amigável: /produto/<slug>/ */
  slug: string;
  nome: string;
  descricao: string;
  /** Preço atual em BRL */
  preco: number;
  /** Preço anterior (riscado). Opcional quando não há desconto */
  precoAntigo?: number;
  /** Caminho local em /public ou URL absoluta */
  imagem: string;
  categoria: string;
  /** Nome da loja/marketplace de destino */
  loja: string;
  /** URL externa da oferta (aberta em nova aba) */
  urlOferta: string;
  /** Aparece nas prateleiras de destaque */
  destaque: boolean;
  /** Quantidade de vendidos (usado como prova social e ordenação) */
  vendidos: number;
  /** Nota de 0 a 5 */
  avaliacao: number;
  tags: string[];
  /** Data ISO (AAAA-MM-DD) usada para ordenar por novidades */
  criadoEm: string;
}

export type OrdemCatalogo =
  | "relevancia"
  | "menor-preco"
  | "maior-desconto"
  | "novidades";
