import React from "react";
import { GridSmallSchema } from "../typings/gridTypes"
import style from "../styles/style.css";

const GridSmall = ({ elementOne, elementTwo}: GridSmallSchema) => {
  return (
    <div className={style.grid__small}>
      {elementOne}
      {elementTwo}
    </div>
  )
}

export default GridSmall;