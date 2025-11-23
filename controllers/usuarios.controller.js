const { pool, poolConnect, sql } = require("../db");

exports.getAll = async (req, res) => {
    await poolConnect;
    const result = await pool.request().execute("sp_UsuariosV_GetAll");
    res.json(result.recordset);
};

exports.getById = async (req, res) => {
    await poolConnect;
    const { id } = req.params;
    const result = await pool.request()
        .input("IdUsuario", sql.Int, id)
        .execute("sp_UsuariosV_GetById");
    res.json(result.recordset[0]);
};

exports.create = async (req, res) => {
    await poolConnect;
    const { Nombre, Usuario, PasswordHash, Rol } = req.body;

    await pool.request()
        .input("Nombre", sql.VarChar(150), Nombre)
        .input("Usuario", sql.VarChar(50), Usuario)
        .input("PasswordHash", sql.VarChar(255), PasswordHash)
        .input("Rol", sql.VarChar(50), Rol)
        .execute("sp_UsuariosV_Insert");

    res.json({ message: "Usuario creado" });
};

exports.update = async (req, res) => {
    await poolConnect;
    const { IdUsuario, Nombre, PasswordHash, Rol, Activo } = req.body;

    await pool.request()
        .input("IdUsuario", sql.Int, IdUsuario)
        .input("Nombre", sql.VarChar(150), Nombre)
        .input("PasswordHash", sql.VarChar(255), PasswordHash)
        .input("Rol", sql.VarChar(50), Rol)
        .input("Activo", sql.Bit, Activo)
        .execute("sp_UsuariosV_Update");

    res.json({ message: "Usuario actualizado" });
};

exports.delete = async (req, res) => {
    await poolConnect;
    const { id } = req.params;

    await pool.request()
        .input("IdUsuario", sql.Int, id)
        .execute("sp_UsuariosV_Delete");

    res.json({ message: "Usuario eliminado" });
};
