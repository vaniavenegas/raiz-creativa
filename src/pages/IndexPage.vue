<template>
  <q-page>
    <section class="rc-section rc-section--surface">
      <div class="container q-px-md">
        <div class="row items-center q-col-gutter-xl">
          <div class="col-12 col-md-7">
            <div class="rc-title text-h3 text-weight-bold">Marketing digital con propósito</div>
            <p class="text-body1 rc-muted q-mt-md">
              Acompaño a emprendedoras y marcas en el proceso de <strong>digitalizar</strong> sus
              proyectos,
              <strong
                >ordenando su presencia en redes sociales, sitio web y comunicación digital</strong
              >
              de forma coherente, auténtica y con propósito.
            </p>

            <div class="row q-gutter-sm q-mt-md">
              <q-btn
                class="rc-btn"
                color="primary"
                unelevated
                label="Ver servicios"
                @click="goToServices"
              />
              <q-btn
                class="rc-btn"
                outline
                color="primary"
                label="Conversemos"
                @click="openWhatsApp"
              />
            </div>
          </div>

          <div class="col-12 col-md-5">
            <q-card class="rc-hero-card">
              <div class="rc-title text-subtitle1 text-weight-bold">Crecimiento sostenible</div>

              <div class="text-body2 rc-muted q-mt-xs">
                <strong>Estrategia · Estética · Claridad</strong><br />
                <span>Procesos reales para marcas que quieren crecer con sentido.</span>
              </div>
            </q-card>
          </div>
        </div>
      </div>
    </section>

    <section id="servicios" class="rc-section">
      <div class="container q-px-md">
        <div class="rc-title text-h4 text-weight-bold">Servicios</div>
        <div class="rc-muted q-mt-sm">Soluciones digitales alineadas a tu esencia.</div>

        <div class="row q-col-gutter-md q-mt-md">
          <div class="col-12 col-md-4" v-for="s in services" :key="s.title">
            <q-card
              flat
              bordered
              class="q-pa-md rc-service-card"
              style="border-radius: 18px"
              clickable
              @click="goServices"
            >
              <q-icon :name="s.icon" color="primary" size="28px" />
              <div class="rc-title text-subtitle1 text-weight-bold q-mt-sm">{{ s.title }}</div>
              <div class="text-body2 rc-muted q-mt-xs">{{ s.text }}</div>
            </q-card>
          </div>
        </div>
      </div>
    </section>

    <section id="metodo" class="rc-section rc-section--leaf">
      <div class="container q-px-md">
        <div class="rc-leaf-veil">
          <div class="rc-title text-h4 text-weight-bold">Mi método</div>
          <div class="rc-muted q-mt-sm">
            Trabajo procesos: escuchar, ordenar, construir y acompañar.
          </div>

          <div class="row q-col-gutter-md q-mt-md">
            <div class="col-12 col-md-3" v-for="(m, i) in method" :key="i">
              <q-card flat bordered class="q-pa-md" style="border-radius: 18px">
                <div class="rc-title text-subtitle1 text-weight-bold q-mt-sm">{{ m.title }}</div>
                <div class="text-body2 rc-muted q-mt-xs">{{ m.text }}</div>
              </q-card>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="sobre-mi" class="rc-section">
      <div class="container q-px-md">
        <div class="rc-title text-h4 text-weight-bold">Sobre mí</div>
        <div class="rc-muted q-mt-sm">
          Soy Vania Venegas. Vengo de mundos creativos y digitales, y hoy acompaño marcas a crecer
          con coherencia.
        </div>
      </div>
    </section>

    <section id="portafolio" class="rc-section rc-section--surface">
      <div class="container q-px-md">
        <div class="rc-title text-h4 text-weight-bold">Portafolio</div>
        <div class="rc-muted q-mt-sm">Proyectos reales, procesos con sentido.</div>
      </div>
    </section>

    <section id="contacto" class="rc-section">
      <div class="container q-px-md">
        <div class="rc-title text-h4 text-weight-bold">Contacto</div>
        <div class="rc-muted q-mt-sm">Conversemos sobre tu marca y tu próxima etapa.</div>

        <div class="row q-gutter-sm q-mt-md">
          <q-btn class="rc-btn" color="primary" unelevated label="Escríbeme por Instagram" />
          <q-btn class="rc-btn" outline color="primary" label="Enviar correo" />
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

const goServices = () => {
  router.push({ name: 'services' })
}

const goToServices = () => {
  router.push({ name: 'services' })
}

const openWhatsApp = () => {
  const message = encodeURIComponent('Hola! Me gustaría saber más sobre tus servicios de marketing digital ✨')
  window.open(`${contact.whatsappUrl}?text=${message}`, '_blank')
}
const services = [
  {
    icon: 'public',
    title: 'Redes sociales',
    text: 'Estrategia, contenido y acompañamiento para una presencia coherente.',
  },
  {
    icon: 'language',
    title: 'Sitio web',
    text: 'Webs claras, funcionales y alineadas a la esencia de tu marca.',
  },
  {
    icon: 'photo_camera',
    title: 'Contenido visual',
    text: 'Fotografía y video para comunicar con intención (como complemento).',
  },
]

const method = [
  { title: 'Escuchar la raíz', text: 'Entender tu historia, valores y público real.' },
  { title: 'Ordenar el mensaje', text: 'Claridad: qué dices, cómo lo dices y por qué.' },
  { title: 'Construir presencia', text: 'Diseño + contenido + estructura para crecer.' },
  { title: 'Acompañar el proceso', text: 'Seguimiento, ajustes y decisiones con calma.' },
]
</script>

<style scoped>
.container {
  max-width: 1140px;
  margin: 0 auto;
}
.rc-hero-card {
  padding: 20px 22px; /* menos aire */
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(6px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
}
.rc-service-card {
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}
.rc-service-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.08);
}
</style>
