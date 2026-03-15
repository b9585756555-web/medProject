"use client";
import scss from "./Contacts.module.scss";

const Contacts = () => {
  return (
    <section id="contacts" className={scss.section}>
      <div className="container">
        <h2>Контакты</h2>
        <p className={scss.subtitle}>
          Свяжитесь с нами удобным для вас способом
        </p>

        <div className={scss.cards}>
          <div className={scss.card}>
            <h3>Телефон</h3>
            <a href="tel:+996505904777">+996 505 904 777</a>
          </div>

          <div className={scss.card}>
            <h3>Email</h3>
            <a href="mailto:b9585756555@gmail.com">b9585756555@gmail.com</a>
          </div>

          <div className={scss.card}>
            <h3>Адрес</h3>
            <p>Манас 64/1, Бишкек, Кыргызстан</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
