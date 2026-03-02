import React from "react";

function Job(props) {
  return (
    <article className={props.className}>
      <h2>{props.title}</h2>
      <p>
        {props.contractType} - {props.country} - {props.city}
      </p>
    </article>
  );
}

export default Job;
