import { supabase } from '../../../lib/supabaseClient';
import BookingForm from './BookingForm';

export const revalidate = 0;

export default async function CanchaDetalle({ params }) {
  const { data: cancha } = await supabase.from('canchas').select('*').eq('id', params.id).single();

  if (!cancha) {
    return <div className="container"><p>No encontramos esta cancha.</p></div>;
  }

  return (
    <div className="container" style={{ maxWidth: 560 }}>
      <a href="/" style={{ fontSize: 13, color: '#8A8A80' }}>← Volver</a>
      {cancha.foto_url && (
        <img
          src={cancha.foto_url}
          alt={cancha.nombre}
          style={{ width: '100%', height: 260, objectFit: 'cover', borderRadius: 20, margin: '12px 0' }}
        />
      )}
      <h1 style={{ marginBottom: 4 }}>{cancha.nombre}</h1>
      <p style={{ color: '#8A8A80', margin: 0 }}>{cancha.direccion}, {cancha.ciudad}</p>
      <p style={{ color: '#8A8A80' }}>{(cancha.deportes || []).join(' · ')}</p>
      {cancha.descripcion && <p>{cancha.descripcion}</p>}
      <p className="price" style={{ fontSize: 20 }}>${cancha.precio_hora?.toLocaleString('es-AR')} / hora</p>

      <BookingForm canchaId={cancha.id} />
    </div>
  );
}
