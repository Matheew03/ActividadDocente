export const AreaCuadrado = () => {

    const calculoArea = (lado: number): number => Math.pow(lado, 2);

    return (
        <div className="card mt-3 shadow-sm">
            <div className="card-body">
                <h5 className="card-title text-primary">Ejercicio 1</h5>
                <span>El área del cuadrado es: {calculoArea(7)}</span>
            </div>
        </div>
    )
}
