import React from 'react'


export default function PasswordItem({ item, onEdit, onDelete }) {
return (
<div className="border rounded-lg p-4 flex justify-between items-center">
<div>
<div className="font-semibold">{item.title || 'Sin título'}</div>
<div className="text-sm text-gray-500">{item.username || '—'}</div>
</div>


<div className="flex items-center gap-3">
<button className="px-3 py-1 border rounded" onClick={onEdit}>Editar</button>
<button className="px-3 py-1 border rounded text-red-600" onClick={onDelete}>Eliminar</button>
</div>
</div>
)
}