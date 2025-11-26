import { useState } from 'react'

export default function Contato() {
  const [form, setForm] = useState({
    nome: '',
    telefone: '',
    email: '',
    assunto: '',
    conteudo: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Mensagem enviada!')
  }

  return (
    <section>
      <h1>Contato</h1>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '.75rem', maxWidth: '640px' }}>
        <div style={{ display: 'grid', gap: '.25rem' }}>
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            name="nome"
            type="text"
            value={form.nome}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ display: 'grid', gap: '.25rem' }}>
          <label htmlFor="telefone">Telefone</label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            value={form.telefone}
            onChange={handleChange}
            placeholder="(11) 99999-9999"
          />
        </div>
        <div style={{ display: 'grid', gap: '.25rem' }}>
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ display: 'grid', gap: '.25rem' }}>
          <label htmlFor="assunto">Assunto</label>
          <input
            id="assunto"
            name="assunto"
            type="text"
            value={form.assunto}
            onChange={handleChange}
          />
        </div>
        <div style={{ display: 'grid', gap: '.25rem' }}>
          <label htmlFor="conteudo">Conteúdo</label>
          <textarea
            id="conteudo"
            name="conteudo"
            rows={5}
            value={form.conteudo}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" style={{ background: '#0d9488', color: '#fff', border: 'none', padding: '.5rem 1rem', borderRadius: '.25rem' }}>
          Enviar
        </button>
      </form>
    </section>
  )
}
