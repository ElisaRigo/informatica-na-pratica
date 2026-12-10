import "./home-transformation.css";

const Rays = ({ side }: { side: "left" | "right" }) => (
  <svg
    viewBox="0 0 42 50"
    className={`home-transformation__rays home-transformation__rays--${side}`}
    aria-hidden="true"
  >
    <path d="M30 8 17 18 M34 25 12 25 M30 42 17 32" />
  </svg>
);

const HomeTransformationArt = () => (
  <section className="home-transformation" aria-labelledby="home-transformation-title">
    <div className="home-transformation__inner">
      <h2 id="home-transformation-title" className="home-transformation__title">
        <span>Imagine sua vida sabendo usar o</span>
        <span className="home-transformation__title-line">
          <Rays side="left" />
          <mark>Computador!</mark>
          <Rays side="right" />
        </span>
      </h2>

      <div className="home-transformation__closing">
        <Rays side="left" />
        <p>
          <span>Nunca é tarde para aprender.</span>{" "}
          <span>Você também pode conquistar essa independência!</span>
        </p>
        <Rays side="right" />
      </div>
    </div>
  </section>
);

export default HomeTransformationArt;
