import "./App.css";

function App() {
    return (
        <>
            {/* {<!-- Inicio header --> */}
            <header className="header container">
                <h1 className="h1Header">Color Picker</h1>
            </header>
            {/* <!-- Fin header --> */}

            {/* <!-- Inicio main --> */}
            <main className="main">
                {/* {<!-- section de seleccionar color --> */}
                <section className="containerColorPicker container">
                    {/* {<!-- article input color --> */}
                    <article className="articleContainer container">
                        <form>
                            <label for="colorSelector">
                                Da click en el cuadro
                            </label>
                            <input
                                type="color"
                                name="colorSelector"
                                id="colorSelector"
                                className="colorSelector"
                                value="#c7ccfc"
                            />
                        </form>
                        <p>Luego presiona el botón Convertir</p>
                        <button
                            id="buttonPresionar"
                            className="buttonPresionar"
                        >
                            Convertir
                        </button>
                    </article>
                    {/*  <!-- fin article --> */}

                    {/*  {<!-- article resultado --> */}
                    <article className="articleContainer container">
                        <div className="formatoColor">
                            <div id="cuadroColor" className="cuadroColor"></div>
                        </div>
                        <div className="formatoColor">
                            <div className="textoFormatoContenedor">
                                <p className="textoFormato">HEX:</p>
                                <p
                                    id="textoColorHexadecimal"
                                    className="textoColor"
                                >
                                    #c7ccfc
                                </p>
                                <p>
                                    <i
                                        className="bi bi-copy"
                                        id="iconoCopiarHexadecimal"
                                    ></i>
                                </p>
                            </div>
                            <div className="textoFormatoContenedor">
                                <p className="textoFormato">RGB:</p>
                                <p id="textoColorRGB" className="textoColor">
                                    rgb(199, 204, 252)
                                </p>

                                <p>
                                    <i
                                        className="bi bi-copy"
                                        id="iconoCopiarRGB"
                                    ></i>
                                </p>
                            </div>
                        </div>
                    </article>
                    {/* <!-- fin article --> */}
                </section>

                {/* <!-- fin section --> */}
                {/* <!-- section --> */}
                <section className="container explicationContainer">
                    <p className="textoFueraContainer">
                        En CSS para colocar un color existen varias formas:
                    </p>

                    <hr />
                    {/* {<!-- article color por nombre --> */}
                    <article className="articleExplication colorPorNombre">
                        <h2 className="h2Title">Por nombres</h2>
                        <p>
                            Se indica que color va a tener el elemento colocando
                            el nombre del color en ingles, teniendo un total de
                            140 colores definidos como:
                        </p>
                        <p>
                            <span
                                className="ejemploColor"
                                style="background-color: pink"
                            >
                                Pink
                            </span>
                        </p>
                        <p>
                            <span
                                className="ejemploColor"
                                style="background-color: lightsalmon"
                            >
                                Lightsalmon
                            </span>
                        </p>
                        <p>
                            <span
                                className="ejemploColor"
                                style="background-color: aquamarine"
                            >
                                Aquamarine
                            </span>
                        </p>
                    </article>

                    <hr />
                    {/* <!-- article color por hexadecimal --> */}
                    <article className="articleExplication colorPorHexadecimal">
                        <h2 className="h2Title">Formato Hexadecimal</h2>
                        <p>
                            Cuando se define un color en este formato siempre se
                            debe iniciar con # seguido de 6 valores, ejemplo:
                            <span style="background-color: #f39f50">
                                #f39f50
                            </span>
                            en donde se cada dígito representa la cantidad de
                            color a mezclar de rojo, verde y azul ó red, green,
                            blue (RRGGBB) indicando la cantidad con valores de 0
                            a F en donde 0 representa la menor cantidad de color
                            y F representa la mayor cantidad de ese color
                        </p>
                        <table className="tableHexadecimal">
                            <th>Números decimales</th>
                            <th>Números hexadecimales</th>
                            <tr>
                                <td>0</td>
                                <td>0</td>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>1</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>2</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>3</td>
                            </tr>
                            <tr>
                                <td>4</td>
                                <td>4</td>
                            </tr>
                            <tr>
                                <td>5</td>
                                <td>5</td>
                            </tr>
                            <tr>
                                <td>6</td>
                                <td>6</td>
                            </tr>
                            <tr>
                                <td>7</td>
                                <td>7</td>
                            </tr>
                            <tr>
                                <td>8</td>
                                <td>8</td>
                            </tr>
                            <tr>
                                <td>9</td>
                                <td>9</td>
                            </tr>
                            <tr>
                                <td>10</td>
                                <td>A</td>
                            </tr>
                            <tr>
                                <td>11</td>
                                <td>B</td>
                            </tr>
                            <tr>
                                <td>12</td>
                                <td>C</td>
                            </tr>
                            <tr>
                                <td>13</td>
                                <td>D</td>
                            </tr>
                            <tr>
                                <td>14</td>
                                <td>E</td>
                            </tr>
                            <tr>
                                <td>15</td>
                                <td>F</td>
                            </tr>
                        </table>
                        {/* <!-- Ejemplos hexadecimal --> */}
                        <div className="containerEjemploHexadecimal">
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #ff0000"
                                >
                                    #FF0000
                                </span>
                                el color rojo más fuerte
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor"
                                    style="background-color: #00ff00"
                                >
                                    #00FF00
                                </span>
                                el color verde más fuerte
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #0000ff"
                                >
                                    #0000FF
                                </span>
                                el color azul más fuerte
                            </p>
                            <p>
                                Si el color seleccionado tiene los 6 valores
                                iguales, se puede acortar y solo colocar 3
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #000"
                                >
                                    #000
                                </span>
                                el color negro
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor"
                                    style="background-color: #fff"
                                >
                                    #FFF
                                </span>
                                el color blanco
                            </p>
                            <p>
                                Ademas a los formatos de color se les puede
                                definir la transparencia que va a tener, con el
                                valor a (alfa) por ejemplo en hexadecimal el 60%
                                seria 99
                            </p>
                            <p>
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #d412ff99"
                                >
                                    #d412ff99
                                </span>
                            </p>
                        </div>

                        <p>Otros valores de transparencia:</p>
                        <strong></strong>
                        {/* <!-- Tabla transparencia --> */}
                        <table className="tableHexadecimal">
                            <th>Porcentaje</th>
                            <th>Número</th>
                            <tr>
                                <td style="background-color: #d412ff">
                                    100% (Opaco)
                                </td>
                                <td>FF</td>
                            </tr>
                            <tr>
                                <td style="background-color: #d412ffe6">90%</td>
                                <td>
                                    E6, #d412ff <strong>e6</strong>
                                </td>
                            </tr>
                            <tr>
                                <td style="background-color: #d412ff80">
                                    50% (Semi-transparente)
                                </td>
                                <td>
                                    80, #d412ff <strong>80</strong>
                                </td>
                            </tr>
                            <tr>
                                <td style="background-color: #d412ff66">40%</td>
                                <td>
                                    66, #d412ff <strong>66</strong>
                                </td>
                            </tr>
                            <tr>
                                <td style="background-color: #d412ff40">25%</td>
                                <td>
                                    40, #d412ff <strong>40</strong>
                                </td>
                            </tr>
                            <tr>
                                <td style="background-color: #d412ff1a">10%</td>
                                <td>
                                    1A, #d412ff <strong>1A</strong>
                                </td>
                            </tr>
                            <tr>
                                <td style="background-color: #d412ff00">
                                    0% (Transparente)
                                </td>
                                <td>
                                    00, #d412ff <strong>00</strong>
                                </td>
                            </tr>
                        </table>
                    </article>

                    <hr />
                    {/* <!-- article color por RGB --> */}
                    <article className="articleExplication colorPorRGB">
                        <h2 className="h2Title">Formato RGB</h2>
                        <p>
                            Como se había definido antes rgb es la combinación
                            de los colores
                            <strong>
                                rojo, verde y azul (RED, GREEN, BLUE)
                            </strong>
                            en donde la cantidad del color va a ser representada
                            por un número entre 0 y 255, opcionalmente separados
                            por coma: rgb(0, 125, 32)
                        </p>

                        {/* <!-- Ejemplos hexadecimal --> */}
                        <div className="containerEjemploHexadecimal">
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #ff0000"
                                >
                                    rgb(255, 0, 0)
                                </span>
                                el color rojo más fuerte
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor"
                                    style="background-color: #00ff00"
                                >
                                    rgb(0 255 0)
                                </span>
                                el color verde más fuerte
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #0000ff"
                                >
                                    rgb(0 0 255)
                                </span>
                                el color azul más fuerte
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #000"
                                >
                                    rgb(0 0 0)
                                </span>
                                el color negro
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor"
                                    style="background-color: #fff"
                                >
                                    rgb(255 255 255)
                                </span>
                                el color blanco
                            </p>
                        </div>
                        <p>
                            También existe el formato rgba, en donde a
                            representa a alfa que significa la transparencia que
                            va a tener el color
                        </p>
                        <p>
                            Ejemplo pasando de
                            <span
                                className="ejemploColor ejemploHexadecimal"
                                style="background-color: rgb(212 18 255)"
                            >
                                rgb(212 18 255)
                            </span>
                            a:
                        </p>
                        <p>
                            <span
                                className="ejemploColor ejemploHexadecimal"
                                style="background-color: rgba(212, 18, 255, 0.5)"
                            >
                                rgba(212, 18, 255, 0.5)
                            </span>
                            al 50% o al 0.5
                        </p>
                        <p>
                            <span
                                className="ejemploColor ejemploHexadecimal"
                                style="background-color: rgba(212, 18, 255, 20%)"
                            >
                                rgba(212, 18, 255, 20%)
                            </span>
                            O al 20% o al 0.2
                        </p>
                    </article>

                    <hr />
                    {/* <!-- article color por HSL --> */}
                    <article className="articleExplication colorPorRGB">
                        <h2 className="h2Title">Formato HSL</h2>
                        <p>
                            En CSS, HSL significa (tono, saturación,
                            luminosidad)donde:
                            <br />
                            Tono (Hue), saturación (Saturation) y luminosidad
                            (Lightness),.
                        </p>

                        <ul>
                            <li>
                                El tono va de 0 a 360 grados en la rueda de
                                color, la saturación. donde 0 es rojo, 120 es
                                verde y 240 es azul.
                            </li>
                            <li>
                                En la Saturación 0% es gris y 100% es el color
                                vivo.
                            </li>
                            <li>
                                La Luminosidad usan porcentajes (0% a 100%), 0%
                                es negro, 50% es normal y 100% es blanco
                            </li>
                        </ul>

                        {/* <!-- Ejemplos hexadecimal --> */}
                        <div className="containerEjemploHexadecimal">
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #ff0000"
                                >
                                    hsl(0, 100%, 50%)
                                </span>
                                el color rojo más fuerte con número de
                                <strong>tono 0</strong>
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor"
                                    style="background-color: #00ff00"
                                >
                                    hsl(120, 100%, 50%)
                                </span>
                                el color verde más fuerte con número de
                                <strong> tono 125</strong>
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #0000ff"
                                >
                                    hsl(240, 100%, 50%)
                                </span>
                                el color azul más fuerte con número de
                                <strong>tono 240</strong>
                            </p>
                            <p>
                                En los casos de los colores más vivos la
                                saturación tienne el 100% y la cantidad de luz
                                (luminosidad), la cantidad de blanco y negro, es
                                50%, es decir gris
                            </p>
                            <p>
                                Para obtener el blanco o el negro se debe
                                modificar la luminosidad y llevarla a 0 para
                                negro y 100 para blanco, con cualquier otra
                                combinación en tono y saturación
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: #000"
                                >
                                    hsl(200, 100%, 0%)
                                </span>
                                el color negro
                            </p>
                            <p>
                                Siendo
                                <span
                                    className="ejemploColor"
                                    style="background-color: #fff"
                                >
                                    hsl(35, 100%, 100%)
                                </span>
                                el color blanco
                            </p>
                            <p>
                                También se puede colocar el valor alfa:
                                <span
                                    className="ejemploColor ejemploHexadecimal"
                                    style="background-color: hsl(27 100% 50% / 0.3)"
                                >
                                    hsl(27 100% 50% / 0.3)
                                </span>
                            </p>
                        </div>
                    </article>
                    <hr />
                    <p className="textoFueraContainer">
                        Nota: El valor de alfa, en el formato RGB y HSL se puede
                        colocar en % o en su valor correspondiente en decimal,
                        esto separado por , o por /
                    </p>
                </section>
                {/* {<!-- fin section --> */}
            </main>
            {/* <!-- Fin main --> */}

            {/* <!-- Inicio footer --> */}
            <footer className="footer">
                <a href=""></a>
            </footer>
            {/* <!-- Fin footer --> */}
        </>
    );
}

export default App;
