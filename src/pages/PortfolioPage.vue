<template>
  <q-page>
    <section id="portafolio" class="rc-section rc-section--surface">
      <div class="container q-px-md">
        <div class="rc-leaf-veil">
          <!-- Header -->
          <header class="rc-section-head text-center q-mb-xl">
            <div class="rc-kicker">Portafolio</div>
            <h2 class="rc-title rc-headline q-mt-sm q-mb-sm">Proyectos reales, procesos con sentido</h2>
            <p class="rc-text rc-muted rc-lead q-mx-auto">
              Aquí comparto trabajos seleccionados y casos de estudio: desde estrategia y contenido,
              hasta diseño y desarrollo web.
            </p>
          </header>

          <!-- Grid: placeholders pro -->
          <div class="row q-col-gutter-lg">
            <div class="col-12 col-sm-6 col-lg-4" v-for="(p, i) in projects" :key="i">
              <q-card flat bordered class="rc-work-card">
                <div class="rc-card-accent"></div>

                <div class="rc-work-cover">
                  <div class="rc-work-cover-inner">
                    <q-icon name="auto_awesome" size="22px" />
                    <div class="rc-work-cover-text">Caso de estudio</div>
                  </div>
                </div>

                <div class="rc-work-body">
                  <div class="rc-work-title">{{ p.title }}</div>
                  <div class="rc-work-desc rc-muted">{{ p.desc }}</div>

                  <div class="rc-tags q-mt-md">
                    <span class="rc-tag" v-for="(t, j) in p.tags" :key="j">{{ t }}</span>
                  </div>
                </div>

                <div class="rc-work-foot">
                  <q-btn
                    class="rc-btn rc-btn--ghost"
                    outline
                    color="primary"
                    label="Ver pronto"
                    disable
                  />
                </div>
              </q-card>
            </div>
          </div>

          <!-- Info + CTA -->
          <div class="row q-col-gutter-lg q-mt-xl items-stretch">
            <div class="col-12 col-md-7">
              <q-card flat bordered class="rc-info-card">
                <div class="rc-info-title">Qué encontrarás aquí</div>
                <ul class="rc-bullets q-mt-sm">
                  <li>Contexto del proyecto y objetivos</li>
                  <li>Decisiones de diseño y tono de marca</li>
                  <li>Proceso (antes / durante / después)</li>
                  <li>Resultados y aprendizajes</li>
                </ul>
              </q-card>
            </div>

            <div class="col-12 col-md-5">
              <q-card flat bordered class="rc-info-card rc-info-card--cta">
                <div class="rc-info-title">¿Quieres que tu proyecto sea el próximo?</div>
                <div class="rc-muted q-mt-xs" style="line-height: 1.65">
                  Si buscas ordenar tu presencia digital y verte profesional sin perder tu esencia,
                  conversemos.
                </div>

                <div class="rc-cta q-mt-md">
                  <q-btn
                    class="rc-btn rc-btn--solid"
                    color="primary"
                    unelevated
                    label="Conversemos"
                    @click="openWhatsApp"
                  />
                  <q-btn
                    class="rc-btn rc-btn--ghost"
                    outline
                    color="primary"
                    label="Ver servicios"
                    @click="goToServices"
                  />
                </div>
              </q-card>
            </div>
          </div>

          <!-- Nota final -->
          <div class="rc-footnote q-mt-xl text-center">
            <span class="rc-dot"></span>
            <span class="rc-muted">Estoy preparando estos casos con detalle para que te sirvan de referencia real.</span>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useContactStore } from 'src/stores/contact-store'

const router = useRouter()
const contact = useContactStore()

const projects = [
  { title: 'Marca & contenido', desc: 'Estrategia, pilares y sistema de publicaciones.', tags: ['Instagram', 'Estrategia', 'Plantillas'] },
  { title: 'Sitio web', desc: 'Estructura, copy y diseño responsive con integraciones.', tags: ['Web', 'UX', 'WhatsApp'] },
  { title: 'Contenido visual', desc: 'Sesión breve + piezas clave para lanzar con claridad.', tags: ['Foto', 'Reels', 'Banco de contenido'] },
]

const goToServices = () => {
  router.push({ name: 'services' })
}

const openWhatsApp = () => {
  const message = encodeURIComponent('Hola! Me gustaría conversar sobre mi proyecto ✨')
  window.open(`${contact.whatsappUrl}?text=${message}`, '_blank')
}
</script>

