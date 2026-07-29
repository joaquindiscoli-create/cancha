import { supabase } from '../lib/supabaseClient';

export const revalidate = 0;

export default async function Home() {
  const { data: canchas, error } = await supabase
    .from('canchas')
    .select('*')
    .order('creado_en', { ascending: false });

  return (
    <div className="container">
      <h1>Reservá tu cancha</h1>
      <p style={{ color: '#8A8A80' }}>Elegí una cancha cargada por su dueño y reservá tu turno.</p>

      {error && <p className="msg err">Hubo un problema cargando las canchas: {error.message}</p>}

      {(!canchas || canchas.length === 0) ? (
        <div className="empty">
          Todavía no hay canchas cargadas.<br />
          <a className="btn" href="/publicar" style={{ marginTop: 16 }}>Publicar la primera cancha</a>
        </div>
      ) : (
        <div className="grid">
          {canchas.map((c) => (
            <a key={c.id} href={`/cancha/${c.id}`} className="card">
              {c.foto_url && (
                <img
                  src={c.foto_url}
                  alt={c.nombre}
                  style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 12, marginBottom: 10 }}
                />
              )}
              <h3>{c.nombre}</h3>
              <p>{c.direccion}, {c.ciudad}</p>
              <p>{(c.deportes || []).join(' · ')}</p>
              <p className="price">${c.precio_hora?.toLocaleString('es-AR')} / hora</p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
