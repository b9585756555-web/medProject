"use client";
import scss from "./Departaments.module.scss";

const departmentsData = [
  {
    title: "Терапевтическое отделение",
    description:
      "Диагностика и лечение общих заболеваний и хронических болезней.",
  },
  {
    title: "Хирургическое отделение",
    description:
      "Все виды хирургических операций, включая экстренные и плановые вмешательства.",
  },
  {
    title: "Кардиология",
    description: "Диагностика и лечение заболеваний сердца и сосудов.",
  },
  {
    title: "Лаборатория",
    description:
      "Проведение медицинских анализов и диагностических процедур для точных результатов.",
  },
];

const Departaments = () => {
  const handleClick = (department: string) => {
    alert(`Вы записались в отдел: ${department}`);
  };

  return (
    <section id="departaments" className={scss.section}>
      <div className="container">
        <h2>Наши отделения</h2>
        <div className={scss.grid}>
          {departmentsData.map((dep) => (
            <div key={dep.title} className={scss.card}>
              <h3>{dep.title}</h3>
              <p>{dep.description}</p>
              <button onClick={() => handleClick(dep.title)}>Записаться</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Departaments;
