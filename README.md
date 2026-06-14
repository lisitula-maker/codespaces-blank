# Powerlifting Hub (scaffold)

Proyecto base con Next.js + Tailwind que incluye calculadoras básicas (1RM, porcentajes, Wilks) y estructura para añadir biblioteca y artículos.

Comandos:

```bash
# instalar dependencias
npm install

# iniciar en desarrollo
npm run dev

# compilar
npm run build

# iniciar producción
npm start
```

Siguientes pasos sugeridos:
- Implementar DOTS (confirmar fórmula)
- Añadir CMS/MDX para artículos (solo administradores)
- Multilenguaje: añadir traducciones en `public/locales`
- Configurar despliegue en Vercel

Admin:

- Para permitir subir artículos vía la ruta `/api/admin/upload` configura la variable de entorno `NEXT_ADMIN_KEY` con una clave segura.
- Usa la página `/admin` para enviar un artículo en Markdown (solo administradores con la clave correcta).
