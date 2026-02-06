export const SumaElementos = () => {

    const numeros: number[] = [1, 2, 3, 4, 5];

    const sumaElementos = (arreglo: number[]): number => {
        let suma = 0;

        for (let i = 0; i < arreglo.length; i++) {
            suma = suma + arreglo[i];
        }

        return suma;
    }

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
