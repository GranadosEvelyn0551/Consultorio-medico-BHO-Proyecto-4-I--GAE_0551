const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());

app.use(express.static(__dirname));
app.use(cors());

const MONGO_URI = "mongodb+srv://a24308051280551_db_user:Mi_hermoso@consultoriobho.fsj1id3.mongodb.net/?appName=ConsultorioBHO";

mongoose.connect(MONGO_URI)
    .then(() => console.log("Conectado exitosamente a MongoDB"))
    .catch(err => console.error("Error al conectar a MongoDB:", err));


const PacienteSchema = new mongoose.Schema({
    nombre: String,
    edad: Number,
    correo: String,
    telefono: String,
    tipo_sangre: String,
    alergias: String,
    enfermedades: String,
    antecedentes: String,
    contacto_emergencia: String,
    telefono_emergencia: String
});

const Paciente = mongoose.model('Paciente', PacienteSchema);

// CREATE-Registrar un paciente
app.post('/pacientes', async (req, res) => {
    try {
        const nuevoPaciente = new Paciente(req.body);
        await nuevoPaciente.save();
        res.json({ mensaje: "Paciente guardado en MongoDB correctamente"});
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar el paciente", detalle: error.message });
    }
});

// READ
app.get('/pacientes', async (req, res) => {
    try {
        const pacientes = await Paciente.find();
        res.json(pacientes);
    } catch (error) {
        res.status(500).json({ error: "No se pudieron obtener los pacientes", detalle: error.message });
    }
});

// UPDATE
app.put('/pacientes/:id', async (req, res) => {
    try {
        const pacienteActualizado = await Paciente.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!pacienteActualizado) {
            return res.status(404).json({ error: "Paciente no encontrado" });
        }
        res.json({ mensaje: "Paciente actualizado correctamente", paciente: pacienteActualizado });
    } catch (error) {
        res.status(500).json({ error: "No se pudo actualizar el paciente", detalle: error.message });
    }
});

//DELETE
app.delete('/pacientes/:id', async (req, res) => {
    try {
        const pacienteEliminado = await Paciente.findByIdAndDelete(req.params.id);
        if (!pacienteEliminado) {
            return res.status(404).json({ error: "Paciente no encontrado" });
        }
        res.json({ mensaje: "Paciente eliminado de MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo eliminar el paciente", detalle: error.message });
    }
});


//DOCTOREs
const DoctorSchema = new mongoose.Schema({
    nombre: String,
    edad: Number,
    sexo: String,
    fecha_nacimiento: String,
    cedula: String,
    especialidad: String,
    sub_especialidad: String,
    rfc: String,
    telefono_personal: String,
    telefono_consultorio: String,
    correo: String,
    horario_lv: String,
    horario_sd: String
});

const Doctor = mongoose.model('Doctor', DoctorSchema);

// CREATE - Registrar un doctor
app.post('/doctores', async (req, res) => {
    try {
        const nuevoDoctor = new Doctor(req.body);
        await nuevoDoctor.save();
        res.json({ mensaje: "Doctor guardado en MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar el doctor", detalle: error.message });
    }
});

// READ- tener todos los doctores
app.get('/doctores', async (req, res) => {
    try { 
        res.json(await Doctor.find()); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

// UPDATE
app.put('/doctores/:id', async (req, res) => {
    try { 
        res.json(await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true })); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

// DELETE
app.delete('/doctores/:id', async (req, res) => {
    try { 
        res.json(await Doctor.findByIdAndDelete(req.params.id)); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});


//CONSULTAS
const ConsultaSchema = new mongoose.Schema({
    fecha: String,
    hora: String,
    paciente: String,
    doctor: String,
    sintomas: String,
    diagnostico: String,
    tratamiento: String
});

const Consulta = mongoose.model('Consulta', ConsultaSchema);

// CREATE - Registrar una consulta
app.post('/consultas', async (req, res) => {
    try {
        const nuevaConsulta = new Consulta(req.body);
        await nuevaConsulta.save();
        res.json({ mensaje: "Consulta guardada en MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar la consulta", detalle: error.message });
    }
});

// READ
app.get('/consultas', async (req, res) => {
    try { 
        res.json(await Consulta.find()); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

// UPDATE
app.put('/consultas/:id', async (req, res) => {
    try { 
        res.json(await Consulta.findByIdAndUpdate(req.params.id, req.body, { new: true })); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

// DELETE
app.delete('/consultas/:id', async (req, res) => {
    try { 
        res.json(await Consulta.findByIdAndDelete(req.params.id)); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => console.log(`Servidor Backend corriendo en http://localhost:${PORT}`));