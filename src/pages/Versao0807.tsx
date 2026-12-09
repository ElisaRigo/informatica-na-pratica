import VendasNovo from "@/paginas/versao-08-07/VendasNovo";

const Versao0807 = ({
  artHero = false,
  imageHero = false,
  homeSections = false,
}: {
  artHero?: boolean;
  imageHero?: boolean;
  homeSections?: boolean;
}) => <VendasNovo artHero={artHero} imageHero={imageHero} homeSections={homeSections} />;

export default Versao0807;
