import React from 'react'


export default function FloatingAddButton({ onClick }) {
return (
<button
onClick={onClick}
className="fixed right-6 bottom-6 w-14 h-14 rounded-full bg-white border shadow flex items-center justify-center text-2xl"
aria-label="Agregar contraseña"
> 
+
</button>
)
}