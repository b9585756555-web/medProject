import scss from "./Loading.module.scss";

const Loading = () => {
  return (
    <div className={scss.loadingWrapper}>
      <div className={scss.loader}>
        {"MED PROJECT".split("").map((char, idx) => (
          <span key={idx}>{char}</span>
        ))}
      </div>
    </div>
  );
};

export default Loading;
