const { pool, poolConnect, sql } = require("../db");

exports.create = async (req, res) => {
    await poolConnect;

    const { IdExpediente, EstadoAnterior, EstadoNuevo, IdUsuario, Comentario } = req.body;

    await pool.request()
        .input("IdExpediente", sql.Int, IdExpediente)
        .input("EstadoAnterior", sql.VarChar(30), EstadoAnterior)
        .input("EstadoNuevo", sql.VarChar(30), EstadoNuevo)
        .input("IdUsuario", sql.Int, IdUsuario)
        .input("Comentario", sql.VarChar(sql.MAX), Comentario)
        .execute("sp_HistorialExpedienteV_Insert");

    res.json({ message: "Historial agregado" });
};

exports.getByExpediente = async (req, res) => {
    await poolConnect;
    const { idExpediente } = req.params;

    const result = await pool.request()
        .input("IdExpediente", sql.Int, idExpediente)
        .execute("sp_HistorialExpedienteV_GetByExpediente");

    res.json(result.recordset);
};

exports.delete = async (req, res) => {
    await poolConnect;
    const { id } = req.params;

    await pool.request()
        .input("IdHistorial", sql.Int, id)
        .execute("sp_HistorialExpedienteV_Delete");

    res.json({ message: "Registro eliminado" });
};
