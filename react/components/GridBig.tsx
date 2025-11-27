import React from "react";
import { GridBigSchema } from "../typings/gridTypes";
import style from "../styles/style.css";

const GridBig = ({ element }: GridBigSchema) => {
  return (
    <div className={style.grid__big}>
      {element}
    </div>
  )
}

export default GridBig;