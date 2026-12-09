import VendasNovo from "@/paginas/versao-08-07/VendasNovo";

const Versao0807 = ({ artHero = false, imageHero = false }: { artHero?: boolean; imageHero?: boolean }) => (
  <VendasNovo artHero={artHero} imageHero={imageHero} />
);

export default Versao0807;
