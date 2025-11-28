import React, { useState } from 'react';

// nota que percebi agora:
// a definicao de exportacao ja ta na declaracao da funcao
export default function Label({ texto }) {
  const [valor] = useState(texto);

  // Se importa varias classes ja montadas e carregadas do tailwind
  return (
    <label className="block text-base font-medium text-gray-800 mb-1">
      {valor}
    </label>
  );
}
