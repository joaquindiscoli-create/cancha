'use client';
import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

const DEPORTES = ['futbol', 'padel', 'tenis', 'basquet'];

export default function Publicar() {
  const [form, setForm] = useState({ nombre: '', direccion: '', ciudad: '', precio_hora: '', descripcion: '' });
  const [deportes, setDeportes] = useState([]);
  const [foto, setFoto] = useState(null);
  const [estado, setEstado] = useState(null);
  const [enviando, setEnviando] = useState(false);

  function set(campo, valor) {
    setForm((f) => ({ ...f, [campo]: valor }));
  }

  function toggleDeporte(d) {
    setDeportes((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
  }

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setEstado(null);

    let foto_url = null;

    if (foto) {
      const nombreArchivo = `${Date.now()}-${foto.name}`;
      const { error: errorSubida } = await supabase.storage.from('fotos-canchas').upload(nombreArchivo, foto);

      if (errorSubida) {
        setEstado('err');
        setEnviando(false);
        return;
      }

      const { data: publica } = supabase.storage.from('fotos-canchas').getPublicUrl(nombreArchivo);
      foto_url = publica.publicUrl;
    }

    const { error } = await supabase.from('canchas').insert({
      nombre: form.nombre,
      direccion: form.direccion,
      ciudad: form.ciudad,
      precio_hora: parseInt(form.precio_hora, 10),
      descripcion: form.descripcion,
      deportes,
      foto_url,
    });

    setEnviando(false);
    if (error) {
      setEstado('err');
    } else {
      setEstado('ok');
      setForm({ nombre: '', direccion: '', ciudad: '', precio_hora: '', descripcion: '' });
      setDeportes([]);
      setFoto(null);
    }
  }

  return (
    <div className="container" style={{ maxWidth: 480 }}>
      <h1>Publicá tu cancha</h1>
      <p style={{ color: '#8A8A80' }}>Se guarda directo en la base de datos y aparece en la página principal.</p>

      <form onSubmit={enviar}>
        <label>Nombre del complejo</label>
        <input required value={form.nombre} onChange={(e) => set('nombre', e.target.value)} placeholder="Ej: Complejo Deportivo Central" />

        <label>Dirección</label>
        <input required value={form.direccion} onChange={(e) => set('direccion', e.target.value)} placeholder="Calle y número" />

        <label>Ciudad / zona</label>
        <input required value={form.ciudad} onChange={(e) => set('ciudad', e.target.value)} placeholder="Ej: Palermo, CABA" />

        <label>Precio por hora</label>
        <input required type="number" value={form.precio_hora} onChange={(e) => set('precio_hora', e.target.value)} placeholder="18000" />

        <label>Foto de la cancha</label>
        <input type="file" accept="image/*" onChange={(e) => setFoto(e.target.files[0])} />

        <label>Deportes disponibles</label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {DEPORTES.map((d) => (
            <button
              type="button"
              key={d}
              onClick={() => toggleDeporte(d)}
              style={{
                padding: '8px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                border: '1px solid #E5E5E0',
                background: deportes.includes(d) ? '#0A0A0A' : '#fff',
                color: deportes.includes(d) ? '#fff' : '#0A0A0A',
              }}
            >
              {d}
            </button>
          ))}
        </div>

        <label>Descripción</label>
        <textarea rows={3} value={form.descripcion} onChange={(e) => set('descripcion', e.target.value)} placeholder="Contá algo sobre tu cancha" />

        <button className="btn" disabled={enviando || deportes.length === 0} type="submit">
          {enviando ? 'Publicando...' : 'Publicar cancha'}
        </button>

        {estado === 'ok' && <p className="msg ok">¡Listo! Tu cancha ya está publicada. <a href="/" style={{ textDecoration: 'underline' }}>Verla en la home</a></p>}
        {estado === 'err' && <p className="msg err">Algo salió mal. Revisá la conexión con la base de datos.</p>}
      </form>
    </div>
  );
}
