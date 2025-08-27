import "./Contact.scss";

const Contact = () => {
  return (
    <section className="contact">
      <h2>СПРОЕКТИРУЕМ СИСТЕМУ ВИДЕОНАБЛЮДЕНИЯ</h2>
      <h3>РЕШИМ ВАШУ IT - ЗАДАЧУ</h3>
      <form className="contact__form">
        <input type="text" placeholder="Меня зовут" />
        <input type="text" placeholder="Телефон" />
        <input type="text" placeholder="Ваш номер телефона" />
        <input
          type="text"
          placeholder="мне нужна система видеонаблюдения для"
        />
        <textarea placeholder="Пожалуйста, опишите направление Вашего бизнеса" />
        <button type="submit">Отправить</button>
      </form>
    </section>
  );
};

export default Contact;
