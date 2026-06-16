import"dotenv/config"
import express from 'express'

// CREAR INSTANCIA
const app = express()
const PORT = process.env.PORT


// ESPECIFICAR JSON
app.use(express.json())

// ENDPOINT GET
app.get("/", (req, res) => {
    console.log("Alguien consulto el endpoint")

    res.status(200).json({
        message: "Endpoint de obtener funcionando"
    })
})

// ENDPOINT POST
app.post("/create", (req, res) => {
    const { name, age } = req.body

    if (!name || !age) {
        return res.status(400).json({
            message: "Faltan datos: nombre o edaewed"
        })
    }

    res.status(201).json({
        message: `El usuario ${name} de ${age} se ha creado`
    })
})

// ENDPOINT PUT
app.put("/update/:id", (req, res) => {
    const { id } = req.params

    res.status(200).json({
        message: `El usuario con ID: ${id} se ha actualizado`
    })
})

// ENDPOINT DELETE
app.delete("/delete/:id", (req, res) => {
    const { id } = req.params

    res.status(200).json({
        message: `El usuario con ID: ${id} se ha eliminado`
    })
})

// MI PRIMER ENDPOINT
app.get("/test", (req, res) => {
    res.status(200).json({
        mensaje: "FATIMA PRUEBA hgjhsgdjshgdjhgjhdgsjhgdghsgdshdhsjhd"
    })
})

// CREAR SERVIDOR
app.listen(PORT, () => {
    console.log(`Server running in ${PORT} 🚀🚀🚀`)
})