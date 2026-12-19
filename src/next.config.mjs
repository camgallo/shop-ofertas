/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gera um site 100% estático em `out/` (pronto para GitHub Pages/Cloudflare Pages)
  output: "export",
  // Necessário para export estático: sem o otimizador de imagens do servidor
  images: { unoptimized: true },
  // URLs com barra final facilitam a hospedagem estática
  trailingSlash: true,
};

export default nextConfig;
