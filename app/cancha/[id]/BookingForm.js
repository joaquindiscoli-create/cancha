'use client';
import { useState } from 'react';
import { supabase } from '../../../lib/supabaseClient';

const HORARIOS = ['09:00', '10:00', '11:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];

export default function BookingForm({ canchaId }) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [fecha, setFecha] = useState('');
  const [horario, setHorario] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [estado, setEstado] = useState(null);

  async function reservar(e) {
    e.preventDefault();
    setEnviando(true);
    setEstado(null);

    // Busca si el usuario ya existe por email, si no lo crea
    let { data: usuario } = await supabase.from('usuarios').select('id').eq('email', email).single();

    if (!usuario) {
      const { data: nuevo, error: errUsuario } = await supabase
        .from('usuarios')
        .insert({ nombre, email, rol: 'cliente' })
        .select('id')
        .single();
      if (errUsuario) {
        setEstado('err');
        setEnviando(false);
        return;
      }
      usuario = nuevo;
    }

    const { error } = await supabase.from('reservas').insert({
      cancha_id: canchaId,
      cliente_id: usuario.id,
      fecha,
      horario,
      estado: 'confirmada',
    });

    setEnviando(false);
    setEstado(error ? 'err' : 'ok');
  }

  if (estado === 'ok') {
    return (
      <div className="empty" style={{ borderStyle: 'solid', borderColor: '#0A0A0A' }}>
        <p style={{ fontWeight: 700, color: '#0A0A0A' }}>¡Reserva confirmada!</p>
        <p>Turno para el {fecha} a las {horario} hs.</p>
      </div>
    );
  }

  return (
    <form onSubmit={reservar}>
      <label>Tu nombre</label>
      <input required value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre y apellido" />

      <label>Tu email</label>
      <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vos@email.com" />

      <label>Fecha</label>
      <input required type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />

      <label>Horario</label>
      <select required value={horario} onChange={(e) => setHorario(e.target.value)}>
        <option value="">Elegí un horario</option>
        {HORARIOS.map((h) => <option key={h} value={h}>{h}</option>)}
      </select>

      <button className="btn" disabled={enviando} type="submit">
        {enviando ? 'Reservando...' : 'Confirmar reserva'}
      </button>

      {estado === 'err' && <p className="msg err">Algo salió mal al reservar. Probá de nuevo.</p>}
    </form>
  );
}
