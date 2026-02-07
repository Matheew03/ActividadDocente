export const SumaElementos = () => {

    const numeros: number[] = [1, 2, 3, 4, 5];

    const sumaElementos = (arreglo: number[]): number =>
        arreglo.reduce((suma, numero) => suma + numero, 0);

    return (
        <div className="card mt-3 shadow-sm">
            <div className="card-body">
                <h5 className="card-title text-success">Ejercicio 2</h5>
                <p className="card-text">
                    La suma del arreglo es: <strong>{sumaElementos(numeros)}</strong>
                </p>
            </div>
        </div>
    )
}
