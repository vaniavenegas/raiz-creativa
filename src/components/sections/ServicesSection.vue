<template>
  <section id="servicios" class="rc-section rc-section--leaf">
    <div class="q-container">
      <div class="rc-leaf-veil">
        <!-- Header -->
        <div class="text-center q-mb-xl">
          <div class="rc-kicker">Servicios</div>
          <h2 class="rc-title text-h3 q-mt-xs q-mb-sm">Soluciones digitales con propósito</h2>
          <p class="rc-text rc-muted q-mx-auto rc-maxw">
            Te acompaño a ordenar tu presencia digital para que tu marca se vea clara, coherente y lista
            para crecer sin improvisar.
          </p>
        </div>

        <!-- Cards -->
        <div class="row q-col-gutter-md">
          <div class="col-12 col-md-4">
            <q-card flat bordered class="rc-service-card">
              <div class="row items-start no-wrap q-gutter-sm">
                <q-avatar size="40px" class="rc-icon-chip">
                  <q-icon name="public" />
                </q-avatar>

                <div>
                  <div class="text-subtitle1 text-weight-bold">Redes sociales</div>
                  <div class="text-body2 rc-muted q-mt-xs">
                    Estrategia y contenido para comunicar con intención, constancia y una estética cuidada.
                  </div>

                  <ul class="rc-bullets q-mt-md">
                    <li>Pilares de contenido + calendario</li>
                    <li>Guías de estilo y plantillas</li>
                    <li>Acompañamiento y mejoras</li>
                  </ul>
                </div>
              </div>
            </q-card>
          </div>

          <div class="col-12 col-md-4">
            <q-card flat bordered class="rc-service-card">
              <div class="row items-start no-wrap q-gutter-sm">
                <q-avatar size="40px" class="rc-icon-chip">
                  <q-icon name="language" />
                </q-avatar>

                <div>
                  <div class="text-subtitle1 text-weight-bold">Sitio web</div>
                  <div class="text-body2 rc-muted q-mt-xs">
                    Una web clara y funcional que convierta visitas en mensajes y reservas.
                  </div>

                  <ul class="rc-bullets q-mt-md">
                    <li>Estructura + copy</li>
                    <li>Diseño responsive</li>
                    <li>Integraciones (WhatsApp, agenda, etc.)</li>
                  </ul>
                </div>
              </div>
            </q-card>
          </div>

          <div class="col-12 col-md-4">
            <q-card flat bordered class="rc-service-card">
              <div class="row items-start no-wrap q-gutter-sm">
                <q-avatar size="40px" class="rc-icon-chip">
                  <q-icon name="photo_camera" />
                </q-avatar>

                <div>
                  <div class="text-subtitle1 text-weight-bold">Contenido visual</div>
                  <div class="text-body2 rc-muted q-mt-xs">
                    Foto y video como apoyo para elevar tu presencia (ideal para lanzamientos o marcas nuevas).
                  </div>

                  <ul class="rc-bullets q-mt-md">
                    <li>Sesión breve + dirección</li>
                    <li>Reels y piezas clave</li>
                    <li>Banco de contenido</li>
                  </ul>
                </div>
              </div>
            </q-card>
          </div>
        </div>

        <!-- CTA -->
        <div class="text-center q-mt-xl">
          <q-btn class="rc-btn" color="primary" unelevated label="Ver portafolio" @click="$emit('go', 'portafolio')" />
          <q-btn class="rc-btn q-ml-sm" outline color="primary" label="Conversemos" @click="$emit('go', 'contacto')" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Si no quieres emitir eventos, cambia los @click por tu función goTo('...')
</script>

<style scoped>
.rc-maxw {
  max-width: 720px;
}

.rc-kicker {
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 12px;
  opacity: 0.75;
}

.rc-service-card {
  border-radius: 18px;
  padding: 18px;
  background: rgba(255, 255, 255, 0.92);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.rc-service-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.08);
}

.rc-icon-chip {
  background: rgba(34, 88, 64, 0.08); /* ajusta al verde de marca */
  color: var(--q-primary);
  border-radius: 12px;
}

.rc-bullets {
  padding-left: 18px;
  margin: 0;
}

.rc-bullets li {
  margin: 6px 0;
  font-size: 14px;
  opacity: 0.85;
}
</style>
