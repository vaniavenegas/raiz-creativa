<template>
  <q-page>
    <section id="contacto" class="rc-section rc-section--leaf">
      <div class="container q-px-md">
        <div class="rc-leaf-veil">
          <!-- Header -->
          <header class="rc-section-head text-center q-mb-xl">
            <div class="rc-kicker">Contacto</div>
            <h2 class="rc-title rc-headline q-mt-sm q-mb-sm">
              Conversemos sobre tu marca y tu próxima etapa
            </h2>
            <p class="rc-text rc-muted rc-lead q-mx-auto">
              Si sientes que es momento de ordenar tu presencia digital, aclarar tu mensaje o dar un
              paso con más coherencia, aquí podemos partir.
            </p>
          </header>

          <!-- Contact options -->
          <div class="row q-col-gutter-lg items-stretch">
            <!-- Instagram -->
            <div class="col-12 col-md-6">
              <q-card flat bordered class="rc-contact-card">
                <div class="rc-card-accent"></div>

                <div class="rc-contact-title">Mensaje directo</div>
                <div class="rc-contact-text rc-muted">
                  Ideal si quieres hacer una pregunta rápida o contarme en qué estás.
                </div>

                <q-btn
                  class="rc-btn rc-btn--solid q-mt-md"
                  color="primary"
                  unelevated
                  label="Escribirme por Instagram"
                  icon="chat"
                  @click="openInstagram"
                />
              </q-card>
            </div>

            <!-- Email -->
            <div class="col-12 col-md-6">
              <q-card flat bordered class="rc-contact-card">
                <div class="rc-card-accent"></div>

                <div class="rc-contact-title">Correo electrónico</div>
                <div class="rc-contact-text rc-muted">
                  Recomendado si quieres contarme tu proyecto con más detalle.
                </div>

                <q-btn
                  class="rc-btn rc-btn--ghost q-mt-md"
                  outline
                  color="primary"
                  label="Enviar correo"
                  icon="mail"
                  @click="sendEmail"
                />
              </q-card>
            </div>
          </div>

          <!-- Nota final -->
          <div class="rc-footnote q-mt-xl text-center">
            <span class="rc-dot"></span>
            <span class="rc-muted">
              Trabajo con pocos proyectos a la vez para acompañar cada proceso con atención real.
            </span>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
const openInstagram = () => {
  window.open('https://instagram.com/raizcreativa', '_blank')
}

const sendEmail = () => {
  window.location.href = 'mailto:contacto@raizcreativa.cl'
}
</script>
<style>
.container {
  max-width: 1140px;
  margin: 0 auto;
} /* Header */
.rc-section-head {
  max-width: 760px;
  margin: 0 auto;
}
.rc-headline {
  font-size: clamp(28px, 3vw, 40px);
  line-height: 1.15;
  letter-spacing: 0.2px;
}
.rc-lead {
  font-size: 16px;
  line-height: 1.75;
  max-width: 680px;
} /*
Kicker */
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
} /* Contact cards */
.rc-contact-card {
  position: relative;
  border-radius: 22px;
  padding: 22px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(31, 61, 43, 0.1);
  height: 100%;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}
.rc-contact-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 38px rgba(0, 0, 0, 0.08);
} /* Accent line */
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
} /* Text inside cards */
.rc-contact-title {
  font-weight: 750;
  font-size: 16px;
  letter-spacing: 0.1px;
}
.rc-contact-text {
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.6;
} /* CTA */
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
} /* Footnote
*/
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
} /*
Mobile */
@media (max-width: 599px) {
  .rc-contact-card {
    padding: 18px;
  }
}
</style>
