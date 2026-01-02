<template>
  <section id="servicios" class="rc-section rc-section--leaf">
    <div class="q-container">
      <div class="rc-leaf-veil">
        <!-- Header -->
        <header class="rc-section-head text-center q-mb-xl">
          <div class="rc-kicker">Servicios</div>
          <h2 class="rc-title rc-headline q-mt-sm q-mb-sm">Soluciones digitales con propósito</h2>
          <p class="rc-text rc-muted rc-lead q-mx-auto">
            Te acompaño a ordenar tu presencia digital para que tu marca se vea clara, coherente y
            lista para crecer sin improvisar.
          </p>
        </header>

        <!-- Cards -->
        <div class="row q-col-gutter-lg">
          <div class="col-12 col-md-4">
            <q-card flat bordered class="rc-service-card">
              <div class="rc-card-accent"></div>
              <div class="rc-card-top">
                <q-avatar size="42px" class="rc-icon-chip">
                  <q-icon name="public" size="22px" />
                </q-avatar>

                <div class="rc-card-titlewrap">
                  <div class="rc-card-title">Redes sociales</div>
                  <div class="rc-card-sub">
                    Estrategia y contenido para comunicar con intención, constancia y una estética
                    cuidada.
                  </div>
                </div>
              </div>

              <ul class="rc-bullets q-mt-md">
                <li>Pilares de contenido + calendario</li>
                <li>Guías de estilo y plantillas</li>
                <li>Acompañamiento y mejoras</li>
              </ul>
            </q-card>
          </div>

          <div class="col-12 col-md-4">
            <q-card flat bordered class="rc-service-card">
              <div class="rc-card-accent"></div>
              <div class="rc-card-top">
                <q-avatar size="42px" class="rc-icon-chip">
                  <q-icon name="language" size="22px" />
                </q-avatar>

                <div class="rc-card-titlewrap">
                  <div class="rc-card-title">Sitio web</div>
                  <div class="rc-card-sub">
                    Una web clara y funcional que convierta visitas en mensajes y reservas.
                  </div>
                </div>
              </div>

              <ul class="rc-bullets q-mt-md">
                <li>Estructura + copy</li>
                <li>Diseño responsive</li>
                <li>Integraciones (WhatsApp, agenda, etc.)</li>
              </ul>
            </q-card>
          </div>

          <div class="col-12 col-md-4">
            <q-card flat bordered class="rc-service-card">
              <div class="rc-card-accent"></div>
              <div class="rc-card-top">
                <q-avatar size="42px" class="rc-icon-chip">
                  <q-icon name="photo_camera" size="22px" />
                </q-avatar>

                <div class="rc-card-titlewrap">
                  <div class="rc-card-title">Contenido visual</div>
                  <div class="rc-card-sub">
                    Foto y video para elevar tu presencia (ideal para lanzamientos o marcas nuevas).
                  </div>
                </div>
              </div>

              <ul class="rc-bullets q-mt-md">
                <li>Sesión breve + dirección</li>
                <li>Reels y piezas clave</li>
                <li>Banco de contenido</li>
              </ul>
            </q-card>
          </div>
        </div>

        <!-- CTA -->
        <div class="rc-cta text-center q-mt-xl">
          <q-btn
            class="rc-btn rc-btn--solid"
            color="primary"
            unelevated
            label="Ver portafolio"
            @click="goToPortfolio"
          />
          <q-btn
            class="rc-btn rc-btn--ghost q-ml-sm"
            outline
            color="primary"
            label="Conversemos"
            @click="openWhatsApp"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useContactStore } from 'src/stores/contact-store'

const router = useRouter()
const contact = useContactStore()

const goToPortfolio = () => {
  router.push({ name: 'portfolio' })
}

const openWhatsApp = () => {
  const message = encodeURIComponent('Hola! Me interesa saber más sobre los servicios de Raíz Creativa ✨')
  window.open(`${contact.whatsappUrl}?text=${message}`, '_blank')
}
</script>

<style scoped>
.rc-section-head {
  max-width: 760px;
  margin: 0 auto;
}

.rc-headline {
  font-size: clamp(28px, 3.1vw, 40px);
  line-height: 1.15;
  letter-spacing: 0.2px;
}

.rc-lead {
  max-width: 720px;
  font-size: 16px;
  line-height: 1.7;
}

/* Kicker más editorial */
.rc-kicker {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-size: 12px;
  opacity: 0.8;
}
.rc-kicker::before,
.rc-kicker::after {
  content: '';
  width: 22px;
  height: 1px;
  background: rgba(31, 61, 43, 0.25);
}

/* Card */
.rc-service-card {
  border-radius: 20px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(31, 61, 43, 0.1);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    border-color 160ms ease;
  height: 100%;
}

