<template>
  <q-page>
    <section id="sobre-mi" class="rc-section rc-section--leaf">
      <div class="container q-px-md">
        <div class="rc-leaf-veil">
          <div class="row items-center q-col-gutter-xl">
            <!-- FOTO -->
            <div class="col-12 col-md-5 order-last order-md-first">
              <div class="rc-photo-wrap">
                <div class="rc-photo-accent"></div>

                <q-img
                  class="rc-photo"
                  src="src/assets/brand/vania.png"
                  alt="Vania Venegas"
                  fit="cover"
                />

                <div class="rc-photo-caption">
                  <div class="rc-caption-title">Vania Venegas</div>
                  <div class="rc-caption-sub">Marketing con propósito • Diseño • Web</div>
                </div>
              </div>
            </div>

            <!-- TEXTO -->
            <div class="col-12 col-md-7">
              <header class="rc-section-head q-mb-lg">
                <div class="rc-kicker">Sobre mí</div>
                <h2 class="rc-title rc-headline q-mt-sm q-mb-sm">
                  Acompaño marcas conscientes a construir una presencia digital coherente
                </h2>
                <p class="rc-text rc-muted rc-lead q-mt-sm">
                  Soy Vania Venegas. Vengo de mundos creativos y digitales, y hoy trabajo con emprendedoras
                  que quieren ordenar su comunicación, verse profesionales y crecer sin perder su esencia.
                </p>
              </header>

              <!-- Bloques pro -->
              <div class="row q-col-gutter-md">
                <div class="col-12 col-sm-6">
                  <q-card flat bordered class="rc-mini-card">
                    <div class="rc-mini-title">Lo que aporto</div>
                    <ul class="rc-bullets q-mt-sm">
                      <li>Estrategia + claridad de mensaje</li>
                      <li>Diseño visual consistente</li>
                      <li>Web funcional y humana</li>
                    </ul>
                  </q-card>
                </div>

                <div class="col-12 col-sm-6">
                  <q-card flat bordered class="rc-mini-card">
                    <div class="rc-mini-title">Cómo trabajo</div>
                    <ul class="rc-bullets q-mt-sm">
                      <li>Escuchar antes de proponer</li>
                      <li>Ordenar para decidir con calma</li>
                      <li>Acompañar para sostener cambios</li>
                    </ul>
                  </q-card>
                </div>
              </div>

              <!-- CTA -->
              <div class="rc-cta q-mt-lg">
                <q-btn
                  class="rc-btn rc-btn--solid"
                  color="primary"
                  unelevated
                  label="Ver portafolio"
                  @click="goToPortfolio"
                />
                <q-btn
                  class="rc-btn rc-btn--ghost"
                  outline
                  color="primary"
                  label="Conversemos"
                  @click="openWhatsApp"
                />
              </div>
            </div>
          </div>

          <!-- Línea final (opcional) -->
          <div class="rc-footnote q-mt-xl">
            <span class="rc-dot"></span>
            <span class="rc-muted">Mi foco: presencia digital con propósito, estética cuidada y decisiones con claridad.</span>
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

const goToPortfolio = () => {
  router.push({ name: 'portfolio' })
}

const openWhatsApp = () => {
  const message = encodeURIComponent('Hola! Me gustaría saber más sobre cómo trabajas ✨')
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
  max-width: 760px;
}

.rc-headline {
  font-size: clamp(28px, 3vw, 40px);
  line-height: 1.12;
  letter-spacing: 0.2px;
}

.rc-lead {
  font-size: 16px;
  line-height: 1.75;
  max-width: 680px;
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

/* Foto */
.rc-photo-wrap {
  position: relative;
  border-radius: 26px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(31, 61, 43, 0.10);
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.rc-photo-accent {
  position: absolute;
  top: 0;
  left: 0;
  height: 6px;
  width: 100%;
  background: linear-gradient(
    90deg,
    rgba(31, 61, 43, 0.95),
    rgba(63, 111, 78, 0.65),
    rgba(191, 216, 194, 0.95)
  );
}

.rc-photo {
  border-radius: 22px;
  aspect-ratio: 4 / 5; /* vertical pro */
  overflow: hidden;
}

.rc-photo-caption {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid rgba(31, 61, 43, 0.10);
}

.rc-caption-title {
  font-weight: 750;
  letter-spacing: 0.1px;
}

.rc-caption-sub {
  margin-top: 4px;
  font-size: 13px;
  color: rgba(47, 47, 47, 0.72);
}

/* Mini cards */
.rc-mini-card {
  border-radius: 18px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(31, 61, 43, 0.10);
  height: 100%;
}

.rc-mini-title {
  font-weight: 750;
  letter-spacing: 0.1px;
}

/* Bullets (igual que tu estilo) */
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
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.rc-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: rgba(63, 111, 78, 0.55);
}

/* Mobile */
@media (max-width: 599px) {
  .rc-photo-wrap {
    padding: 12px;
  }
  .rc-mini-card {
    padding: 14px;
  }
}
</style>
