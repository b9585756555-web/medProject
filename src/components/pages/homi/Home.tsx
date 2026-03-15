"use client";
import { useState, FC } from "react";
import scss from "./Home.module.scss";

const Home: FC = () => {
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
    <section id="homi" className={scss.section}>
      <div className="container">
        <h1>Med Project</h1>
        <p className={scss.subtitle}>
          Современная медицинская помощь для вас и вашей семьи. Забота,
          профессионализм и комфорт на каждом этапе.
        </p>
        <button className={scss.button} onClick={() => setModalOpen(true)}>
          Записаться
        </button>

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

export default Home;
