<template>
  <q-page>
    <section class="rc-section rc-section--leaf">
      <div class="container q-px-md">
        <div class="rc-leaf-veil">
          <!-- Header -->
          <header class="rc-section-head text-center q-mb-xl">
            <div class="rc-kicker">Mi método</div>
            <h2 class="rc-title rc-headline q-mt-sm q-mb-sm">
              Trabajo con procesos, no con improvisación
            </h2>
            <p class="rc-text rc-muted rc-lead q-mx-auto">
              Escuchar, ordenar, construir y acompañar. Un camino claro para que tu presencia
              digital se sienta coherente, profesional y alineada a tus valores.
            </p>
          </header>

          <!-- Steps -->
          <div class="row q-col-gutter-lg">
           <div class="col-12 col-sm-6 col-lg-3" v-for="(m, i) in method" :key="i">
              <q-card flat bordered class="rc-step-card">
                <div class="rc-card-accent"></div>

                <div class="rc-step-head">
                  <q-avatar size="42px" class="rc-icon-chip">
                    <q-icon :name="m.icon" size="22px" />
                  </q-avatar>

                  <div class="rc-step-meta">
                    <div class="rc-step-kicker">Paso {{ i + 1 }}</div>
                    <div class="rc-step-title">{{ m.title }}</div>
                  </div>
                </div>

                <div class="rc-step-text">
                  {{ m.text }}
                </div>
              </q-card>
            </div>
          </div>

          <!-- CTA -->
          <div class="rc-cta q-mt-xl">
            <q-btn
              class="rc-btn rc-btn--solid"
              color="primary"
              unelevated
              label="Ver servicios"
              @click="goToServices"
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
    </section>
  </q-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useContactStore } from 'src/stores/contact-store'

const router = useRouter()
const contact = useContactStore()

const method = [
  {
    icon: 'favorite',
    title: 'Escuchar la raíz',
    text: 'Entender tu historia, valores y el público real al que quieres llegar.',
  },
  {
    icon: 'tune',
    title: 'Ordenar el mensaje',
    text: 'Definir claridad: qué dices, cómo lo dices y qué quieres provocar en quien te lee.',
  },
  {
    icon: 'public',
    title: 'Construir presencia',
    text: 'Diseño + contenido + estructura para que tu marca se vea consistente en todos los puntos de contacto.',
  },
  {
    icon: 'handshake',
    title: 'Acompañar el proceso',
    text: 'Seguimiento, ajustes y decisiones con calma para sostener el crecimiento en el tiempo.',
  },
]

const goToServices = () => {
  router.push({ name: 'services' })
}

const openWhatsApp = () => {
  const message = encodeURIComponent('Hola! Me interesa conocer más sobre tu método de trabajo ✨')
  window.open(`${contact.whatsappUrl}?text=${message}`, '_blank')
}
</script>

<style scoped>
.container {
  max-width: 1320px; /* o 1440px si quieres más aire */
  margin: 0 auto;
}

/* Header */
.rc-section-head {
  max-width: 760px;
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
  content: '';
  width: 22px;
  height: 1px;
  background: rgba(31, 61, 43, 0.25);
}

/* Card */
.rc-step-card {
  position: relative;
  border-radius: 22px;
  padding: 22px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(31, 61, 43, 0.1);
  overflow: hidden;
  height: 100%;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease;
}

.rc-step-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.1);
  border-color: rgba(31, 61, 43, 0.18);
}

/* Accent line */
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

/* Top layout */
/* .rc-step-top {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding-top: 6px;
} */

.rc-step-meta {
  min-width: 0;
}

.rc-step-kicker {
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(47, 47, 47, 0.55);
}

/* .rc-step-title {
  margin-top: 6px;
  font-weight: 750;
  font-size: 16px;
  letter-spacing: 0.1px;
  color: var(--rc-text);
} */

/* .rc-step-text {
  margin-top: 14px;
  font-size: 14px;
  line-height: 1.6;
  color: rgba(47, 47, 47, 0.82);
} */

/* Icon chip */
.rc-icon-chip {
  background: rgba(191, 216, 194, 0.35);
  border: 1px solid rgba(31, 61, 43, 0.1);
  color: var(--q-primary);
  border-radius: 14px;
  flex: 0 0 auto;
}

/* CTA */
.rc-cta {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 28px;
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


/* Mobile */
@media (max-width: 599px) {
  .rc-step-card {
    padding: 18px;
    border-radius: 20px;
  }
}
/* Head: grilla fija para que todo quede alineado */
.rc-step-head {
  display: grid;
  grid-template-columns: 46px 1fr;
  gap: 12px;
  align-items: center;
  padding-top: 10px; /* separa del accent */
}

/* “Paso X” arriba y consistente */
.rc-step-kicker {
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(47, 47, 47, 0.55);
  line-height: 1.2;
  margin-top: 2px;
}

/* Título con altura mínima para emparejar cards */
.rc-step-title {
  margin-top: 6px;
  font-weight: 750;
  font-size: 16px;
  letter-spacing: 0.1px;
  line-height: 1.25;

  /* 🔑 fuerza una sola línea */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}


/* Texto arranca siempre igual */
.rc-step-text {
  margin-top: 14px;
  font-size: 14px;
  line-height: 1.6;
  color: rgba(47, 47, 47, 0.82);

  /* opcional: estabiliza altura de cards */
  min-height: 88px; /* ajusta si quieres */
}

</style>
