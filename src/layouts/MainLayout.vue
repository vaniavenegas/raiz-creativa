<template>
  <q-layout view="hHh lpR fFf" class="rc-text">
    <q-header class="rc-header" elevated height-hint="72">
      <q-toolbar class="rc-toolbar">
        <div class="rc-container row items-center no-wrap full-width">
          <div class="row items-center no-wrap rc-brand" @click="goTo('top')" role="button">
            <img
              src="src/assets/brand/arbol-blanco-logo.png"
              class="logo-raiz-blanco"
              alt="Raíz Creativa"
            />
            <div class="q-ml-sm">
              <div class="rc-title rc-brand__name">Raíz Creativa</div>
            </div>
          </div>

          <q-space />

          <div class="gt-sm row items-center rc-nav">
            <q-btn flat class="rc-nav__btn" label="Servicios" :to="{ name: 'services' }" />
            <q-btn flat class="rc-nav__btn" label="Método" :to="{ name: 'method' }" />
            <q-btn flat class="rc-nav__btn" label="Sobre mí" :to="{ name: 'about' }" />
            <q-btn flat class="rc-nav__btn" label="Portafolio" :to="{ name: 'portfolio' }" />
            <q-btn flat class="rc-nav__btn" label="Contacto" :to="{ name: 'contact' }" />

            <q-btn
              unelevated
              class="rc-cta q-ml-sm"
              label="Conversemos"
              @click="openWhatsApp"
            />
          </div>

          <q-btn class="lt-md" flat round icon="menu" @click="drawer = !drawer" />
        </div>
      </q-toolbar>
    </q-header>

    <!-- Mobile drawer -->
    <q-drawer v-model="drawer" side="right" bordered class="bg-light lt-md">
      <div class="q-pa-md">
        <div class="row items-center">
          <q-avatar size="34px" class="rc-logo">
            <img src="/img/logo-raiz.svg" alt="Raíz Creativa" />
          </q-avatar>
          <div class="q-ml-sm">
            <div class="rc-title text-subtitle1 text-weight-bold">Raíz Creativa</div>
            <div class="text-caption rc-muted">Marketing con propósito</div>
          </div>
        </div>

        <q-separator class="q-my-md" />
        <q-list padding class="rc-drawer-list">
          <q-item clickable v-ripple @click="goTo('servicios')">
            <q-item-section>Servicios</q-item-section>
          </q-item>
          <q-item clickable v-ripple @click="goTo('metodo')">
            <q-item-section>Método</q-item-section>
          </q-item>
          <q-item clickable v-ripple @click="goTo('sobre-mi')">
            <q-item-section>Sobre mí</q-item-section>
          </q-item>
          <q-item clickable v-ripple @click="goTo('portafolio')">
            <q-item-section>Portafolio</q-item-section>
          </q-item>
          <q-item clickable v-ripple @click="goTo('contacto')">
            <q-item-section>Contacto</q-item-section>
          </q-item>
        </q-list>

        <q-separator class="q-my-md" />

        <q-btn
          class="rc-btn rc-cta full-width"
          color="primary"
          unelevated
          label="Conversemos"
          @click="openWhatsApp"
        />
      </div>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="rc-footer">
      <div class="rc-footer__inner">
        <div class="rc-footer__left">
          <div class="rc-footer__brand rc-title">Raíz Creativa</div>
          <div class="rc-footer__desc">Marketing digital con propósito</div>
        </div>

        <div class="rc-footer__center">
          <span>Estrategia</span><span class="rc-sep">·</span> <span>Diseño</span
          ><span class="rc-sep">·</span>
          <span>Acompañamiento consciente</span>
        </div>

        <div class="rc-footer__right">
          <a class="rc-footer__link" href="mailto:contacto@raizcreativa.cl"
            >contacto@raizcreativa.cl</a
          >
          <span class="rc-sep">·</span>
          <a
            class="rc-footer__link"
            href="https://instagram.com/raizcreativa"
            target="_blank"
            rel="noopener"
          >
            Instagram
          </a>
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useContactStore } from 'src/stores/contact-store'

const drawer = ref(false)
const router = useRouter()
const contact = useContactStore()

