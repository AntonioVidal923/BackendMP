const { pool, poolConnect, sql } = require("../db");

exports.create = async (req, res) => {
    await poolConnect;

    const {
        IdExpediente, NombreObjeto, Descripcion,
        Color, Tamano, Peso, Ubicacion, IdTecnicoRegistro
    } = req.body;

    await pool.request()
        .input("IdExpediente", sql.Int, IdExpediente)
        .input("NombreObjeto", sql.VarChar(150), NombreObjeto)
        .input("Descripcion", sql.VarChar(sql.MAX), Descripcion)
        .input("Color", sql.VarChar(50), Color)
        .input("Tamano", sql.VarChar(100), Tamano)
        .input("Peso", sql.Decimal(10, 2), Peso)
        .input("Ubicacion", sql.VarChar(255), Ubicacion)
        .input("IdTecnicoRegistro", sql.Int, IdTecnicoRegistro)
        .execute("sp_IndiciosV_Insert");

    res.json({ message: "Indicio registrado" });
};

exports.getByExpediente = async (req, res) => {
    await poolConnect;
    const { idExpediente } = req.params;

    const result = await pool.request()
        .input("IdExpediente", sql.Int, idExpediente)
        .execute("sp_IndiciosV_GetByExpediente");

    res.json(result.recordset);
};

exports.update = async (req, res) => {
    await poolConnect;

    const {
        IdIndicio, NombreObjeto, Descripcion,
        Color, Tamano, Peso, Ubicacion
    } = req.body;

    await pool.request()
        .input("IdIndicio", sql.Int, IdIndicio)
        .input("NombreObjeto", sql.VarChar(150), NombreObjeto)
        .input("Descripcion", sql.VarChar(sql.MAX), Descripcion)
        .input("Color", sql.VarChar(50), Color)
        .input("Tamano", sql.VarChar(100), Tamano)
        .input("Peso", sql.Decimal(10, 2), Peso)
        .input("Ubicacion", sql.VarChar(255), Ubicacion)
        .execute("sp_IndiciosV_Update");

    res.json({ message: "Indicio actualizado" });
};

exports.delete = async (req, res) => {
    await poolConnect;
    const { id } = req.params;

    await pool.request()
        .input("IdIndicio", sql.Int, id)
        .execute("sp_IndiciosV_Delete");

    res.json({ message: "Indicio eliminado" });
};
