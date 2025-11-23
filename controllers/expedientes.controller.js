const { pool, poolConnect, sql } = require("../db");

exports.create = async (req, res) => {
    await poolConnect;
    const { CodigoExpediente, IdTecnicoRegistro } = req.body;

    const result = await pool.request()
        .input("CodigoExpediente", sql.VarChar(50), CodigoExpediente)
        .input("IdTecnicoRegistro", sql.Int, IdTecnicoRegistro)
        .output("IdExpediente", sql.Int)
        .execute("sp_ExpedientesV_Insert");

    res.json({
        message: "Expediente creado",
        id: result.output.IdExpediente
    });
};

exports.getAll = async (req, res) => {
    await poolConnect;
    const result = await pool.request().execute("sp_ExpedientesV_GetAll");
    res.json(result.recordset);
};

exports.getById = async (req, res) => {
    await poolConnect;
    const { id } = req.params;

    const result = await pool.request()
        .input("IdExpediente", sql.Int, id)
        .execute("sp_ExpedientesV_GetById");

    res.json(result.recordset[0]);
};

exports.updateEstado = async (req, res) => {
    await poolConnect;
    const { IdExpediente, Estado, JustificacionRechazo } = req.body;

    await pool.request()
        .input("IdExpediente", sql.Int, IdExpediente)
        .input("Estado", sql.VarChar(30), Estado)
        .input("JustificacionRechazo", sql.VarChar(sql.MAX), JustificacionRechazo)
        .execute("sp_ExpedientesV_Update");

    res.json({ message: "Estado actualizado" });
};

exports.delete = async (req, res) => {
    await poolConnect;
    const { id } = req.params;

    await pool.request()
        .input("IdExpediente", sql.Int, id)
        .execute("sp_ExpedientesV_Delete");

    res.json({ message: "Expediente eliminado" });
};
