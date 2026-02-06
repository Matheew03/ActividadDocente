export const AreaCuadrado = () => {

    const calculoArea = (lado: number): number => {
        return lado * lado;
    }

    return (
        <div className="card mt-3 shadow-sm">
            <div className="card-body">
                <h5 className="card-title text-success">Ejercicio 1</h5>
                <p className="card-text">
                    El área del cuadrado es: <strong>{calculoArea(7)}</strong>
                </p>
            </div>
        </div>
    )
}
