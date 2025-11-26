export default function Footer() {
  return (
    <footer style={{ textAlign: 'center', padding: '1rem', borderTop: '1px solid #eee', marginTop: '2rem', background: '#0d9488' }}>
      © {new Date().getFullYear()} React DOM
    </footer>
  )
}
