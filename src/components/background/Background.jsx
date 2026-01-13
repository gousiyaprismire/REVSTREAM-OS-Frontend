import React from "react";
import Style from "./Background.module.css";

const Background = ({ data }) => {
  return (
    <section className={Style.outerPart}>
      <article className={Style.innerPart}>
        <aside className={Style.smallPart}>
          <div className={Style.data}>{data()}</div>
        </aside>
      </article>
    </section>
  );
};

export default Background;