const goTo = (id) => {
  drawer.value = false

  // ir al home
  if (id === 'top') {
    router.push({ name: 'home' })
    return
  }

  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const openWhatsApp = () => {
  drawer.value = false
  const message = encodeURIComponent('Hola! Me gustaría conversar sobre mi proyecto ✨')
  window.open(`${contact.whatsappUrl}?text=${message}`, '_blank')
}
</script>

<style scoped>
/* Header premium */
.rc-header {
  background: #1f3d2b;
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(31, 61, 43, 0.08);
}

.rc-toolbar {
  min-height: 72px;
}

/* Container */
.rc-container {
  max-width: 1140px;
  margin: 0 auto;
}

/* Brand */
.rc-brand {
  cursor: pointer;
  user-select: none;
}
.logo-raiz-blanco {
  height: 60px;
}
.tree-logo {
  height: 60px;
}
.rc-logo {
  border: 1px solid rgba(31, 61, 43, 0.14);
  border-radius: 999px;
}

.rc-brand__name {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.1;
}

.rc-brand__tagline {
  font-size: 12px;
  color: rgba(91, 91, 91, 1);
  margin-top: 2px;
}

/* Nav */
.rc-nav {
  gap: 6px;
}

.rc-nav__btn {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 12px;
  color: #fafaf7;
  border-radius: 12px;
}

.rc-nav__btn:hover {
  background: rgba(31, 61, 43, 0.06);
}

/* CTA */
.rc-cta {
  border-radius: 999px;
  padding: 8px 16px;
}

/* Drawer */
.rc-drawer-list :deep(.q-item) {
  border-radius: 12px;
}
/* Header verde pro */
.rc-header {
  background: #1f3d2b;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

/* Alto y aire */
.rc-toolbar {
  min-height: 76px;
}

/* Container real (esto cambia TODO) */
.rc-container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 18px;
}

/* Brand */
.rc-brand {
  cursor: pointer;
  user-select: none;
}

.rc-logo {
  border-radius: 999px;
}

/* Ajuste fino de tipografía en header */
.rc-brand__name {
  color: #fafaf7;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.1;
}

.rc-brand__tagline {
  color: rgba(250, 250, 247, 0.75);
  font-size: 12px;
  margin-top: 2px;
}

/* Menú */
.rc-nav {
  gap: 10px;
}

.rc-nav__btn {
  color: rgba(250, 250, 247, 0.9);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 12px;
  border-radius: 12px;
  padding: 6px 10px;
}

.rc-nav__btn:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
}

/* CTA pro */
.rc-cta {
  background: #fafaf7;
  color: #1f3d2b;
  border-radius: 999px;
  padding: 8px 16px;
  font-weight: 700;
  text-transform: none;
  letter-spacing: 0.2px;
}

.rc-cta:hover {
  background: #ffffff;
}
.rc-footer {
  background: #1f3d2b; /* tu $primary */
  color: rgba(250, 250, 247, 0.92); /* $light con buena legibilidad */
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.rc-footer__inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 14px 18px; /* condensado (mantiene altura similar a la imagen) */
  display: grid;
  grid-template-columns: 1.2fr 1.6fr 1.2fr;
  align-items: center;
  gap: 12px;
}

.rc-footer__brand {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.1;
}

.rc-footer__desc {
  font-size: 12px;
  opacity: 0.78;
  margin-top: 2px;
}

.rc-footer__center {
  justify-self: center;
  font-size: 12px;
  opacity: 0.86;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.rc-footer__right {
  justify-self: end;
  font-size: 12px;
  opacity: 0.9;
  white-space: nowrap;
}

.rc-footer__link {
  color: rgba(250, 250, 247, 0.92);
  text-decoration: none;
  border-bottom: 1px solid rgba(250, 250, 247, 0.22);
  padding-bottom: 1px;
}

.rc-footer__link:hover {
  border-bottom-color: rgba(250, 250, 247, 0.55);
}

.rc-sep {
  margin: 0 8px;
  opacity: 0.55;
}

/* ✅ Mobile version (condensada y ordenada) */
@media (max-width: 599px) {
  .rc-footer__inner {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 14px 16px;
    gap: 8px;
  }

  .rc-footer__center,
  .rc-footer__right {
    justify-self: center;
    white-space: normal;
    line-height: 1.5;
  }

  .rc-sep {
    margin: 0 6px;
  }
}
</style>
