document.addEventListener('DOMContentLoaded', () => {
  const q = (id) => document.getElementById(id)
  const ui = {
    form: q('visitanteForm'),
    tipo: q('tipo_visitante'),
    empresa: q('empresa_field'),
    toast: q('toast'),
    btn: q('submitBtn'),
    text: document.querySelector('.btn-text'),
    spinner: document.querySelector('.spinner')
  }

  ui.tipo.addEventListener('change', () => ui.empresa.classList.toggle('hidden', ui.tipo.value !== '1'))

  ui.form.addEventListener('submit', async (e) => {
    e.preventDefault()
    toggle(true)

    const d = (id) => q(id).value.trim()
    const body = {
      numero_identificacion: d('numero_identificacion'),
      tipo_identificacion: d('tipo_identificacion'),
      nombres: d('nombres'),
      apellidos: d('apellidos'),
      tipo_visitante: ui.tipo.value === '1' ? 'empresarial' : 'personal',
      empresa_representa: d('empresa_representa') || null,
      registrado_por: 12
    }

    try {
      await new Promise(r => setTimeout(r, 1200))
      showToast('✅ Visitante registrado correctamente.')
      ui.form.reset()
      ui.empresa.classList.add('hidden')
    } catch {
      showToast('❌ Error de conexión.', true)
    } finally {
      toggle(false)
    }
  })

  const toggle = (s) => {
    ui.btn.disabled = s
    ui.text.textContent = s ? 'Cargando...' : 'Registrar'
    ui.spinner.classList.toggle('hidden', !s)
  }

  const showToast = (m, e = false) => {
    ui.toast.textContent = m
    ui.toast.className = `toast show ${e ? 'error' : ''}`
    setTimeout(() => ui.toast.classList.remove('show'), 3000)
  }
})
