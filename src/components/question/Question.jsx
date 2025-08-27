import "./Question.scss";

const Question = () => {
  return (
    <section className="question">
      <h2>Часто задаваемые вопросы</h2>
      <div className="question__list">
        <div className="question__item">
          <div className="question__question">
            За нами будет закреплен какой-нибудь IT специалист?
          </div>
        </div>

        <div className="question__item">
          <div className="question__question">
            Какие регионы вы обслуживаете?
          </div>
        </div>

        <div className="question__item">
          <div className="question__question">
            Вы можете предоставлять круглосуточную поддержку?
          </div>
        </div>
      </div>
    </section>
  );
};

export default Question;