.rc-service-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08);
  border-color: rgba(31, 61, 43, 0.16);
}

/* Top layout */
.rc-card-top {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.rc-card-titlewrap {
  min-width: 0;
}

.rc-card-title {
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.1px;
  color: var(--rc-text);
}

.rc-card-sub {
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.55;
  color: var(--rc-muted);
}

/* Icon chip */
.rc-icon-chip {
  background: rgba(31, 61, 43, 0.08);
  color: var(--q-primary);
  border-radius: 14px;
  border: 1px solid rgba(31, 61, 43, 0.1);
  flex: 0 0 auto;
}

/* Bullets tipo “check” */
.rc-bullets {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 10px;
}

.rc-bullets li {
  position: relative;
  padding-left: 26px;
  font-size: 14px;
  color: rgba(47, 47, 47, 0.92);
  line-height: 1.45;
}

.rc-bullets li::before {
  content: '✓';
  position: absolute;
  left: 0;
  top: 0;
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: rgba(191, 216, 194, 0.55); /* accent/salvia */
  color: #1f3d2b;
  font-size: 12px;
  font-weight: 700;
}

/* CTA */
.rc-cta {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.rc-btn {
  border-radius: 14px;
  text-transform: none;
  font-weight: 600;
  letter-spacing: 0.2px;
  padding: 10px 16px;
}

.rc-btn--solid {
  box-shadow: 0 12px 24px rgba(31, 61, 43, 0.18);
}

.rc-btn--ghost {
  background: rgba(255, 255, 255, 0.6);
}

/* Velo más fino */
.rc-section--leaf .rc-leaf-veil {
  background: rgba(250, 250, 247, 0.78);
  border-radius: 26px;
  padding: 36px;
  border: 1px solid rgba(31, 61, 43, 0.08);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.06);
}

/* Responsive */
@media (max-width: 599px) {
  .rc-section--leaf .rc-leaf-veil {
    padding: 22px;
    border-radius: 20px;
  }
  .rc-service-card {
    padding: 18px;
  }
}
/* Sección: más aire + más “marca” */
.rc-section--leaf {
  background-color: var(--rc-leaf-bg);
  background-image: url('/img/leaf-pattern.png');
  background-repeat: repeat;
  background-size: 420px; /* más fino que 560 */
  background-position: top left;
}

.rc-section--leaf .rc-leaf-veil {
  background: rgba(250, 250, 247, 0.86);
  border-radius: 28px;
  padding: 44px;
  border: 1px solid rgba(31, 61, 43, 0.08);
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.06);
}

/* Header: un poco más “premium” */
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

/* Cards: más elegantes y con detalle editorial */
.rc-service-card {
  position: relative;
  border-radius: 22px;
  padding: 22px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(31, 61, 43, 0.1);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease;
  height: 100%;
  overflow: hidden;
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

.rc-service-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.1);
  border-color: rgba(31, 61, 43, 0.18);
}

/* Header dentro de la card */
.rc-card-top {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding-top: 6px; /* para que no choque con el accent */
}

.rc-card-title {
  font-weight: 750;
  font-size: 16px;
  letter-spacing: 0.1px;
  color: #1b1b1b;
}

.rc-card-sub {
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.55;
  color: rgba(47, 47, 47, 0.78); /* más fino que muted pleno */
}

/* Chip ícono: más “UI kit” */
.rc-icon-chip {
  background: rgba(191, 216, 194, 0.35); /* salvia suave */
  border: 1px solid rgba(31, 61, 43, 0.1);
  color: var(--q-primary);
  border-radius: 14px;
  flex: 0 0 auto;
}

/* Bullets: más alineados, menos “lista simple” */
.rc-bullets {
  list-style: none;
  padding: 0;
  margin: 14px 0 0;
  display: grid;
  gap: 10px;
}

.rc-bullets li {
  position: relative;
  padding-left: 28px;
  font-size: 14px;
  line-height: 1.45;
  color: rgba(47, 47, 47, 0.9);
}

.rc-bullets li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 6px;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: rgba(63, 111, 78, 0.18);
  border: 1px solid rgba(31, 61, 43, 0.18);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.06);
}

.rc-bullets li::after {
  content: '✓';
  position: absolute;
  left: 4px;
  top: 2px;
  font-size: 12px;
  font-weight: 800;
  color: #1f3d2b;
}

/* CTA: más “botonera pro” */
.rc-cta {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 28px;
}

.rc-btn--solid {
  box-shadow: 0 12px 26px rgba(31, 61, 43, 0.22);
}

.rc-btn--ghost {
  background: rgba(255, 255, 255, 0.75);
}

/* Mobile */
@media (max-width: 599px) {
  .rc-section--leaf .rc-leaf-veil {
    padding: 22px;
    border-radius: 20px;
  }
}
</style>
