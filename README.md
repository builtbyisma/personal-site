# personal-site

Web personal bilingüe (ES / EN) construida con **Astro**, **TypeScript** y **Tailwind CSS v4**, preparada para desplegarse en **GitHub Pages** con dominio personalizado en **Cloudflare**.

## Comandos

```bash
npm install        # Instalar dependencias
npm run dev        # Servidor de desarrollo en http://localhost:4321
npm run build      # Verificación de tipos (astro check) + build estático en dist/
npm run preview    # Previsualizar el build de producción
npm run lint       # Comprobar formato y linting con Biome
npm run format     # Formatear código con Biome
```

## Personalización inicial

1. **Dominio de Cloudflare**:
   - Actualiza `site` en `astro.config.mjs` y la URL del sitemap en `public/robots.txt`.
   - Crea `public/CNAME` con tu dominio (por ejemplo `tudominio.com`).
2. **Datos personales y CV**:
   - Edita `src/data/site.ts` (nombre, email, enlaces sociales).
   - Edita `src/data/cv.ts` (experiencia, formación y stack en ES y EN).
   - Añade tus PDFs en `public/cv/cv-es.pdf` y `public/cv/cv-en.pdf`.
3. **Proyectos**:
   - Añade o edita archivos `.mdx` en `src/content/projects/es/` y `src/content/projects/en/` usando el mismo nombre de archivo en ambos idiomas para mantener sincronizado el selector de idioma.
4. **Formulario de contacto (Web3Forms)**:
   - Crea tu Access Key gratuita en [web3forms.com](https://web3forms.com/) usando `hi@builtbyisma.dev`.
   - En local: copia `.env.example` a `.env` y define `PUBLIC_WEB3FORMS_ACCESS_KEY=<tu-key>`.
   - En producción (GitHub Pages): crea la variable `PUBLIC_WEB3FORMS_ACCESS_KEY` en `Settings > Secrets and variables > Actions > Variables` (el workflow `.github/workflows/deploy.yml` ya la inyecta automáticamente en el build).
