module.exports = (req, res) => res.status(200).json({ ok: true, service: 'Home of Glory Orphanage (HOGA)', time: new Date().toISOString() });
