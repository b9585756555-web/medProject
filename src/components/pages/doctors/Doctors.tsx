"use client";
import { useState, FC } from "react";
import scss from "./Doctors.module.scss";

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  description: string;
}

const doctors: Doctor[] = [
  {
    id: 1,
    name: "Иван Иванов",
    specialty: "Кардиолог",
    description:
      "Иван Иванов имеет более 15 лет опыта в кардиологии, специализируется на диагностике и лечении сердечно-сосудистых заболеваний.",
  },
  {
    id: 2,
    name: "Мария Петрова",
    specialty: "Терапевт",
    description:
      "Мария Петрова заботится о здоровье всей семьи, проводит комплексные обследования и профилактику заболеваний.",
  },
  {
    id: 3,
    name: "Алексей Смирнов",
    specialty: "Невролог",
    description:
      "Алексей Смирнов профессионально занимается диагностикой и лечением неврологических нарушений у взрослых и детей.",
  },
  {
    id: 4,
    name: "Елена Кузнецова",
    specialty: "Хирург",
    description:
      "Елена Кузнецова специализируется на современных малоинвазивных хирургических методах с быстрым восстановлением пациентов.",
  },
];

const Doctors: FC = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Спасибо, ${name}! Мы свяжемся с вами по: ${emailOrPhone}`);
    setName("");
    setEmailOrPhone("");
    setModalOpen(false);
  };

  return (
    <section id="doctors" className={scss.section}>
      <div className="container">
        <h2>Наши Доктора</h2>
        <p className={scss.subtitle}>
          Профессиональная команда для вашего здоровья
        </p>
        <div className={scss.row}>
          {doctors.map((doc) => (
            <div key={doc.id} className={scss.card}>
              <div className={scss.avatar}>{doc.name[0]}</div>
              <h3>{doc.name}</h3>
              <p className={scss.specialty}>{doc.specialty}</p>
              <p className={scss.description}>{doc.description}</p>
              <button onClick={() => setModalOpen(true)}>Записаться</button>
            </div>
          ))}
        </div>

        {isModalOpen && (
          <div className={scss.modalOverlay}>
            <div className={scss.modal}>
              <h3>Записаться на прием</h3>
              <form onSubmit={handleSubmit} className={scss.form}>
                <input
                  type="text"
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Телефон или Email"
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  required
                />
                <div className={scss.buttons}>
                  <button type="submit">Отправить</button>
                  <button type="button" onClick={() => setModalOpen(false)}>
                    Отмена
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Doctors;
