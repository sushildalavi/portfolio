import { MdArrowOutward } from "react-icons/md";
import { publications } from "../data/publications";
import "./styles/Publications.css";

const Publications = () => {
  return (
    <div className="publications-section section-container" id="publications">
      <h2>
        Publications <span>&</span> IP
      </h2>
      {publications.map((item) => (
        <a
          className="publication"
          key={item.id}
          href={item.link}
          target="_blank"
          rel="noreferrer"
          data-cursor="disable"
        >
          <span>
            {item.venue} · {item.year}
          </span>
          <h3>{item.title}</h3>
          <MdArrowOutward />
        </a>
      ))}
    </div>
  );
};

export default Publications;
