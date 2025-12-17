# 🧮 Componente Custom Grid


* [🚀 Visión General](#-visión-general)
* [🖼️ Previsualización del Componente](#-previsualización-del-componente)
* [🏗️ Instalación y Ejemplo de Uso](#-instalacion-y-ejemplo-de-uso)
    * [1. Dependencia](#1-dependencia)
    * [2. Declaración en Blocks](#2-declaración-en-blocks)
* [⚙️ Propiedades (Props)](#-propiedades-props)
* [🎨 Estilos y Reordenamiento CSS](#-estilos-y-reordenamiento-css)
* [🪪 Contribución y Licencia](#-contribucion-y-licencia)


## 🚀 `Visión General`

Este componente fue creado con el template de `react-app-template` y es un contenedor estructural diseñado para crear una grilla personalizada de 5 elementos con un layout tipo "1 Grande y 4 Pequeños" (dispuestos en dos filas de 2).

El componente permite alterar el orden visual de estos 5 bloques utilizando la propiedad gridType (1, 2, 3 o 4), aplicando diferentes reglas de `order` a través de **`CSS`**.

* Definir la clase del contenedor principal (`grid__1`, `grid__2`, etc.) según la prop `gridType`.
* Mapear los *children* en sus respectivos contenedores:
    * `children[0]` es envuelto por `GridBig`.
    * `children[1]` y `children[2]` son envueltos por el primer `GridSmall`.
    * `children[3]` y `children[4]` son envueltos por el segundo `GridSmall`.

## 🖼️ `Previsualización del Componente` 

El componente Custom Grid espera exactamente 5 bloques hijos (`children`) y los organiza en una jerarquía fija:

1 Bloque Grande (`GridBig`)

2 Bloques Agrupadores de Pequeños (`GridSmall`):

Cada `GridSmall` contiene 2 bloques hijos.


#### 🔚 Vista 1️⃣

![Preview del componente Custom Grid opcion 1](custom-grid-preview-1.png)


#### 🔛 Vista 2️⃣

![Preview del componente Custom Grid opcion 2](custom-grid-preview-2.png)


#### 🔜 Vista 3️⃣

![Preview del componente Custom Grid opcion 3](custom-grid-preview-3.png)


## 🏗️ `Instalación y Ejemplo de Uso`

Este componente es un **Custom Grid** que permite cambiar de opciones a discreción del usuario.

### 1. Dependencia

Asegúrate de que la aplicación del componente esté declarada como dependencia en el `manifest.json` de tu tienda.

```json
"dependencies": {
  "{vendor}.custom-grid": "0.x"
}
```

### 2. Declaración en Blocks

El componente se utiliza como un bloque de contenedor que espera hijos (los 5 bloques que quieres mostrar).

```json
{
  "custom-grid": {
      "title": "Grilla Personalizada",
      "props": {
        "blockClass": "custom-grid"
      },
      "children": [
        "image#grid__one",
        "image#grid__two",
        "image#grid__three",
        "image#grid__four",
        "image#grid__five"
      ]
    },
    "image#grid__one": {
      "title": "Grid Image One",
      "props": {
        "src": "assets/products/controles/control-5.webp",
        "blockClass": "custom-grid__item"
      }
    }
  // otros 4 bloques similares
}
```

## Requerimientos de Hijos

El componente debe recibir exactamente 5 bloques hijos en el orden deseado. Si no se proporcionan los 5 hijos, la estructura de la grilla podría romperse.

## ⚙️ `Propiedades (props)`
| Propiedad | Tipo | Obligatorio | Valor por Defecto | Descripción |
| :--- | :--- | :--- | :--- | :---|
| **`gridType`** | Number | No | 2 | Define el tipo de layout a aplicar. Corresponde a la clase CSS utilizada para el reordenamiento visual de los bloques. |


### 🧱 `Estructura y Opciones de Layout`
Opciones de `gridType` y Efecto Visual.

| **`gridType`** | Clase Css aplicada | Orden de los Bloques (Efecto) |
| :--- | :--- | :--- |
| **`1`** | **`grid__1`** | **`Orden por defecto:`** (Big, Small 1, Small 2). |
| **`2`** | **`grid__2`** | **`Orden Invertido 1:`** Small 1, Big, Small 2. |
| **`3`** | **`grid__3`** | **`Orden Invertido 2:`** Small 2, Small 1, Big. |
| **`4`** | **`grid__4`** | **`Orden por defecto:`** (Big, Small 2, Small 1). |

## 🎨 `Estilos y Reordenamiento CSS`
Puedes personalizar la apariencia de los elementos usando las siguientes clases `(CSS Handles)`.

**`Nota:`** El reordenamiento visual se realiza mediante la propiedad `order` de Flexbox dentro del archivo `style.css`. Si deseas modificar el orden predefinido, debes sobreescribir estas reglas de `order` en tu tema.

| Handle | Elemento | Usado en | Descripción |
| :--- | :---| :--- | :--- |
| **`grid__title`** | `<h2>` | **`CustomGrid.tsx`** | Clase para el título predeterminado **"CustomGrid👇😎"**. |
| **`grid__1`** a **`grid__4`** | `<div>` | **`CustomGrid.tsx`** | Contenedor principal de la grilla. Controla el orden y la disposición.
| **`grid__big`** | `<div>` | **`GridBig.tsx`** | Contenedor para el primer elemento (grande).
| **`grid__small`** | `<div>` | **`GridSmall.tsx`** | Contenedor para los elementos agrupados (pequeños).

## 🪪 `Contribución y Licencia`

### 🤝 Contribución 

Si deseas contribuir con mejoras, reportar *bugs* o sugerir nuevas características:

1.  Haz un *fork* del repositorio.
2.  Crea una nueva rama (`git checkout -b feature/nueva-funcionalidad`).
3.  Realiza tus cambios y haz *commit* (`git commit -m 'feat: Añadir nueva funcionalidad'`).
4.  Sube la rama (`git push origin feature/nueva-funcionalidad`).
5.  Abre un *Pull Request*.

###  📜 Licencia

Este proyecto está bajo la **Licencia MIT**.

> **[![MIT License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)**

> **[![Open Source](https://img.shields.io/badge/Open%20Source-yes-green.svg)](https://github.com/vtex-apps/whatsapp-button/blob/main/LICENSE)**