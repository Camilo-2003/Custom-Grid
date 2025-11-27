import React from "react";
import GridBig from "./GridBig";
import GridSmall from "./GridSmall";
import { GridSchema } from "../typings/gridTypes";
import style from "../styles/style.css";

const CustomGrid = ({ gridType, children}: GridSchema) => {
  const gridTypeClass = `grid__${gridType}`

  return (
  <>
    <h2 className={style.grid__title}>CustomGrid👇😎</h2>
    <div className={style[gridTypeClass]}>
      <GridBig element={children[0]} />
      <GridSmall 
        elementOne={children[1]} 
        elementTwo={children[2]}
       />
      <GridSmall 
        elementOne={children[3]} 
        elementTwo={children[4]} 
      />
    </div>
  </>
  ) 
};

CustomGrid.defaultProps = {
  gridType: 2
}

CustomGrid.schema = {
  title: "Custom Grid",
  type: "object",
  properties: {
   gridType: {
    title: "Tipo de grilla",
    type: "number",
    enum: [
      1,
      2,
      3,
      4
    ]
    }
  }
}

export default CustomGrid; 