export const Promedio = () => {

    const alumnos = [
        {
            nombre: "Viviana",
            edad: 19,
            calificacion: 10
        },
        {
            nombre: "Wendy",
            edad: 20,
            calificacion: 8
        },
        {
            nombre: "Gerson",
            edad: 18,
            calificacion: 9
        }
    ];

    const calculoPromedio = (): number => {
        let suma = 0;

        for (let i = 0; i < alumnos.length; i++) {
            suma = suma + alumnos[i].calificacion;
        }

        return suma / alumnos.length;
    };

    return (
        <div className="card mt-3 shadow-sm">
            <div className="card-body">
                <h5 className="card-title text-success">Ejercicio 4</h5>

                <ul className="list-group">
                    {alumnos.map((alumno, posicion) => (
                        <li key={posicion} className="list-group-item">
                            {alumno.nombre} Edad: {alumno.edad} Nota: {alumno.calificacion}
                        </li>
                    ))}
                </ul>

                <p className="mt-3">
                    Promedio de calificaciones: <strong>{calculoPromedio()}</strong>
                </p>
            </div>
        </div>
    )
}
