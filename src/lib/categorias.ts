export interface CategoriaSeo {
  /** Título usado no <title> e no H1 da página da categoria */
  titulo: string;
  /** Meta description (até ~155 caracteres) */
  descricao: string;
  /** Parágrafo de introdução exibido na página */
  introducao: string;
}

/**
 * Textos únicos por categoria. Evitam conteúdo duplicado entre as páginas
 * /categoria/<slug>/ e ajudam o Google a entender o tema de cada uma.
 */
export const CATEGORIAS_SEO: Record<string, CategoriaSeo> = {
  Beleza: {
    titulo: "Ofertas de Beleza com desconto",
    descricao:
      "Sérum para olhos, protetor solar FPS 60 e outros produtos de beleza com desconto. Compare preços e compre direto na loja oficial.",
    introducao:
      "Skincare e cuidados pessoais com preço de achado. Selecionamos produtos de beleza bem avaliados para você comparar e comprar direto na loja oficial.",
  },
  "Bolsas Femininas": {
    titulo: "Bolsas Femininas com desconto",
    descricao:
      "Bolsas e carteiras femininas com desconto, de modelos compactos a kits completos. Confira os achados e compre direto na loja oficial.",
    introducao:
      "Modelos compactos, mochilas em veludo e kits com bolsa e carteira. Uma seleção de bolsas femininas com desconto para completar o look sem gastar muito.",
  },
  "Casa & Cozinha": {
    titulo: "Ofertas para Casa & Cozinha com desconto",
    descricao:
      "Utensílios e itens para casa e cozinha com desconto: xícaras, tampas, ferramentas e mais. Compare preços e compre direto na loja oficial.",
    introducao:
      "Itens práticos para o dia a dia da casa e da cozinha, com desconto e link direto para a loja oficial. Compare os achados e escolha o que combina com sua rotina.",
  },
  Eletrodomésticos: {
    titulo: "Ofertas de Eletrodomésticos com desconto",
    descricao:
      "Picador de alimentos, forma de gelo e outros eletrodomésticos com desconto para facilitar a rotina. Confira as ofertas e compre na loja oficial.",
    introducao:
      "Eletrodomésticos e utensílios elétricos que facilitam a rotina na cozinha, selecionados com desconto. Confira os modelos disponíveis e compre direto na loja oficial.",
  },
  Esporte: {
    titulo: "Ofertas de Esporte com desconto",
    descricao:
      "Camisas de torcida e produtos esportivos com desconto. Confira os achados de esporte e compre direto na loja oficial.",
    introducao:
      "Roupas e acessórios esportivos com desconto para treinar ou torcer. Veja as ofertas selecionadas e finalize a compra direto na loja oficial.",
  },
  Games: {
    titulo: "Ofertas de Games com desconto",
    descricao:
      "Console portátil, acessórios e jogos com desconto. Confira as ofertas de games e compre direto na loja oficial.",
    introducao:
      "Consoles portáteis, acessórios e jogos com desconto para montar ou ampliar seu setup. Compare os achados e compre direto na loja oficial.",
  },
};

export function getCategoriaSeo(nome: string): CategoriaSeo {
  return (
    CATEGORIAS_SEO[nome] ?? {
      titulo: `Ofertas de ${nome} com desconto`,
      descricao: `Confira ofertas de ${nome} selecionadas com desconto e link direto para a loja oficial.`,
      introducao: `Produtos de ${nome} selecionados para você comparar preços e aproveitar as melhores ofertas da vitrine.`,
    }
  );
}
