import { useState } from "react";

export const Contador = () => {

    const [contador, setContador] = useState<number>(0);

    const cambiarContador = (numero: number): void => {
        setContador(contador + numero);
    }

    return (
        <div className="card mt-3 shadow-sm">
            <div className="card-body">
                <h5 className="card-title text-success">Ejercicio 5</h5>

                <h3>Contador: <small>{contador}</small></h3>

                <button
                    className="btn btn-success me-2"
                    onClick={() => cambiarContador(5)}>
                    +5
                </button>
                &nbsp;
                <button
                    className="btn btn-danger"
                    onClick={() => cambiarContador(-5)}>
                    -5
                </button>
            </div>
        </div>
    )
}