<style scoped>
.container {
  max-width: 1140px;
  margin: 0 auto;
}

/* Header */
.rc-section-head {
  max-width: 780px;
  margin: 0 auto;
}
.rc-headline {
  font-size: clamp(30px, 3vw, 42px);
  line-height: 1.12;
  letter-spacing: 0.2px;
}
.rc-lead {
  max-width: 680px;
  font-size: 16px;
  line-height: 1.75;
}

/* Kicker */
.rc-kicker {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-size: 12px;
  opacity: 0.85;
}
.rc-kicker::before,
.rc-kicker::after {
  content: "";
  width: 22px;
  height: 1px;
  background: rgba(31, 61, 43, 0.25);
}

/* Surface veil (si ya tienes uno global, puedes quitar esto) */
.rc-leaf-veil {
  background: rgba(250, 250, 247, 0.86);
  border-radius: 28px;
  padding: 44px;
  border: 1px solid rgba(31, 61, 43, 0.08);
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.06);
}

/* Work cards */
.rc-work-card {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgba(31, 61, 43, 0.10);
  background: rgba(255, 255, 255, 0.92);
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}
.rc-work-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.10);
  border-color: rgba(31, 61, 43, 0.18);
}
.rc-card-accent {
  position: absolute;
  top: 0;
  left: 0;
  height: 5px;
  width: 100%;
  background: linear-gradient(
    90deg,
    rgba(31, 61, 43, 0.95),
    rgba(63, 111, 78, 0.65),
    rgba(191, 216, 194, 0.95)
  );
}

/* Cover placeholder */
.rc-work-cover {
  padding: 22px;
  background:
    radial-gradient(circle at 20% 20%, rgba(191, 216, 194, 0.45), transparent 55%),
    radial-gradient(circle at 80% 10%, rgba(63, 111, 78, 0.20), transparent 55%),
    rgba(239, 246, 241, 0.75);
  border-bottom: 1px solid rgba(31, 61, 43, 0.10);
  min-height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.rc-work-cover-inner {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(31, 61, 43, 0.10);
  color: rgba(31, 61, 43, 0.92);
}
.rc-work-cover-text {
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Body */
.rc-work-body {
  padding: 18px 18px 10px;
}
.rc-work-title {
  font-weight: 750;
  letter-spacing: 0.1px;
  font-size: 16px;
}
.rc-work-desc {
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.55;
}

/* Tags */
.rc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.rc-tag {
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(191, 216, 194, 0.35);
  border: 1px solid rgba(31, 61, 43, 0.10);
  color: rgba(31, 61, 43, 0.92);
}

/* Footer */
.rc-work-foot {
  padding: 0 18px 18px;
  margin-top: auto;
}

/* Info cards */
.rc-info-card {
  border-radius: 22px;
  padding: 18px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(31, 61, 43, 0.10);
  height: 100%;
}
.rc-info-title {
  font-weight: 750;
  letter-spacing: 0.1px;
}
.rc-info-card--cta {
  background: rgba(255, 255, 255, 0.88);
}

/* Bullets */
.rc-bullets {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 10px;
}
.rc-bullets li {
  position: relative;
  padding-left: 28px;
  font-size: 14px;
  line-height: 1.45;
  color: rgba(47, 47, 47, 0.90);
}
.rc-bullets li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: rgba(63, 111, 78, 0.18);
  border: 1px solid rgba(31, 61, 43, 0.18);
}
.rc-bullets li::after {
  content: "✓";
  position: absolute;
  left: 4px;
  top: 2px;
  font-size: 12px;
  font-weight: 800;
  color: #1f3d2b;
}

/* CTA */
.rc-cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
}
.rc-btn {
  border-radius: 14px;
  text-transform: none;
  font-weight: 600;
  letter-spacing: 0.2px;
  padding: 10px 16px;
}
.rc-btn--solid {
  box-shadow: 0 12px 26px rgba(31, 61, 43, 0.22);
}
.rc-btn--ghost {
  background: rgba(255, 255, 255, 0.75);
}

/* Footnote */
.rc-footnote {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
}
.rc-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: rgba(63, 111, 78, 0.55);
}

/* Mobile */
@media (max-width: 599px) {
  .rc-leaf-veil {
    padding: 22px;
    border-radius: 20px;
  }
}
</style>
